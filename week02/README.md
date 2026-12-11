# Week 02 — Responsive CSS Frameworks Comparison

[← Back to Course Root](../README.md)

Side-by-side responsive layout implementations comparing **Vanilla CSS**, **Bootstrap 5**, and **Tailwind CSS** across two visual design exercises (`Example1/` and `Example2/`).

## 📂 Directory Structure

```text
week02/
├── Example1/
│   ├── bootstrap.html         # Bootstrap 5 responsive grid & utilities
│   ├── css.html               # Custom Flexbox / Grid + media queries
│   └── tailwindcss.html       # Tailwind CSS utility-first layout
├── Example2/
│   ├── bootstrap.html         # Ví dụ 2 - Bootstrap Responsive
│   ├── css.html               # Ví dụ 2 - Vanilla CSS Responsive
│   └── tailwindcss.html       # Ví dụ 2 - Tailwind CSS Responsive
└── README.md
```

Every folder contains the same responsive design implemented with three different CSS methodologies for side-by-side comparison.

## 🔍 Framework Comparison

| Approach | Files | Styling Strategy | Best For |
|----------|-------|------------------|----------|
| **Vanilla CSS** | [Example1/css.html](./Example1/css.html), [Example2/css.html](./Example2/css.html) | Hand-written Flexbox/Grid rules and `@media` breakpoints | Full control, zero external runtime dependencies |
| **Bootstrap 5** | [Example1/bootstrap.html](./Example1/bootstrap.html), [Example2/bootstrap.html](./Example2/bootstrap.html) | Prebuilt responsive grid classes and UI components | Rapid prototyping with standardized UI widgets |
| **Tailwind CSS** | [Example1/tailwindcss.html](./Example1/tailwindcss.html), [Example2/tailwindcss.html](./Example2/tailwindcss.html) | Composable utility classes (`flex`, `grid`, `md:`, `lg:`) | Fast custom responsive styling directly in markup |

## 🚀 How to Run

Open any HTML file directly in Chrome/Edge/Firefox and toggle DevTools responsive mode (`375px`, `768px`, `1280px`) to compare breakpoint behavior across the three implementations:

```bash
cd week02
python -m http.server 8000
# Example: http://localhost:8000/Example1/css.html
```
