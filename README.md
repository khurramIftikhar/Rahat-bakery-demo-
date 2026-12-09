🥐 Rahat Since 1950
<div align="center">
<img src="public/assets/aistudio/cropped-logo-1-120x62_83b5fdff.png" alt="Rahat Since 1950" width="140" />
![Image](https://img.shields.io/badge/React-19.0.1-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Image](https://img.shields.io/badge/TypeScript-7.0.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Image](https://img.shields.io/badge/Vite-8.3.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Image](https://img.shields.io/badge/Tailwind_CSS-4.3.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Image](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)
Seven Decades of Lahore's Finest Bakes, Mithai & Savouries
A multi-page e-commerce web application and online ordering storefront for Rahat Since 1950, featuring 30 handcrafted menu items across 7 bakery counters, a live tiered celebration cake configurator, an interactive brand chronicle, a 9-branch domestic & international store locator, and Docker + Nginx deployment.
Features • Demo • Tech Stack • Installation • Project Structure • Docker Deployment
</div>
📋 Overview
Rahat Since 1950 brings the heritage of Lahore Cantt's landmark St. John Building bakery to the web as a responsive multi-page Single Page Application (SPA). Customers can browse 30 menu items with individual 4:3 culinary photography, select weights and portions inline, design custom multi-tier cakes with instant PKR pricing, explore the brand's history since 1947, and locate domestic and international outlets.
🎯 Key Highlights
5-Page Hash-Routed Storefront: Dedicated views for Home (#/), Online Menu (#/menu), Custom Cakes (#/cakes), Our Story (#/heritage), and Outlets (#/outlets)
30 Handcrafted Menu Items: Individual photography across 7 counters (Cakes, Biscuits & Rusk, Mithai, Patties & Snacks, Fast Food, Muffins & Pastries, and Gift & Tea Boxes)
Live Tiered Cake Configurator: Configure 1-tier (3 LB) to 4-tier (16 LB) cakes with sponge pairings, exterior finishes, ribbon messages, and instant PKR pricing
Persistent Order Bag & Checkout: Delivery vs. Pickup mode across 5 Lahore kitchens, free delivery above Rs. 2,500, saved favourites, and a 3-stage live order tracker backed by localStorage
Production Docker + Nginx Setup: Multi-stage Node 22 build serving compressed static assets and immutable image caching on port 3000
✨ Features
Online Ordering & Menu Explorer (#/menu)
🎂 Interactive Filtering & Sorting
Browse all 7 category counters or filter by taste profile (All, Signature, Sweet, Savoury), saved favourites, and keyword search
Sort items by Featured, Price: Low to High, Price: High to Low, or Fastest Prep
Switch weights and portions directly on each card (1 LB, 2 LB, 250g, 500g, 1 KG, etc.) or open the customization modal for add-ons and cake ribbon messages
🛍️ Slide-Over Order Bag & Live Order Tracking
Toggle between Delivery (Rs. 180 fee, free on orders Rs. 2,500+) and Branch Pickup
Select from 5 online-ordering Lahore kitchens (Lahore Cantt, Gulberg III, DHA Phase 5, Model Town, Nespak Society)
Checkout with Cash on Delivery or Card on Delivery and step through simulated order progress (Order Confirmed → Fresh Baking & Packing → Out for Delivery)
Custom Celebration Cakes (#/cakes)
🎨 Wedding & Milestone Cake Atelier
Choose occasion (Wedding / Walima, Nikkah / Engagement, Milestone Birthday, Corporate Anniversary)
Configure tiers (1-Tier 3 LB from Rs. 5,400 up to 4-Tier 16 LB at Rs. 31,800), 5 sponge & cream pairings, and 3 exterior finishes
Enter an event date and ribbon inscription, add the custom cake directly to the Order Bag, or book a pastry chef callback (CAKE-XXXX reference)
Heritage & Store Locator (#/heritage & #/outlets)
📜 Interactive Heritage Chronicle (#/heritage)
Explore milestones from 1947 (Makori to Lahore), 1950 (St. John Building / Rahat Market), 1977 (trademark registration), to Today (40+ global outlets, 30,000+ daily guests)
Review the 4 kitchen craftsmanship pillars behind Rahat's baked goods and mithai
🌍 Outlets Directory & Franchise Portal (#/outlets)
Filter 9 featured branches across Lahore (5), Punjab & KPK (2: Islamabad F-7, Peshawar University Road), and International (2: Toronto/Scarborough, Dubai Al Karama)
Switch your active Lahore ordering kitchen directly from the store locator or submit a franchise inquiry (FRN-1950-XXX reference)
🎬 Demo
Customer Ordering Flow
Home (#/) → Explore signature counters, active kitchen delivery ETA, and quick category links
Online Menu (#/menu) → Filter 30 items, pick weights/portions, save favourites, and add to bag
Custom Cakes (#/cakes) → Build a multi-tier celebration cake with real-time PKR calculation
Order Bag → Confirm delivery or pickup details and track kitchen preparation stages
Brand & Outlets Flow
Our Story (#/heritage) → Step through the 1947–Today timeline and founders' chronicle
Outlets (#/outlets) → Search Lahore, Islamabad, Peshawar, Toronto, and Dubai branches or submit a franchise application
🛠️ Tech Stack
Frontend
React 19.0.1 — Component architecture with React hooks (useState, useEffect, useMemo)
TypeScript 7.0.2 — End-to-end static typing across menu data, routes, and cart state
Tailwind CSS 4.3.3 — Utility-first styling via @tailwindcss/vite
Lucide React 0.546.0 — Crisp SVG UI icons
Motion 12.23.24 — UI motion utilities
Google Fonts — Cormorant Garamond, Plus Jakarta Sans, and JetBrains Mono
Build & Containerization
Vite 8.3.0 — Development server and production bundler with custom static asset copy plugin
Docker & Docker Compose — Multi-stage node:22-alpine build + nginx:alpine static web server
Nginx — SPA routing (try_files) and 30-day immutable caching for /src/assets/
📦 Installation
Prerequisites
Node.js 20+ and npm (for local development)
Docker & Docker Compose (for containerized deployment)
Option 1: Docker Deployment (Recommended)
Bash
# Clone the repository
git clone https://github.com/khurramIftikhar/rahat-since-1950.git
cd rahat-since-1950

# Build and start the container
docker-compose up -d --build

# Access the application
open http://localhost:3000
Option 2: Local Development
Bash
# Clone the repository
git clone https://github.com/khurramIftikhar/rahat-since-1950.git
cd rahat-since-1950

# Install dependencies
npm install

# Start Vite development server on port 3000
npm run dev

# Access the application
open http://localhost:3000
Available Scripts
Bash
npm run dev      # Start Vite dev server at http://0.0.0.0:3000
npm run build    # Build production bundle to dist/
npm run preview  # Preview the production build locally
npm run lint     # Run TypeScript type-check (tsc --noEmit)
🚀 Usage
Hash-Based Routes
#/ — Storefront landing hero, heritage stats, signature counters, and directory cards
#/menu — Full 30-item catalog with counter filters, search, sorting, and branch switching
#/cakes — Interactive custom cake builder and daily ready-to-order cakes
#/heritage — Founding chronicle, interactive decade timeline, and culinary standards
#/outlets — Domestic & international branch finder and franchise inquiry form
Browser Persistence (localStorage)
All user selections persist automatically across page switches and reloads:
rahat_1950_bag_v1 — Cart items, variants, add-ons, and inscriptions
rahat_1950_favs_v1 — Saved favourite items
rahat_1950_branch_v1 — Selected Lahore kitchen ID
rahat_1950_mode_v1 — delivery or pickup
rahat_1950_active_order_v1 — Confirmed order details and tracking stage
📁 Project Structure
Code
rahat-since-1950/
├── public/
│   └── assets/
│       └── aistudio/
│           └── cropped-logo-1-120x62_83b5fdff.png  # Official Rahat Since 1950 logo
├── src/
│   ├── assets/
│   │   └── images/                 # Hero banner & standalone dish photography
│   │       └── items/              # Individual 4:3 cropped item photos
│   ├── components/
│   │   ├── CartDrawer.tsx          # Order bag, checkout form & 3-stage tracker
│   │   ├── DishVisual.tsx          # Product photo card frame with graceful fallback
│   │   ├── MenuSection.tsx         # Counter tabs, search, sort & inline variant cards
│   │   ├── ProductModal.tsx        # Quick-view variant, add-on & inscription modal
│   │   └── TopBar.tsx              # Sticky 3-zone header with logo, nav & bag CTA
│   ├── data/
│   │   └── menuData.ts             # 30 menu items, 9 branches, milestones & contacts
│   ├── pages/
│   │   ├── CustomCakesPage.tsx     # Interactive multi-tier cake builder
│   │   ├── HeritagePage.tsx        # Brand story, timeline & 4 kitchen pillars
│   │   ├── HomePage.tsx            # Editorial hero & storefront highlights
│   │   ├── MenuPage.tsx            # Dedicated online menu ordering page
│   │   └── OutletsPage.tsx         # Branch directory & franchise application form
│   ├── App.tsx                     # Root SPA router, persisted state & footer
│   ├── index.css                   # Tailwind CSS v4 import & editorial theme tokens
│   └── main.tsx                    # React 19 entry point
├── .dockerignore                   # Docker build context exclusions
├── .env.example                    # Environment variable reference
├── docker-compose.yml              # Web container service mapped to port 3000
├── Dockerfile                      # Multi-stage Node 22 + Nginx Alpine image
├── index.html                      # Entry HTML, Google Fonts & logo favicon
├── metadata.json                   # Applet metadata
├── package.json                    # Dependencies and scripts
├── tsconfig.json                   # TypeScript configuration
└── vite.config.ts                  # Vite config & src/assets copy plugin
🔧 Configuration
Vite Build & Asset Pipeline
vite.config.ts serves public/ at root (/assets/...) and includes a copy-unbundled-src-assets Rollup hook that copies src/assets/ into dist/src/assets/ on npm run build so every food photo resolves cleanly in both local dev and Nginx Docker builds.
Environment Variables
.env.example lists optional runtime template variables (GEMINI_API_KEY and APP_URL), though all storefront browsing, custom cake pricing, and order simulation features work completely client-side without requiring external API keys or a database.
🐳 Docker Deployment
Quick Start
Bash
docker-compose up -d --build
Services
Web Application (rahat-since-1950-web): http://localhost:3000 (host port 3000 → container Nginx port 80)
Common Docker Commands
Bash
# View container logs
docker-compose logs -f

# Rebuild after changes
docker-compose up -d --build

# Stop and remove containers
docker-compose down
🤝 Contributing
Contributions are welcome! Please follow these steps:
Fork the repository
Create a feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request
📝 License
This project is intended as a web showcase and interactive ordering demo inspired by Rahat Since 1950.
👨‍💻 Author
Khurram Iftikhar
GitHub: @khurramIftikhar
🙏 Acknowledgments
Rahat Since 1950 — Menu offerings, brand heritage, and official logo
React & Vite — Frontend runtime and bundler
Tailwind CSS — Styling framework
Lucide Icons — UI icon library
Docker & Nginx — Containerized hosting
📞 Support
For store inquiries, custom cake orders, or franchise details referenced in the storefront:
📧 Brand Email: info@rahatsince1950.com
☎️ Lahore Cantt Head Office: +92 42 36652211 / +92 42 36672727 / +92 300 4383800
🗺️ Roadmap

Online payment gateway & live rider GPS tracking

Backend kitchen dispatch & order status notifications

Customer accounts & saved delivery addresses

Interactive map pins across all 40+ domestic and international outlets

Corporate catering & bulk gift box portal
<div align="center">
Made with ❤️ using React, TypeScript, Tailwind CSS, and Docker
⭐ Star this repository if you find it helpful!
</div>
