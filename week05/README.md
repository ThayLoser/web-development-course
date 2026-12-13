# Week 05 — Standalone React 18 & Tailwind CSS Applications

[← Back to Course Root](../README.md)

Transition from Vanilla JS to declarative UI programming with standalone React 18 and Tailwind CSS across a central week portal and three interactive mini-applications.

## 📂 Directory Structure

```text
week05/
├── index.html                 # Navigation portal linking Exercise 1–3
├── Exercise1/
│   └── index.html             # 12 con giáp (React 18 + automatic emoji/image fallback)
├── Exercise2/
│   ├── index.html             # Interactive Bàn Cờ Tướng with rule validation
│   └── CoTuong_imgs/          # Chess board and piece images
├── Exercise3/
│   ├── index.html             # E-Commerce Product Catalog & Detail view
│   ├── data.js                # 20-product, 4-category ES module dataset
│   └── imgs/                  # Local product images (p1.png–p20.png)
└── README.md
```

## 🎯 Assignments Overview

- **Portal ([index.html](./index.html))**: Hub ("Bài Tập Tuần 05") linking directly to all three exercises.
- **Exercise 1 — 12 con giáp ([Exercise1/index.html](./Exercise1/index.html))**: Recreates the Week 01 Zodiac showcase in React with gradient cards and automatic emoji/image fallback handling.
- **Exercise 2 — Bàn Cờ Tướng ([Exercise2/index.html](./Exercise2/index.html))**: Full Chinese Chess board supporting both drag-and-drop and click-to-move with rule enforcement (horse leg blocking, elephant river boundary & eye blocking, advisor/general palace constraints, and cannon capture mounts).
- **Exercise 3 — Cửa Hàng Sản Phẩm ([Exercise3/index.html](./Exercise3/index.html))**: Displays 20 products from [data.js](./Exercise3/data.js) across 4 categories (`men's clothing`, `jewelery`, `electronics`, `women's clothing`), supporting sidebar category filtering and a detail inspection view.

## 🚀 How to Run

> **Recommended**: Serve `Exercise3` over HTTP to load `data.js` through its dynamic ES module import. If the import fails (for example, when opened via `file://`), the catalog uses its embedded dataset.

```bash
cd week05
python -m http.server 8000
# Open http://localhost:8000/
```
