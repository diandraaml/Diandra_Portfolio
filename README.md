# Diandra Amelia Hartanto — Portfolio
HTML + Tailwind CSS + JavaScript. Includes Kelilink and GeoTera (UI/UX), AksesKita (App Development), and Sales Performance Dashboard (Data & Analysis).

## Preview
Open index.html directly. The compiled tailwind.css is included, so no installation is needed for local preview.

## Personalize
Put your actual portrait, AksesKita and Power BI screenshots, and CV inside assets/. Edit CONFIG in script.js, for example:
- profile: 'assets/profile.webp'
- akseskitaImage: 'assets/akseskita.webp'
- dashboardImage: 'assets/dashboard.webp'
- linkedin: 'https://www.linkedin.com/in/YOUR-PROFILE/'
- cv: 'assets/Diandra-CV.pdf'

Kelilink and GeoTera already use the supplied mockups. Edit index.html for text or custom.css for styling.

## Deploy on Vercel through GitHub
1. Extract ZIP; upload all extracted files and folders, especially assets/, to the root of a new repository.
2. Import the GitHub repository at vercel.com/new.
3. Choose Other as Framework Preset. Root Directory: repository root. Build Command: npm run build. Output Directory: dist. Install Command: default.
4. Click Deploy. No environment variables are required.
5. Future changes committed to the production branch trigger redeployment.

## Optional local build
npm install
npm run build

This compiles Tailwind and copies the deployable files into dist/.
