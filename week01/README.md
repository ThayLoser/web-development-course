# Week 01 — HTML5 Fundamentals & Team Site

[← Back to Course Root](../README.md)

Foundational static HTML5 exercises covering semantic page structure, multimedia embedding, table/grid layouts, and multi-page relative navigation.

## 📂 Directory Structure

```text
week01/
├── 12 con giáp.html                 # 12 Vietnamese Zodiac Animals page
├── 24120224.html                    # Individual student profile page
├── 24120224_NguyenAnhThai/          # 3-member collaborative group site
│   ├── index.html                   # Group home ("Thông tin nhóm bạn của Nguyễn Anh Thái")
│   ├── images/                      # Group & member image assets
│   └── members/
│       ├── raphinha/index.html      # Member profile: Raphinha
│       ├── thai/index.html          # Member profile: Nguyen Anh Thai
│       └── yamal/index.html         # Member profile: Lamine Yamal
├── docs/
│   └── week01.pdf                   # Week 01 lecture & assignment slides
├── images/
│   └── body_background.jpg          # Shared background asset
└── README.md
```

## 📄 Pages Included

| Page | Entry File | Highlights |
|------|------------|------------|
| **12 Con Giáp** | [12 con giáp.html](./12%20con%20gi%C3%A1p.html) | Multi-section Zodiac cards with themed styling and local imagery |
| **Student Profile** | [24120224.html](./24120224.html) | Single-page personal portfolio for student `24120224` |
| **Team Portal** | [24120224_NguyenAnhThai/index.html](./24120224_NguyenAnhThai/index.html) | Shared navigation across 3 individual member pages (`thai`, `raphinha`, `yamal`) |

## 🚀 How to Run

Open any `.html` file directly in your browser or serve the folder locally:

```bash
cd week01
python -m http.server 8000
# Open http://localhost:8000/24120224_NguyenAnhThai/
```
