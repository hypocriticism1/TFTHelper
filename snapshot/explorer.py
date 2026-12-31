"""emblem.py와 prism.py가 함께 쓰는 부품: MetaTFT 전적 탐색기 조회, 아이콘, 도표 페이지. 토요일 글(daily.py, build.py)은 쓰지 않는다."""
import base64, html, io, json, os, re, time, urllib.error, urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

ROOT = os.path.dirname(os.path.abspath(__file__))
API = "https://api-hc.metatft.com/"
LOOKUP = "https://data.metatft.com/lookups/TFTSet19_latest_ko_kr.json"
QUERY = "formatnoarray=true&compact=true&queue=1100&patch=current&days=3&rank=CHALLENGER,DIAMOND,EMERALD,GRANDMASTER,MASTER,PLATINUM&permit_filter_adjustment=true"
EMBLEM = "https://ap.tft.tools/img/items_s14/{}.png"  # 상징 아이콘 (신동은 TFT_Emblem_CHANGEME)
SHORT = {"트위스티드 페이트": "트페", "레나타 글라스크": "레나타", "미스 포츈": "미포", "문도 박사": "문도", "모데카이저": "모데", "블라디미르": "블라디",
         "그레이브즈": "그브", "카타리나": "카타", "트리스타나": "트리", "누누와 윌럼프": "누누", "내셔 남작": "남작", "아펠리오스": "아펠", "이즈리얼": "이즈"}
CELL = ' style="padding:6px 10px"'  # 블로그 테마가 cellpadding을 무시한다
UP = '<p style="text-align:right"><a href="#top" style="display:inline-block;padding:8px 14px;border:1px solid #bbb;border-radius:8px;text-decoration:none">▲ 맨 위로</a></p>'
E_ = html.escape

def load(p): return json.load(open(p, encoding="utf-8"))
def save(p, d): json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
def raw(url):
    for i in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=90).read()
        except OSError as e:
            if i == 3 or isinstance(e, urllib.error.HTTPError) and e.code in (400, 404): raise
            print("재시도", url, e); time.sleep(3 * 2 ** i)
def get(url): return json.loads(raw(url))

seed = lambda f: load(os.path.join(ROOT, "seed", f))
names = {u["apiName"]: u for u in seed("units.json")}; items = seed("items.json")
name = lambda u: names[u]["name"]
short = lambda u: SHORT.get(name(u), name(u))

_cache = {}
def explore(endpoint, *filters):
    """전적 탐색기 조회. filters 예: "unit=DA_Ziggs19", "item=…", "trait=…", "level=9". 같은 조회는 한 번만 받는다."""
    k = (endpoint, *filters)
    if k not in _cache:
        query = QUERY  # 티어나 기간을 직접 주면 기본값을 뺀다
        for part in ("rank", "days"):
            if any(f.startswith(part + "=") for f in filters): query = re.sub(part + r"=[A-Z0-9,]+&", "", query)
        _cache[k] = get(f"{API}tft-explorer-api/{endpoint}?{query}" + "".join("&" + f for f in filters))
    return _cache[k]["data"]
def explore_all(jobs):
    with ThreadPoolExecutor(4) as p: list(p.map(lambda j: explore(*j), jobs))
def patch():
    explore("total"); p = _cache[("total",)]["resolved_patch"]; return p["patch"] + p["b_patch_version"]

def stat(p):
    """placement_count(1~8등 횟수) → 판 수, 평균 등수, 1등과 4등 안 비율"""
    n = sum(p)
    return {"n": n, "avg": sum((i + 1) * c for i, c in enumerate(p)) / n, "win": p[0] / n, "top4": sum(p[:4]) / n} if n else {"n": 0, "avg": None, "win": 0, "top4": 0}
def add(a, b, sign=1): return [x + sign * y for x, y in zip(a, b)]
def total(*f): return explore("total", *f)[0]["placement_count"]
def norm(us):
    """소환수·훈련 봇을 빼고, 변신한 세라핀은 세라핀으로 센다."""
    us = {"DA_Seraphine19_Indie" if re.match(r"DA_Seraphine(RisingStar|Superstar)19", u) else u for u in us}
    return frozenset(u for u in us if names.get(u, {}).get("icon"))
def boards(*f):
    """최종 보드별 횟수"""
    c = Counter()
    for o in explore("exact_units_traits2", *f): c[norm(o["units_traits"].split("|")[0].split("&"))] += sum(o["placement_count"])
    return c
