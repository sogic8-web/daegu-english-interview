#!/usr/bin/env python3
"""src/ 의 조각을 하나의 index.html 로 묶는다 (GitHub Pages / 오프라인 단일 파일)."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "src"

shell = (SRC / "shell.html").read_text(encoding="utf-8")
css = (SRC / "styles.css").read_text(encoding="utf-8")
questions = (SRC / "questions.js").read_text(encoding="utf-8")
app = (SRC / "app.js").read_text(encoding="utf-8")

out = shell.replace("/*__CSS__*/", css)
out = out.replace("/*__QUESTIONS__*/", questions)
out = out.replace("/*__APP__*/", app)

(ROOT / "index.html").write_text(out, encoding="utf-8")
print(f"index.html written: {len(out):,} bytes")
