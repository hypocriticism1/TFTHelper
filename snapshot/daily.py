"""블로그 글 만들기 (매주 토요일 자동 실행).  python3 -I daily.py [YYYY-MM-DD]   (기본: 한국 시간 오늘)
1) MetaTFT에서 덱 목록·상세 통계를 받아 out/<날짜>/data 에 저장
2) presets.json 기준(평균 등수·판 수)으로 덱을 고르고 decks.json 작성
3) build.py로 도표 생성, shots.js로 덱마다 이미지 생성
4) out/<날짜>/post/ 에 email.html(본문)과 send.json(제목·이미지 목록) 작성
cache/last.json 에는 지난 글과 비교할 평균 등수를 남긴다.
실패하면 0이 아닌 코드로 끝난다. 그때는 글을 올리지 말 것.
"""
import datetime, html, json, os, shutil, subprocess, sys, time, urllib.request
ROOT = os.path.dirname(os.path.abspath(__file__))
API = "https://api-hc.metatft.com/tft-comps-api/"
LOOKUP = "https://data.metatft.com/lookups/TFTSet19_latest_ko_kr.json"
KST = datetime.timezone(datetime.timedelta(hours=9))
COLORS = ["#ff9f6b", "#ff8fb0", "#ffc940", "#c9b8ff", "#38cfd6", "#8fdc9a", "#8fc4ff", "#e8b48c", "#f3a0f0", "#b9d86a", "#7fd6c2", "#d5b3e6"]

def get(url):
    for i in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            return json.loads(urllib.request.urlopen(req, timeout=90).read())
        except Exception as e:
            if i == 3: raise
            print("재시도", url, e); time.sleep(3 * 2 ** i)

def load(p): return json.load(open(p, encoding="utf-8"))
def save(p, d): json.dump(d, open(p, "w", encoding="utf-8"), ensure_ascii=False, indent=1)

day = datetime.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else datetime.datetime.now(KST).date()
out = os.path.join(ROOT, "out", day.isoformat())
pre = load(os.path.join(ROOT, "presets.json"))
for d in ("data", "img", "post"): os.makedirs(os.path.join(out, d), exist_ok=True)
for f in ("units.json", "items.json", "artifacts.json"): shutil.copyfile(os.path.join(ROOT, "seed", f), os.path.join(out, "data", f))
LAST = os.path.join(ROOT, "cache", "last.json"); os.makedirs(os.path.dirname(LAST), exist_ok=True)

comps = get(API + "comps_data"); res = comps["results"]["data"]
if res["tft_set"] != pre["tft_set"]:
    sys.exit(f"세트가 바뀌었어요: {res['tft_set']}. units.json, items.json, presets.json, LOOKUP을 새 세트로 바꿔야 해요.")
age = time.time() - comps["updated"] / 1000
if age > 36 * 3600: sys.exit(f"통계가 {age / 3600:.0f}시간 전 것이라 글을 만들지 않아요.")
lk = get(LOOKUP); role = {u["apiName"]: u.get("role") or "" for u in lk["units"]}
trait = {t["apiName"]: t["name"] for t in lk["traits"]}
names = {u["apiName"]: u for u in load(os.path.join(out, "data", "units.json"))}

picked = sorted((c for c in res["cluster_details"].values() if c["overall"]["avg"] <= pre["max_avg"] and c["overall"]["count"] >= pre["min_games"]), key=lambda c: c["overall"]["avg"])
decks, seen, pairs = [], set(), set()
for c in picked:
    cid = str(c["Cluster"]); n = {}
    for b in c["builds"]:
        if b.get("num_items") == 3 and names.get(b["unit"], {}).get("icon"):
            n[b["unit"]] = n.get(b["unit"], 0) + b["count"]
    top = sorted(n, key=lambda u: -n[u])
    carry = next((u for u in top if "Tank" not in role.get(u, "")), None); tank = next((u for u in top if "Tank" in role.get(u, "")), None)
    if not carry or not tank: print("건너뜀(캐리나 탱커를 못 정함)", cid, c["name_string"]); continue
    cost = names[carry]["cost"]
    how = f"{ {1: 5, 2: 6, 3: 7}[cost]}레벨 리롤" if carry in c["stars"] and cost <= 3 else f"빠른 {9 if cost >= 5 else 8}레벨"
    tr = next((trait.get(x["name"]) for x in c["name"] if x["type"] == "trait"), None)
    if (carry, tank) in pairs: print("건너뜀(캐리와 탱커가 같은 덱이 더 위에 있음)", cid, c["name_string"]); continue
    pairs.add((carry, tank))
    name = pre["names"].get(carry) or " ".join(x for x in (tr, names[carry]["name"]) if x)
    if name in seen: name += f" ({names[tank]['name']})"
    seen.add(name)
    save(os.path.join(out, "data", cid + ".json"), get(f"{API}comp_details?comp={cid}&cluster_id={res['cluster_id']}")); time.sleep(.5)
    decks.append({"cluster": cid, "name": name, "how": how, "color": COLORS[len(decks) % len(COLORS)], "carry": carry, "tank": tank})
if len(decks) < 3: sys.exit(f"기준을 넘는 덱이 {len(decks)}개뿐이라 글을 만들지 않아요.")

