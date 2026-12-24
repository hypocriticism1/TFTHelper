"""임시: Blogger가 어떤 메일 구조를 받는지 시험한다. 확인 뒤 지운다."""
import glob, io, os, smtplib
from email.message import EmailMessage
from PIL import Image
u, p, to = (os.environ[k].strip() for k in ("GMAIL_USER", "GMAIL_APP_PASSWORD", "BLOGGER_EMAIL"))
files = sorted(glob.glob("out/*/post/*.jpg"))
def jpg(f, w=None, q=88):
    im = Image.open(f).convert("RGB")
    if w: im = im.resize((w, im.height * w // im.width), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, "JPEG", quality=q); return b.getvalue()
def mail(name, imgs, inline, alt):
    m = EmailMessage(); m["Subject"], m["From"], m["To"] = "시험 " + name, u, to
    body = "<p>시작</p>" + "".join(f'<h2 id="d{i}">덱 {i}</h2><p>' + (f'<img src="cid:i{i}@t" width="480">' if inline else "") + '</p><p><a href="#top">맨 위로</a></p>' for i in range(len(imgs))) + "<p>끝</p>"
    if alt: m.set_content("본문"); m.add_alternative(body, subtype="html"); part = m.get_payload()[1]
    else: m.set_content(body, subtype="html"); part = m
    for i, b in enumerate(imgs):
        if inline: part.add_related(b, "image", "jpeg", cid=f"<i{i}@t>", filename=f"i{i}.jpg", disposition="inline")
        else: m.add_attachment(b, "image", "jpeg", filename=f"i{i}.jpg")
    print(name, len(m.as_bytes()) // 1024, "KB"); return m
small = [jpg(f, 720, 70) for f in files]
ms = [mail("A 1장 본문삽입", [jpg(files[0])], True, False), mail("B 1장 본문삽입+텍스트", [jpg(files[0])], True, True),
      mail("C 1장 첨부", [jpg(files[0])], False, True), mail("D 9장 작게 본문삽입+텍스트", small, True, True), mail("E 9장 원본 본문삽입+텍스트", [jpg(f) for f in files], True, True)]
with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=60) as s:
    s.login(u, p.replace(" ", ""))
    for m in ms: s.send_message(m)
