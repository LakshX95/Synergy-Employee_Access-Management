# Synergy Employee Access Documentation Template

## Document Information
- **Document Type**: Employee Access Grant Record
- **Document ID**: [AUTO-GENERATED]
- **Generated Date**: [CURRENT_DATE]
- **Valid From**: [COMMENCING_DATE]
- **Status**: [ACTIVE/REVOKED/SUSPENDED]

---

## Employee Information

| Field | Value |
|-------|-------|
| **Employee Number** | [EMP_NO] |
| **Full Name** | [EMPLOYEE_NAME] |
| **Job Title** | [JOB_TITLE] |
| **Section/Department** | [SECTION] |
| **Reporting To** | [MANAGER_NAME] |
| **Employee Role** | [STAFF DEV / STAFF MGMT / INTERN-STAFF / INTERN-MGMT] |
| **Commencing Date** | [START_DATE] |

---

## Network Access Configuration

| Field | Value |
|-------|-------|
| **VPN IP Address** | [VPN_IP] |
| **IP Range** | [ROLE_BASED_RANGE] |
| **Subnet** | 10.50.0.0/24 |
| **Access Level** | [DEVELOPMENT/PRODUCTION/TESTING/MANAGEMENT] |

### VPN IP Ranges by Role

- **STAFF DEV**: 10.50.0.3 to 10.50.0.99
- **STAFF MGMT**: 10.50.0.200 to 10.50.0.220
- **INTERN-STAFF**: 10.50.0.100 to 10.50.0.199
- **INTERN-MGMT**: 10.50.0.221 to 10.50.0.240

---

## Access Approval Information

| Field | Value |
|-------|-------|
| **Requested By** | [REQUESTER_NAME] |
| **Approved By** | [APPROVER_NAME] |
| **Approval Mode** | [EMAIL/VERBAL] |
| **Approval Date** | [APPROVAL_DATE] |
| **Request Reference** | [REF_NUMBER] |

---

## Granted Access Resources

### Cloud Services
- [ ] GoogleDrive
- [ ] BrowserStack
- [ ] Clickup

### GitHub Repositories
- [ ] Module phone GitHub
- [ ] SIPMon Mobile GitHub
- [ ] SIPMon plugging pack GitHub
- [ ] SIPMon Backup GitHub
- [ ] SIPMon APM-V2 GitHub
- [ ] SIPMon RCA GitHub
- [ ] SIPMon front end GitHub
- [ ] SIPMon Reporting V-2 GitHub
- [ ] SIPMon APM Anomaly GitHub
- [ ] Auto discovery -V2 GitHub
- [ ] SIPMon Anomaly Detection GitHub
- [ ] SIPMon DOC GitHub
- [ ] APM APP simulation GitHub
- [ ] SIPMon topology DB GitHub
- [ ] SIPMon NetFlow analyzer GitHub
- [ ] Issue Tracker GitHub
- [ ] OPCUA-Scada GitHub
- [ ] SIPMon Syslog Analyzer GitHub

### Servers & Infrastructure
- [ ] test-poller (192.168.62.147)
- [ ] WINDOWS 11
- [ ] Oracle-23 (192.168.62.168)
- [ ] K8S-MASTER
- [ ] K8S-WORKER-01
- [ ] GRAYLOG-SERVER (192.168.62.39)
- [ ] WireGuard (192.168.62.227)
- [ ] ALMA8-10-REPO (192.168.62.220)
- [ ] Synergy AD (192.168.62.156)
- [ ] Vcenter (192.168.59.234)
- [ ] Wazuh Manager (192.168.62.171)
- [ ] SIPMon Log Analyzer (192.168.62.167)
- [ ] SIPMon v2 24.10 (192.168.62.233)
- [ ] PNET (192.168.62.55)
- [ ] SIPMon AI Server (192.168.62.251)
- [ ] SIPMon DOC (192.168.62.248)
- [ ] Issue Tracker (192.168.62.239)
- [ ] Module_Automation1 (192.168.62.151)
- [ ] Dialog New APM (192.168.62.111)
- [ ] AlmaLinux 9.5 - Server2 (192.168.62.165)
- [ ] Ansible Test Demo (192.168.62.196)
- [ ] CUCM12 (192.168.62.80)
- [ ] AlmaLinux 8.10 - Automation (192.168.62.175)
- [ ] SIPMon-244 (192.168.62.244)
- [ ] SIPMonV2 Main Test Bed (192.168.62.238)
- [ ] SLTStorage
- [ ] Local Server

---

## Access Details

| Resource | Granted Date | Status | Revoked Date | Notes |
|----------|--------------|--------|--------------|-------|
| [RESOURCE_NAME] | [DATE] | Active/Revoked | [DATE if revoked] | [NOTES] |

---

## Permissions Summary

### Based on Role: [ROLE_NAME]

| Permission | Granted |
|------------|---------|
| Access Production | ✓ / ✗ |
| Access Development | ✓ / ✗ |
| Access Testing | ✓ / ✗ |
| Modify Code | ✓ / ✗ |
| Deploy to Test | ✓ / ✗ |
| Deploy to Production | ✓ / ✗ |

---

## Change History

| Date | Action | Modified By | Details |
|------|--------|-------------|---------|
| [DATE] | Initial Grant | [NAME] | Initial access granted |
| [DATE] | Access Modified | [NAME] | [DETAILS] |
| [DATE] | Access Revoked | [NAME] | [REASON] |

---

## Additional Notes

[FREE_TEXT_NOTES]

---

## Compliance & Security

- **Data Classification**: Internal Use Only
- **Retention Period**: As per company policy
- **Review Frequency**: Quarterly
- **Next Review Date**: [DATE]

---

## Signatures

| Role | Name | Signature | Date |
|------|------|-----------|------|
| **Requested By** | [NAME] | __________ | [DATE] |
| **Approved By** | [NAME] | __________ | [DATE] |
| **IT Admin** | [NAME] | __________ | [DATE] |

---

## Document Control

- **Version**: 1.0
- **Last Updated**: [DATE]
- **Updated By**: [NAME]
- **Document Location**: Synergy Access Management System

---

**This is an official access documentation record. Any unauthorized modification is strictly prohibited.**
