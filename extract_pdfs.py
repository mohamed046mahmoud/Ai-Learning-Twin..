from pathlib import Path
from pypdf import PdfReader

ROOT_FOLDER = Path.home() / "Downloads" / "pdfs"
OUTPUT_DIR = Path.home() / "Downloads" / "extracted_txt"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

combined_file = OUTPUT_DIR / "all_chapters_lessons.txt"
chapters_text = {}

pdf_files = sorted(ROOT_FOLDER.rglob("*.pdf"))

with combined_file.open("w", encoding="utf-8") as all_out:
    for pdf_path in pdf_files:
        # مثال للمسار النسبي: Ch7-20261208.../Ch7/lesson 29/file.pdf
        relative_parts = pdf_path.relative_to(ROOT_FOLDER).parts

        # لو فيه فولدر فرعي زي Ch7 بعد Ch7-... ناخده كاسم شابتر أنظف
        if len(relative_parts) >= 3:
            chapter_name = relative_parts[1]
            lesson_path = " / ".join(relative_parts[1:-1])
        else:
            chapter_name = relative_parts[0] if len(relative_parts) > 1 else "عام"
            lesson_path = " / ".join(relative_parts[:-1])

        reader = PdfReader(pdf_path)
        pages_text = []
        for idx, page in enumerate(reader.pages, start=1):
            txt = page.extract_text() or ""
            if txt.strip():
                pages_text.append(f"--- صفحة {idx} ---\n{txt.strip()}")

        full_doc_text = "\n\n".join(pages_text)

        header = (
            f"\n========================================\n"
            f"الشابتر: {chapter_name}\n"
            f"المسار: {lesson_path}\n"
            f"الملف: {pdf_path.name}\n"
            f"========================================\n\n"
        )

        all_out.write(header + full_doc_text + "\n\n")
        chapters_text.setdefault(chapter_name, []).append(header + full_doc_text)
        print(f"تم: {lesson_path} -> {pdf_path.name}")

for chapter, blocks in chapters_text.items():
    safe_name = "".join(c if c.isalnum() or c in (" ", "_", "-") else "_" for c in chapter).strip()
    chapter_file = OUTPUT_DIR / f"{safe_name}.txt"
    chapter_file.write_text("\n\n".join(blocks), encoding="utf-8")

print(f"\nتم استخراج {len(pdf_files)} ملف PDF داخل: {OUTPUT_DIR}")