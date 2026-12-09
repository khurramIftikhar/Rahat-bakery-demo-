# 🥐 Rahat Since 1950

<div align="center">

<img src="public/assets/aistudio/cropped-logo-1-120x62_83b5fdff.png" alt="Rahat Since 1950" width="140" />

<br />

![React](https://img.shields.io/badge/React-19.0.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-7.0.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)

### Seven Decades of Lahore's Finest Bakes, Mithai & Savouries

A multi-page e-commerce web application and online ordering storefront for Rahat Since 1950, featuring 30 handcrafted menu items across 7 bakery counters, a tiered celebration cake configurator, an interactive brand chronicle, a 9-branch domestic and international store locator, and Docker + Nginx deployment.

**Features • Demo • Tech Stack • Installation • Project Structure • Docker Deployment**

</div>

---

## 📋 Overview

Rahat Since 1950 brings the heritage of Lahore Cantt's landmark St. John Building bakery to the web as a responsive multi-page Single Page Application (SPA).

Customers can browse 30 menu items with individual 4:3 culinary photography, select weights and portions inline, design custom multi-tier cakes with instant PKR pricing, explore the brand's history since 1947, and locate domestic and international outlets.

## 🎯 Key Highlights

- **5-Page Hash-Routed Storefront:** Dedicated views for Home (`#/`), Online Menu (`#/menu`), Custom Cakes (`#/cakes`), Our Story (`#/heritage`), and Outlets (`#/outlets`).
- **30 Handcrafted Menu Items:** Individual photography across 7 counters: Cakes, Biscuits & Rusk, Mithai, Patties & Snacks, Fast Food, Muffins & Pastries, and Gift & Tea Boxes.
- **Live Tiered Cake Configurator:** Configure 1-tier (3 LB) to 4-tier (16 LB) cakes with sponge pairings, exterior finishes, ribbon messages, and instant PKR pricing.
- **Persistent Order Bag & Checkout:** Delivery or Pickup mode, branch selection, saved favourites, and a simulated 3-stage order tracker backed by localStorage.
- **Docker + Nginx Setup:** Multi-stage Node 22 build serving static assets through Nginx on port 3000.

## ✨ Features

### Online Ordering & Menu Explorer (`#/menu`)

#### 🎂 Interactive Filtering & Sorting

- Browse all 7 category counters or filter by taste profile (All, Signature, Sweet, Savoury), saved favourites, and keyword search.
- Sort items by Featured, Price: Low to High, Price: High to Low, or Fastest Prep.
- Switch weights and portions directly on each card (1 LB, 2 LB, 250g, 500g, 1 KG, etc.).
- Open the customization modal for add-ons and cake ribbon messages.

#### 🛍️ Slide-Over Order Bag & Order Tracking

- Toggle between Delivery (Rs. 180 fee, free on orders Rs. 2,500+) and Branch Pickup.
- Select from 5 online-ordering Lahore kitchens:
  - Lahore Cantt
  - Gulberg III
  - DHA Phase 5
  - Model Town
  - Nespak Society
- Checkout with Cash on Delivery or Card on Delivery.
- Follow simulated order progress:
  - Order Confirmed
  - Fresh Baking & Packing
  - Out for Delivery

### Custom Celebration Cakes (`#/cakes`)

#### 🎨 Wedding & Milestone Cake Atelier

- Choose an occasion:
  - Wedding / Walima
  - Nikkah / Engagement
  - Milestone Birthday
  - Corporate Anniversary
- Configure tiers, from 1-Tier 3 LB (Rs. 5,400) up to 4-Tier 16 LB (Rs. 31,800).
- Choose from 5 sponge and cream pairings and 3 exterior finishes.
- Enter an event date and ribbon inscription.
- Add the custom cake directly to the Order Bag or request a pastry chef callback using a generated `CAKE-XXXX` reference.

### Heritage & Store Locator (`#/heritage` and `#/outlets`)

#### 📜 Interactive Heritage Chronicle (`#/heritage`)

- Explore milestones from:
  - 1947 — Makori to Lahore
  - 1950 — St. John Building / Rahat Market
  - 1977 — Trademark registration
  - Today — 40+ global outlets and 30,000+ daily guests
- Review the 4 kitchen craftsmanship pillars behind Rahat's baked goods and mithai.

#### 🌍 Outlets Directory & Franchise Portal (`#/outlets`)

- Browse 9 featured branches:
  - Lahore: 5 branches
  - Punjab & KPK: Islamabad F-7 and Peshawar University Road
  - International: Toronto / Scarborough and Dubai / Al Karama
- Switch your active Lahore ordering kitchen directly from the store locator.
- Submit a franchise inquiry using a generated `FRN-1950-XXX` reference.

## 🎬 Demo

### Customer Ordering Flow

1. **Home (`#/`)** — Explore signature counters, delivery information, and quick category links.
2. **Online Menu (`#/menu`)** — Filter 30 items, select weights and portions, save favourites, and add products to the bag.
3. **Custom Cakes (`#/cakes`)** — Build a multi-tier celebration cake with real-time PKR pricing.
4. **Order Bag** — Confirm delivery or pickup details and follow simulated kitchen preparation stages.

### Brand & Outlets Flow

1. **Our Story (`#/heritage`)** — Explore the 1947–Today timeline and brand history.
2. **Outlets (`#/outlets`)** — Browse Lahore, Islamabad, Peshawar, Toronto, and Dubai branches or submit a franchise inquiry.

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| React 19.0.1 | Component architecture and React hooks |
| TypeScript 7.0.2 | Static typing across application data and state |
| Tailwind CSS 4.3.3 | Utility-first styling |
| Lucide React 0.546.0 | SVG icons |
| Motion 12.23.24 | UI animation utilities |
| Google Fonts | Cormorant Garamond, Plus Jakarta Sans, and JetBrains Mono |

### Build & Containerization

| Technology | Purpose |
|---|---|
| Vite 8.3.0 | Development server and production bundler |
| Docker | Containerization |
| Docker Compose | Container service management |
| Nginx | Static web server and SPA routing |

## 📦 Installation

### Prerequisites

- Node.js 20+ and npm (for local development).
- Docker Desktop with Docker Compose (for containerized deployment).

### Option 1: Docker Deployment

```bash
# Clone the repository
git clone https://github.com/khurramIftikhar/Rahat-bakery-demo-.git

# Navigate into the project directory
cd Rahat-bakery-demo-

# Build and start the container
docker compose up -d --build

# Open the application
# http://localhost:3000
```

### Option 2: Local Development

```bash
# Clone the repository
git clone https://github.com/khurramIftikhar/Rahat-bakery-demo-.git

# Navigate into the project directory
cd Rahat-bakery-demo-

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server on port 3000 |
| `npm run build` | Build production files into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run TypeScript type checking |

## 🚀 Usage

### Hash-Based Routes

| Route | Description |
|---|---|
| `#/` | Storefront landing page, hero section, signature counters, and highlights |
| `#/menu` | Menu catalog with category filters, search, sorting, and branch selection |
| `#/cakes` | Custom cake builder and cake customization |
| `#/heritage` | Brand story, timeline, and kitchen craftsmanship |
| `#/outlets` | Domestic and international branch directory and franchise inquiry |

### Browser Persistence (localStorage)

User selections are saved locally in the browser and persist across page switches and reloads.

| localStorage Key | Stored Data |
|---|---|
| `rahat_1950_bag_v1` | Cart items, variants, add-ons, and inscriptions |
| `rahat_1950_favs_v1` | Saved favourite items |
| `rahat_1950_branch_v1` | Selected Lahore kitchen ID |
| `rahat_1950_mode_v1` | Delivery or pickup mode |
| `rahat_1950_active_order_v1` | Confirmed order details and tracking stage |

## 📁 Project Structure

```text
Rahat-bakery-demo-/
├── public/
│   └── assets/
│       └── aistudio/
│           └── cropped-logo-1-120x62_83b5fdff.png
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── items/
│   ├── components/
│   │   ├── CartDrawer.tsx
│   │   ├── DishVisual.tsx
│   │   ├── MenuSection.tsx
│   │   ├── ProductModal.tsx
│   │   └── TopBar.tsx
│   ├── data/
│   │   └── menuData.ts
│   ├── pages/
│   │   ├── CustomCakesPage.tsx
│   │   ├── HeritagePage.tsx
│   │   ├── HomePage.tsx
│   │   ├── MenuPage.tsx
│   │   └── OutletsPage.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .dockerignore
├── .env.example
├── .gitignore
├── docker-compose.yml
├── Dockerfile
├── index.html
├── metadata.json
├── package-lock.json
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🔧 Configuration

### Vite Build & Asset Pipeline

The project uses Vite for development and production builds. Static assets are served from the `public/` directory, while application assets are managed under `src/assets/`.

### Environment Variables

The `.env.example` file provides optional environment variable templates:

```env
GEMINI_API_KEY="MY_GEMINI_API_KEY"
APP_URL="MY_APP_URL"
```

The storefront browsing, cake customization, and order simulation features operate client-side and do not require an external API key or database.

## 🐳 Docker Deployment

### Quick Start

```bash
docker compose up -d --build
```

### Services

| Service | Address | Description |
|---|---|---|
| Web Application | [http://localhost:3000](http://localhost:3000) | Nginx-served application |
| Container Port | `80` | Internal Nginx port |
| Host Port | `3000` | Port exposed on the host machine |

### Common Docker Commands

```bash
# View container logs
docker compose logs -f

# Rebuild after making changes
docker compose up -d --build

# Stop and remove containers
docker compose down

# View running containers
docker compose ps
```

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/AmazingFeature
   ```

3. Commit your changes:

   ```bash
   git commit -m "Add some AmazingFeature"
   ```

4. Push to the branch:

   ```bash
   git push origin feature/AmazingFeature
   ```

5. Open a Pull Request.

## 📝 License

This project is intended as a web showcase and interactive ordering demo inspired by Rahat Since 1950.

## 👨‍💻 Author

**Khurram Iftikhar**

- GitHub: [@khurramIftikhar](https://github.com/khurramIftikhar)

## 🙏 Acknowledgments

- **Rahat Since 1950** — Menu offerings, brand heritage, and official logo.
- **React & Vite** — Frontend runtime and build tooling.
- **Tailwind CSS** — Styling framework.
- **Lucide Icons** — UI icon library.
- **Docker & Nginx** — Containerized hosting.

## 📞 Support

For store inquiries, custom cake orders, or franchise details referenced in the storefront:

- **Email:** info@rahatsince1950.com
- **Lahore Cantt Head Office:**
  - +92 42 36652211
  - +92 42 36672727
  - +92 300 4383800

## 🗺️ Roadmap

- [ ] Online payment gateway and live rider GPS tracking.
- [ ] Backend kitchen dispatch and order status notifications.
- [ ] Customer accounts and saved delivery addresses.
- [ ] Interactive map pins across all domestic and international outlets.
- [ ] Corporate catering and bulk gift box portal.

---

<div align="center">

**Made with ❤️ using React, TypeScript, Tailwind CSS, and Docker**

⭐ Star this repository if you find it helpful!

</div>
