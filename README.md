# श्री माँ बगलामुखी माता मंदिर (नलखेड़ा, मध्य प्रदेश)
## Official Spiritual Web Portal & Puja Booking System

॥ ॐ ह्लीं बगलामुख्यै नमः ॥

A premium, modern, 2026-era spiritual web application for the ancient **Maa Baglamukhi Mata Temple located in Nalkheda, District Agar Malwa, Madhya Pradesh, India**.

---

## 🌟 Key Highlights & Architectural Features

### 1. Devotional Visual Experience & 3D Atmosphere
- **Canvas Particle Aura:** Dynamic floating golden dust, divine light rays, and interactive drifting marigold petals.
- **Interactive Brass Temple Bell (घंटी):** Resonates with authentic physics-based swinging animation and pure 432Hz harmonic brass acoustic chime using Web Audio API (user-triggered, muted by default, no autoplay).
- **Akhand Diya (अखण्ड ज्योति):** Interactive prayer lamp offering counter with divine blessings popup.
- **Traditional Color Palette:** Deep Pitambari gold (`#E5A910`), holy vermilion/sindoor (`#88131B`), sanctum maroon (`#2B0709`), and warm temple sandalwood cream (`#FDFBF7`).

### 2. Mobile-First & Ultra Responsive Design
- Optimized for all viewport sizes: **320px, 375px, 390px, 414px, 768px, 1024px, 1280px, 1440px+**.
- **Mobile Sticky Action Bar:** `[📞 Call] [💬 WhatsApp] [🙏 Book Puja]` pinned to the viewport bottom on mobile devices for instant devotee engagement.
- Compact sticky navigation bar with full mobile slide-out drawer.
- Bilingual Language Switcher: **हिन्दी (Default) | English**.

### 3. Puja & Havan Enquiry / Booking Engine
- Dedicated service showcases for:
  - माँ बगलामुखी विशेष हवन (Special Havan)
  - शत्रु बाधा निवारण एवं विजय अनुष्ठान (Shatru Badha Nivaran)
  - नवरात्रि महा अनुष्ठान (Navratri Maha Anushthan)
  - नवग्रह शांति एवं तंत्रोक्त पूजन (Grah Shanti Puja)
  - महामृत्युंजय जाप एवं आरोग्य हवन (Mahamrityunjaya Havan)
  - व्यक्तिगत संकल्प एवं षोडशोपचार पूजा (Sankalp Puja)
- Full-featured booking form with client/server validation, MongoDB storage, and instant one-click WhatsApp confirmation.

### 4. Admin Management Dashboard
- **Access Route:** `/admin`
- **Default Password:** `baglamukhi_admin_pass_2026`
- Real-time counters: Total enquiries, new, confirmed, and today's requests.
- Status management: `New` ➔ `Contacted` ➔ `Confirmed` ➔ `Completed` ➔ `Cancelled`.
- One-click devotee WhatsApp message and phone dialer.
- Review and manage general devotee queries.

### 5. SEO & Local SEO
- Integrated JSON-LD Schemas:
  - `HinduTemple` / `PlaceOfWorship` / `TouristAttraction` schema.
  - `FAQPage` schema.
  - `BreadcrumbList` schema.
- Dynamic `sitemap.xml` and `robots.txt`.
- Highly targeted local keywords for Nalkheda, Agar Malwa, and Ujjain/Indore pilgrims.

---

## 🛠️ Technology Stack

- **Frontend:** Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS
- **Motion & Audio:** Framer Motion, HTML5 Canvas, Web Audio API
- **Icons:** Lucide React & Sacred Indian motifs
- **Backend:** Next.js Route Handlers / REST APIs
- **Database:** MongoDB & Mongoose (with in-memory fallback for local development)
- **Deployment:** Zero-config deployable on Vercel, Railway, Render, or VPS

---

## 🚀 Getting Started

### 1. Environment Setup
Create `.env.local` or edit existing configuration:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_TEMPLE_NAME=श्री माँ बगलामुखी माता मंदिर
NEXT_PUBLIC_TEMPLE_LOCATION=नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश
NEXT_PUBLIC_TEMPLE_PHONE=+917470672478
NEXT_PUBLIC_WHATSAPP_NUMBER=917470672478
MONGODB_URI=mongodb://127.0.0.1:27017/baglamukhi_temple
ADMIN_SECRET_KEY=baglamukhi_admin_pass_2026
```

### 2. Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
npm run start
```

---

## 🏛️ Official References
- [Agar Malwa District Official Portal (NIC)](https://agarmalwa.nic.in/en/tourist-place/baglukhi-mata-temple-nalkheda/)
- [Nalkheda Timings Reference](https://nalkheda.in/temple-timings.html)
- [Maa Baglamukhi Devotional Reference](https://mabaglamukhi.com/)
