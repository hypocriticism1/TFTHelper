"""기물 꿀조합 글 만들기 (매주 일요일 저녁 자동 실행).  python3 -I combo.py [YYYY-MM-DD] [--past 폴더] [--feed 파일]
기물마다 "상징 하나" 또는 "아이템 세 개 조합"을 낀 판과, 같은 기물에 아이템 세 개를 낀 모든 판의 평균 등수를 비교해, 가장 많이 좋아지는 조합을
combo.json의 per_post개 고르고, 그 조합을 낀 판의 성적이 가장 좋은 덱을 붙인다.
--past는 blog-images 브랜치를 받은 폴더다. 지난 글의 combo-<날짜>/picks.json을 읽어 최근에 다룬 기물을 쉰다.
오늘 글이 이미 있거나 조건에 맞는 조합이 없으면 아무것도 만들지 않는다. out/combo-<날짜>/post/ 에 이미지, picks.json, email.html, send.json을 만든다.
증강은 기물별 통계를 받을 수 없어서 다루지 않는다.
"""
import argparse, datetime, glob, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from explorer import *

KST = datetime.timezone(datetime.timedelta(hours=9)); PREFIX = "롤체 기물 꿀조합"
FEED = "https://gomulgames.blogspot.com/feeds/posts/default?alt=json&max-results=150"
COLORS = ["#38cfd6", "#ffc940", "#c9b8ff", "#8fdc9a", "#ff9ad0", "#ff9f6b", "#8fc4ff", "#b9d86a"]
ap = argparse.ArgumentParser(); ap.add_argument("day", nargs="?"); ap.add_argument("--past", default=""); ap.add_argument("--feed"); opt = ap.parse_args()
day = datetime.date.fromisoformat(opt.day) if opt.day else datetime.datetime.now(KST).date()
label = f"{day.month}월 {day.day}일"; cfg = load(os.path.join(ROOT, "combo.json")); out = os.path.join(ROOT, "out", f"combo-{day}")
titles = [" ".join(e["title"]["$t"].split()) for e in (load(opt.feed) if opt.feed else get(f"{FEED}&x={int(time.time())}"))["feed"].get("entry", [])]
if any(t.startswith(f"{PREFIX} {day.year}년 {label}:") for t in titles): print("오늘 글이 이미 있어서 만들지 않아요."); sys.exit()
past = [load(f) for f in sorted(glob.glob(os.path.join(opt.past, "combo-*", "picks.json")))] if opt.past else []
resting = {p["unit"] for g in past[-cfg["rest"]:] for p in g} if cfg["rest"] else set()

comps = get(API + "tft-comps-api/comps_data"); res = comps["results"]["data"]
if res["tft_set"] != cfg["tft_set"]: sys.exit(f"세트가 바뀌었어요: {res['tft_set']}. seed, combo.json, LOOKUP을 새 세트로 바꿔야 해요.")
age = time.time() - comps["updated"] / 1000
if age > 36 * 3600: sys.exit(f"통계가 {age / 3600:.0f}시간 전 것이라 글을 만들지 않아요.")
lk = get(LOOKUP); units = {u["apiName"]: u for u in lk["units"]}; trait = {t["apiName"]: t["name"] for t in lk["traits"]}
gear = {i["apiName"]: i for i in lk["items"]}; emblems = {k: i["name"].removesuffix(" 상징") for k, i in gear.items() if i["name"].endswith(" 상징")}
items.update({k: v for k, v in seed("artifacts.json").items() if k not in items})
role = lambda u: units.get(u, {}).get("role") or ""
preset = load(os.path.join(ROOT, "presets.json"))["names"]; unlock = load(os.path.join(ROOT, "emblem.json"))["unlock"]
used = Counter()
for x in explore("units_unique"):
    if x["units_unique"]: used[x["units_unique"].split("-")[0]] += sum(x["placement_count"])

# 덱 후보: emblem.py와 같은 방법으로 덱을 나누고 이름을 붙인다
decks = []
for c in sorted(res["cluster_details"].values(), key=lambda c: -c["overall"]["count"]):
    if c["overall"]["count"] < cfg["min_deck"]: continue
    n = {}
    for b in c["builds"]:
        if b.get("num_items") == 3 and names.get(b["unit"], {}).get("icon"): n[b["unit"]] = n.get(b["unit"], 0) + b["count"]
    top = sorted(n, key=lambda u: -n[u]); us = [u for u in c["units_string"].split(", ") if names.get(u, {}).get("icon")]
    carry = next((u for u in top if "Tank" not in role(u)), None); tank = next((u for u in top if "Tank" in role(u)), None)
    if not carry or not tank: continue
    core = tuple(sorted({carry, tank, *sorted((u for u in us if u not in (carry, tank)), key=lambda u: used.get(u, 0))[:2]}))
    if any(d["core"] == core for d in decks): continue
    tr = next((trait.get(x["name"]) for x in c["name"] if x["type"] == "trait"), None)
    decks.append({"core": core, "units": us, "carry": carry, "tank": tank, "name": preset.get(carry) or " ".join(x for x in (tr, name(carry)) if x)})

