"""별난 1등 글 만들기 (매주 화·목·일 자동 실행).  python3 -I outlier.py [YYYY-MM-DD] [--past 폴더] [--feed 파일]
최근 3일 동안 100번쯤 나왔고, 비슷한 덱까지 합쳐도 드문데, 1등을 자주 한 덱을 outlier.json의 per_post개 골라 도표로 만든다.
한 판의 운을 거르려고 그 앞 4일의 성적도 따로 보고, 두 기간 모두 잘한 덱만 남긴다.
--past는 blog-images 브랜치를 받은 폴더다. 지난 글의 outlier-<날짜>/games.json을 읽어 비슷한 덱을 쉰다.
오늘 날짜의 games.json이 이미 있으면 새로 고르지 않고 그 덱들을 그대로 쓴다.
오늘 글이 이미 있거나 조건에 맞는 덱이 모자라면 아무것도 만들지 않는다. out/outlier-<날짜>/post/ 에 이미지, games.json, email.html, send.json을 만든다.
"""
import argparse, datetime, glob, itertools, math, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from explorer import *

KST = datetime.timezone(datetime.timedelta(hours=9)); PREFIX = "롤체 별난 1등"
FEED = "https://gomulgames.blogspot.com/feeds/posts/default?alt=json&max-results=150"
COLORS = ["#8fc4ff", "#ff9f6b", "#c9b8ff", "#38cfd6", "#ff9ad0", "#b9d86a", "#ffc940"]
ap = argparse.ArgumentParser(); ap.add_argument("day", nargs="?"); ap.add_argument("--past", default=""); ap.add_argument("--feed"); opt = ap.parse_args()
day = datetime.date.fromisoformat(opt.day) if opt.day else datetime.datetime.now(KST).date()
label = f"{day.month}월 {day.day}일"; cfg = load(os.path.join(ROOT, "outlier.json")); out = os.path.join(ROOT, "out", f"outlier-{day}")
titles = [e["title"]["$t"].strip() for e in (load(opt.feed) if opt.feed else get(f"{FEED}&x={int(time.time())}"))["feed"].get("entry", [])]
if any(t.startswith(f"{PREFIX} {day.year}년 {label}:") for t in titles): print("오늘 글이 이미 있어서 만들지 않아요."); sys.exit()

gear = {}; trait = {}
def lookup():
    lk = get(LOOKUP); gear.update({i["apiName"]: i for i in lk["items"]}); trait.update({t["apiName"]: t for t in lk["traits"]})
    items.update({k: v for k, v in seed("artifacts.json").items() if k not in items})
emblem = lambda i: i in gear and gear[i]["name"].endswith(" 상징")
def low(w, n, z=1.64):
    """1등 비율의 보수적인 값 (윌슨 신뢰구간 아래쪽). 판이 적을수록 낮게 본다."""
    p = w / n; return (p + z * z / 2 / n - z * ((p * (1 - p) + z * z / 4 / n) / n) ** .5) / (1 + z * z / n)
def whole():
    """최근 3일 최종 보드 수. 같은 조회에 며칠 전 값이 올 때가 있어(2026-12-31 확인) 주소를 달리해 두 번 받고 큰 쪽을 쓴다."""
    return max(total(), total("days=3"), key=sum)
def units(g):
    """지난 글의 기물. 2026-12-31까지의 글은 형식이 다르다."""
    return set(g["units"]) if "units" in g else {x.rsplit("_", 2)[0] for x in g["unit_tier_numitems"]}
def exact(b, lv, days):
    """딱 이 기물들로 끝난 보드의 등수별 횟수, 기물별 평균 별 수, 가장 흔한 시너지"""
    p, star, syn = [0] * 8, {}, []
    for o in explore("exact_units_traits2", *("unit=" + u for u in sorted(b)), f"level={lv}", f"days={days}"):
        us, ts = o["units_traits"].split("|")[:2]; us = us.split("&")
        if norm(us) != b: continue
        p = add(p, o["placement_count"])
        if not star: star = {u: o.get(f"avg_unit_{i}_tier") or 0 for i, u in enumerate(us, 1)}; syn = ts.split("&")
    return p, star, syn

