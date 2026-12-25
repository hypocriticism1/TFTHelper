"""별난 1등 글 만들기 (매주 화·목·일 자동 실행).  python3 -I outlier.py [YYYY-MM-DD] [--past 폴더] [--feed 파일]
전체에 비해 아주 적게 나온 구성으로 1등한 실제 판을 outlier.json의 per_post개 골라 도표로 만든다. 승률 순위가 아니다.
--past는 blog-images 브랜치를 받은 폴더다. 지난 글의 outlier-<날짜>/games.json을 읽어 같은 판과 비슷한 구성을 쉰다.
오늘 날짜의 games.json이 이미 있으면 새로 고르지 않고 그 판들을 그대로 쓴다. 플레이어 이름은 저장하지 않는다.
오늘 글이 이미 있으면 아무것도 만들지 않는다. out/outlier-<날짜>/post/ 에 이미지, games.json, email.html, send.json을 만든다.
"""
import argparse, datetime, glob, itertools, math, os, subprocess, sys, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from explorer import *

KST = datetime.timezone(datetime.timedelta(hours=9)); PREFIX = "롤체 별난 1등"
FEED = "https://gomulgames.blogspot.com/feeds/posts/default?alt=json&max-results=150"
COLORS = ["#8fc4ff", "#ff9f6b", "#c9b8ff", "#38cfd6", "#ff9ad0", "#b9d86a", "#ffc940"]
TIERS = {"CHALLENGER": "챌린저", "GRANDMASTER": "그랜드마스터", "MASTER": "마스터", "DIAMOND": "다이아몬드", "EMERALD": "에메랄드", "PLATINUM": "플래티넘"}
SERVERS = {"KR": "한국", "JP1": "일본", "NA1": "북미", "EUW1": "서유럽", "EUN1": "북유럽", "SG2": "싱가포르", "VN2": "베트남", "TW2": "대만", "OC1": "오세아니아", "BR1": "브라질", "TR1": "튀르키예", "LA1": "라틴 북부", "LA2": "라틴 남부", "RU": "러시아", "ME1": "중동"}
KEEP = ("match_id", "rank", "server", "level", "traits", "unit_tier_numitems", "unit_buildNames")
ap = argparse.ArgumentParser(); ap.add_argument("day", nargs="?"); ap.add_argument("--past", default=""); ap.add_argument("--feed"); opt = ap.parse_args()
day = datetime.date.fromisoformat(opt.day) if opt.day else datetime.datetime.now(KST).date()
label = f"{day.month}월 {day.day}일"; cfg = load(os.path.join(ROOT, "outlier.json")); out = os.path.join(ROOT, "out", f"outlier-{day}")
titles = [e["title"]["$t"].strip() for e in (load(opt.feed) if opt.feed else get(f"{FEED}&x={int(time.time())}"))["feed"].get("entry", [])]
if any(t.startswith(f"{PREFIX} {day.year}년 {label}:") for t in titles): print("오늘 글이 이미 있어서 만들지 않아요."); sys.exit()

lk = get(LOOKUP); gear = {i["apiName"]: i for i in lk["items"]}; trait = {t["apiName"]: t for t in lk["traits"]}; info = {u["apiName"]: u for u in lk["units"]}
items.update({k: v for k, v in seed("artifacts.json").items() if k not in items})
emblem = lambda i: i in gear and gear[i]["name"].endswith(" 상징")
three = lambda us: [u for u, s, _ in us if s >= 3]

def parse(g):
    """[(기물, 별, 아이템 수)], {기물: [아이템]}"""
    us = [(u, int(s), int(n)) for u, s, n in (x.rsplit("_", 2) for x in g["unit_tier_numitems"] if x.count("_") >= 3) if names.get(u, {}).get("icon")]
    return us, {q.split("&")[0]: q.split("&")[1].split("|") for q in g["unit_buildNames"] or [] if "&" in q}
def josa(word, pair):
    """받침에 맞는 조사. pair는 "을를"처럼 받침 있을 때, 없을 때 순서"""
    return word + pair[(ord(word[-1]) - 0xAC00) % 28 == 0]
def join(us): return ", ".join(name(u) for u in us)

