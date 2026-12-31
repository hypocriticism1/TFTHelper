"""상징 덱 글 만들기 (매주 월·수·금 자동 실행).  python3 -I emblem.py [YYYY-MM-DD] [--emblem 안무가] [--feed 파일]
기본은 한국 시간 오늘, 통계가 고른 상징, 실제 블로그의 글 목록이다. --feed는 시험용으로 글 목록을 파일에서 읽는다.
상징마다 "같은 덱, 같은 레벨에서 상징이 있을 때 등수가 얼마나 좋아지나"를 8·9레벨에서 재고, 가장 많이 오르는 상징 하나를 고른다.
최근 글에서 다룬 상징은 블로그 제목을 보고 쉰다. 오늘 글이 이미 있으면 아무것도 만들지 않는다.
out/emblem-<날짜>/post/ 에 이미지, email.html, send.json을 만든다. 실패하면 0이 아닌 코드로 끝난다.
"""
import argparse, datetime, os, re, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from explorer import *

KST = datetime.timezone(datetime.timedelta(hours=9)); PREFIX = "롤체 상징 덱"
COLORS = ["#ff9ad0", "#ffc940", "#38cfd6", "#8fdc9a", "#c9b8ff", "#ff9f6b", "#8fc4ff", "#b9d86a"]
FEED = "https://gomulgames.blogspot.com/feeds/posts/default?alt=json&max-results=150"
ap = argparse.ArgumentParser(); ap.add_argument("day", nargs="?"); ap.add_argument("--emblem", default=""); ap.add_argument("--feed"); opt = ap.parse_args()
day = datetime.date.fromisoformat(opt.day) if opt.day else datetime.datetime.now(KST).date()
label = f"{day.month}월 {day.day}일"; cfg = load(os.path.join(ROOT, "emblem.json")); out = os.path.join(ROOT, "out", f"emblem-{day}")

titles = [" ".join(e["title"]["$t"].split()) for e in (load(opt.feed) if opt.feed else get(f"{FEED}&x={int(time.time())}"))["feed"].get("entry", [])]
titles = [t for t in titles if t.startswith(PREFIX)]
if any(t.startswith(f"{PREFIX} {day.year}년 {label}:") for t in titles): print("오늘 글이 이미 있어서 만들지 않아요."); sys.exit()
past = [m.groups() for t in titles if (m := re.search(r": (.+?) 상징 (.+)$", t))]
resting, tired = {e for e, _ in past[:cfg["rest"]]}, {d for _, d in past[:cfg["rest_deck"]]}

comps = get(API + "tft-comps-api/comps_data"); res = comps["results"]["data"]
if res["tft_set"] != cfg["tft_set"]: sys.exit(f"세트가 바뀌었어요: {res['tft_set']}. seed, emblem.json, LOOKUP을 새 세트로 바꿔야 해요.")
age = time.time() - comps["updated"] / 1000
if age > 36 * 3600: sys.exit(f"통계가 {age / 3600:.0f}시간 전 것이라 글을 만들지 않아요.")
lk = get(LOOKUP); units = {u["apiName"]: u for u in lk["units"]}; trait = {t["apiName"]: t["name"] for t in lk["traits"]}
gear = {i["apiName"]: i for i in lk["items"]}; emblems = {k: i["name"].removesuffix(" 상징") for k, i in gear.items() if i["name"].endswith(" 상징")}
role = lambda u: units.get(u, {}).get("role") or ""
preset = load(os.path.join(ROOT, "presets.json"))["names"]
popular = {}
for x in explore("units_unique"):
    if x["units_unique"]: k = x["units_unique"].split("-")[0]; popular[k] = popular.get(k, 0) + sum(x["placement_count"])

decks = []
for c in sorted(res["cluster_details"].values(), key=lambda c: -c["overall"]["count"]):
    if c["overall"]["count"] < cfg["min_deck"]: continue
    n = {}
    for b in c["builds"]:
        if b.get("num_items") == 3 and names.get(b["unit"], {}).get("icon"): n[b["unit"]] = n.get(b["unit"], 0) + b["count"]
    top = sorted(n, key=lambda u: -n[u]); us = [u for u in c["units_string"].split(", ") if names.get(u, {}).get("icon")]
    carry = next((u for u in top if "Tank" not in role(u)), None); tank = next((u for u in top if "Tank" in role(u)), None)
    if not carry or not tank: continue
    # 덱을 대표하는 기물 4개: 캐리, 메인 탱커, 그리고 다른 덱에서 가장 드문 두 기물
    core = tuple(sorted({carry, tank, *sorted((u for u in us if u not in (carry, tank)), key=lambda u: popular.get(u, 0))[:2]}))
    if any(d["core"] == core for d in decks): continue
    fix = cfg["decks"].get(carry, {}); fix = fix if fix.get("need") in us else {}
    tr = next((trait.get(x["name"]) for x in c["name"] if x["type"] == "trait"), None)
    title = fix.get("name") or preset.get(carry) or " ".join(x for x in (tr, name(carry)) if x)
    carry = fix.get("carry", carry); cost = names[carry]["cost"]
    how = f"{ {1: 5, 2: 6, 3: 7}[cost]}레벨 리롤" if carry in c["stars"] and cost <= 3 else f"빠른 {9 if cost >= 5 else 8}레벨"
    decks.append({"id": str(c["Cluster"]), "core": core, "carry": carry, "tank": tank, "name": title, "how": how, "filter": tuple("unit=" + u for u in core)})