past = {os.path.basename(os.path.dirname(f)): load(f) for f in sorted(glob.glob(os.path.join(opt.past, "outlier-*", "games.json")))} if opt.past else {}
def choose():
    comps = get(API + "tft-comps-api/comps_data"); tft = comps["results"]["data"]["tft_set"]
    if tft != cfg["tft_set"]: sys.exit(f"세트가 바뀌었어요: {tft}. seed, outlier.json, LOOKUP을 새 세트로 바꿔야 해요.")
    age = time.time() - comps["updated"] / 1000
    if age > 36 * 3600: sys.exit(f"통계가 {age / 3600:.0f}시간 전 것이라 글을 만들지 않아요.")
    used = Counter()
    for x in explore("units_unique"):
        if x["units_unique"]: used[x["units_unique"].split("-")[0]] += sum(x["placement_count"])
    pool = [u for u in used if names.get(u, {}).get("icon")]
    # 기물·레벨마다 1등한 최종 보드 250종류씩. 드문 덱까지 모인다
    jobs = [("exact_units_traits2", f"unit={u}", f"level={lv}", "placement=1") for u in pool for lv in (8, 9)]; explore_all(jobs)
    wins = {}
    for j in jobs:
        rows = Counter()
        for o in explore(*j): rows[norm(o["units_traits"].split("|")[0].split("&"))] += sum(o["placement_count"])
        for b, n in rows.items(): k = (b, int(j[2][6:])); wins[k] = max(wins.get(k, 0), n)
    base = {lv: stat(total(f"level={lv}"))["win"] for lv in (8, 9)}; every = whole()[0]; cand = []
    for (b, lv), w in wins.items():
        if len(b) != lv or not cfg["min_boards"] * cfg["min_win"] <= w <= cfg["max_boards"]: continue
        family = sum(n for (o, _), n in wins.items() if len(o & b) >= lv - 2)  # 기물이 두 개 이하로 다른 덱까지 합친 1등 횟수
        if family <= cfg["max_family"] * every: cand.append((b, lv, family))
    print("1등 보드", len(wins), "드문 덱", len(cand))
    explore_all([("exact_units_traits2", *("unit=" + u for u in sorted(b)), f"level={lv}", f"days={d}") for b, lv, _ in cand for d in (3, 7)])
    good = []
    for b, lv, family in cand:
        now, star, syn = exact(b, lv, 3); before = [max(x, 0) for x in add(exact(b, lv, 7)[0], now, -1)]; n, m = sum(now), sum(before)
        if not cfg["min_boards"] <= n <= cfg["max_boards"] or m < cfg["min_before"]: continue
        sure = low(now[0] + before[0], n + m)
        if min(now[0] / n, before[0] / m) < cfg["min_win"] or sure < cfg["min_lift"] * base[lv]: continue
        # 8레벨은 원래 1등이 적으니 레벨 평균으로 보정하고, 덜 알려진 덱을 앞에 둔다
        good.append((sure * (base[9] / base[lv]) ** .5 - .03 * math.log(family), {"units": sorted(b), "level": lv, "now": now, "before": before, "stars": star, "traits": syn, "family": family}))
    # 3성으로 키우는 기물 셋이 이미 흔하면 유명한 덱의 변형이다 (예: 카이사·드레이븐·브라움)
    def trios(g): return list(itertools.combinations([u for u in g["units"] if g["stars"].get(u, 0) >= 2.5], 3))
    explore_all([("total", *("unit=" + u for u in t)) for t in {t for _, g in good for t in trios(g)}])
    good = [x for x in good if all(sum(total(*("unit=" + u for u in t))) <= cfg["max_core"] * sum(whole()) for t in trios(x[1]))]
    good.sort(key=lambda x: -x[0]); print("조건에 맞는 덱", len(good)); old = [units(g) for k in sorted(past) for g in past[k]]
    for rest in range(cfg["rest"], -1, -cfg["per_post"]):  # 새 덱이 모자라면 오래된 글부터 다시 다룰 수 있게 한다
        picks = []
        for _, g in good:
            if all(len(set(g["units"]) & o) < cfg["same"] for o in (old[-rest:] if rest else []) + [set(p["units"]) for p in picks]): picks.append(g)
            if len(picks) == cfg["per_post"]: print("쉬는 덱", rest); return picks
    print(f"::warning::조건에 맞는 덱이 {len(picks)}개뿐이라 오늘 글을 만들지 않아요."); sys.exit()
def dress(g):
    """기물별 아이템과 제목. 아이템은 7일 치에서 가장 많이 쓴 3개 조합이다."""
    f = ["unit=" + u for u in g["units"]] + [f"level={g['level']}", "days=7"]; best, full, seen = {}, Counter(), sum(total(*f))
    for x in explore("unit_builds", *f):
        if not x["unit_builds"] or "&" not in x["unit_builds"]: continue
        u, i = x["unit_builds"].split("&"); i = i.split("|"); n = sum(x["placement_count"])
        if u not in g["units"] or len(i) != 3: continue
        full[u] += n
        if all(k in items or emblem(k) for k in i) and n > best.get(u, (0,))[0]: best[u] = (n, i)
    hold = [u for u, n in full.most_common() if u in best and n >= .4 * seen][:4]
    if len(hold) < 2: hold = [u for u, _ in full.most_common() if u in best][:2]
    every = sum(total("days=7")); used = {u: sum(total("unit=" + u, "days=7")) for u in hold}
    lift = lambda p: sum(total(f"unit={p[0]}", f"unit={p[1]}", "days=7")) * every / used[p[0]] / used[p[1]]
    odd = min(itertools.combinations(hold, 2), key=lift)  # 평소에 함께 잘 안 쓰는 두 기물을 제목으로
    return {**g, "title": f"{short(odd[0])} {short(odd[1])}", "builds": {u: best[u][1] for u in hold}}
lookup(); games = past.get(f"outlier-{day}")
if not games: games = [dress(g) for g in choose()]
for k, g in enumerate(games): g.setdefault("color", COLORS[(day.toordinal() * cfg["per_post"] + k) % len(COLORS)])

