# Code Security & Quality Dashboard

A React-based dashboard for scanning code for security vulnerabilities and quality issues using the AutoGPT platform.

## 🚀 Features

- **Code Scanning**: Analyze code snippets for security vulnerabilities
- **Multiple Languages**: Support for Java, Python, JavaScript, Rust, Zig, and Go
- **Real-time Scoring**: Track security scores before and after improvements
- **Compliance Tracking**: Monitor OWASP Top 10 and CWE Top 25 compliance
- **Scan History**: View recent scan results and improvements

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn
- AutoGPT API credentials

## 🔧 Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/SuperfastSimon/agpt.git
   cd agpt
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your API credentials:
   ```
   VITE_API_URL=https://platform.autogpt.org/api/v1/agents
   VITE_AGENT_ID=your-agent-id-here
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🚢 Deployment

### GitHub Pages (Automated)

The project is configured for automatic deployment to GitHub Pages:

1. **Set up GitHub Secrets**:
   - Go to Settings → Secrets and variables → Actions
   - Add the following secrets:
     - `VITE_API_URL`: Your AutoGPT API URL
     - `VITE_AGENT_ID`: Your AutoGPT Agent ID

2. **Enable GitHub Pages**:
   - Go to Settings → Pages
   - Source: GitHub Actions

3. **Push to main branch**:
   ```bash
   git push origin main
   ```

The workflow will automatically build and deploy your app to GitHub Pages.

### Manual Deployment

```bash
npm run deploy
```

## 🔒 Security

This repository implements comprehensive security measures to protect code and credentials.

### Security Features

- **CodeQL Scanning**: Automated code analysis for security vulnerabilities
- **Dependabot**: Automated dependency updates and security alerts
- **Secret Scanning**: Detection of accidentally committed secrets (when Advanced Security is enabled)
- **Security Policy**: Documented vulnerability reporting process ([SECURITY.md](SECURITY.md))

### For Developers

- **Never commit `.env` files** - They contain sensitive API credentials
- The `.env` file is already in `.gitignore` to prevent accidental commits
- Use GitHub Secrets for CI/CD deployments
- Rotate API credentials if they are exposed
- Review Dependabot PRs regularly
- Address CodeQL security findings promptly

### Security Settings

For detailed information about repository security configuration, see [SECURITY_SETTINGS.md](SECURITY_SETTINGS.md).

To report security vulnerabilities, please follow the guidelines in [SECURITY.md](SECURITY.md).

## 🛠️ Tech Stack

- **React 18** - UI framework
- **Vite 5** - Build tool and dev server
- **AutoGPT API** - Code analysis backend

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
