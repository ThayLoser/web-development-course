# Week 06 — React Hooks, ReqRes Users App & Part 2 Mastery Lab

[← Back to Course Root](../README.md)

Deep dive into React component rendering, purity, StrictMode, and Hooks (`useState`, `useEffect`, cleanup & async patterns) across two standalone browser apps: the **ReqRes Users Search & Pagination App** and the **ReactJS (Part 2) Interactive Mastery Lab**.

## 📂 Directory Structure

```text
week06/
├── index.html                 # ReqRes Users App (Search & Pagination)
├── script.js                  # React Hooks state, search filtering & pagination logic
├── styles.css                 # Styling for Users App
├── index/                     # ReactJS (Part 2) Interactive Mastery Lab
│   ├── index.html             # Interactive lab UI ("ReactJS (Part 2) Mastery")
│   ├── script.js              # Interactive demos & code lab logic
│   ├── styles.css             # Lab styling
│   ├── KNOWLEDGE_BASE.md      # Comprehensive Week 06 React Hooks reference notes
│   └── week06.pdf             # Official Week 06 lecture slides
└── README.md
```

## 🧩 Modules Included

| Module | Location | Purpose |
|--------|----------|---------|
| **ReqRes Users App** | [index.html](./index.html) | Searchable, paginated user directory powered by React Hooks ([script.js](./script.js), [styles.css](./styles.css)) |
| **ReactJS Part 2 Mastery Lab** | [index/index.html](./index/index.html) | Interactive playground and structured concepts from [week06.pdf](./index/week06.pdf) |
| **Knowledge Base Notes** | [index/KNOWLEDGE_BASE.md](./index/KNOWLEDGE_BASE.md) | Markdown companion covering render/commit pipeline, purity, and `useEffect` cleanup |

## 🚀 How to Run

Serve from `week06/` (or repository root) using a local HTTP server so relative assets and Markdown/script files load cleanly:

```bash
cd week06
python -m http.server 8000
# Users App:     http://localhost:8000/
# Mastery Lab:   http://localhost:8000/index/
```
