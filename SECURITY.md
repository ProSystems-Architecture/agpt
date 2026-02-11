# Security Policy

## Supported Versions

We release patches for security vulnerabilities. Currently supported versions:

| Version | Supported          |
| ------- | ------------------ |
| Latest  | :white_check_mark: |

## Reporting a Vulnerability

We take the security of our code seriously. If you discover a security vulnerability, please follow these steps:

### Private Disclosure

**Please do not report security vulnerabilities through public GitHub issues.**

Instead, please report them via one of the following methods:

1. **GitHub Security Advisories** (Recommended)
   - Go to the [Security tab](../../security/advisories)
   - Click "Report a vulnerability"
   - Fill out the form with details about the vulnerability

2. **Email**
   - Send an email to the repository maintainers
   - Include detailed information about the vulnerability
   - Include steps to reproduce if possible

### What to Include

Please include the following information in your report:

- Type of vulnerability (e.g., XSS, SQL injection, authentication bypass)
- Full paths of affected source file(s)
- Location of the affected source code (tag/branch/commit or direct URL)
- Step-by-step instructions to reproduce the issue
- Proof-of-concept or exploit code (if possible)
- Impact of the vulnerability
- Any potential mitigations you've identified

### Response Timeline

- **Initial Response**: Within 48 hours
- **Status Update**: Within 5 business days
- **Fix Timeline**: Varies based on severity and complexity

We will:
1. Confirm receipt of your vulnerability report
2. Investigate and validate the issue
3. Determine the severity and impact
4. Develop and test a fix
5. Release a security update
6. Credit you for the discovery (unless you prefer to remain anonymous)

## Security Best Practices

### For Contributors

- Never commit sensitive information (API keys, passwords, tokens) to the repository
- Use `.env` files for local development and ensure `.env` is in `.gitignore`
- Review dependencies regularly for known vulnerabilities
- Follow secure coding practices
- Keep dependencies up to date

### For Users

- Always use the latest version of the application
- Store API credentials securely using environment variables or secret management systems
- Never share or expose your `.env` file
- Use strong, unique API keys
- Rotate API credentials regularly
- Monitor for security advisories and updates

## Automated Security Scanning

This repository uses several automated security tools:

- **CodeQL**: Automated code scanning for security vulnerabilities
- **Dependabot**: Automated dependency updates and security alerts
- **GitHub Advanced Security**: Secret scanning and dependency analysis (when enabled)

## Security Updates

Security updates are released as soon as possible after a vulnerability is confirmed. We recommend:

- Enabling GitHub notifications for this repository
- Watching the repository for security advisories
- Subscribing to dependency update notifications from Dependabot

## Contact

For any security-related questions or concerns, please open a discussion or contact the repository maintainers.

Thank you for helping keep this project and its users safe!
