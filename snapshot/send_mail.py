"""만든 글을 Blogger 게시용 이메일 주소로 보낸다.  python3 -I send_mail.py out/<날짜> <이미지 폴더 주소> [--dry-run]
이미지는 첨부하지 않고 주소로 넣는다. Blogger는 본문 삽입(cid) 이미지가 든 메일을 버리거나 본문을 잃고,
일반 첨부는 모두 글 맨 끝에 붙인다 (2026-12-24 시험).
환경 변수: GMAIL_USER, GMAIL_APP_PASSWORD, BLOGGER_EMAIL (GitHub 저장소의 Actions secrets)
"""
import json, os, smtplib, sys, time, urllib.request
from email.message import EmailMessage

out, base = sys.argv[1], sys.argv[2].rstrip("/"); dry = "--dry-run" in sys.argv
need = ("GMAIL_USER", "GMAIL_APP_PASSWORD", "BLOGGER_EMAIL")
missing = [k for k in need if not os.environ.get(k, "").strip()]
if missing and not dry: sys.exit("비어 있는 secret: " + ", ".join(missing))
user, password, to = (os.environ.get(k, "").strip() for k in need)
post = json.load(open(os.path.join(out, "post", "send.json"), encoding="utf-8"))
body = open(os.path.join(out, "post", "email.html"), encoding="utf-8").read()
for name in post["images"]:
    url = f"{base}/{name}"
    if f'src="{name}"' not in body: sys.exit(f"본문에 {name} 자리가 없어요.")
    body = body.replace(f'src="{name}"', f'src="{url}"')
    for i in range(1 if dry else 6):  # 깨진 이미지가 든 글을 올리지 않는다
        try:
            size = len(urllib.request.urlopen(url, timeout=30).read())
            if size == os.path.getsize(os.path.join(out, "post", name)): break
        except OSError as e: size = e
        if not dry: time.sleep(10)
    else:
        if not dry: sys.exit(f"이미지가 아직 열리지 않아요: {url} ({size})")
msg = EmailMessage()
msg["Subject"], msg["From"], msg["To"] = post["subject"], user or "test@example.com", to or "test@example.com"
msg.set_content(post["subject"]); msg.add_alternative(body, subtype="html")
if dry: print("보내지 않음", post["subject"], len(post["images"]), "장"); sys.exit()
with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=60) as s:
    s.login(user, password.replace(" ", "")); s.send_message(msg)
print("보냄", post["subject"], len(post["images"]), "장")
