"""从 GitHub Pages 的静态资源重建离线单文件。仅需要 Python 3.9 或更高版本。"""
import base64
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def encoded(path):
    return base64.b64encode((ROOT / path).read_bytes()).decode("ascii")

def payload(key, path):
    return f'<script type="application/octet-stream" id="{key}">{encoded(path)}</script>'

def inline_script(match):
    code = (ROOT / match[1]).read_text(encoding="utf-8").replace("</script", r"<\/script")
    return f"<script>{code}</script>"

def inline_style(match):
    return "<style>" + (ROOT / match[1]).read_text(encoding="utf-8") + "</style>"

def build():
    template = (ROOT / "index.html").read_text(encoding="utf-8")
    bundle = (ROOT / "assets/course.js").read_text(encoding="utf-8")
    data = json.loads(bundle.strip().removeprefix("window.MATRIX_DATA = ").removesuffix(";"))
    books = []
    for doc in data["docs"]:
        folder = "PPT" if doc["id"] <= 4 else "buaa-matrix-theory"
        path = ROOT / folder / doc["name"]
        if not path.is_file() or not path.read_bytes().startswith(b"%PDF"):
            raise ValueError(f"缺少 PDF 或格式有误 {path}")
        books.append(payload("book" + str(doc["id"]), path))
    if len(books) != 6:
        raise ValueError("应包含四章课件及两份复习资料")
    reader = payload("reader64", "assets/vendor/pdf.min.js") + payload("worker64", "assets/vendor/pdf.worker.min.js")
    html = re.sub(r'<link rel="stylesheet" href="(assets/[^"]+)">', inline_style, template)
    html = re.sub(r'<script src="(assets/[^"]+)"></script>', inline_script, html)
    html = html.replace("<!-- reader files -->", reader).replace("<!-- documents -->", "\n".join(books))
    if 'src="assets/' in html or 'href="assets/' in html:
        raise ValueError("仍有外部样式或脚本依赖")
    target = ROOT / "offline/矩阵理论·交互学习手册.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_bytes(html.encode("utf-8"))
    print(f"已生成 {target.name}（{target.stat().st_size / 1_000_000:.1f} MB）")

if __name__ == "__main__":
    build()
