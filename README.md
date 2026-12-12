# Forever Arattrika — An Immersive Birthday Experience

A cinematic, premium birthday website created as a personal surprise for Arattrika.

## ✨ Quick Start

1. Install dependencies (run in project root):
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Open your browser at `http://localhost:5173`

## 🚀 Production Build & Deployment

1. Build the production version:
   ```bash
   npm run build
   ```

2. The build will generate a `dist` folder with optimized assets.

3. Deploy to Vercel:
   - Create a new project on [vercel.com](https://vercel.com)
   - Connect your GitHub repository
   - Deploy the `main` branch
   - Set `VERCEL_PROJECT_ENV=production` in project settings
   - The site will be available at a public HTTPS URL

## 📁 Project Structure

```
forever-arattrika/
├── public/
│   ├── favicon.svg
│   └── assets/
│       ├── photos/
│       │   ├── photo-1.jpg
│       │   ├── photo-2.jpg
│       │   └── photo-3.jpg
│       └── music/
│           └── background-music.mp3
├── src/
│   ├── components/
│   │   ├── Entrance/
│   │   ├── Hero/
│   │   ├── Gallery/
│   │   ├── Letter/
│   │   ├── Wishes/
│   │   ├── Surprise/
│   │   └── Finale/
│   ├── components/
│   │   ├── MusicContext.jsx
│   │   ├── MusicPlayer/
│   │   ├── CursorGlow.jsx
│   │   └── Buttons/
│   ├── data/
│   │   └── content.js
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   ├── main.jsx
│   └── App.jsx
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Design Highlights

- **Luxury aesthetic**: Midnight black, deep plum, dusty rose, champagne gold
- **Cinematic animations**: GSAP + Framer Motion with smooth transitions
- **Interactive particles**: Golden dust, floating stars, animated petals
- **Premium photo gallery**: Polaroid-inspired masonry layout with full-screen lightbox
- **Background music**: Floating player with equalizer, volume control, playback state persistence
- **Mobile-first**: Perfect experience on tablets and phones
- **Accessibility**: Respects `prefers-reduced-motion` preferences

## 📸 Assets Required

- **Photos**: 3+ high-quality images of Arattrika (placed in `public/assets/photos/`)
- **Music**: One MP3 file for background music (placed in `public/assets/music/`)

Edit `src/data/content.js` to customize:
- Hero photo path
- Gallery photo order and captions
- Birthday letter message
- Wishes text
- Surprise message

## 🛠️ Technical Stack

- **React 18** + **Vite 5** for fast development
- **Framer Motion** + **GSAP** for animations
- **Lucide React** for icons
- **Canvas API** for particle effects
- **CSS Variables** for design system
- **LocalStorage** for music player state persistence

## 🎯 Features

- **Cinematic entrance** with animated particles and glowing button
- **Hero section** with editorial photo frame and parallax effects
- **Interactive gallery** with masonry layout and full-screen lightbox
- **Animated envelope** that opens with the personalized letter
- **Six wish cards** with unique animations and decorative elements
- **Surprise box** that bursts with golden particles and confetti
- **Final celebration** with fireworks, glowing icons, and replay button
- **Responsive design** for desktop, tablet, and mobile
- **SEO-friendly** metadata and semantic HTML

## 📝 License

This project is created for personal, non-commercial use. All assets (photos, music) must be provided by the user and remain their property.

## 🎉 Ready to Deploy!

The project is fully functional with all sections implemented, animations working, and the music player ready. Simply add your photos and music, customize the messages in `src/data/content.js`, run `npm run build`, and deploy to Vercel for a shareable public URL!

---

*Built with love for Arattrika's special day — an unforgettable digital birthday experience.*

## Fix applied

- Fixed the `CursorGlow.jsx` stylesheet import so it correctly points to `src/components/Particles/Particles.css`.
- Checked all relative JavaScript/JSX/CSS imports in `src`; no other unresolved local imports were found.