def spread(p):
    """등수의 표준편차. 판이 적은 조합을 깎을 때 쓴다."""
    s = stat(p); return (sum((i + 1 - s["avg"]) ** 2 * c for i, c in enumerate(p)) / s["n"]) ** .5
def mine(u, rows):
    """조회 결과에서 기물 u의 (아이템 목록, 등수별 횟수)"""
    for x in rows:
        if x["unit_builds"] and "&" in x["unit_builds"]:
            v, i = x["unit_builds"].split("&")
            if v == u: yield [k for k in i.split("|") if k], x["placement_count"]
def combos(u, rows):
    """기물 u의 조합별 등수. 상징은 그 상징이 든 세 개 빌드를 합치고, 아이템은 상징 없는 세 개 조합만 센다.
    ("base", None)은 아이템 세 개를 낀 모든 판이다. 아이템이 적은 판은 일찍 끝난 판이 많아서, 모든 판과 비교하면 어떤 세 개 조합이든 좋아 보인다."""
    got = {}
    for its, p in mine(u, rows):
        if len(its) != 3: continue
        got[("base", None)] = add(got.get(("base", None), [0] * 8), p)
        for e in set(its) & emblems.keys(): got[("emblem", e)] = add(got.get(("emblem", e), [0] * 8), p)
        if all(k in items for k in its): k = ("build", tuple(sorted(its))); got[k] = add(got.get(k, [0] * 8), p)
    return got
def combo_name(kind, key):
    if kind == "emblem": return f"{emblems[key]} 상징"
    c = Counter(items[k]["name"] for k in key)
    return " · ".join(f"{n} {k}개" if k > 1 else n for n, k in sorted(c.items(), key=lambda x: -x[1]))
has = lambda kind, key, its: key in its if kind == "emblem" else tuple(sorted(its)) == key
def josa(word, a, b):
    """받침이 있으면 a(을·이·이고), 없으면 b(를·가·고). 숫자로 끝나면 읽는 소리로 본다."""
    c = word.rstrip()[-1:]
    if "가" <= c <= "힣": return word + (a if (ord(c) - 0xAC00) % 28 else b)
    return word + (a if c in "013678" else b)

pool = [u for u, n in used.items() if n >= cfg["min_unit"] and names.get(u, {}).get("icon")]
explore_all([(e, "unit=" + u) for u in pool for e in ("unit_builds", "total")])
cand = []
for u in pool:
    got = combos(u, explore("unit_builds", "unit=" + u)); base = stat(got.pop(("base", None), [0] * 8))
    if not base["n"]: continue
    for (kind, key), p in got.items():
        s = stat(p)
        if s["n"] < cfg["min_" + kind] or s["n"] / base["n"] < cfg["min_share"]: continue
        gain = base["avg"] - s["avg"]; sure = gain - 1.64 * spread(p) / s["n"] ** .5
        if sure >= cfg["min_gain"]: cand.append({"unit": u, "kind": kind, "key": key, "s": s, "base": base, "gain": gain, "sure": sure})
cand.sort(key=lambda x: -x["sure"]); print("후보", len(cand), "쉬는 기물", sorted(name(u) for u in resting))
# 앞쪽 후보가 들어가는 덱의 조회를 미리 한꺼번에 받는다
explore_all([(e, *("unit=" + u for u in sorted({*d["core"], x["unit"]}))) for x in cand[:3 * cfg["per_post"]] for d in decks if x["unit"] in d["units"] for e in ("unit_builds", "total")])

def deck_for(x):
    """조합을 낀 판의 평균 등수가 가장 좋은 덱. 덱마다 핵심 기물과 그 기물로 거른다."""
    best = None
    for d in decks:
        if x["unit"] not in d["units"]: continue
        f = tuple("unit=" + u for u in sorted({*d["core"], x["unit"]})); p = [0] * 8; rows = explore("unit_builds", *f)
        for its, q in mine(x["unit"], rows):
            if len(its) == 3 and has(x["kind"], x["key"], its): p = add(p, q)
        s = stat(p)
        if s["n"] >= cfg["min_in_deck"] and (not best or s["avg"] < best["s"]["avg"]): best = {**d, "filter": f, "s": s, "all": stat(total(*f)), "rows": rows}
    return best

