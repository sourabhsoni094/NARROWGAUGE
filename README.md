# Narrow Gauge — Hospitality Collective

A modern, responsive, and accessible web application for **Narrow Gauge**, a premier hospitality collective established on Shivpuri Road in **Sheopur, Madhya Pradesh**. 

Narrow Gauge operates three distinct culinary and event experiences under one unified parent brand:
1. **Narrow Gauge Restaurant** — Multi-cuisine family dining (North Indian, Chinese, Pizzas, Shakes & Coolers)
2. **NG Catters** (NG Caterers) — Bespoke wedding, banquet, and outdoor catering across Madhya Pradesh
3. **Uknow Café** — Contemporary café & shake lounge crafted for youth hangouts, iced coffees, and slow conversations

---

## 📍 Verified Business Information

| Attribute | Details |
|---|---|
| **Location** | Opposite Badminton Court, Shivpuri Road, Sheopur, Madhya Pradesh 476337 |
| **Google Maps** | [maps.app.goo.gl/8xw5Zs2vndMi1Dbq5](https://maps.app.goo.gl/8xw5Zs2vndMi1Dbq5) |
| **Google Rating** | ⭐ **4.1 / 5.0** (364+ verified customer reviews) |
| **Operating Hours** | **11:00 AM – 10:45 PM** Daily (Monday – Sunday) |
| **Direct Phone** | [+91 93004 21131](tel:+919300421131) |
| **WhatsApp Desk** | [+91 93004 21131](https://wa.me/919300421131) |
| **Email** | [contact@narrowgaugehospitality.com](mailto:contact@narrowgaugehospitality.com) |

---

## 📱 Official Social Media Channels

Each brand under the Narrow Gauge umbrella maintains an active, dedicated Instagram presence:

- **Narrow Gauge Restaurant:** [@narrowgaugeofficial](https://www.instagram.com/narrowgaugeofficial/) — *Daily dining specials, kitchen highlights, and family moments.*
- **NG Catters:** [@ngcaterers](https://www.instagram.com/ngcaterers/) — *Royal wedding spreads, live food counters, and celebration setups across MP.*
- **Uknow Café:** [@cafeuknow](https://www.instagram.com/cafeuknow/) — *Signature thick shakes, iced cold brews, mocktails, and café vibes.*

---

## 🏛️ Website Architecture & Dedicated Pages

The website uses hash-based client-side routing with browser history synchronization:

| Route | Page | Purpose & Content |
|---|---|---|
| `#/` | **Home** | Parent brand portal, verified location bar, 3-service cards, brand philosophy, gallery, and contact desk. |
| `#/restaurant` | **Narrow Gauge Restaurant** | Dedicated dining page with verified hours, cuisine details, instant search, category filters, official prices, table booking, and PDF print export. |
| `#/catering` | **NG Catters** | Outdoor and wedding catering showcase, service tiers (Weddings, Corporate, Private), 3-step catering process, and interactive custom proposal inquiry form. |
| `#/cafe` | **Uknow Café** | Youth café lounge page featuring handcrafted thick shakes, cold brews with ice cream, mojitos, pizzas, and booth reservations. |
| `#/about` | **About** | Origin story inspired by the historic Gwalior–Sheopur Kalan Narrow Gauge railway, 4 core pillars, and local culinary heritage. |
| `#/contact` | **Contact** | Interactive inquiry form, embedded Google Maps iframe, 1-tap call/WhatsApp triggers, and official social media directory. |

---

## 🎨 Design

- Warm cream, deep red and mustard, with teal for Uknow Café. Light mode is the default and visitors can switch to dark.
- Every colour is a CSS variable in `src/index.css`. Change it there and all pages follow.
- Headings use Bricolage Grotesque and text uses Plus Jakarta Sans.
- Railway touches: the track line between sections and ticket-shaped price tags.

### Replacing the stock photos

Photos live in `public/photos`. Save your own picture over the same file name (WebP, about 1200px wide) and it appears everywhere that photo is used. To give another menu item a photo, add its id to `DISH_PHOTOS` in `src/data/photos.ts`.

### Orders and motion

Visitors add dishes to an order (`OrderContext.tsx`, `Order.tsx`), saved on their phone until they send it on WhatsApp. No payment is taken. Animations are in `src/index.css` and are switched off for visitors who prefer reduced motion.

### Bookings

All forms open WhatsApp with the details filled in. The number is `contact.whatsapp` in `src/data/brandData.ts` (digits only, with country code).

---

## 🛠️ Tech Stack & Dependencies

- **Frontend Library:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with custom font families and color tokens
- **Icons:** [Lucide React](https://lucide.dev/) + custom vector SVG components

---

## 📁 Project Structure

```text
public/logos, public/photos   Images
src/App.tsx                   Page switching, booking dialog, photo viewer
src/pages/                    One file per page
src/components/               Shared pieces (Navbar, Footer, BookingForm, MenuList, ui)
src/data/brandData.ts         Menu, prices, hours, phone, address
src/data/photos.ts            Which photo goes where
src/utils/                    WhatsApp links, opening hours, routes
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (version 18 or higher recommended)
- npm or yarn

### Installation
Clone or navigate to the repository directory and install dependencies:
```bash
npm install
```

### Development Server
Run the local Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) in your web browser.

### Production Build
Build the optimized production bundles:
```bash
npm run build
```
Preview the production build locally:
```bash
npm run preview
```

---

## 📜 License & Credits

- **Brand:** Narrow Gauge Hospitality, Sheopur, Madhya Pradesh
- **Design & Engineering:** Custom tailored for Narrow Gauge Hospitality
- © All rights reserved.