# SpatioAgri Marketing Website

A production-ready static marketing website for SpatioAgri, an agriculture-focused brand under SULECO (Pvt) Ltd. Built with Next.js, TypeScript, and TailwindCSS.

## Features

- **Marketing Site**: Clean, professional corporate website with all standard pages
- **Portal Demo**: Simple demo portal with local authentication (no database required)
- **Contact Form**: Server-side form handling with Resend email integration (optional)
- **SEO Optimized**: Metadata, sitemap, and robots.txt configured
- **Responsive Design**: Mobile-first, works across all device sizes
- **Accessibility**: Semantic HTML, keyboard navigation, ARIA labels
- **No Database Required**: Fully static site, no external dependencies

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Icons**: Lucide React
- **Authentication**: Simple localStorage-based demo (easily replaceable)
- **Email**: Resend (optional, for contact form emails)
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Resend account (optional, for contact form emails)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd website
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables (optional):
```bash
cp .env.example .env
```

Edit `.env` if you want to use the contact form email feature:
```env
# Resend Email (optional - contact form works without this)
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=contact@spatioagri.com

# App (optional)
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

**Note**: The site works completely without any environment variables. The contact form will log submissions to the console if Resend is not configured.

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Home page
│   ├── about/             # About page
│   ├── services/          # Services page
│   ├── industries/        # Industries page
│   ├── solutions/         # Solutions page
│   ├── think-lab/        # Think-Lab page
│   ├── partners/          # Partners page
│   ├── careers/           # Careers page
│   ├── contact/           # Contact page
│   ├── portal/            # Portal (protected)
│   │   ├── login/         # Login page
│   │   ├── forgot-password/
│   │   └── reset-password/
│   ├── api/               # API routes
│   │   └── contact/       # Contact form handler
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── navigation.tsx    # Site navigation
│   ├── footer.tsx        # Site footer
│   ├── hero.tsx          # Hero section
│   └── ...               # Other components
├── content/              # Static content data
│   ├── testimonials.ts
│   ├── industries.ts
│   ├── solutions.ts
│   ├── team.ts
│   ├── articles.ts
│   ├── services.ts
│   └── careers.ts
├── lib/                  # Utilities and helpers
│   ├── auth.ts           # Simple authentication (demo)
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## Pages

### Marketing Pages

- **Home** (`/`): Hero, features, industries, testimonials, CTA
- **About** (`/about`): Company mission, vision, values, team
- **Services** (`/services`): Service offerings and timelines
- **Industries** (`/industries`): Industries served with use cases
- **Solutions** (`/solutions`): Platform modules and features
- **Think-Lab** (`/think-lab`): Expert panel and knowledge articles
- **Partners** (`/partners`): Partnership programs
- **Careers** (`/careers`): Open positions and culture
- **Contact** (`/contact`): Contact form and information

### Portal Pages

- **Login** (`/portal/login`): Simple demo authentication (any email/password works)
- **Forgot Password** (`/portal/forgot-password`): Password reset demo flow
- **Reset Password** (`/portal/reset-password`): Password reset demo form
- **Dashboard** (`/portal`): Protected dashboard (requires login)

## Portal Authentication

The portal uses a simple localStorage-based authentication system for demo purposes. In the login page, you can enter any email and password to access the portal.

**Note**: This is a demo system. For production, replace the authentication in `lib/auth.ts` with your actual auth system (API calls, JWT tokens, etc.).

## Contact Form

The contact form sends emails via Resend. If `RESEND_API_KEY` is not configured, submissions are logged to the console (useful for development).

To configure:
1. Sign up at [resend.com](https://resend.com)
2. Create an API key
3. Add it to your `.env` file
4. Set `CONTACT_EMAIL` to the recipient address

## Deployment

### Netlify (Recommended for this project)

1. **Connect Repository:**
   - Go to [Netlify](https://www.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select the `spatioagri` repository

2. **Build Settings:**
   - Build command: `npm run build`
   - Publish directory: `.next`
   - Netlify will automatically detect Next.js and use the `netlify.toml` configuration

3. **Environment Variables (Optional):**
   - If using Resend for contact form emails, add:
     - `RESEND_API_KEY` = your_resend_api_key
     - `CONTACT_EMAIL` = contact@spatioagri.com
   - If not set, the contact form will log to console (works fine for demo)

4. **Deploy:**
   - Click "Deploy site"
   - Netlify will build and deploy automatically
   - Your site will be live at `https://your-site-name.netlify.app`

### Vercel (Alternative)

1. Push your code to GitHub/GitLab/Bitbucket
2. Import the project in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- AWS Amplify
- Railway
- DigitalOcean App Platform

Make sure to set all environment variables in your hosting platform.

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color palette. The agri-specific colors are defined under `theme.extend.colors.agri`.

### Content

All content is in the `/content` directory. Edit the TypeScript files to update:
- Testimonials
- Industries
- Solutions
- Team members
- Articles
- Services
- Job openings

### Styling

Global styles are in `app/globals.css`. Component styles use TailwindCSS utility classes.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Copyright © 2024 SpatioAgri. A SULECO (Pvt) Ltd initiative.

## Support

For questions or issues, contact: contact@spatioagri.com
