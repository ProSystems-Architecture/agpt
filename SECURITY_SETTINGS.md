# Security Settings Configuration

This document outlines the security settings configured for this private repository and provides guidance on manual settings that require GitHub UI configuration.

## Automated Security Features (Code-Level)

The following security features are configured through code and workflows in this repository:

### 1. CodeQL Code Scanning
- **File**: `.github/workflows/codeql.yml`
- **Purpose**: Automated scanning for security vulnerabilities and code quality issues
- **Frequency**: 
  - On push to main branch
  - On pull requests to main branch
  - Weekly scheduled scan (Mondays)
- **Languages**: JavaScript
- **Queries**: Security-extended and security-and-quality query suites

### 2. Dependabot Configuration
- **File**: `.github/dependabot.yml`
- **Purpose**: Automated dependency updates and security vulnerability alerts
- **Scope**:
  - npm package dependencies (weekly updates)
  - GitHub Actions dependencies (weekly updates)
- **Features**:
  - Automatic pull requests for dependency updates
  - Grouped npm dependency updates
  - Labeled PRs for easy identification

### 3. Security Policy
- **File**: `SECURITY.md`
- **Purpose**: Document security vulnerability reporting process
- **Contents**:
  - Vulnerability reporting guidelines
  - Private disclosure process
  - Response timelines
  - Security best practices

## Manual Security Settings (GitHub UI)

The following security features **require manual configuration** through the GitHub repository settings UI. These settings are available for private repositories with GitHub Advanced Security enabled:

### Required Manual Configuration Steps

1. **Repository Visibility**
   - ✅ **Current Status**: Private (configured)
   - Location: Settings → General → Danger Zone → Change repository visibility

2. **GitHub Advanced Security** (Required for private repos)
   - Location: Settings → Code security and analysis
   - Required to enable the following features:
   
   a. **Dependency Graph**
      - Visualizes project dependencies
      - Required for Dependabot
      
   b. **Dependabot Alerts**
      - Alerts for vulnerable dependencies
      - Works with `.github/dependabot.yml` configuration
      
   c. **Dependabot Security Updates**
      - Automatic PRs for security vulnerabilities
      - Works with `.github/dependabot.yml` configuration
      
   d. **Code Scanning (CodeQL)**
      - Requires CodeQL workflow (already configured in `.github/workflows/codeql.yml`)
      - Displays alerts in Security tab
      
   e. **Secret Scanning**
      - Scans for accidentally committed secrets
      - Alerts when tokens/keys are detected

3. **Branch Protection Rules**
   - Location: Settings → Branches → Branch protection rules
   - Recommended for `main` branch:
     - ✅ Require pull request before merging
     - ✅ Require status checks to pass before merging
       - CodeQL analysis
       - Build check
     - ✅ Require conversation resolution before merging
     - ✅ Do not allow bypassing the above settings

4. **Repository Security Advisories**
   - Location: Settings → Security → Security advisories
   - Enable private vulnerability reporting
   - Allows security researchers to report issues privately

## Security Checklist

Use this checklist to ensure all security settings are properly configured:

### Code-Level Security (Automated)
- [x] CodeQL workflow configured (`.github/workflows/codeql.yml`)
- [x] Dependabot configuration added (`.github/dependabot.yml`)
- [x] Security policy documented (`SECURITY.md`)
- [x] Environment variables documented (`.env.example`)
- [x] `.env` file in `.gitignore`

### Repository Security Settings (Manual - GitHub UI)
- [ ] Repository is set to Private
- [ ] GitHub Advanced Security is enabled (required for private repos)
- [ ] Dependency graph is enabled
- [ ] Dependabot alerts are enabled
- [ ] Dependabot security updates are enabled
- [ ] Code scanning with CodeQL is enabled
- [ ] Secret scanning is enabled
- [ ] Branch protection rules configured for `main` branch
- [ ] Security advisories are enabled

## Verifying Security Settings

### Check CodeQL Scanning Status
1. Go to the "Security" tab in the repository
2. Click on "Code scanning alerts"
3. Verify CodeQL is running and reporting results

### Check Dependabot Status
1. Go to the "Security" tab in the repository
2. Click on "Dependabot alerts"
3. Verify Dependabot is monitoring dependencies

### Check Secret Scanning Status
1. Go to the "Security" tab in the repository
2. Click on "Secret scanning alerts"
3. Verify no secrets are detected (or address any alerts)

## Best Practices

1. **Regular Updates**
   - Review and merge Dependabot PRs weekly
   - Address CodeQL findings promptly
   - Rotate API credentials regularly

2. **Access Control**
   - Limit repository access to necessary collaborators
   - Use role-based access (read, write, admin)
   - Review collaborator access quarterly

3. **Secrets Management**
   - Never commit secrets to the repository
   - Use GitHub Secrets for CI/CD workflows
   - Use environment variables for local development
   - Document required secrets in `.env.example`

4. **Monitoring**
   - Enable security alert notifications
   - Review Security tab regularly
   - Monitor GitHub Advisory Database for new vulnerabilities

## Additional Resources

- [GitHub Advanced Security Documentation](https://docs.github.com/en/get-started/learning-about-github/about-github-advanced-security)
- [CodeQL Documentation](https://codeql.github.com/docs/)
- [Dependabot Documentation](https://docs.github.com/en/code-security/dependabot)
- [Security Best Practices](https://docs.github.com/en/code-security/getting-started/securing-your-repository)

## Updates and Maintenance

This document should be reviewed and updated:
- When security settings change
- When new security features are added to GitHub
- Quarterly as part of security review
- When security incidents occur

---

**Last Updated**: 2026-02-11
**Maintained By**: Repository Administrators
