# GitHub Copilot Instructions

## Project Overview
This is a React-based dashboard for scanning code for security vulnerabilities and quality issues using the AutoGPT platform.

## Tech Stack
- **React 18** - UI framework
- **Vite 5** - Build tool and dev server
- **AutoGPT API** - Code analysis backend
- **Node.js 18+** - Runtime environment

## Development Commands
- `npm install` - Install dependencies
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run deploy` - Deploy to GitHub Pages

## Security Guidelines
**CRITICAL**: This repository handles sensitive API credentials
- **NEVER** commit `.env` files - they are already in `.gitignore`
- **NEVER** hardcode API credentials in source code
- All credentials must use environment variables via `import.meta.env.VITE_*`
- Use GitHub Secrets for CI/CD deployments
- Always validate that `.env` remains in `.gitignore` when making changes

## Code Style & Conventions
- Use functional components with React Hooks
- Use `useState` and `useEffect` for state management
- Keep API configuration in a constant object at the top of files
- Use descriptive variable names (e.g., `inputCode`, `targetScore`)
- Include comments for major sections (e.g., `// --- STATE MANAGEMENT ---`)
- Use template literals for string interpolation

## Project Structure
```
src/
  ├── App.jsx         # Main application component
  ├── App.css         # Application styles
  └── main.jsx        # Application entry point
.github/
  └── workflows/
      └── deploy.yml  # GitHub Pages deployment workflow
```

## Environment Variables
Required environment variables (defined in `.env` or GitHub Secrets):
- `VITE_API_URL` - AutoGPT API URL
- `VITE_AGENT_ID` - AutoGPT Agent ID

## Features to Maintain
- Code scanning for security vulnerabilities
- Support for multiple languages: Java, Python, JavaScript, Rust, Zig, Go
- Real-time security scoring before/after improvements
- OWASP Top 10 and CWE Top 25 compliance tracking
- Scan history display

## Deployment
- Automatic deployment to GitHub Pages via GitHub Actions
- Triggered on push to `main` branch
- Base path is `/agpt/` (configured in `vite.config.js`)

## Best Practices
- Always test changes locally with `npm run dev` before committing
- Run `npm run build` to ensure production builds succeed
- Keep dependencies up to date but test thoroughly after updates
- Maintain the existing file structure and naming conventions
- Add inline documentation for complex logic
- Ensure responsive design is maintained for all UI changes
