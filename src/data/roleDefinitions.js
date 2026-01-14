// Role-based access definitions for Synergy Employee Access Management
// Based on organizational structure: STAFF (DEV/MGMT) and INTERN (STAFF/MGMT)

export const roleTypes = {
    STAFF_DEV: 'STAFF DEV',
    STAFF_MGMT: 'STAFF MGMT',
    INTERN_STAFF: 'INTERN-STAFF',
    INTERN_MGMT: 'INTERN-MGMT'
};

export const roleDefinitions = {
    [roleTypes.STAFF_DEV]: {
        name: 'STAFF DEV',
        category: 'STAFF',
        level: 'Developer',
        description: 'Full-time staff members in development roles',
        vpnRange: {
            start: '10.50.0.3',
            end: '10.50.0.99',
            subnet: '10.50.0.0/24'
        },
        defaultAccess: [
            // Cloud Services
            'GoogleDrive',
            'BrowserStack',
            'Clickup',

            // GitHub Repositories - Full Access
            'Module phone GitHub',
            'SIPMon Mobile GitHub',
            'SIPMon plugging pack GitHub',
            'SIPMon Backup GitHub',
            'SIPMon APM-V2 GitHub',
            'SIPMon RCA GitHub',
            'SIPMon front end GitHub',
            'SIPMon Reporting V-2 GitHub',
            'SIPMon APM Anomaly GitHub',
            'Auto discovery -V2 GitHub',
            'SIPMon Anomaly Detection GitHub',
            'SIPMon DOC GitHub',
            'APM APP simulation GitHub',
            'SIPMon topology DB GitHub',
            'SIPMon NetFlow analyzer GitHub',
            'Issue Tracker GitHub',
            'OPCUA-Scada GitHub',
            'SIPMon Syslog Analyzer GitHub',

            // Servers - Development & Test
            'test-poller (192.168.62.147)',
            'WINDOWS 11',
            'K8S-MASTER',
            'K8S-WORKER-01',
            'SIPMon v2 24.10 (192.168.62.233)',
            'SIPMon DOC (192.168.62.248)',
            'Issue Tracker (192.168.62.239)',
            'Module_Automation1 (192.168.62.151)',
            'AlmaLinux 9.5 - Server2 (192.168.62.165)',
            'Ansible Test Demo (192.168.62.196)',
            'AlmaLinux 8.10 - Automation (192.168.62.175)',
            'SIPMon-244 (192.168.62.244)',
            'SIPMonV2 Main Test Bed (192.168.62.238)',
            'Local Server'
        ],
        permissions: {
            canAccessProduction: false,
            canAccessDevelopment: true,
            canAccessTesting: true,
            canModifyCode: true,
            canDeployToTest: true,
            canDeployToProduction: false
        }
    },

    [roleTypes.STAFF_MGMT]: {
        name: 'STAFF MGMT',
        category: 'STAFF',
        level: 'Management',
        description: 'Full-time staff members in management roles',
        vpnRange: {
            start: '10.50.0.200',
            end: '10.50.0.220',
            subnet: '10.50.0.0/24'
        },
        defaultAccess: [
            // Cloud Services
            'GoogleDrive',
            'Clickup',

            // GitHub Repositories - Read Access
            'SIPMon DOC GitHub',
            'Issue Tracker GitHub',

            // Servers - Management & Monitoring
            'Vcenter (192.168.59.234)',
            'Wazuh Manager (192.168.62.171)',
            'SIPMon Log Analyzer (192.168.62.167)',
            'GRAYLOG-SERVER (192.168.62.39)',
            'SIPMon v2 24.10 (192.168.62.233)',
            'SIPMon DOC (192.168.62.248)',
            'Issue Tracker (192.168.62.239)',
            'Synergy AD (192.168.62.156)'
        ],
        permissions: {
            canAccessProduction: true,
            canAccessDevelopment: false,
            canAccessTesting: false,
            canModifyCode: false,
            canDeployToTest: false,
            canDeployToProduction: true
        }
    },

    [roleTypes.INTERN_STAFF]: {
        name: 'INTERN-STAFF',
        category: 'INTERN',
        level: 'Developer',
        description: 'Intern staff members in development roles',
        vpnRange: {
            start: '10.50.0.100',
            end: '10.50.0.199',
            subnet: '10.50.0.0/24'
        },
        defaultAccess: [
            // Cloud Services - Limited
            'GoogleDrive',

            // GitHub Repositories - Selected
            'SIPMon DOC GitHub',
            'Issue Tracker GitHub',
            'SIPMon front end GitHub',

            // Servers - Development Only
            'test-poller (192.168.62.147)',
            'SIPMon DOC (192.168.62.248)',
            'Issue Tracker (192.168.62.239)',
            'Ansible Test Demo (192.168.62.196)',
            'SIPMon-244 (192.168.62.244)',
            'Local Server'
        ],
        permissions: {
            canAccessProduction: false,
            canAccessDevelopment: true,
            canAccessTesting: true,
            canModifyCode: true,
            canDeployToTest: false,
            canDeployToProduction: false
        }
    },

    [roleTypes.INTERN_MGMT]: {
        name: 'INTERN-MGMT',
        category: 'INTERN',
        level: 'Management',
        description: 'Intern staff members in management/coordination roles',
        vpnRange: {
            start: '10.50.0.221',
            end: '10.50.0.240',
            subnet: '10.50.0.0/24'
        },
        defaultAccess: [
            // Cloud Services - Limited
            'GoogleDrive',
            'Clickup',

            // GitHub Repositories - Documentation
            'SIPMon DOC GitHub',
            'Issue Tracker GitHub',

            // Servers - Monitoring Only
            'SIPMon DOC (192.168.62.248)',
            'Issue Tracker (192.168.62.239)',
            'SIPMon v2 24.10 (192.168.62.233)'
        ],
        permissions: {
            canAccessProduction: false,
            canAccessDevelopment: false,
            canAccessTesting: true,
            canModifyCode: false,
            canDeployToTest: false,
            canDeployToProduction: false
        }
    }
};

