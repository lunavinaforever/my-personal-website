# My Personal Website - A Digital Home 🏡

A comprehensive personal website that represents who I am across all dimensions of life - not just professionally, but as a complete person with stories, interests, and passions.

## 🌟 Features

- **Roots/Origins**: Share where you come from, formative experiences, and cultural heritage
- **Work Portfolio**: Showcase your professional journey, projects, and expertise
- **Library**: Track books you've read with ratings, notes, and reading stats
- **Life**: Display things you love, care about, and do regularly
- **Now Page**: Keep visitors updated on your current focus and location
- **Dark/Light Mode**: Beautiful themes for both preferences
- **Responsive Design**: Looks great on all devices
- **Fast Performance**: Optimized for speed and SEO

## 🎨 Design Philosophy

This site uses a warm, editorial design inspired by personal storytelling:
- **Colors**: Natural, earthy palette (cream, sand, terracotta, sage)
- **Typography**: Elegant serif headlines (Crimson Pro) + clean sans-serif body (Source Sans 3)
- **Layout**: Magazine-quality with generous whitespace
- **Animations**: Subtle, delightful micro-interactions

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

1. Clone or download this repository
2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization Guide

### 1. Personal Information

Update these files with your information:

**`src/components/layout/Layout.tsx`**
- Change "Your Name" to your actual name
- Update footer links (email, GitHub, LinkedIn)

### 2. Homepage Content

**`src/pages/index.tsx`**
- Customize hero text and introduction
- Update recent highlights with your own

### 3. Roots/Origins Page

**`src/pages/roots.tsx`**
- Replace placeholder text with your personal story
- Update timeline with your life milestones
- Customize values and cultural heritage sections
- Replace placeholder places with locations meaningful to you

### 4. Library

**`src/data/books.json`**
- Add your books with this structure:
```json
{
  "id": 1,
  "title": "Book Title",
  "author": "Author Name",
  "status": "finished" or "reading",
  "rating": 5,
  "notes": "Your thoughts",
  "finishedDate": "2026-01-15",
  "category": "Category"
}
```

**`src/pages/library.tsx`**
- Update reading goal (currently 24 books)
- Customize favorite quotes section

### 5. Life Page

**`src/pages/life.tsx`**
- Update "Things I Love" with your hobbies
- Replace "Things I Care About" with your causes
- Modify "Things I Do" with your activities
- Update obsessions and travel dreams

### 6. Now Page

**`src/pages/now.tsx`**
- Update current location
- Replace all content with your current focus
- Update learning progress
- Add your active projects
- Refresh regularly to keep it current!

### 7. Work Page

**`src/pages/work.tsx`**
- Update current role and skills
- Customize career timeline with your experience
- Update contact information

**`src/data/projects.json`**
- Add your projects with this structure:
```json
{
  "id": 1,
  "title": "Project Name",
  "description": "What it does",
  "tech": ["React", "Node.js"],
  "link": "https://...",
  "github": "https://github.com/...",
  "featured": true,
  "year": "2025"
}
```

### 8. Colors & Styling

**`tailwind.config.js` and `src/styles/globals.css`**

Current color palette:
- Cream: `#FAF7F0` (background)
- Sand: `#E8DCC4` (subtle backgrounds)
- Earth: `#3D3226` (headings)
- Stone: `#6B5D4F` (body text)
- Terracotta: `#C7856A` (accent)
- Sage: `#9CAF88` (accent alt)

To change colors:
1. Update color values in `tailwind.config.js`
2. Update CSS variables in `src/styles/globals.css`

### 9. Fonts

Current fonts:
- **Headlines**: Crimson Pro (serif)
- **Body**: Source Sans 3 (sans-serif)

To change fonts:
1. Update Google Fonts import in `src/styles/globals.css`
2. Update `fontFamily` in `tailwind.config.js`

### 10. Images

Create a `/public/images` folder and add:
- Profile photos
- Project screenshots
- Travel photos
- Book covers (if desired)

Reference images in components like:
```jsx
<img src="/images/your-photo.jpg" alt="Description" />
```

## 🗂️ Project Structure

```
my-personal-website/
├── public/               # Static files
│   ├── favicon.ico
│   └── images/          # Your photos (create this folder)
├── src/
│   ├── components/
│   │   └── layout/
│   │       ├── Layout.tsx        # Main layout with nav
│   │       └── ThemeToggle.tsx   # Dark mode toggle
│   ├── data/
│   │   ├── books.json           # Your reading list
│   │   └── projects.json        # Your projects
│   ├── pages/
│   │   ├── index.tsx            # Homepage
│   │   ├── roots.tsx            # Origins story
│   │   ├── work.tsx             # Career & projects
│   │   ├── library.tsx          # Books
│   │   ├── life.tsx             # Hobbies & interests
│   │   ├── now.tsx              # Current status
│   │   ├── _app.tsx             # App wrapper
│   │   └── _document.tsx        # HTML structure
│   └── styles/
│       └── globals.css          # Global styles
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🎯 Content Tips

### Writing Your Story
- **Be authentic**: Write like you talk
- **Show, don't tell**: Use specific examples and anecdotes
- **Update regularly**: Keep your Now page current
- **Balance privacy**: Share what feels comfortable

### Photography
- Use high-quality images (1200px+ width)
- Optimize images before uploading (use tools like TinyPNG)
- Add meaningful alt text for accessibility

### Maintenance
- Update your Now page monthly
- Add books as you finish them
- Keep project portfolio current
- Refresh timeline when life milestones happen

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Next.js and deploy

### Deploy to Netlify

1. Push code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Connect your repository
4. Build command: `npm run build`
5. Publish directory: `.next`

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Google Fonts (Crimson Pro, Source Sans 3)
- **Deployment**: Vercel/Netlify ready

## 💡 Inspiration

This project is inspired by:
- [Paul Stamatiou](https://paulstamatiou.com) - Beautiful personal storytelling
- [Derek Sivers' /now page](https://nownownow.com/) - Keeping people updated
- The idea of a "digital home" - a place that truly represents you

## 📄 License

This is your personal website - customize it however you want! The code is provided as-is for you to make your own.

## 🙋 Need Help?

If you need help customizing:
1. Check the comments in the code
2. Refer to Next.js documentation
3. Experiment and have fun!

---

**Remember**: This is YOUR digital home. Make it authentic, make it personal, make it yours. ❤️
