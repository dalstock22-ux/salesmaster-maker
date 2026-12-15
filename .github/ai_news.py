# AI 국내·해외·기획 뉴스 제목을 구글 뉴스 RSS(한국어판)에서 모아 ai-news.json 으로 저장. AI 크레딧 안 씀.
import json, re, sys, time, urllib.parse, urllib.request, xml.etree.ElementTree as ET
from email.utils import parsedate_to_datetime

FEEDS = [
    ("국내", "(삼성 OR SK OR LG OR 네이버 OR 카카오 OR 정부) AI when:2d"),
    ("국내", "인공지능 일자리 when:3d"),
    ("해외", "(오픈AI OR 엔비디아 OR 구글 OR 앤트로픽 OR 마이크로소프트 OR 메타) AI when:2d"),
    ("해외", "AI 일자리 자동화 미국 when:3d"),
    ("심층", "(AI OR 인공지능) (심층 OR 기획 OR 분석 OR 해설 OR 전망 OR 리포트) when:7d"),
    ("심층", "(AI OR 인공지능) 일자리 (기획 OR 칼럼 OR 진단) when:7d"),
    ("심층", "AI 시대 (일자리 OR 직업 OR 소비) 변화 when:7d"),
]
DEEP_WORD = re.compile(r"기획|연재|칼럼|진단|해설|시론|사설|인사이트|포커스|리포트|①|②|③|시대|이유|\?|어디로")
JUNK = re.compile(r"주가|상승확률|특징주|출시|공급계약|MOU|협약|체결|수주")
AI_WORD = re.compile(r"AI|인공지능|에이아이|GPT|챗봇|로봇|자동화|LLM|생성형", re.I)

def feed(k, q):
    url = "https://news.google.com/rss/search?" + urllib.parse.urlencode({"q": q, "hl": "ko", "gl": "KR", "ceid": "KR:ko"})
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (news ticker)"})
    root = ET.fromstring(urllib.request.urlopen(req, timeout=20).read())
    out = []
    for it in root.iter("item"):
        t = (it.findtext("title") or "").strip()
        s = (it.findtext("source") or "").strip()
        if s and t.endswith(" - " + s):
            t = t[: -(len(s) + 3)]
        u = (it.findtext("link") or "").strip()
        try:
            d = int(parsedate_to_datetime(it.findtext("pubDate")).timestamp() * 1000)
        except Exception:
            d = 0
        if t and u.startswith("https://") and AI_WORD.search(t):
            out.append({"t": t, "s": s, "u": u, "d": d, "k": k})
    return out[:15]

def main(path):
    lists = []
    for k, q in FEEDS:
        try:
            lists.append(feed(k, q))
        except Exception as e:
            print("실패", q, e, file=sys.stderr)
            lists.append([])
        time.sleep(1)
    seen, all_ = set(), []
    for x in sorted((x for l in lists for x in l), key=lambda x: -x["d"]):
        key = re.sub(r"\s+", "", x["t"])[:24]
        if key not in seen:
            seen.add(key)
            all_.append(x)
    try:
        old = json.load(open(path, encoding="utf-8"))
    except Exception:
        old = {}
    groups = {}
    for k in ("심층", "해외", "국내"):
        g = [x for x in all_ if x["k"] == k]
        if k == "심층":  # 기획·분석 성격이 드러난 제목을 먼저, 모자라면 나머지로 채움
            good = lambda x: DEEP_WORD.search(x["t"]) and not JUNK.search(x["t"])
            g = [x for x in g if good(x)] + [x for x in g if not good(x) and not JUNK.search(x["t"])]
        g = g[:15]
        groups[k] = g or old.get("groups", {}).get(k, [])  # 비면 지난번 것을 그대로
    en, ko, deep = groups["해외"][:10], groups["국내"][:10], groups["심층"][:8]
    items = []
    for i in range(10):
        if i < len(en): items.append(en[i])
        if i < len(ko): items.append(ko[i])
        if i % 2 == 1 and (i - 1) // 2 < len(deep): items.append(deep[(i - 1) // 2])
    if not items:
        print("새 기사를 하나도 못 받아 지난 파일을 유지합니다", file=sys.stderr)
        return
    data = {"at": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "n": [len(l) for l in lists], "items": items, "groups": groups}
    json.dump(data, open(path, "w", encoding="utf-8"), ensure_ascii=False)
    print("저장", data["n"], len(items))

if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else "ai-news.json")