// Helper function to get available VPN IP for a role
export const getNextAvailableVpnIp = (role, existingIps = []) => {
    const roleConfig = roleDefinitions[role];
    if (!roleConfig) return null;

    const { start, end } = roleConfig.vpnRange;
    const startParts = start.split('.').map(Number);
    const endParts = end.split('.').map(Number);

    const startNum = startParts[3];
    const endNum = endParts[3];
    const baseIp = `${startParts[0]}.${startParts[1]}.${startParts[2]}`;

    for (let i = startNum; i <= endNum; i++) {
        const ip = `${baseIp}.${i}`;
        if (!existingIps.includes(ip)) {
            return ip;
        }
    }

    return null; // No available IPs
};

// Helper function to validate VPN IP for a role
export const isValidVpnIpForRole = (role, ip) => {
    const roleConfig = roleDefinitions[role];
    if (!roleConfig) return false;

    const { start, end } = roleConfig.vpnRange;
    const ipParts = ip.split('.').map(Number);
    const startParts = start.split('.').map(Number);
    const endParts = end.split('.').map(Number);

    // Check if base network matches
    if (ipParts[0] !== startParts[0] ||
        ipParts[1] !== startParts[1] ||
        ipParts[2] !== startParts[2]) {
        return false;
    }

    // Check if last octet is in range
    return ipParts[3] >= startParts[3] && ipParts[3] <= endParts[3];
};

// Get role by name
export const getRoleByName = (roleName) => {
    return Object.values(roleDefinitions).find(role => role.name === roleName);
};

// Get all role names for dropdown
export const getAllRoleNames = () => {
    return Object.values(roleDefinitions).map(role => role.name);
};
