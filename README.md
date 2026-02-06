# Personal Portfolio Website

A modern, responsive personal portfolio website built with React, Vite, and Tailwind CSS.

## Features
- **Responsive Design**: Looks great on all devices.
- **Smooth Animations**: Powered by Framer Motion.
- **Component-Based**: Clean and modular React architecture.
- **Tailwind CSS**: Utility-first styling with a custom Purple & White theme.

## Tech Stack
- React (Vite)
- Tailwind CSS
- Framer Motion
- Lucide React

## Setup & Deployment

### Local Development
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd port
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```

### Deployment (Vercel)
1. Push your code to GitHub.
2. Log in to [Vercel](https://vercel.com/).
3. Click **"New Project"** and import your repository.
4. **Build Settings** should be automatically detected:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Click **Deploy**.

## Contact
Singarapu Prasanna Kumar - [Email](mailto:prasannakumar.singarapu@sasi.ac.in)

---

## Theme & Deployment Notes 💡
- The primary color tokens are defined in a CSS comment at `src/index.css` for quick reference: **--primary: #7c3aed**, **--secondary: #ec4899**.
- Deployment: push to GitHub and import the repo into Vercel (Framework: Vite, Build: `npm run build`, Output: `dist`).

### Quick Git & Vercel Steps
1. Initialize Git and push:
   ```bash
   git init
   git add .
   git commit -m "Initial: Personal Portfolio"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/<REPO>.git
   git push -u origin main
   ```
2. Import repository into Vercel and deploy (Automatic CI/CD on push).

---

If you'd like, I can initialize the Git repo and create a remote for you (you'll need to provide the GitHub repo URL or grant access).
