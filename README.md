# Synergy Employee Access Management System

A comprehensive role-based employee access management system for IT administrators to manage and track employee access to various resources including cloud services, GitHub repositories, and servers.

![Main Dashboard](./docs/screenshots/main-dashboard.png)

## 🌟 Features

### Role-Based Access Management
- **4 Pre-defined Roles**: STAFF DEV, STAFF MGMT, INTERN-STAFF, INTERN-MGMT
- **Automatic VPN IP Assignment**: Based on role-specific IP ranges
- **Auto-Population of Access Resources**: 35+ resources automatically selected based on role
- **Permission Templates**: Pre-configured access levels per role

### Access Tracking & Documentation
- **Individual Employee Records**: Complete access history with grant/revoke dates
- **Approval Workflow**: Track requestor, approver, approval mode, and dates
- **Access Status Tracking**: Active/Revoked status for each resource
- **Notes & Comments**: Additional context for each access grant

### Export & Reporting
- **CSV Export**: Complete employee access data export
- **Individual Access Certificates**: Formatted text certificates per employee
- **Role-Based Summaries**: Grouped reports by role
- **Audit Trail**: Complete access change history

### Modern UI/UX
- **Gradient Background**: Professional blue-to-indigo gradient
- **Responsive Design**: Works on all screen sizes
- **Search & Filter**: Quick employee lookup
- **Modal Forms**: Clean, organized data entry
- **Color-Coded Badges**: Visual role identification

## 📋 Role Definitions

| Role | VPN IP Range | Default Resources | Permissions |
|------|--------------|-------------------|-------------|
| **STAFF DEV** | 10.50.0.3 - 10.50.0.99 | 35 resources | Full dev access, no production |
| **STAFF MGMT** | 10.50.0.200 - 10.50.0.220 | 13 resources | Management & monitoring |
| **INTERN-STAFF** | 10.50.0.100 - 10.50.0.199 | 11 resources | Limited dev access |
| **INTERN-MGMT** | 10.50.0.221 - 10.50.0.240 | 5 resources | Documentation & monitoring |

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/synergy-employee-access-management.git
   cd synergy-employee-access-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
npm run preview
```

## 📖 Usage Guide

### Adding a New Employee

1. Click the **"Add Employee Access"** button
2. Fill in employee information:
   - Name, Employee Number, Job Title, Section, Reporting To
3. **Select Employee Role** - This automatically:
   - Suggests the next available VPN IP for that role
   - Pre-selects all default access resources
   - Shows the allowed VPN IP range
4. Customize access if needed (add/remove resources)
5. Fill in approval information
6. Click **"Grant Access"**

### Viewing Employee Details

- Click the **eye icon** next to any employee
- View complete access information including:
  - Employee details and role
  - VPN IP assignment
  - All active and revoked access grants
  - Approval information
- Revoke individual access resources
- Edit employee access

### Exporting Reports

- **CSV Export**: Click "Export Report" for complete data
- **Individual Certificate**: Available via export functions
- **Role Summary**: Group employees by role

### Searching Employees

Use the search bar to filter by:
- Employee name
- Employee number
- Section/Department
- Role

## 🏗️ Project Structure

```
synergy-employee-access-management/
├── src/
│   ├── components/
│   │   ├── EmployeeModal.jsx       # Add/Edit employee form
│   │   └── EmployeeDetails.jsx     # View employee details
│   ├── data/
│   │   ├── resources.js            # Available resources
│   │   └── roleDefinitions.js      # Role configurations
│   ├── hooks/
│   │   └── useLocalStorage.js      # Local storage hook
│   ├── utils/
│   │   └── exportCSV.js            # Export utilities
│   ├── App.jsx                     # Main application
│   ├── App.css                     # App-specific styles
│   ├── index.css                   # Global styles
│   └── main.jsx                    # Entry point
├── docs/
│   └── ACCESS_DOCUMENTATION_TEMPLATE.md
├── public/
├── package.json
├── vite.config.js
└── README.md
```

## 🔧 Configuration

### Customizing Roles

Edit `src/data/roleDefinitions.js` to:
- Add new roles
- Modify VPN IP ranges
- Change default access templates
- Update permission levels

### Adding Resources

Edit `src/data/resources.js` to:
- Add new resource categories
- Add new resources to existing categories

### Styling

The application uses custom CSS in `src/index.css`. Modify this file to change:
- Colors and themes
- Layout and spacing
- Component styles

## 💾 Data Storage

- **Local Storage**: All employee data is stored in browser local storage
- **Key**: `employeeAccessData`
- **Format**: JSON array of employee objects
- **Persistence**: Data persists across browser sessions
- **Export**: Use CSV export for backup

## 🛠️ Technologies Used

- **React 19.2.0** - UI framework
- **Vite 7.2.4** - Build tool and dev server
- **Lucide React** - Icon library
- **Custom CSS** - Styling (no framework dependencies)

## 📝 Access Resources

The system manages access to:

### Cloud Services
- GoogleDrive
- BrowserStack
- Clickup

### GitHub Repositories (25+)
- Module phone GitHub
- SIPMon Mobile GitHub
- SIPMon APM-V2 GitHub
- And many more...

### Servers & Infrastructure (30+)
- Development servers
- Test environments
- Production monitoring
- Database servers
- And more...

## 🔐 Security Considerations

- **Client-Side Only**: This is a client-side application
- **No Authentication**: Add authentication for production use
- **Local Storage**: Consider server-side storage for sensitive data
- **VPN IP Validation**: Validates IP ranges per role
- **Approval Tracking**: Maintains audit trail

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- **Your Name** - Initial work

## 🙏 Acknowledgments

- Built for Synergy IT Department
- Role-based access control inspired by enterprise IAM systems
- UI/UX follows modern web design principles

## 📞 Support

For issues, questions, or contributions, please open an issue on GitHub.

---

**Made with ❤️ for Synergy IT Team**
