# Edmonton Dental Website Template

A professional, SEO-optimized dental website built with Next.js 15, Tailwind CSS, and TypeScript.

## Features

- **Next.js 15 App Router** - Latest Next.js with React 19
- **SEO Optimized** - Metadata API, sitemap, robots.txt, JSON-LD structured data
- **Responsive Design** - Mobile-first with Tailwind CSS
- **Design System** - CSS variables for easy customization
- **12-Column Grid** - Professional layout system with 4x spacing rule
- **TypeScript** - Full type safety
- **Fast Performance** - Optimized for Core Web Vitals

## Pages

- **Home** - Hero, problems, solutions, services overview, trust signals
- **Services** - Detailed general dentistry services
- **About** - Team, story, values, affiliations
- **Contact** - Contact form, map, office hours
- **Privacy Policy** - Legal page
- **Terms of Service** - Legal page

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install
# or
yarn install
```

### Development

```bash
# Run development server
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Create production build
npm run build

# Start production server
npm start
# or
yarn start
```

## Deployment on Vercel

This project is configured for Vercel deployment:

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy

Vercel will automatically:
- Build the Next.js application
- Configure HTTPS/SSL
- Handle caching and CDN

## Customization

### Colors

Edit CSS variables in `app/globals.css`:

```css
:root {
  /* PRIMARY COLOR - Blue */
  --color-primary-500: #3b82f6;  /* Change this */

  /* SECONDARY COLOR - Teal */
  --color-secondary-500: #14b8a6;  /* Change this */

  /* NEUTRAL COLOR - Slate */
  --color-neutral-900: #0f172a;  /* Change this */
}
```

### Fonts

Edit CSS variables in `app/globals.css`:

```css
:root {
  --font-sans: 'Inter', system-ui;
  --font-display: 'Inter', system-ui;
  --font-body: 'Inter', system-ui;
}
```

Then import your font in `app/layout.tsx`.

### Content

- **Business info**: Update in `app/layout.tsx` (metadata) and each page
- **Contact details**: Update in `components/layout/Footer.tsx`
- **Navigation**: Edit in `components/layout/Header.tsx`

## Design System

### Grid System

- 12-column responsive grid
- Container max-width: 1280px
- Spacing follows 4x rule: 4, 8, 12, 16, 20, 24

### Typography

| Element | Size |
|---------|------|
| H1 | 4xl/5xl/6xl |
| H2 | 3xl/4xl/5xl |
| H3 | 2xl/3xl/4xl |
| Body | base (1rem) |

### Components

- `.card` - Content card with border and shadow
- `.btn-primary` - Primary action button
- `.btn-outline` - Secondary action button
- `.section` - Standard section padding
- `.container` - Centered container

## SEO Checklist Implemented

- [x] Metadata API for dynamic SEO tags
- [x] Dynamic sitemap.xml
- [x] robots.txt
- [x] JSON-LD structured data (LocalBusiness, Organization)
- [x] Semantic HTML structure
- [x] Mobile responsive
- [x] Core Web Vitals optimized
- [x] HTTPS/SSL ready (Vercel)
- [x] Canonical URLs
- [x] Alt text placeholders for images
- [x] FAQ schema ready (add FAQ section)
- [x] E-E-A-T signals (About page, credentials)

## Next Steps

1. Replace placeholder content with real business information
2. Add real images (currently using placeholders)
3. Set up contact form (currently logs to console)
4. Configure Google Analytics
5. Add Google Maps API key for interactive map
6. Claim business on Google Business Profile
7. Add real patient testimonials
8. Integrate appointment booking system (optional)

## License

This template is provided as-is for building dental websites.
