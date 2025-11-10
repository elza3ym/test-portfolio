# Mohamed Shehata - Portfolio Website

A modern, professional portfolio website for Mohamed Shehata, a Laravel backend engineer specializing in APIs, security, and developer tools.

## 🚀 Features

- **Modern Design**: Clean, minimalist design with dark mode support
- **Responsive**: Fully responsive design that works on all devices
- **SEO Optimized**: Proper metadata, Open Graph tags, and semantic HTML
- **Performance**: Optimized images, fast loading times
- **Sections**:
  - Hero section with compelling headline and CTAs
  - About section with expertise and tech stack
  - Featured projects showcase
  - Technical blog with article previews
  - Contact form and social links
  - Professional footer

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **Theme**: next-themes (dark/light mode)

## 📁 Project Structure

```
portfolio-site/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page with all sections
│   └── globals.css         # Global styles
├── components/
│   ├── layout/
│   │   ├── navigation.tsx   # Fixed header with nav
│   │   └── footer.tsx       # Footer with links
│   ├── sections/
│   │   ├── hero.tsx         # Hero section
│   │   ├── about.tsx        # About section
│   │   ├── projects.tsx     # Projects showcase
│   │   ├── blog.tsx         # Blog preview
│   │   └── contact.tsx      # Contact form
│   ├── ui/                  # shadcn/ui components
│   └── theme-provider.tsx   # Theme provider
├── public/
│   └── images/
│       ├── logo.png         # Brand logo
│       └── hero-bg.png      # Hero background
└── lib/
    └── utils.ts            # Utility functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or bun package manager

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   # or
   bun install
   ```

2. **Run development server**:
   ```bash
   npm run dev
   # or
   bun dev
   ```

3. **Open in browser**:
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm run start
```

## 📝 Customization

### Update Personal Information

Edit the following files to customize content:

- **Navigation & Footer**: `components/layout/navigation.tsx`, `components/layout/footer.tsx`
- **Hero Section**: `components/sections/hero.tsx`
- **About Section**: `components/sections/about.tsx`
- **Projects**: `components/sections/projects.tsx`
- **Blog Posts**: `components/sections/blog.tsx`
- **Contact Info**: `components/sections/contact.tsx`

### Update Social Links

Update social media URLs in:
- `components/layout/footer.tsx`
- `components/sections/contact.tsx`

### Customize Colors

Edit Tailwind CSS classes in components or modify `tailwind.config.ts` for global color changes.

### Add Blog Posts

Blog posts are currently displayed as previews. To add actual blog functionality:

1. Create `app/blog/[slug]/page.tsx` for individual posts
2. Create `app/blog/page.tsx` for blog listing
3. Add markdown support with `next-mdx-remote` or similar

## 🎨 Design System

- **Color Scheme**: Dark mode by default with light mode support
- **Typography**: Inter font family
- **Spacing**: Tailwind's default spacing scale
- **Components**: All shadcn/ui components available

## 📧 Contact Form

The contact form currently shows a success message on submission. To enable email functionality:

1. Install email service (e.g., Resend, SendGrid)
2. Create API route: `app/api/contact/route.ts`
3. Update form submission in `components/sections/contact.tsx`

## 🔍 SEO

- Metadata configured in `app/layout.tsx`
- Open Graph tags for social sharing
- Twitter card support
- Semantic HTML structure
- Proper heading hierarchy

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly navigation
- Optimized for all screen sizes

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms

- **Netlify**: Connect GitHub repo and deploy
- **AWS Amplify**: Similar to Netlify
- **Self-hosted**: Build and run on your server

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!

## 📞 Support

For questions or issues, please reach out via the contact form or email.

---

**Built with ❤️ using Next.js and shadcn/ui**
