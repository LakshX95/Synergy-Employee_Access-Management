// Enhanced CSV export with role and VPN IP information
export const exportToCSV = (employees) => {
    if (!employees || employees.length === 0) {
        alert('No data to export');
        return;
    }

    // CSV Headers
    const headers = [
        'Employee No',
        'Name',
        'Job Title',
        'Section',
        'Reporting To',
        'Role',
        'VPN IP',
        'Commencing Date',
        'Active Access Count',
        'Revoked Access Count',
        'Total Access Count',
        'Requested By',
        'Approved By',
        'Approval Mode',
        'Approval Date',
        'Active Resources',
        'Revoked Resources',
        'Notes'
    ];

    // Convert employees to CSV rows
    const rows = employees.map(emp => {
        const activeAccess = emp.accessGrants?.filter(g => g.status === 'Active') || [];
        const revokedAccess = emp.accessGrants?.filter(g => g.status === 'Revoked') || [];

        return [
            emp.empNo || '',
            emp.name || '',
            emp.jobTitle || '',
            emp.section || '',
            emp.reportingTo || '',
            emp.role || '',
            emp.vpnIp || '',
            emp.commencingDate || '',
            activeAccess.length,
            revokedAccess.length,
            emp.accessGrants?.length || 0,
            emp.requestedBy || '',
            emp.approvedBy || '',
            emp.approvalMode || '',
            emp.approvalDate || '',
            activeAccess.map(a => a.resource).join('; '),
            revokedAccess.map(a => `${a.resource} (${a.revokedDate})`).join('; '),
            emp.notes || ''
        ];
    });

    // Combine headers and rows
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `synergy_access_report_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

// Export individual employee access certificate
export const exportEmployeeCertificate = (employee) => {
    if (!employee) {
        alert('No employee data to export');
        return;
    }

    const activeAccess = employee.accessGrants?.filter(g => g.status === 'Active') || [];
    const revokedAccess = employee.accessGrants?.filter(g => g.status === 'Revoked') || [];

    const certificate = `
╔════════════════════════════════════════════════════════════════╗
║           SYNERGY EMPLOYEE ACCESS CERTIFICATE                  ║
║                 ES/IS Access Documentation                     ║
╚════════════════════════════════════════════════════════════════╝

EMPLOYEE INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Employee Number    : ${employee.empNo}
Full Name          : ${employee.name}
Job Title          : ${employee.jobTitle}
Section/Department : ${employee.section}
Reporting To       : ${employee.reportingTo}
Employee Role      : ${employee.role || 'N/A'}
VPN IP Address     : ${employee.vpnIp || 'N/A'}
Commencing Date    : ${employee.commencingDate}

APPROVAL INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Requested By       : ${employee.requestedBy}
Approved By        : ${employee.approvedBy}
Approval Mode      : ${employee.approvalMode}
Approval Date      : ${employee.approvalDate}

ACCESS GRANTS SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Access Grants: ${employee.accessGrants?.length || 0}
Active Access      : ${activeAccess.length}
Revoked Access     : ${revokedAccess.length}

ACTIVE ACCESS RESOURCES (${activeAccess.length})
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${activeAccess.length > 0
            ? activeAccess.map((grant, idx) =>
                `${String(idx + 1).padStart(2, '0')}. ${grant.resource}\n    Granted: ${grant.grantedDate}\n    Status: ${grant.status}`
            ).join('\n\n')
            : 'No active access grants'}

${revokedAccess.length > 0 ? `
REVOKED ACCESS RESOURCES (${revokedAccess.length})
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${revokedAccess.map((grant, idx) =>
                `${String(idx + 1).padStart(2, '0')}. ${grant.resource}\n    Granted: ${grant.grantedDate}\n    Revoked: ${grant.revokedDate}\n    Status: ${grant.status}`
            ).join('\n\n')}
` : ''}

${employee.notes ? `
ADDITIONAL NOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${employee.notes}
` : ''}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Generated: ${new Date().toLocaleString()}
Document ID: ${employee.id}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;

    const blob = new Blob([certificate], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `access_certificate_${employee.empNo}_${new Date().toISOString().split('T')[0]}.txt`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

// Export role-based access summary
export const exportRoleSummary = (employees) => {
    if (!employees || employees.length === 0) {
        alert('No data to export');
        return;
    }

    const roleGroups = employees.reduce((acc, emp) => {
        const role = emp.role || 'Unassigned';
        if (!acc[role]) {
            acc[role] = [];
        }
        acc[role].push(emp);
        return acc;
    }, {});

    const summary = `
╔════════════════════════════════════════════════════════════════╗
║        SYNERGY ROLE-BASED ACCESS SUMMARY REPORT                ║
║              ES/IS Access Management System                    ║
╚════════════════════════════════════════════════════════════════╝

Generated: ${new Date().toLocaleString()}
Total Employees: ${employees.length}

${Object.entries(roleGroups).map(([role, emps]) => `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ROLE: ${role}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total Employees: ${emps.length}
Total Active Access: ${emps.reduce((sum, e) => sum + (e.accessGrants?.filter(g => g.status === 'Active').length || 0), 0)}

Employees:
${emps.map((emp, idx) => {
        const activeCount = emp.accessGrants?.filter(g => g.status === 'Active').length || 0;
        return `  ${String(idx + 1).padStart(2, '0')}. ${emp.empNo} - ${emp.name} (${emp.section})
      VPN IP: ${emp.vpnIp || 'N/A'} | Active Access: ${activeCount}`;
    }).join('\n')}
`).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
End of Report
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`;

    const blob = new Blob([summary], { type: 'text/plain;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `role_summary_${new Date().toISOString().split('T')[0]}.txt`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};