def builds(rows):
    """기물별로 가장 많이 쓴 아이템 3개 (상징처럼 아이콘이 없는 아이템이 든 조합은 뺀다)"""
    best = {}
    for x in rows:
        if not x["unit_builds"]: continue
        u, i = x["unit_builds"].split("&"); i = i.split("|"); n = sum(x["placement_count"])
        if len(i) == 3 and all(k in items for k in i) and n > best.get(u, (0,))[0]: best[u] = (n, i)
    return {u: i for u, (_, i) in best.items()}

class Page:
    """덱 카드를 모아 out/index.html을 만든다. 이미지는 shots.js가 카드마다 두 장씩 찍는다."""
    def __init__(self, out):
        self.out, self.used = out, {}
        for d in ("img", "post"): os.makedirs(os.path.join(out, d), exist_ok=True)
        for f in os.listdir(os.path.join(out, "post")): os.remove(os.path.join(out, "post", f))
    def icon(self, api):
        k = api.lower(); p = os.path.join(self.out, "img", k + ".webp"); unit = api in names
        if not os.path.exists(p):
            size = 240 if unit else 96
            Image.open(io.BytesIO(raw((names if unit else items)[api]["icon"]))).convert("RGB").resize((size, size), Image.LANCZOS).save(p, "WEBP", quality=88)
        self.used[k] = "data:image/webp;base64," + base64.b64encode(open(p, "rb").read()).decode()
        return k
    def emblem(self, api, alt):
        """상징 아이콘 <img>. 그림을 받지 못하면 빈 문자열을 주고, 부르는 쪽이 글자로 대신 그린다."""
        k = api.lower(); p = os.path.join(self.out, "img", k + ".webp")
        try:
            if not os.path.exists(p): Image.open(io.BytesIO(raw(EMBLEM.format(api)))).convert("RGB").resize((192, 192), Image.LANCZOS).save(p, "WEBP", quality=88)
        except OSError as e: print("상징 아이콘을 받지 못했어요:", api, e); return ""
        self.used[k] = "data:image/webp;base64," + base64.b64encode(open(p, "rb").read()).decode()
        return f'<img class="emblem" data-i="{k}" alt="{E_(alt)}">'
    def hero(self, role, u, build):
        its = "".join(f'<img data-i="{self.icon(i)}" alt="{E_(items[i]["name"])}">' for i in build)
        return f'<div class="hero"><img data-i="{self.icon(u)}" alt=""><div><p>{role} <strong>{E_(name(u))}</strong></p><div class="items">{its}</div></div></div>'
    def unit(self, u, three=False, label=True, new=False):
        return f'<li class="c{names[u]["cost"]}{" new" if new else ""}"><img data-i="{self.icon(u)}" alt="{E_(name(u))}">{"<b>★★★</b>" if three else ""}{f"<span>{E_(short(u))}</span>" if label else ""}</li>'
    def write(self, title, cards):
        page = open(os.path.join(ROOT, "template.html"), encoding="utf-8").read()
        page = page.replace("</head>", "<style>" + open(os.path.join(ROOT, "cards.css"), encoding="utf-8").read() + "</style></head>", 1)
        for k, v in {"title": E_(title), "meta": "", "nav": "", "note": "", "icons": json.dumps(self.used), "cards": "\n".join(cards)}.items(): page = page.replace("{{%s}}" % k, v)
        open(os.path.join(self.out, "index.html"), "w", encoding="utf-8").write(page)

def bar(cls, label, share): return f'<div class="bar {cls}"><span>{label}</span><i><em style="width:{share * 100:.1f}%"></em></i><strong>{share * 100:.0f}%</strong></div>'
def cond(title, xs): return f'<div class="cond"><p>{title}</p><ol>{"".join(f"<li>{E_(x)}</li>" for x in xs)}</ol></div>'
def picture(i, alt):
    """shots.js가 찍은 i번째 카드 (휴대폰용, PC용)"""
    a, b = f"{i:02d}.jpg", f"{i:02d}-wide.jpg"
    return [a, b], f'<p><picture><source media="(min-width: 800px)" srcset="{b}" /><img src="{a}" alt="{E_(alt)}" style="width:100%;height:auto" /></picture></p>'
def table(head, rows): return f'<table border="1" style="border-collapse:collapse;width:100%"><tr>{"".join(f"<th{CELL}>{h}</th>" for h in head)}</tr>' + "".join("<tr>" + "".join(f"<td{CELL}>{E_(str(v))}</td>" for v in r) + "</tr>" for r in rows) + "</table>"
def credit(label): return f'<p>통계 출처: <a href="https://www.metatft.com">MetaTFT</a> ({patch()} 패치, 플래티넘 이상, {label} 기준 최근 3일). 이 글은 자동으로 만들어졌습니다. Riot Games는 이 글을 보증하거나 후원하지 않습니다.</p><p>#end</p>'