picks = []
for pass_ in (True, False):  # 먼저 최근에 다룬 기물을 쉬고, 모자라면 쉬지 않는다
    for x in cand:
        if len(picks) == cfg["per_post"]: break
        if pass_ and x["unit"] in resting or any(p["unit"] == x["unit"] for p in picks): continue
        if (d := deck_for(x)): picks.append({**x, "deck": d})
    # 상징과 아이템이 한 글에 모두 있게, 한쪽뿐이면 마지막 것을 다른 쪽의 가장 좋은 조합으로 바꾼다
    if len(picks) == cfg["per_post"] and len({p["kind"] for p in picks}) == 1:
        for x in cand:
            if x["kind"] != picks[0]["kind"] and all(p["unit"] != x["unit"] for p in picks[:-1]) and (not pass_ or x["unit"] not in resting) and (d := deck_for(x)):
                picks[-1] = {**x, "deck": d}; break
    if len(picks) == cfg["per_post"]: break
if not picks: sys.exit("기준을 넘는 조합이 없어서 글을 만들지 않아요.")
for p in picks: print(name(p["unit"]), combo_name(p["kind"], p["key"]), p["s"], p["base"], round(p["gain"], 2), p["deck"]["name"], p["deck"]["s"], p["deck"]["all"])

pg = Page(out); cards, body, imgs = [], [], []; pct = lambda v: f"{v * 100:.0f}%"
for k, p in enumerate(picks, 1):
    u, d, cn = p["unit"], p["deck"], combo_name(p["kind"], p["key"]); title = f"{name(u)} + {cn}"
    it = builds(d["rows"]); other = d["carry"] if u != d["carry"] else d["tank"]
    if p["kind"] == "build": own = list(p["key"])
    else:  # 그 덱에서 이 상징을 낀 빌드 중 가장 많이 쓴 것
        c = Counter()
        for its, q in mine(u, d["rows"]):
            if p["key"] in its and all(i in items or i in emblems for i in its): c[tuple(its)] += sum(q)
        own = list(max(c, key=lambda b: c[b])) if c else [p["key"]]
    # 그 덱에서 조합을 낀 판에 가장 많이 나온 9레벨(모자라면 8레벨) 보드
    board = None
    for lv in (9, 8):
        c = {b: n for b, n in boards(*d["filter"], *((f"item={p['key']}",) if p["kind"] == "emblem" else ()), f"level={lv}").items() if len(b) == lv and u in b}
        if c and max(c.values()) >= 20: board = max(c, key=lambda b: c[b]); break
    wear = pg.emblem(p["key"], cn) if p["kind"] == "emblem" else ""
    icon = lambda i: (pg.emblem(i, f"{emblems[i]} 상징") or f'<span class="badge">{E_(emblems[i])}<small>상징</small></span>') if i in emblems else f'<img data-i="{pg.icon(i)}" alt="{E_(items[i]["name"])}">'
    heroes = f'<div class="hero"><img data-i="{pg.icon(u)}" alt=""><div><p>조합 <strong>{E_(name(u))}</strong></p><div class="items">{"".join(icon(i) for i in own)}</div></div></div>' + (pg.hero("덱 캐리" if other == d["carry"] else "메인 탱커", other, it[other]) if other in it else "")
    notes = [f"이 덱에서 {name(u)}에게 {josa(cn, '을', '를')} 낀 판은 {d['s']['n']:,}판, 평균 {d['s']['avg']:.2f}등입니다. 덱 전체 평균은 {d['all']['avg']:.2f}등입니다."]
    if p["kind"] == "emblem":
        made = [(gear.get(c) or items[c])["name"] for c in gear[p["key"]].get("composition") or []]
        notes.append(f"{cn} 조합: {' + '.join(made)}" if made else f"{josa(cn, '은', '는')} 조합식이 없어서 증강이나 보상으로만 얻을 수 있음")
    for v in sorted(board or [], key=lambda v: names[v]["cost"]):
        x = unlock.get(v) or (units.get(v, {}).get("unlock") or {}).get("manual_conditions")
        if x: notes.append(f"{name(v)} 해금: {x.replace(' / ', ' 또는 ')}")
    board_html = f'<div class="board"><p>{E_(d["name"])}에서 이 조합을 쓴 판에 가장 많이 나온 {len(board)}레벨 보드</p><ul>{"".join(pg.unit(v) for v in sorted(board, key=lambda v: (v != u, names[v]["cost"], v)))}</ul></div>' if board else ""
    cards.append(f'''<article class="duo" style="--deck:{COLORS[(day.toordinal() + k) % len(COLORS)]}"><header><h2>{E_(title)}</h2><p>넣기 좋은 덱: {E_(d["name"])}<time>{day:%Y.%m.%d} 기준</time></p></header>
<div class="rare"><p>평균 등수<strong>{p["s"]["avg"]:.2f}등</strong><small>3개 낀 {E_(short(u))} {p["base"]["avg"]:.2f}등</small></p><p>4등 안<strong>{pct(p["s"]["top4"])}</strong><small>3개 낀 {E_(short(u))} {pct(p["base"]["top4"])}</small></p><p>조합을 쓴 판<strong>{p["s"]["n"]:,}</strong><small>3개 낀 판의 {pct(p["s"]["n"] / p["base"]["n"])}</small></p></div>
<div class="emb"><div class="chip"><b>{p["gain"]:.2f}</b><small>등 좋아짐</small></div><div class="bars"><p>아이템 3개를 낀 {E_(short(u))}의 1등 확률</p>{bar("on", "조합", p["s"]["win"])}{bar("off", "보통", p["base"]["win"])}</div><div class="wear">{wear}</div></div>
<div class="heroes">{heroes}</div>{board_html}{cond("알아 둘 점", notes)}</article>''')
    im, pic = picture(k, f"{title} 조합과 {d['name']} 보드"); imgs += im
    body += [f"<h2>{k}. {E_(title)}</h2>", pic,
             f"<p>{E_(name(u))}에게 {E_(josa(cn, '을', '를'))} 낀 판은 평균 {p['s']['avg']:.2f}등으로, 아이템 세 개를 낀 {E_(name(u))}의 평균 {p['base']['avg']:.2f}등보다 {p['gain']:.2f}등 좋았습니다({p['s']['n']:,}판). "
             f"넣기 좋은 덱은 <b>{E_(d['name'])}</b>{josa(d['name'], '이고', '고')[len(d['name']):]}, 이 덱에서는 {d['s']['n']:,}판 평균 {d['s']['avg']:.2f}등이었습니다.</p>"]