pg = Page(out); every = f"{sum(whole()) // 10000:,}만"; cards, body, imgs = [], [], []; pct = lambda x: f"{x * 100:.0f}%"
def item(i):
    if emblem(i):
        n = gear[i]["name"].removesuffix(" 상징"); return pg.emblem(i, gear[i]["name"]) or f'<span class="badge">{E_(n)}<small>상징</small></span>'
    return f'<img data-i="{pg.icon(i)}" alt="{E_(items[i]["name"])}">'
for k, g in enumerate(games, 1):
    star = {u: 3 if g["stars"].get(u, 0) >= 2.5 else 2 if g["stars"].get(u, 0) >= 1.5 else 1 for u in g["units"]}; a, b = stat(g["now"]), stat(g["before"])
    us = sorted(g["units"], key=lambda u: (u not in g["builds"], -star[u], names[u]["cost"])); syn = []; avg = stat(total(f"level={g['level']}"))["win"]
    for t in g["traits"]:
        x, lv = t.rsplit("_", 1)
        if x in trait and "Trait" not in x and (c := trait[x]["effects"][int(lv) - 1]["minUnits"]) > 1: syn.append((c, trait[x]["name"]))
    syn.sort(key=lambda x: -x[0]); print(g["title"], f"{g['level']}레벨", a, b, "가족", g["family"], [name(u) + str(star[u]) for u in us], syn)
    heroes = "".join(f'<div class="hero"><img data-i="{pg.icon(u)}" alt=""><div><p><strong>{E_(name(u))}</strong> {star[u]}성</p><div class="items">{"".join(item(i) for i in g["builds"][u])}</div></div></div>' for u in us if u in g["builds"])
    cards.append(f'''<article class="out" style="--deck:{g["color"]}"><header><h2>{E_(g["title"])}</h2><p>{g["level"]}레벨 완성 덱<time>{day:%Y.%m.%d} 기준</time></p></header>
<div class="rare"><p>1등 비율<strong>{pct(a["win"])}</strong><small>{g["level"]}레벨 평균 {pct(avg)}</small></p><p>평균 등수<strong>{a["avg"]:.1f}등</strong><small>4등 안 {pct(a["top4"])}</small></p><p>나온 횟수<strong>{a["n"]:,}번</strong><small>최근 3일</small></p></div>
<div class="board"><p>최종 보드</p><ul>{"".join(pg.unit(u, star[u] == 3) for u in us)}</ul></div><div class="heroes">{heroes}</div>
<div class="syn"><p>시너지</p><div>{"".join(f"<span><b>{c}</b> {E_(t)}</span>" for c, t in syn)}</div></div></article>''')
    im, pic = picture(k, f"{g['title']} 최종 보드"); imgs += im; t3 = [name(u) for u in us if star[u] == 3]
    body += [f"<h2>{E_(g['title'])}</h2>", pic, f"<p>최근 3일 동안 {a['n']:,}번 나와 {g['now'][0]:,}번 1등을 했습니다(1등 비율 {pct(a['win'])}, 4등 안 {pct(a['top4'])}). 그 앞 4일에도 {b['n']:,}번 가운데 {pct(b['win'])}가 1등이었습니다."
             + (f" 3성은 {', '.join(t3)}입니다." if t3 else " 3성 없이 완성하는 덱입니다.") + "</p>"]
pg.write(PREFIX, cards); subprocess.run(["node", os.path.join(ROOT, "shots.js"), out], check=True)
body.insert(0, f"<p>최근 3일 최종 보드 {every} 개에서 100번 안팎으로만 나왔는데 1등을 자주 한 덱 {len(games)}개를 골랐습니다. 아직 쓰는 사람이 적은 강한 덱입니다.</p>")
body.append("<h2>고른 방법</h2><ul>" + "".join(f"<li>{x}</li>" for x in [
    f"최근 3일에 {cfg['min_boards']}~{cfg['max_boards']}번 나온 덱만 봤습니다. 기물이 한두 개 다른 비슷한 덱까지 합쳐도 드문 덱입니다.",
    "한 판의 운으로 이긴 덱을 빼려고, 최근 3일과 그 앞 4일에 모두 1등을 자주 한 덱만 남겼습니다.",
    "횟수는 도표의 기물로 끝난 보드를 센 값입니다. 완성한 판만 세므로, 도중에 완성하지 못하고 진 판은 들어 있지 않습니다.",
    "아이템은 최근 7일 동안 가장 많이 쓴 조합입니다. ★★★은 3성, 테두리 색은 기물 코스트입니다."]) + "</ul>")
body.append(credit(label))
open(os.path.join(out, "post", "email.html"), "w", encoding="utf-8").write("\n".join(body))
save(os.path.join(out, "post", "games.json"), games)
save(os.path.join(out, "post", "send.json"), {"subject": f"{PREFIX} {day.year}년 {label}: {games[0]['title']} 외 {len(games) - 1}개", "images": imgs})
print("완료", out)
