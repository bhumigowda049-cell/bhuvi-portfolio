import pymupdf
import sys

def extract_text(pdf_path):
    doc = pymupdf.open(pdf_path)
    text = ""
    for page in doc:
        text += page.get_text()
    with open("resume.txt", "w", encoding="utf-8") as f:
        f.write(text)

if __name__ == "__main__":
    extract_text("../BHUMIKA P - Resume.pdf")
