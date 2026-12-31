"""만든 글을 Blogger 게시용 이메일 주소로 보낸다.  python3 -I send_mail.py out/<날짜> <이미지 폴더 주소> [--dry-run]
이미지는 첨부하지 않고 주소로 넣는다. Blogger는 본문 삽입(cid) 이미지가 든 메일을 버리거나 본문을 잃고,
일반 첨부는 모두 글 맨 끝에 붙인다 (2026-12-24 시험).
보낸 뒤 블로그에 글이 올라왔는지 확인하므로 Blogger의 이메일 게시 설정은 "즉시 게시"여야 한다.
환경 변수: GMAIL_USER, GMAIL_APP_PASSWORD, BLOGGER_EMAIL (GitHub 저장소의 Actions secrets)
"""
import json, os, smtplib, sys, time, urllib.request
from email.header import Header
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.utils import make_msgid

out, base = sys.argv[1], sys.argv[2].rstrip("/"); dry = "--dry-run" in sys.argv
need = ("GMAIL_USER", "GMAIL_APP_PASSWORD", "BLOGGER_EMAIL")
missing = [k for k in need if not os.environ.get(k, "").strip()]
if missing and not dry: sys.exit("비어 있는 secret: " + ", ".join(missing))
user, password, to = (os.environ.get(k, "").strip() for k in need)
post = json.load(open(os.path.join(out, "post", "send.json"), encoding="utf-8"))
body = open(os.path.join(out, "post", "email.html"), encoding="utf-8").read()
for name in post["images"]:
    url = f"{base}/{name}"
    if f'"{name}"' not in body: sys.exit(f"본문에 {name} 자리가 없어요.")
    body = body.replace(f'"{name}"', f'"{url}"')
    for i in range(1 if dry else 6):  # 깨진 이미지가 든 글을 올리지 않는다
        try:
            size = len(urllib.request.urlopen(url, timeout=30).read())
            if size == os.path.getsize(os.path.join(out, "post", name)): break
        except OSError as e: size = e
        if not dry: time.sleep(10)
    else:
        if not dry: sys.exit(f"이미지가 아직 열리지 않아요: {url} ({size})")
msg = MIMEMultipart("alternative")
# 제목은 통째로 인코딩한다. 한글과 영문을 나눠 인코딩하면 "K/DA  드레이븐"처럼 빈칸이 하나 늘어난다 (2026-12-31 확인).
msg["Subject"], msg["From"], msg["To"] = Header(post["subject"], "utf-8"), user or "test@example.com", to or "test@example.com"
msg.attach(MIMEText(post["subject"], "plain", "utf-8")); msg.attach(MIMEText(body, "html", "utf-8"))
if dry: print("보내지 않음", post["subject"], len(post["images"]), "장"); sys.exit()
FEED = "https://gomulgames.blogspot.com/feeds/posts/default?alt=json&max-results=25"
def key(title):
    """제목에서 ":" 앞(시리즈와 날짜)만 빈칸 없이. 뒤쪽 글자가 조금 달라져도 같은 글로 알아보고 두 번 올리지 않는다."""
    return "".join(title.partition(":")[0].split())
def published():
    """같은 시리즈, 같은 날짜의 글이 블로그에 올라와 있는지. 확인하지 못하면 None."""
    try: feed = json.load(urllib.request.urlopen(f"{FEED}&x={int(time.time())}", timeout=30))["feed"]
    except (OSError, ValueError, KeyError) as e: print("블로그 확인 실패", e); return None
    return any(key(e["title"]["$t"]) == key(post["subject"]) for e in feed.get("entry", []))
# Blogger가 같은 메일도 가끔 스팸처럼 거부한다(2026-12-24 확인). 글이 올라왔는지 보고, 아니면 다시 보낸다.
if published(): print("이미 올라온 글이라 보내지 않아요."); sys.exit()
for n in range(1, 5):
    del msg["Message-ID"]; msg["Message-ID"] = make_msgid()
    with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=60) as s:
        s.login(user, password.replace(" ", "")); s.send_message(msg)
    print(f"보냄 ({n}번째)", post["subject"], len(post["images"]), "장", flush=True)
    for _ in range(20):
        time.sleep(30); ok = published()
        if ok: print("블로그에 올라온 것을 확인했어요."); sys.exit()
    if ok is None: sys.exit("블로그를 확인할 수 없어 다시 보내지 않아요. 글이 올라왔는지 직접 봐 주세요.")
sys.exit("4번 보냈지만 글이 올라오지 않았어요. Gmail의 반송 메일과 Blogger의 이메일 게시 설정(즉시 게시)을 확인해 주세요.")