explore_all([(e, *d["filter"], f"level={lv}") for d in decks for lv in (8, 9) for e in ("items", "total")])

found = []
for d in decks:
    g = {}
    for lv in (8, 9):
        al = total(*d["filter"], f"level={lv}")
        for x in explore("items", *d["filter"], f"level={lv}"):
            if x["items"] in emblems: g.setdefault(x["items"], {})[lv] = (stat(x["placement_count"]), stat(add(al, x["placement_count"], -1)))
    for e, s in g.items():
        if len(s) < 2 or s[9][0]["n"] < cfg["min_level9"] or s[8][0]["n"] < cfg["min_level8"] or not s[9][1]["n"] or not s[8][1]["n"]: continue
        gain = {lv: s[lv][1]["avg"] - s[lv][0]["avg"] for lv in s}
        if min(gain.values()) > 0 and sum(gain.values()) / 2 >= cfg["min_gain"] and s[9][0]["avg"] <= cfg["max_avg"]: found.append({"emblem": e, "deck": d, "gain": (gain[8] + gain[9]) / 2, "with": s[9][0], "without": s[9][1]})
found.sort(key=lambda x: -x["gain"]); best = {}
for x in found: best.setdefault(x["emblem"], x)
if opt.emblem: picks = [x for x in best.values() if emblems[x["emblem"]] == opt.emblem]
else:
    # 최근에 다룬 상징과 덱을 모두 피하고, 없으면 상징만 피하고, 그것도 없으면 가장 좋은 것
    fresh = [x for x in found if emblems[x["emblem"]] not in resting]
    picks = [x for x in fresh if x["deck"]["name"] not in tired] or fresh or found
if not picks: sys.exit("기준을 넘는 상징 덱이 없어서 글을 만들지 않아요.")
P = picks[0]; d, em = P["deck"], P["emblem"]; short_em = emblems[em]; I = "item=" + em
print("쉬는 상징", sorted(resting), "쉬는 덱", sorted(tired)); [print(emblems[x["emblem"]], x["deck"]["name"], round(x["gain"], 2), x["with"], x["without"]) for x in best.values()]

# 고른 덱의 레벨별 기물과 등수
r = get(f"{API}tft-comps-api/comp_details?comp={d['id']}&cluster_id={res['cluster_id']}")["results"]
def reach(*f):
    a = {int(x["level"]): x["placement_count"] for x in explore("level", *d["filter"], *f)}; s = {}
    for k in range(6, 11):
        s[k] = [0] * 8
        for l in a:
            if l >= k: s[k] = add(s[k], a[l])
    return s
al, wi = reach(), reach(I)
W = {k: stat(wi[k]) for k in wi}; N = {k: stat(add(al[k], wi[k], -1)) for k in wi}
rnd = {x["level"]: f"{x['stage']}-{x['round']}" for x in r["levels"] if x["stage"]}
three = {u["unit"] for u in r["unit_stats"] if sum(t["pcnt"] for t in u["tiers"] if t["tier"] >= 3) >= .6}
B = {}
for lv in range(6, 11):
    if lv < 8:
        c = Counter()
        for o in r["early_options"].get(str(lv), []): c[norm((o.get("unit_list") or o["units_list"]).split("&"))] += o["count"]
    else: c = boards(*d["filter"], I, f"level={lv}")
    c = {k: v for k, v in c.items() if len(k) == lv}
    if c and W[lv]["n"] >= 30 and N[lv]["n"] >= 30: B[lv] = max(c, key=lambda k: c[k])
if 9 not in B: sys.exit("9레벨 기물을 정하지 못해서 글을 만들지 않아요.")
rows = explore("unit_builds", *d["filter"], I); it = builds(rows); hold = {}
if d["carry"] not in it or d["tank"] not in it: sys.exit("캐리나 탱커의 아이템 통계가 없어서 글을 만들지 않아요.")
for x in rows:
    if not x["unit_builds"]: continue
    u, i = x["unit_builds"].split("&")
    if em in i.split("|") and u in names: hold[u] = hold.get(u, 0) + sum(x["placement_count"])
hold = sorted(hold, key=lambda u: -hold[u])[:3]

made = [(gear.get(c) or items[c])["name"] for c in gear[em].get("composition") or []]
conds = [f"{short_em} 상징" + (f" 조합: {' + '.join(made)}" if made else "은 조합식이 없어서 직접 만들 수 없음")]
for u in sorted(B[9], key=lambda u: names[u]["cost"]):
    x = cfg["unlock"].get(u) or (units.get(u, {}).get("unlock") or {}).get("manual_conditions")
    if x: conds.append(f"{name(u)} 해금: {x.replace(' / ', ' 또는 ')}")

