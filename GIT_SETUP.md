# Git Commands for First Push

Follow these steps to initialize your repository and push to GitHub.

## Step 1: Initialize Git Repository

```bash
git init
```

## Step 2: Add All Files

```bash
git add .
```

## Step 3: Create Initial Commit

```bash
git commit -m "Initial commit: Synergy Employee Access Management System v1.0.0"
```

## Step 4: Create GitHub Repository

1. Go to [GitHub](https://github.com)
2. Click the "+" icon in the top right
3. Select "New repository"
4. Name it: `synergy-employee-access-management`
5. Add description: "Role-based employee access management system with VPN IP assignment and resource tracking"
6. Choose visibility (Public or Private)
7. **DO NOT** initialize with README, .gitignore, or license (we already have these)
8. Click "Create repository"

## Step 5: Add Remote Origin

Replace `yourusername` with your GitHub username:

```bash
git remote add origin https://github.com/yourusername/synergy-employee-access-management.git
```

## Step 6: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

## Step 7: Verify

Go to your repository on GitHub and verify all files are there:
- README.md
- LICENSE
- CONTRIBUTING.md
- SETUP.md
- CHANGELOG.md
- src/ folder
- docs/ folder
- All other project files

## Optional: Add Topics/Tags

On your GitHub repository page:
1. Click "Add topics"
2. Add relevant tags like:
   - `react`
   - `vite`
   - `access-management`
   - `role-based-access`
   - `employee-management`
   - `vpn-management`

## Optional: Enable GitHub Pages (for documentation)

1. Go to repository Settings
2. Scroll to "Pages"
3. Select source: Deploy from a branch
4. Select branch: main
5. Select folder: /docs
6. Click Save

---

## Future Updates

To push future changes:

```bash
git add .
git commit -m "Description of changes"
git push
```

## Troubleshooting

### Authentication Issues

If you get authentication errors, you may need to:
1. Set up a Personal Access Token (PAT)
2. Use SSH keys instead of HTTPS

See [GitHub's authentication guide](https://docs.github.com/en/authentication)

### Remote Already Exists

If you get "remote origin already exists":
```bash
git remote remove origin
git remote add origin https://github.com/yourusername/synergy-employee-access-management.git
```

---

**You're all set! Your project is now on GitHub! 🎉**