label = f"{day.month}월 {day.day}일"
upd = datetime.datetime.fromtimestamp(comps["updated"] / 1000, KST)
note = ["평균 등수는 그 레벨 이상까지 올라간 모든 판의 평균입니다. 잘 풀린 판일수록 레벨이 높아서, 레벨만 올린다고 이 등수가 나오지는 않습니다.",
        "라운드는 유저들이 보통 도달한 시점이고, –는 집계가 없는 경우입니다.",
        "기물은 레벨별로 많이 쓰인 조합입니다. 빠른 8·9레벨 덱의 6·7레벨과 모든 덱의 10레벨은 판마다 조합이 갈려서 예시로 보세요.",
        "★★★은 3성 목표(3성 비율 60% 이상), 테두리 색은 기물 코스트, 빨간 이름은 새로 들어온 기물입니다. 아이템은 가장 많이 쓰인 3개입니다.",
        "유물은 그 덱에서 1% 이상 쓰였고 든 기물의 평소 성적보다 등수가 좋았던 것입니다. 숫자는 그 기물이 유물을 들었을 때의 평균 등수입니다."]
save(os.path.join(out, "decks.json"), {"title": f"{label} 롤체 덱 스냅샷", "date": f"{day:%Y.%m.%d}", "meta": "MetaTFT 랭크 통계 · 평균 등수가 좋은 순", "note": note, "decks": decks})
subprocess.run([sys.executable, "-I", os.path.join(ROOT, "build.py"), out], check=True)
for f in os.listdir(os.path.join(out, "post")): os.remove(os.path.join(out, "post", f))
subprocess.run(["node", os.path.join(ROOT, "shots.js"), out], check=True)

E_ = html.escape; S = load(os.path.join(out, "summary.json")); old = {}
if os.path.exists(LAST):
    last = load(LAST)
    if last["day"] < day.isoformat(): old = last["avg"]
    elif last["day"] == day.isoformat(): old = last.get("before", {})  # 같은 날 다시 돌려도 비교 기준은 지난 글
def delta(d):
    if not old: return ""
    if d["name"] not in old: return "새로 진입"
    x = round(d["avg"], 2) - round(old[d["name"]], 2)
    return "그대로" if abs(x) < .005 else f"{'▲' if x < 0 else '▼'} {abs(x):.2f}"
anchor = lambda i: f"deck-{day:%Y%m%d}-{i}"  # 홈 화면에 여러 날 글이 함께 떠도 겹치지 않게 날짜를 넣는다
CELL = ' style="padding:6px 10px"'  # 블로그 테마가 cellpadding을 무시한다
UP = '<p style="text-align:right"><a href="#top" style="display:inline-block;padding:8px 14px;border:1px solid #bbb;border-radius:8px;text-decoration:none">▲ 맨 위로</a></p>'
head = ["순위", "덱", "운영", "평균 등수"] + (["지난 글 대비"] if old else [])
rows = "".join("<tr>" + "".join(f"<td{CELL}>{v}</td>" for v in [i, f'<a href="#{anchor(i)}">{E_(d["name"])}</a>', E_(d["how"]), f'{d["avg"]:.2f}'] + ([delta(d)] if old else [])) + "</tr>" for i, d in enumerate(S, 1))
body = [f"<p>{label} 기준으로 평균 등수가 좋은 롤토체스 덱 {len(S)}개를 정리했습니다. 평균 {pre['max_avg']}등 이내이고 {pre['min_games'] // 10000}만 판 이상 쓰인 덱만 골랐습니다.</p>",
        f'<table border="1" style="border-collapse:collapse;width:100%"><tr>{"".join(f"<th{CELL}>{h}</th>" for h in head)}</tr>{rows}</table>']
if old: body.append("<p>▲는 지난 글보다 평균 등수가 좋아진 덱입니다.</p>")
good_art = lambda d: " 좋은 유물은 " + E_(", ".join(f'{a["name"]}({a["unit"]})' for a in d["artifacts"])) + "입니다." if d["artifacts"] else ""
att = []
for i, d in enumerate(S):
    att += [f"{i + 1:02d}.jpg", f"{i + 1:02d}-wide.jpg"]  # 휴대폰용, PC용
    body.append(f'<h2 id="{anchor(i + 1)}">{i + 1}위 {E_(d["name"])} ({d["avg"]:.2f}등)</h2><p>{E_(d["how"])} 덱입니다. {E_(d["carry_name"])} 아이템은 {E_(", ".join(d["carry_items"]))}, {E_(d["tank_name"])} 아이템은 {E_(", ".join(d["tank_items"]))}입니다.{good_art(d)}</p><p><picture><source media="(min-width: 800px)" srcset="{att[-1]}" /><img src="{att[-2]}" alt="{E_(d["name"])} 레벨별 기물" style="width:100%;height:auto" /></picture></p>{UP}')
body.append("<h2>표 보는 법</h2><ul>" + "".join(f"<li>{E_(x)}</li>" for x in note) + "</ul>")
body.append(f'<p>통계 출처: <a href="https://www.metatft.com">MetaTFT</a> ({upd.month}월 {upd.day}일 {upd:%H:%M} 집계). 이 글은 자동으로 만들어졌습니다. Riot Games는 이 글을 보증하거나 후원하지 않습니다.</p><p>#end</p>')
open(os.path.join(out, "post", "email.html"), "w", encoding="utf-8").write("\n".join(body))
save(os.path.join(out, "post", "send.json"), {"subject": f"롤체 스냅샷 {day.year}년 {label}: 1위 {S[0]['name']}", "images": att})
save(LAST, {"day": day.isoformat(), "avg": {d["name"]: d["avg"] for d in S}, "before": old})
print("완료", out, len(S), "덱", sum(os.path.getsize(os.path.join(out, "post", a)) for a in att) // 1024, "KB")
