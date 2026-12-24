"""롤체 덱 스냅샷 생성기.  python3 -I build.py <날짜 폴더>
decks.json의 덱마다 data/<cluster>.json(MetaTFT comp_details)을 읽어 index.html과 img/를 만든다.
- 보드: pick() 참고 (6·7은 진행 중 보드, 8~10은 최종 보드, 특성 차이는 합산)
- 3성 표시: 최종 3성 비율 60% 이상
- 평균 등수: 그 레벨 이상까지 간 모든 판의 평균 (그 레벨에서 끝난 판만의 평균이 아님)
- 라운드: MetaTFT levels, 없으면 비움
"""
import base64, json, os, re, sys, html, urllib.request, ssl, io
from PIL import Image
out = sys.argv[1]; J = lambda p: json.load(open(os.path.join(out, p)))
cfg = J("decks.json"); names = {u["apiName"]: u for u in J("data/units.json")}
items = J("data/items.json"); arts = J("data/artifacts.json")
used = {}
SHORT = {"트위스티드 페이트": "트페", "레나타 글라스크": "레나타", "미스 포츈": "미포", "문도 박사": "문도", "모데카이저": "모데", "블라디미르": "블라디", "그레이브즈": "그브", "카타리나": "카타"}
def icon(kind, api, size):
    f = f"img/{api.lower()}.webp"; p = os.path.join(out, f)
    if not os.path.exists(p):
        url = {"u": names, "i": items, "a": arts}[kind][api]["icon"]
        raw = urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
        Image.open(io.BytesIO(raw)).convert("RGB").resize((size, size), Image.LANCZOS).save(p, "WEBP", quality=88)
    used[api.lower()] = "data:image/webp;base64," + base64.b64encode(open(p, "rb").read()).decode()
    return api.lower()
def norm(k):
    """소환수·훈련 봇을 빼고, 변신한 세라핀은 세라핀으로 센다."""
    us = {"DA_Seraphine19_Indie" if re.match(r"DA_Seraphine(RisingStar|Superstar)19", u) else u for u in k.split("&")}
    return frozenset(u for u in us if names.get(u, {}).get("icon"))
def options(r, lv):
    agg = {}
    for o in (r["early_options"] if lv < 8 else r["options"]).get(str(lv), []):
        k = norm(o.get("unit_list") or o["units_list"])
        if len(k) == lv: agg[k] = agg.get(k, 0) + o["count"]
    return agg
def pick(r):
    """10→6레벨. 8 이상은 최다 조합, 6·7은 최다의 절반 이상 쓰인 조합 중 다음 레벨과 가장 많이 겹치는 것."""
    res = {}
    for lv in range(10, 5, -1):
        a = options(r, lv)
        if not a: continue
        top = max(a.values())
        key = (lambda k: (len(k & res[lv + 1][0]), a[k])) if lv < 8 and lv + 1 in res else (lambda k: a[k])
        k = max((k for k in a if a[k] >= top / 2), key=key); res[lv] = (k, a[k])
    return res
def build(r, u):
    b = max((x for x in r["builds"] if x["unit"] == u and x["num_items"] == 3 and all(i in items for i in x["buildName"])), key=lambda x: x["count"])
    print("   items", names[u]["name"], b["count"], b["avg"], [items[i]["name"] for i in b["buildName"]])
    return [(i, items[i]["name"]) for i in b["buildName"]]
def artifacts(r, board):
    """덱 판 수의 1% 이상 쓰였고 그 기물의 평소 성적보다 등수를 올린 유물, 많이 올린 순으로 3개 (도표에 나오는 기물만, 유물마다 가장 좋은 기물 하나)."""
    best = {}
    for x in r["itemNames"]:
        if x["itemNames"] not in arts: continue
        for u in x["units"]:
            if u["count"] >= r["overall"]["count"] * .01 and u["place_change"] <= -.1 and u["units"] in board:
                k = x["itemNames"]
                if k not in best or u["place_change"] < best[k]["place_change"]: best[k] = {**u, "item": k}
    return sorted(best.values(), key=lambda u: u["place_change"])[:3]