pg = Page(out); body_rows, prev = "", frozenset(); fmt = lambda s: f"{s['avg']:.2f}"
life = lambda u: (u != d["carry"], u != d["tank"], u not in three, -sum(u in b for b in B.values()), min(l for l in B if u in B[l]), names[u]["cost"], u)
for lv, b in B.items():
    cells = "".join(pg.unit(u, u in three, u not in prev, u not in prev and bool(prev)) for u in sorted(b, key=life)); prev = b
    body_rows += f'<tr><th>{lv}</th><td class="r">{rnd.get(lv, "–")}</td><td><ul>{cells}</ul></td><td class="no">{fmt(N[lv])}</td><td class="p">{fmt(W[lv])}</td></tr>'
title = f"{short_em} 상징 {d['name']}"
wear = f'<div class="wear"><p>상징을 많이 끼운 기물</p><ul>{"".join(f"<li><img data-i={pg.icon(u)} alt=><span>{E_(short(u))}</span></li>" for u in hold)}</ul></div>' if hold else ""
badge = pg.emblem(em, f"{short_em} 상징") or f'<div class="chip{" long" if len(short_em) > 4 else ""}"><b>{E_(short_em)}</b><small>상징</small></div>'
card = f'''<article class="duo" style="--deck:{COLORS[day.toordinal() % len(COLORS)]}"><header><h2>{E_(title)}</h2><p>{E_(d["how"])}<time>{day:%Y.%m.%d} 기준</time></p></header>
<div class="emb">{badge}<div class="bars"><p>9레벨 이상에서 1등 확률</p>{bar("on", "상징 있음", W[9]["win"])}{bar("off", "상징 없음", N[9]["win"])}</div>{wear}</div>
<div class="heroes">{pg.hero("캐리", d["carry"], it[d["carry"]])}{pg.hero("메인 탱커", d["tank"], it[d["tank"]])}</div>
<table><thead><tr><th>레벨</th><th>라운드</th><th class="l">기물</th><th>평균 등수<br>상징 없음</th><th>평균 등수<br>상징 있음</th></tr></thead><tbody>{body_rows}</tbody></table>
{cond("알아 둘 조건", conds)}</article>'''
pg.write(title, [card]); subprocess.run(["node", os.path.join(ROOT, "shots.js"), out], check=True)

imgs, pic = picture(1, f"{title} 레벨별 기물")
its = lambda u: E_(", ".join(items[i]["name"] for i in it[u]))
others = [[f"{emblems[x['emblem']]} 상징", x["deck"]["name"], f"{x['without']['avg']:.2f}", f"{x['with']['avg']:.2f}", f"{x['with']['win'] * 100:.0f}%"] for x in best.values() if x["emblem"] != em]
body = [f"<p>{E_(short_em)} 상징이 나왔을 때 가기 좋은 덱은 <b>{E_(d['name'])}</b>입니다. 9레벨 이상 간 판에서 1등 확률이 상징이 없으면 {N[9]['win'] * 100:.0f}%, 있으면 {W[9]['win'] * 100:.0f}%였습니다. 상징을 쓴 {W[9]['n']:,}판을 센 값입니다.</p>", pic,
        f"<p>{E_(name(d['carry']))} 아이템은 {its(d['carry'])}, {E_(name(d['tank']))} 아이템은 {its(d['tank'])}입니다." + (f" 상징은 {E_(', '.join(name(u) for u in hold))} 순으로 많이 끼웠습니다." if hold else "") + "</p>"]
if others: body += ["<h2>다른 상징이 나왔다면</h2><p>상징마다 등수가 가장 많이 좋아진 덱입니다. 등수와 1등 확률은 9레벨에서 끝난 판 기준입니다.</p>", table(["상징", "덱", "상징 없음", "상징 있음", "상징 있을 때 1등"], others)]
body.append("<h2>표 보는 법</h2><ul>" + "".join(f"<li>{x}</li>" for x in [
    "같은 덱을 상징이 있는 판과 없는 판으로 나눠 비교했습니다. 도표의 등수는 그 레벨 이상까지 올라간 모든 판의 평균입니다. 잘 풀린 판일수록 레벨이 높아서, 레벨만 올린다고 이 등수가 나오지는 않습니다.",
    "상징을 얻은 판은 다른 운도 좋았을 수 있어서, 차이가 모두 상징 덕분이라고 볼 수는 없습니다.",
    "6·7레벨 기물과 라운드는 상징과 상관없이 덱 전체 기준이고, 8레벨부터는 상징을 쓴 판에서 가장 많이 나온 조합입니다.",
    "★★★은 3성 목표(3성 비율 60% 이상), 테두리 색은 기물 코스트, 빨간 이름은 새로 들어온 기물입니다."]) + "</ul>")
body.append(credit(label))
open(os.path.join(out, "post", "email.html"), "w", encoding="utf-8").write("\n".join(body))
save(os.path.join(out, "post", "send.json"), {"subject": f"{PREFIX} {day.year}년 {label}: {title}", "images": imgs})
print("완료", out, title)
