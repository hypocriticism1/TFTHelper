"""만든 글을 Blogger 게시용 이메일 주소로 보낸다.  python3 -I send_mail.py out/<날짜> [--dry-run]
환경 변수: GMAIL_USER, GMAIL_APP_PASSWORD, BLOGGER_EMAIL (GitHub 저장소의 Actions secrets)
"""
import json, os, smtplib, sys
from email.message import EmailMessage
from email.utils import make_msgid

out = sys.argv[1]; dry = "--dry-run" in sys.argv
need = ("GMAIL_USER", "GMAIL_APP_PASSWORD", "BLOGGER_EMAIL")
missing = [k for k in need if not os.environ.get(k, "").strip()]
if missing and not dry: sys.exit("비어 있는 secret: " + ", ".join(missing))
user, password, to = (os.environ.get(k, "").strip() for k in need)
post = json.load(open(os.path.join(out, "post", "send.json"), encoding="utf-8"))
body = open(os.path.join(out, "post", "email.html"), encoding="utf-8").read()
msg = EmailMessage()
msg["Subject"], msg["From"], msg["To"] = post["subject"], user or "test@example.com", to or "test@example.com"
cids = []
for a in post["attachments"]:
    cid = make_msgid(domain="snapshot.local"); cids.append(cid)
    if f'cid:{a["cid"]}"' not in body: sys.exit(f'본문에 {a["cid"]} 이미지 자리가 없어요.')
    body = body.replace(f'cid:{a["cid"]}"', f'cid:{cid[1:-1]}"')
msg.set_content(body, subtype="html")
for a, cid in zip(post["attachments"], cids):
    msg.add_related(open(os.path.join(out, "post", os.path.basename(a["path"])), "rb").read(), "image", "jpeg", cid=cid, filename=a["filename"], disposition="inline")
size = len(msg.as_bytes())
if dry:
    print("보내지 않음", post["subject"], len(cids), "장", size // 1024, "KB"); sys.exit()
with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=60) as s:
    s.login(user, password.replace(" ", "")); s.send_message(msg)
print("보냄", post["subject"], len(cids), "장", size // 1024, "KB")