E_ = html.escape; cards = []; nav = []; summary = []
for d in cfg["decks"]:
    r = J(f"data/{d['cluster']}.json")["results"]
    fin = {int(x["level"]): x for x in r["final_levels"]}
    rnd = {x["level"]: f"{x['stage']}-{x['round']}" for x in r["levels"] if x["stage"]}
    three = {u["unit"] for u in r["unit_stats"] if sum(t["pcnt"] for t in u["tiers"] if t["tier"] >= 3) >= .6}
    bs = pick(r); rows, prev = [], frozenset()
    life = lambda u: (u != d["carry"], u != d["tank"], u not in three, -sum(u in b for b, _ in bs.values()), min(l for l in bs if u in bs[l][0]), names[u]["cost"], u)
    lvavg = {}
    for lv in sorted(bs):
        b, n = bs[lv]; b = sorted(b, key=life)
        up = [v for k, v in fin.items() if k >= lv]; games = sum(v["count"] for v in up)
        avg = sum(v["count"] * v["avg"] for v in up) / games
        lvavg[lv] = {"round": rnd.get(lv), "avg": round(avg, 3), "units": [names[u]["name"] for u in b]}
        print(d["name"], lv, rnd.get(lv), round(avg, 3), games, "board", n, [names[u]["name"] for u in b])
        cells = ""
        for u in b:
            new = u not in prev; nm = names[u]["name"]
            star = "<b>★★★</b>" if u in three else ""
            cells += f'<li class="c{names[u]["cost"]}{" new" if new and lv > 6 else ""}"><img data-i="{icon("u",u,144)}" alt="{E_(nm)}">{star}{f"<span>{E_(SHORT.get(nm, nm))}</span>" if new else ""}</li>'
        prev = b
        rows.append(f'<tr><th>{lv}</th><td class="r">{rnd.get(lv, "–")}</td><td><ul>{cells}</ul></td><td class="p">{avg:.2f}</td></tr>')
    def hero(role, u, items):
        its = "".join(f'<img data-i="{icon("i",i,96)}" alt="{E_(nm)}" title="{E_(nm)}">' for i, nm in items)
        return f'<div class="hero"><img data-i="{icon("u",u,240)}" alt=""><div><p>{role} <strong>{E_(names[u]["name"])}</strong></p><div class="items">{its}</div></div></div>'
    ci, ti = build(r, d["carry"]), build(r, d["tank"])
    good = artifacts(r, frozenset().union(*(b for b, _ in bs.values())))
    chips = "".join(f'<li><img data-i="{icon("a", a["item"], 96)}" alt=""><div><strong>{E_(arts[a["item"]]["name"])}</strong><small>{E_(SHORT.get(names[a["units"]]["name"], names[a["units"]]["name"]))} {a["avg"]:.2f}등</small></div></li>' for a in good)
    artrow = f'<div class="arts"><p>좋은 유물</p><ul>{chips}</ul></div>' if good else ""
    summary.append({**d, "artifacts": [{"name": arts[a["item"]]["name"], "unit": names[a["units"]]["name"], "avg": a["avg"], "count": a["count"], "change": a["place_change"]} for a in good], "avg": r["overall"]["avg"], "games": r["overall"]["count"], "carry_name": names[d["carry"]]["name"], "tank_name": names[d["tank"]]["name"], "carry_items": [n for _, n in ci], "tank_items": [n for _, n in ti], "levels": lvavg})
    nav.append(f'<a href="#d{d["cluster"]}" style="--deck:{d["color"]}">{E_(d["name"])} <b>{r["overall"]["avg"]:.2f}</b></a>')
    cards.append(f'''<article id="d{d["cluster"]}" style="--deck:{d["color"]}"><header><h2>{E_(d["name"])}</h2><p>{E_(d["how"])}<time>{E_(cfg["date"])} 기준</time></p></header>
<div class="top"><div class="heroes">{hero("캐리", d["carry"], ci)}{hero("메인 탱커", d["tank"], ti)}</div>{artrow}</div>
<table><thead><tr><th>레벨</th><th>라운드</th><th class="l">기물</th><th>평균 등수</th></tr></thead><tbody>{"".join(rows)}</tbody></table></article>''')
page = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "template.html")).read()
page = page.replace("{{note}}", "".join(f"<p>{E_(x)}</p>" for x in cfg["note"])).replace("{{nav}}", "".join(nav))
for k in ("title", "meta"): page = page.replace("{{%s}}" % k, E_(cfg[k]))
page = page.replace("{{icons}}", json.dumps(used, indent=0))
open(os.path.join(out, "index.html"), "w").write(page.replace("{{cards}}", "\n".join(cards)))
json.dump(summary, open(os.path.join(out, "summary.json"), "w"), ensure_ascii=False, indent=1)
