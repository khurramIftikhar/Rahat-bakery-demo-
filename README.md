🥐 Rahat Since 1950 — Heritage Bakery & Online Storefront
<div align="center">
<img src="public/assets/aistudio/cropped-logo-1-120x62_83b5fdff.png" alt="Rahat Since 1950" width="140" />
<br />
![Image](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Image](https://img.shields.io/badge/TypeScript-7.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Image](https://img.shields.io/badge/Vite-8.3-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Image](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Image](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)
Seven Decades of Lahore's Finest Bakes, Mithai & Savouries
A modern multi-page e-commerce web application and online ordering storefront for Rahat Since 1950, featuring an interactive menu across seven bakery counters, a live custom cake configurator, brand heritage chronicle, global outlet locator, and containerized Docker + Nginx deployment.
Features • Demo • Tech Stack • Installation • Project Structure • Docker Deployment
</div>
📋 Overview
Rahat Since 1950 brings the heritage of Lahore Cantt's landmark St. John Building bakery online as a fast, interactive multi-page Single Page Application (SPA). Guests can browse 29 handcrafted bakery items with individual studio photography, customize weights, portions, and gift boxes inline, configure multi-tier celebration cakes with real-time PKR pricing, explore the brand's history since 1947/1950, and locate domestic and international kitchens.
🎯 Key Highlights
Multi-Page Storefront Architecture: Five dedicated pages (Home, Online Menu, Custom Cakes, Our Story, Outlets) with hash-based routing and browser history support
Interactive Menu Explorer: 29 individual items across 7 counters (Cakes, Biscuits & Rusk, Mithai, Patties & Snacks, Fast Food, Pastries, Gift & Tea Boxes) with standalone photography
Live Custom Cake Configurator: Design multi-tier wedding, Nikkah, birthday, and corporate cakes with instant weight/tier pricing and chef callback requests
Persistent Order Bag & Live Tracking: Slide-over cart drawer with delivery/pickup switching, Lahore branch selection, add-ons, saved favourites, and simulated live order progress saved in localStorage
Containerized Production Build: Multi-stage Dockerfile and docker-compose.yml serving optimized static assets via Nginx on port 3000
✨ Features
For Customers & Online Ordering
🎂 Interactive Menu & Variant Selection
Filter by category counter, taste profile (Signature, Sweet, Savoury), saved favourites, or live search
Sort by Featured, Price (Low to High / High to Low), or Prep Time
Inline weight/portion pills (e.g., 1 lb, 2 lb, 250g, 500g, 1 kg) and quick-view customization modal with gift messages and add-ons
🎨 Custom & Tiered Celebration Cakes
Select occasion (Wedding, Nikkah, Birthday, Corporate)
Choose 1 to 4 tiers (2.5 lbs up to 12 lbs), sponge & cream pairing, and exterior finish
Add custom ribbon inscription and event date, then push directly into the Order Bag or request a pastry chef callback
🛍️ Slide-Over Order Bag & Checkout
Switch seamlessly between Delivery and Branch Pickup across Lahore flagship kitchens (Lahore Cantt, DHA, Gulberg, Johar Town, Bahria Town)
Real-time subtotal, delivery fee calculation, one-click upsell pairings, and simulated 3-stage live order tracker (Confirmed → Baking → Dispatched)
Brand Experience & Store Operations
📜 Our Heritage Chronicle (#/heritage)
Founding story of Muhammad Idrees Chaudhry & Brothers from Makori (1947) to Rahat Market, Lahore Cantt (1950) and the 1977 trademark milestone
Interactive decade timeline and four kitchen craftsmanship pillars
🌍 Global Outlets & Franchise Portal (#/outlets)
Interactive regional directory across Lahore, Punjab & KPK, and International (Canada, USA, UAE)
Filter outlets by search query, switch active online ordering kitchen, and submit franchise partnership applications with instant reference codes
🎬 Demo
Customer Ordering Flow
Explore Home (#/) → View signature collections, Cantt Family Box highlights, and active branch delivery ETA
Browse Menu (#/menu) → Filter across 7 counters, choose item weights/variants, and customize add-ons or cake messages
Design a Custom Cake (#/cakes) → Configure tiers, sponge flavors, and inscriptions with live PKR pricing
Checkout (Order Bag) → Select delivery or pickup branch, place your order, and track kitchen preparation stages
Store Locator & Franchise Flow
Read Heritage (#/heritage) → Step through milestones (1947, 1950, 1977, Today)
Find an Outlet (#/outlets) → Search domestic and international branches or switch active Lahore kitchen
Apply for Franchise → Submit territory and contact details to generate a partnership reference (FRN-1950-XXX)
🛠️ Tech Stack
Frontend
React 19 — Functional components and hooks (useState, useEffect, useMemo)
TypeScript 7 — Strict static typing across data models, routes, and UI state
Tailwind CSS v4 — Utility-first styling (@tailwindcss/vite) with warm bakery editorial palette
Lucide React — Crisp UI iconography
Motion — Smooth interactive transitions
Google Fonts — Cormorant Garamond (display serif), Plus Jakarta Sans (body), and JetBrains Mono
Build Tooling & DevOps
Vite 8.3 — Fast ESM dev server and production bundler with automated static asset copying
Docker & Docker Compose — Multi-stage Node 22 build + Nginx Alpine static web server
Nginx — SPA routing (try_files) and 30-day immutable caching for photography assets
📦 Installation
Prerequisites
Node.js 20+ and npm (for local development)
Docker & Docker Compose (optional, for containerized deployment)
Option 1: Docker Deployment (Recommended)
Bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/rahat-since-1950.git
cd rahat-since-1950

# Build and start the container
docker-compose up -d --build

# Access the application
open http://localhost:3000
Option 2: Local Node.js Development
Bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/rahat-since-1950.git
cd rahat-since-1950

# Install dependencies
npm install

# Copy environment template (optional)
cp .env.example .env

# Start Vite development server on port 3000
npm run dev

# Access the application
open http://localhost:3000
Available npm Scripts
Bash
npm run dev      # Run Vite dev server on http://0.0.0.0:3000
npm run build    # Bundle production assets into dist/
npm run preview  # Preview the production build locally
npm run lint     # Run TypeScript typechecking (tsc --noEmit)
🚀 Usage
Navigating the Multi-Page Storefront
The application uses clean hash-based routes that work out-of-the-box in both Vite and Nginx static deployments:
#/ — Storefront hero, 4-column heritage proof strip, signature category spotlights, and directory cards
#/menu — Full 29-item menu catalog with filters, sorting, saved favourites, and branch selector
#/cakes — Multi-tier wedding & celebration cake configurator + ready-to-order daily cakes
#/heritage — Founding chronicle, decade timeline, and culinary standards
#/outlets — Domestic & international store locator + franchise inquiry portal
Persisted Local State
Customer preferences and bag state remain saved across page switches and browser reloads using localStorage:
rahat_1950_bag_v1 — Order bag items, selected variants, add-ons, and custom messages
rahat_1950_favs_v1 — Saved favourite menu items
rahat_1950_branch_v1 — Active Lahore ordering kitchen
rahat_1950_mode_v1 — Delivery vs. Pickup mode
rahat_1950_active_order_v1 — Confirmed order status and tracking stage
📁 Project Structure
Code
rahat-since-1950/
├── public/
│   └── assets/
│       └── aistudio/
│           └── cropped-logo-1-120x62_83b5fdff.png  # Official Rahat Since 1950 logo
├── src/
│   ├── assets/
│   │   └── images/                 # Standalone hero & individual dish photography
│   │       └── items/              # Individual cropped 4:3 menu item images
│   ├── components/
│   │   ├── CartDrawer.tsx          # Slide-over order bag, checkout & live tracker
│   │   ├── DishVisual.tsx          # Individual item photo frame & fallback renderer
│   │   ├── MenuSection.tsx         # Counter tabs, filters, sorting & product cards
│   │   ├── ProductModal.tsx        # Variant, add-on & ribbon inscription modal
│   │   └── TopBar.tsx              # Sticky 3-zone header with logo & route nav
│   ├── data/
│   │   └── menuData.ts             # 29 menu items, branches, milestones & contacts
│   ├── pages/
│   │   ├── CustomCakesPage.tsx     # Wedding/celebration cake configurator
│   │   ├── HeritagePage.tsx        # Brand story, timeline & 4 culinary pillars
│   │   ├── HomePage.tsx            # Editorial hero & storefront overview
│   │   ├── MenuPage.tsx            # Dedicated online ordering page
│   │   └── OutletsPage.tsx         # Store locator & franchise application form
│   ├── App.tsx                     # Root SPA router, cart state & footer
│   ├── index.css                   # Tailwind v4 setup & typography tokens
│   └── main.tsx                    # React 19 entry point
├── .dockerignore                   # Docker build context exclusions
├── .env.example                    # Environment variable reference
├── docker-compose.yml              # Single-service web deployment on port 3000
├── Dockerfile                      # Multi-stage Node 22 + Nginx Alpine build
├── index.html                      # HTML shell, Google Fonts & favicon
├── package.json                    # Dependencies and npm scripts
├── tsconfig.json                   # TypeScript configuration
└── vite.config.ts                  # Vite config + unbundled asset copy plugin
🔧 Configuration
Vite Asset Pipeline
vite.config.ts serves files from public/ at the root path (/assets/...) and includes a copy-unbundled-src-assets build hook that copies src/assets/ into dist/src/assets/ so root-relative food photography URLs resolve identically in both development and production Docker builds.
Environment Variables
See .env.example:
Env
GEMINI_API_KEY="MY_GEMINI_API_KEY"
APP_URL="MY_APP_URL"
(Note: All menu catalog, cake configuration, and order simulation features run client-side without requiring database credentials or external API keys.)
🐳 Docker Deployment
Quick Start
Bash
docker-compose up -d --build
Services
Web Storefront (Nginx): http://localhost:3000 (container: rahat-since-1950-web, mapped 3000:80)
Useful Docker Commands
Bash
# View container logs
docker-compose logs -f

# Rebuild after updating source code or assets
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
Built for the Rahat Since 1950 web storefront showcase.
Head Office: St. John Building (Rahat Market), Aziz Bhatti Road, Lahore Cantt, Pakistan
Official Website Reference: rahatsince1950.com
🙏 Acknowledgments
Rahat Since 1950 — Culinary menu, heritage history, and brand identity
React & Vite — Frontend runtime and bundling
Tailwind CSS — Styling system
Lucide Icons — Interface icons
Docker & Nginx — Containerized hosting
📞 Support
For store inquiries, custom cake orders, or franchise questions:
📧 Email: info@rahatsince1950.com
☎️ Lahore Cantt Head Office: +92 42 36652211 / +92 42 36672727 / +92 300 4383800
🗺️ Roadmap

Real-time payment gateway & Cash on Delivery verification

Backend kitchen dispatch & SMS/WhatsApp order alerts

User accounts and saved delivery addresses across devices

Interactive map pins for all 40+ domestic and international outlets

Corporate catering & bulk corporate gifting portal
<div align="center">
Crafted with ❤️ using React, TypeScript, Tailwind CSS, and Docker
⭐ Star this repository if you find it helpful!
</div>