past = {os.path.basename(os.path.dirname(f)): load(f) for f in sorted(glob.glob(os.path.join(opt.past, "outlier-*", "games.json")))} if opt.past else {}
def choose():
    comps = get(API + "tft-comps-api/comps_data"); res = comps["results"]["data"]
    if res["tft_set"] != cfg["tft_set"]: sys.exit(f"세트가 바뀌었어요: {res['tft_set']}. seed, outlier.json, LOOKUP을 새 세트로 바꿔야 해요.")
    age = time.time() - comps["updated"] / 1000
    if age > 36 * 3600: sys.exit(f"통계가 {age / 3600:.0f}시간 전 것이라 글을 만들지 않아요.")
    known = [norm(c["units_string"].split(", ")) for c in res["cluster_details"].values()]
    used = Counter()
    for x in explore("units_unique"):
        if x["units_unique"]: used[x["units_unique"].split("-")[0]] += sum(x["placement_count"])
    pool = [u for u in used if names.get(u, {}).get("icon")]
    # 기물 쌍이 함께 나온 횟수와, 기물·레벨·티어마다 최근 1등 판 100개
    ranks = ("", "DIAMOND", "MASTER,GRANDMASTER,CHALLENGER")
    wins = lambda u, lv, rk: ("recent_matches", f"unit={u}", f"level={lv}", "placement=1", *([f"rank={rk}"] if rk else []))
    jobs = [wins(u, lv, rk) for u in pool for lv in (7, 8, 9) for rk in ranks]
    explore_all([("units_unique", f"unit={u}") for u in pool] + jobs)
    pair = {}
    for u in pool:
        for x in explore("units_unique", f"unit={u}"):
            if x["units_unique"]: k = (u, x["units_unique"].split("-")[0]); pair[k] = pair.get(k, 0) + sum(x["placement_count"])
    every = sum(total()); lift = lambda a, b: math.log((pair.get((a, b), 0) + 1) * every / (used[a] * used[b]))
    games = {r["match_id"]: r for j in jobs for r in explore(*j)}; print("모은 1등 판", len(games))
    old = [g for k in sorted(past) for g in past[k]]; seen = {g["match_id"] for g in old}; recent = [{u for u, _, _ in parse(g)[0]} for g in old[-cfg["rest"]:]]
    cand = []
    for r in games.values():
        us, build = parse(r); b = {u for u, _, _ in us}; lv = int(r["level"]); hold = sorted({u for u, _, n in us if n == 3})
        if r["match_id"] in seen or len(b) < lv or len(hold) < 2 or any(s < 2 for _, s, n in us if n == 3) or sum(s for _, s, _ in us) < 1.9 * len(us) or not b <= set(used): continue
        ems = [(u, i) for u, its in build.items() for i in its if emblem(i)]
        # 버린 아이템이나 상징을 아무렇게나 끼운 보드를 뺀다
        if len(ems) > 4 or any(not (i in items and items[i].get("icon") or emblem(i)) or "Component" in i for u in hold for i in build.get(u, ["?"])): continue
        gift = [(u, i) for u, i in ems if u in hold]
        if len(three(us)) < 3 and not gift: continue
        near = max(len(b & k) for k in known); ps = [lift(*p) for p in itertools.combinations(sorted(b), 2)]; score = sum(ps) / len(ps)
        if near > min(cfg["max_near"], lv - 3) or score > cfg["max_lift"]: continue
        odd = min(itertools.combinations(hold, 2), key=lambda p: lift(*p))
        cand.append((score - .25 * bool(gift) - .2 * (r["rank"] not in ("PLATINUM", "EMERALD")), r, b, hold, gift, odd, pair.get(odd, 0)))
    cand.sort(key=lambda c: c[0]); print("후보", len(cand)); picks = []
    def fits(c, repeat):
        """지난 글, 그리고 이번 글의 다른 판과 비슷하지 않고 전체에 비해 적게 나온 구성인지. repeat이면 적지만 여러 번 나와 자주 이긴 구성만"""
        b, odd = c[2], c[5]
        if any(len(b & o) >= cfg["same"] for o in recent) or any(len(b & p[1]) >= cfg["same"] - 1 or set(odd) & set(p[2]) for p in picks): return False
        p = total(*("unit=" + u for u in sorted(b))); n = sum(p)
        return n <= cfg["max_boards"] and (not repeat or n >= cfg["few_boards"] and p[0] / n >= cfg["few_win"])
    slots = [False] * (cfg["per_post"] - cfg["few"]) + [True] * cfg["few"]
    for repeat in slots:
        c = next((c for c in cand if fits(c, repeat)), None) or next((c for c in cand if fits(c, False)), None)
        if not c: break
        _, r, b, hold, gift, odd, n = c
        us = parse(r)[0]; t3 = three(us); note = []
        if gift:
            u, i = min(gift, key=lambda x: (x[0] not in odd, x[0])); other = next(v for v in odd if v != u); title = f"{gear[i]['name'].removesuffix(' 상징')} {short(u)} {short(other)}"
            worn = {v: [gear[j]["name"].removesuffix(" 상징") for w, j in gift if w == v] for v, _ in gift}
            note.append(", ".join(f"{name(v)}에게 {', '.join(js)} 상징" for v, js in worn.items()) + "을 끼웠습니다.")
        else: title = f"{short(odd[0])} {short(odd[1])}"
        if n < 20000: note.append(f"{josa(name(odd[0]), '과와')} {josa(name(odd[1]), '이가')} 함께 나온 보드는 {n:,}개뿐입니다.")
        if t3: note.append(f"3성은 {join(t3)}입니다.")
        if all(names[u]["cost"] < 5 for u in b): note.append("5코스트 이상 기물 없이 이겼습니다.")
        picks.append(({"title": title, "color": COLORS[(day.toordinal() * cfg["per_post"] + len(picks)) % len(COLORS)], "note": " ".join(note), **{k: r[k] for k in KEEP}}, b, odd))
    if len(picks) < cfg["per_post"]: sys.exit(f"조건에 맞는 판이 {len(picks)}개뿐이라 글을 만들지 않아요.")
    return [p[0] for p in picks]
