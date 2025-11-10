# Reflexlabs React Application

This is the complete React conversion of your Reflexlabs website. All functionality, styling, and features have been preserved.

## Project Structure

```
website/
├── public/
│   ├── index.html
│   ├── logo.png
│   ├── Managing_Director.JPG
│   └── Director.jpg
├── src/
│   ├── components/
│   │   ├── Header.js
│   │   ├── Sidebar.js
│   │   ├── Hero.js
│   │   ├── Mission.js
│   │   ├── About.js
│   │   ├── Promises.js
│   │   ├── Founders.js
│   │   └── Footer.js
│   ├── App.js
│   ├── index.js
│   └── styles.css
├── package.json
└── README_REACT.md
```

## Features Preserved

✅ All sections (Hero, Mission, About, Promises, Founders, Contact/Footer)
✅ Floating sidebar navigation with active state indicators
✅ Smooth scroll behavior
✅ Orange underline animations on sidebar menu
✅ Dark mode sidebar on Founders section
✅ Vertical separator line
✅ Responsive design
✅ All styling and colors (orange #f45a2f theme)
✅ Roboto font throughout
✅ All images (logo, founder photos)

## Installation & Setup

### 1. Install Dependencies

```bash
cd /home/jason/Reflexlabs.ai/website
npm install
```

### 2. Run Development Server

```bash
npm start
```

The application will open at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Components Overview

### App.js
- Main component managing scroll state and section navigation
- Uses React hooks (useState, useEffect) for scroll tracking
- Handles active section highlighting and sidebar dark mode

### Header.js
- Top navigation bar with logo and menu links
- Fixed position navigation

### Sidebar.js
- Floating left sidebar navigation
- Dynamic active state based on scroll position
- Click handlers for smooth scrolling to sections
- Dark mode support for Founders section

### Hero.js
- Landing page with main title and tagline
- "The Future, Engineered." with orange dot
- "Think. Build. Transform. Reflexlabs.ai"

### Mission.js
- Mission statement section

### About.js
- About Us section describing Reflexlabs

### Promises.js
- Four promise cards with hover effects

### Founders.js
- Founders & CEOs section with photos
- Dark background with white text

### Footer.js
- Contact section with CTA button
- Company address and social links

## Key Differences from HTML Version

1. **State Management**: Uses React hooks instead of vanilla JavaScript
2. **Component-Based**: Split into reusable React components
3. **Event Handling**: React synthetic events instead of addEventListener
4. **No Direct DOM Manipulation**: Uses React's declarative approach
5. **All Functionality Preserved**: Scroll behavior, animations, and interactions work identically

## Deployment

### Deploy to Vercel, Netlify, or any static hosting:

```bash
npm run build
```

Upload the `build/` folder to your hosting service.

## Notes

- All original styling from `styles.css` is preserved
- Images are served from the `public/` folder
- Scroll logic has been converted to React useEffect hooks
- All animations and transitions work exactly as before
