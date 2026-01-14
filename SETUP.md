# Quick Setup Guide

This guide will help you get the Synergy Employee Access Management System running on your local machine in just a few minutes.

## Prerequisites

Make sure you have the following installed:
- **Node.js** (version 18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download here](https://git-scm.com/)

To check if you have them installed:
```bash
node --version
npm --version
git --version
```

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/synergy-employee-access-management.git
cd synergy-employee-access-management
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React
- Vite
- Lucide React (icons)
- All development dependencies

### 3. Start the Development Server

```bash
npm run dev
```

You should see output like:
```
VITE v7.2.4  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

### 4. Open in Browser

Navigate to `http://localhost:5173` in your web browser.

## First Steps

1. **Add Your First Employee**
   - Click "Add Employee Access" button
   - Fill in the employee details
   - Select a role (try "STAFF DEV" to see auto-population)
   - Notice how VPN IP and resources are automatically selected
   - Click "Grant Access"

2. **Explore Features**
   - View employee details by clicking the eye icon
   - Search for employees using the search bar
   - Export data using the "Export Report" button

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` folder.

To preview the production build:

```bash
npm run preview
```

## Troubleshooting

### Port Already in Use

If port 5173 is already in use, Vite will automatically try the next available port (5174, 5175, etc.).

### Dependencies Installation Failed

Try clearing npm cache and reinstalling:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Page Not Loading

1. Make sure the dev server is running
2. Check the terminal for any error messages
3. Try refreshing the browser (Ctrl+F5 or Cmd+Shift+R)

## Need Help?

- Check the [README.md](./README.md) for detailed documentation
- Open an issue on GitHub
- Review the [CONTRIBUTING.md](./CONTRIBUTING.md) for development guidelines

---

**Happy coding! 🚀**
