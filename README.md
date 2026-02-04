# Nayofu Portfolio

A modern, responsive portfolio website built with **React**, **Vite**, and configured for **Deno** compatibility.

## 🚀 Features

- ⚛️ Built with React 19 and TypeScript
- ⚡ Lightning-fast development with Vite
- 🦕 Deno-compatible configuration
- 📱 Fully responsive design
- 🎨 Modern UI with smooth animations
- 🌗 Dark/Light mode support
- 📦 Organized component structure

## 🛠️ Tech Stack

- **React** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **Deno** - Runtime (compatible)
- **CSS3** - Styling with animations

## 📁 Project Structure

```
├── src/
│   ├── components/      # Reusable components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/        # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   ├── App.tsx         # Main app component
│   └── main.tsx        # Entry point
├── deno.json           # Deno configuration
├── vite.config.ts      # Vite configuration
└── package.json        # Dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/nayofu/PORTFOLIO.git
cd PORTFOLIO
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Using with Deno (Optional)

If you have Deno installed, you can also use Deno tasks:

```bash
deno task dev      # Start development server
deno task build    # Build for production
deno task preview  # Preview production build
```

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Customization

### Updating Content

1. **Personal Info**: Edit the Hero section in `src/sections/Hero.tsx`
2. **About Section**: Modify `src/sections/About.tsx`
3. **Projects**: Add your projects in `src/sections/Projects.tsx`
4. **Skills**: Update your skills in `src/sections/Skills.tsx`
5. **Contact Info**: Edit contact details in `src/sections/Contact.tsx`

### Styling

- Global styles: `src/index.css`
- App-level styles: `src/App.css`
- Component styles: Individual CSS files next to components

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Deploy to Platforms

- **Vercel**: Connect your GitHub repo to Vercel
- **Netlify**: Drag and drop the `dist` folder or connect to GitHub
- **GitHub Pages**: Use GitHub Actions to deploy
- **Deno Deploy**: Use `deployctl` to deploy the built app

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👤 Author

**Nayofu**

- GitHub: [@nayofu](https://github.com/nayofu)

---

Built with ❤️ using React, Vite, and Deno
