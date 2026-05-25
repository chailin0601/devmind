# DevMind — AI Coding Assistant

> Asisten coding berbasis **Xiaomi MiMo API**. Tanya, jelaskan, review, generate, refactor, dan debug kode langsung dari browser.

---

## ✨ Fitur

- 💬 **6 Mode Chat**: Ask, Explain, Review, Generate, Refactor, Debug
- 🎯 **Sub-opsi per mode**: focus review, level explain, bahasa & style generate
- 🎨 **Dark UI** dengan syntax highlighting
- 📋 **Copy code** satu klik
- 🔄 **Multi-turn conversation** dengan konteks
- ⚡ **Powered by Xiaomi MiMo** (OpenAI-compatible API)

---

## 🚀 Setup Lokal

### 1. Install

```bash
unzip devmind.zip
cd devmind
npm install
```

### 2. Konfigurasi API Key

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:

```env
MIMO_API_KEY=your_mimo_api_key_here
MIMO_BASE_URL=https://api.xiaomimimo.com/v1
MIMO_MODEL=MiMo-7B-RL
```

Dapatkan API key di [platform.xiaomimimo.com](https://platform.xiaomimimo.com)

### 3. Jalankan

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000)

---

## 🌐 Deploy ke Vercel (Link Demo)

### Via GitHub

1. Push repo ke GitHub
2. Buka [vercel.com/new](https://vercel.com/new) → Import repo
3. Tambah **Environment Variables**:
   - `MIMO_API_KEY` = API key MiMo kamu
   - `MIMO_BASE_URL` = `https://api.xiaomimimo.com/v1`
   - `MIMO_MODEL` = `MiMo-7B-RL`
4. Klik **Deploy** → dapat URL `https://devmind-xxx.vercel.app`

### Via CLI

```bash
npm install -g vercel
vercel
```

---

## 🤖 Model MiMo yang Tersedia

| Model | Keunggulan |
|-------|-----------|
| `MiMo-7B-RL` | Reasoning, code review, debugging ⭐ recommended |
| `MiMo-7B-SFT` | Fast generation, quick answers |
| `MiMo-VL-7B-RL` | Multimodal (kode + gambar) |

---

## 📁 Struktur Project

```
devmind/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   └── api/chat/route.ts     ← MiMo API via OpenAI SDK
├── components/
│   ├── ChatWindow.tsx         ← Main UI + state
│   ├── MessageBubble.tsx      ← Render pesan
│   ├── ModeSelector.tsx       ← 6 mode buttons
│   ├── ModeOptions.tsx        ← Sub-opsi per mode
│   └── CodeBlock.tsx          ← Syntax highlight + copy
├── lib/
│   ├── types.ts
│   └── highlight.ts
└── .env.local.example
```

---

## 📄 Lisensi

MIT