pg.write(PREFIX, cards); subprocess.run(["node", os.path.join(ROOT, "shots.js"), out], check=True)
first = picks[0]
body.insert(0, f"<p>이번 주 {patch()} 패치에서 같은 기물의 보통 빌드보다 등수가 가장 많이 좋아진 조합은 <b>{E_(name(first['unit']))} + {E_(combo_name(first['kind'], first['key']))}</b>입니다. "
               "같은 기물에 아이템 세 개를 낀 판 가운데, 어떤 상징이나 아이템 조합일 때 성적이 크게 오르는지와, 그 조합을 넣기 좋은 덱을 골랐습니다.</p>")
others = [[name(x["unit"]), combo_name(x["kind"], x["key"]), f"{x['s']['n']:,}", f"{x['s']['avg']:.2f}", f"{x['base']['avg']:.2f}"]
          for x in cand if all(x["unit"] != p["unit"] or x["key"] != p["key"] for p in picks)][:8]
if others: body += ["<h2>다른 꿀조합</h2><p>같은 기물의 보통 빌드보다 등수가 많이 좋아진 다른 조합입니다.</p>", table(["기물", "조합", "판 수", "조합 평균", "보통 빌드 평균"], others)]
body.append("<h2>표 보는 법</h2><ul>" + "".join(f"<li>{x}</li>" for x in [
    "같은 기물에 아이템 세 개를 낀 판만 모아, 그 조합을 낀 판과 평균 등수를 비교했습니다. 아이템이 적은 판은 일찍 끝난 판이 많아서 뺐습니다. 판이 적은 조합은 그만큼 깎아서 순서를 정했습니다.",
    "상징은 증강이나 보상으로 얻는 경우가 많아 잘 풀린 판에 더 자주 나옵니다. 차이가 모두 조합 덕분이라고 볼 수는 없습니다.",
    "넣기 좋은 덱은 그 기물이 들어가는 덱 가운데, 이 조합을 낀 판의 평균 등수가 가장 좋은 덱입니다.",
    "증강은 기물별 통계를 받을 수 없어서 넣지 않았습니다. 테두리 색은 기물 코스트입니다."]) + "</ul>")
body.append(credit(label))
open(os.path.join(out, "post", "email.html"), "w", encoding="utf-8").write("\n".join(body))
save(os.path.join(out, "post", "picks.json"), [{"unit": p["unit"], "kind": p["kind"], "key": p["key"] if p["kind"] == "emblem" else list(p["key"])} for p in picks])
save(os.path.join(out, "post", "send.json"), {"subject": f"{PREFIX} {day.year}년 {label}: {name(first['unit'])} + {combo_name(first['kind'], first['key'])} 외 {len(picks) - 1}개", "images": imgs})
print("완료", out)
