"""프리즘 퀘스트 5종 공략 글 만들기 (한 번만 올리는 글).  python3 -I prism.py [YYYY-MM-DD]
prism.json의 조건·요령에 성공한 판의 통계를 붙여 out/prism/post/ 에 이미지, email.html, send.json을 만든다.
"""
import datetime, os, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from explorer import *

KST = datetime.timezone(datetime.timedelta(hours=9))
day = datetime.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else datetime.datetime.now(KST).date()
label = f"{day.month}월 {day.day}일"; cfg = load(os.path.join(ROOT, "prism.json")); out = os.path.join(ROOT, "out", "prism")
now = get(API + "tft-comps-api/comps_data")["results"]["data"]["tft_set"]
if now != cfg["tft_set"]: sys.exit(f"세트가 바뀌었어요: {now}")
aug = {a["apiName"]: a for a in get(LOOKUP)["augments"]}
explore_all([(e, "trait=" + t) for b in cfg["bands"] for t in b["tiers"] for e in ("total", "level", "exact_units_traits2", "unit_builds")] + [("total", "trait=" + t, "item=" + b["emblem"]) for b in cfg["bands"] for t in b["tiers"]])
pg = Page(out); cards, body, imgs, summary = [], [], [], []
for i, b in enumerate(cfg["bands"], 1):
    T = ["trait=" + t for t in b["tiers"]]; s = [0] * 8; e = 0; lv = Counter(); board = Counter(); star = {}; rows = []
    for t in T:
        s = add(s, total(t)); e += sum(total(t, "item=" + b["emblem"])); rows += explore("unit_builds", t); board += boards(t)
        for x in explore("level", t): lv[int(x["level"])] += sum(x["placement_count"])
        for o in explore("exact_units_traits2", t):
            c = sum(o["placement_count"])
            for k, u in enumerate(o["units_traits"].split("|")[0].split("&"), 1):
                if o.get(f"avg_unit_{k}_tier"):
                    u = next(iter(norm([u])), u); a = star.setdefault(u, [0, 0]); a[0] += o[f"avg_unit_{k}_tier"] * c; a[1] += c
    s = stat(s); share = e / s["n"]; it = builds(rows); top = max(board, key=lambda k: board[k])
    # K/DA는 퀘스트를 깨면 별이 하나씩 오르므로 기록의 별에서 1을 뺀다
    three = {u for u in top if star[u][0] / star[u][1] - bool(b.get("ascended")) >= 2.7}
    plus = [aug[b["quest"] + x]["rounds"] for x in ("", "Plus") if b["quest"] + x in aug]; when = ", ".join(r for x in plus for r in x)
    order = sorted(top, key=lambda u: (u != b["carry"], u != b["tank"], u not in three, names[u]["cost"], u))
    levels = "".join(bar("on" if n == max(lv.values()) else "off", f"{k}레벨", n / s["n"]) for k, n in sorted(lv.items()) if n / s["n"] >= .04)
    cards.append(f'''<article style="--deck:{b["color"]}"><header><h2>{E_(b["name"])}</h2><p>증강 {when}<time>{day:%Y.%m.%d} 기준</time></p></header>
<div class="goal"><p>퀘스트 조건</p><strong>{E_(b["goal"])}</strong></div>
<div class="emb pair"><div class="chip"><b>{s["win"] * 100:.0f}%</b><small>성공 시 1등</small></div><div class="bars"><p>성공한 판의 최종 레벨</p>{levels}</div><div class="wear"><div class="chip"><b>{share * 100:.0f}%</b><small>상징 사용</small></div></div></div>
<div class="heroes">{pg.hero("캐리", b["carry"], it[b["carry"]])}{pg.hero("메인 탱커", b["tank"], it[b["tank"]])}</div>
<div class="board"><p>성공한 판에서 가장 많이 나온 조합</p><ul>{"".join(pg.unit(u, u in three) for u in order)}</ul></div>
{cond("요령", b["tips"])}</article>''')
    im, pic = picture(i, f'{b["name"]} 프리즘 퀘스트 성공 조합'); imgs += im
    summary.append((b["name"], f'{s["n"]:,}판', f'{s["win"] * 100:.0f}%', f"{share * 100:.0f}%"))
    body.append(f'<h2 id="prism-{i}">{i}. {E_(b["name"])}</h2><p><b>조건:</b> {E_(b["goal"])}. 증강은 {when}에 나올 수 있습니다.</p>{pic}{UP}')
    print(b["name"], s, dict(lv), round(share, 2), [name(u) for u in order], [name(u) for u in three], when)
pg.write("프리즘 퀘스트 5종", cards); subprocess.run(["node", os.path.join(ROOT, "shots.js"), out], check=True)
body = [f"<p>프리즘 투어 증강을 고르면 퀘스트가 생기고, 깨면 그 밴드의 프리즘 특성이 켜집니다. {patch()} 패치에서 퀘스트를 깬 판을 모아 밴드별 조건과 공통점을 정리했습니다.</p>",
        table(["밴드", "성공한 판", "성공 시 1등", "상징 사용"], summary),
        "<p>1등 확률은 <b>퀘스트를 깬 판만</b> 센 값입니다. 도전했다가 실패한 판은 기록으로 구분할 수 없어서, 증강을 고르기만 해도 이만큼 이긴다는 뜻은 아닙니다.</p>", *body,
        "<h2>표 보는 법</h2><ul><li>최근 3일 동안 프리즘 특성이 켜진 채 끝난 판의 마지막 보드를 셌습니다. 몇 라운드에 깼는지는 알 수 없습니다.</li><li>★★★은 3성으로 만든 판이 많은 기물, 테두리 색은 기물 코스트입니다. 아이템은 가장 많이 쓰인 3개입니다.</li><li>요령은 퀘스트 조건과 성공한 판의 통계를 보고 정리한 것입니다. 필요한 처치 수나 피해량, 승패 순서는 게임 안 퀘스트 창에서 확인하세요.</li></ul>",
        credit(label).replace("이 글은 자동으로 만들어졌습니다.", "도표는 통계로 자동 생성했습니다.")]
open(os.path.join(out, "post", "email.html"), "w", encoding="utf-8").write("\n".join(body))
save(os.path.join(out, "post", "send.json"), {"subject": "롤체 프리즘 퀘스트 공략: 5종 조건과 성공한 판의 공통점", "images": imgs})
print("완료", out)