games = past.get(f"outlier-{day}") or choose()

pg = Page(out); every = f"{sum(total()) // 10000:,}만"; cards, body, imgs = [], [], []
def item(i):
    if emblem(i):
        n = gear[i]["name"].removesuffix(" 상징"); return pg.emblem(i, gear[i]["name"]) or f'<span class="badge">{E_(n)}<small>상징</small></span>'
    return f'<img data-i="{pg.icon(i)}" alt="{E_(items[i]["name"])}">'
for k, g in enumerate(games, 1):
    us, build = parse(g); us.sort(key=lambda x: (x[2] < 3, -x[1], names[x[0]]["cost"]))
    p = total(*("unit=" + u for u in sorted({u for u, _, _ in us}))); n = max(sum(p), 1)
    syn = []
    for t in g["traits"]:
        a, lv = t.rsplit("_", 1)
        if a in trait and "Trait" not in a and (c := trait[a]["effects"][int(lv) - 1]["minUnits"]) > 1: syn.append((c, trait[a]["name"]))
    syn.sort(key=lambda x: -x[0]); print(g["title"], g["match_id"], g["rank"], p, g["note"])
    hold = [(u, s) for u, s, c in us if u in build and (c == 3 or any(emblem(i) for i in build[u]))]
    heroes = "".join(f'<div class="hero"><img data-i="{pg.icon(u)}" alt=""><div><p><strong>{E_(name(u))}</strong> {s}성</p><div class="items">{"".join(item(i) for i in build[u])}</div></div></div>' for u, s in hold)
    cards.append(f'''<article class="out" style="--deck:{g["color"]}"><header><h2>{E_(g["title"])}</h2><p>{TIERS.get(g["rank"], g["rank"])} · {SERVERS.get(g["server"], g["server"])} 서버 · {g["level"]}레벨 1등<time>{day:%Y.%m.%d} 기준</time></p></header>
<div class="rare"><p>최종 보드 {every} 개 중 이 기물 구성이 나온 횟수</p><strong>{n:,}번</strong></div>
<div class="board"><p>1등한 최종 보드</p><ul>{"".join(pg.unit(u, s >= 3) for u, s, _ in us)}</ul></div><div class="heroes">{heroes}</div>
<div class="syn"><p>시너지</p><div>{"".join(f"<span><b>{c}</b> {E_(t)}</span>" for c, t in syn)}</div></div></article>''')
    im, pic = picture(k, f"{g['title']} 1등 보드"); imgs += im
    res = "이 판 하나뿐이었습니다" if n == 1 else f"{n:,}번 나왔고, 그중 {p[0]:,}번이 1등이었습니다"
    body += [f"<h2>{E_(g['title'])}</h2>", pic, f"<p>{E_(g['note'])} 이 기물 구성은 최종 보드 {every} 개 중 {res}.</p>", UP]
pg.write(PREFIX, cards); subprocess.run(["node", os.path.join(ROOT, "shots.js"), out], check=True)
body.insert(0, f"<p>최근 3일 최종 보드 {every} 개에서 아주 적은 사람만 쓴 구성으로 1등한 판 {len(games)}개를 골랐습니다. 승률이 높은 덱이 아니라, 드물게 나온 실제 1등 판입니다.</p>")
body.append("<h2>고른 방법</h2><ul>" + "".join(f"<li>{x}</li>" for x in [
    "1등한 판 2만여 개를 모아 기물끼리 얼마나 드물게 함께 쓰이는지 재고, 드문 판들 가운데 3성이나 상징으로 구성이 또렷한 판을 골랐습니다.",
    "횟수는 도표의 기물을 모두 가진 최종 보드를 센 값입니다. 별 수와 아이템이 달라도 같은 구성으로 셌습니다.",
    "적은 판의 결과라서 따라 하면 이긴다는 뜻은 아닙니다.", "★★★은 3성, 테두리 색은 기물 코스트입니다."]) + "</ul>")
body.append(credit(label))
open(os.path.join(out, "post", "email.html"), "w", encoding="utf-8").write("\n".join(body))
save(os.path.join(out, "post", "games.json"), games)
save(os.path.join(out, "post", "send.json"), {"subject": f"{PREFIX} {day.year}년 {label}: {games[0]['title']} 외 {len(games) - 1}판", "images": imgs})
print("완료", out)
