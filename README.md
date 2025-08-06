# CampaignMaster Authentication

A professional Next.js authentication application for CampaignMaster - an AI-powered email campaign management platform.

## Features

- 🎨 **Professional Design**: Clean, modern interface with unified branding
- 🔐 **Complete Auth Flow**: Login and signup pages with validation
- 📱 **Responsive**: Works perfectly on desktop and mobile devices
- ⚡ **Next.js 15**: Built with the latest Next.js App Router
- 🎯 **TypeScript**: Fully typed for better development experience
- 🌈 **Tailwind CSS**: Custom design system with consistent colors
- 🔧 **shadcn/ui**: High-quality, accessible UI components

## Color Palette

- **Primary Blue**: `#1C489C` (left panel background)
- **Light Gray**: `#F5F7FA` (right panel background) 
- **Accent Turquoise**: `#30C7D5` (links and accents)
- **Button Background**: `#F5F7FA` (primary action buttons)
- **Text Colors**: `#FFFFFF` (on blue), `#333333` (on light), `#8B94A3` (muted)

## Quick Start

1. **Clone and install dependencies:**
   ```bash
   npx create-next-app@latest campaignmaster-auth --typescript --tailwind --eslint
   cd campaignmaster-auth
   npm install lucide-react
   ```

2. **Copy the project files:**
   - Copy all files from this project to your Next.js project
   - Replace the contents of `app/`, `components/`, and `styles/` directories

3. **Install additional dependencies:**
   ```bash
   npm install @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-aspect-ratio @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-collapsible @radix-ui/react-context-menu @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-label @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-toggle @radix-ui/react-toggle-group @radix-ui/react-tooltip class-variance-authority clsx tailwind-merge recharts cmdk embla-carousel-react input-otp react-day-picker react-hook-form react-resizable-panels sonner vaul
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   └── page.tsx            # Main auth page
├── components/
│   ├── LoginPage.tsx       # Login form component
│   ├── SignupPage.tsx      # Signup form component
│   └── ui/                 # shadcn/ui components
├── styles/
│   └── globals.css         # Global styles and Tailwind config
└── public/                 # Static assets (add your logo here)
```

## Customization

### Replace Placeholder Images

The current code uses SVG placeholder images. To use your own branding:

1. Add your logo/campaign image to the `public/` folder
2. Update the `campaignImage` variable in both `LoginPage.tsx` and `SignupPage.tsx`:

```typescript
// Replace this:
const campaignImage = "data:image/svg+xml,%3csvg...";

// With this:
const campaignImage = "/your-logo.png";
```

### Authentication Integration

To integrate with your authentication system:

1. **Login**: Update the `handleSubmit` function in `LoginPage.tsx`
2. **Signup**: Update the `handleSubmit` function in `SignupPage.tsx`
3. **Social Auth**: Add OAuth handlers to the social login buttons

### Styling Modifications

All styling is handled through Tailwind CSS classes. The main color variables are defined in `styles/globals.css` and can be customized there.

## Deployment

This Next.js app can be deployed to any platform that supports Node.js:

- **Vercel** (recommended): `npm i -g vercel && vercel`
- **Netlify**: Connect your GitHub repo
- **Railway**: Connect and deploy
- **DigitalOcean App Platform**: Connect your repo

## Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type safety and better development experience  
- **Tailwind CSS v4**: Utility-first CSS framework
- **shadcn/ui**: High-quality React components
- **Lucide React**: Beautiful icons
- **Radix UI**: Accessible, unstyled UI primitives

## Support

For questions or support, please refer to the documentation of the respective technologies:

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)