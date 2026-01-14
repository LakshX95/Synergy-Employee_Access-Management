import { useState, useEffect } from 'react';
import { Download, Plus, Search, Eye, Edit, Trash2 } from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { exportToCSV } from './utils/exportCSV';
import EmployeeModal from './components/employeeModal';
import EmployeeDetails from './components/employeeDetails';
import { roleDefinitions, getNextAvailableVpnIp } from './data/roleDefinitions';
import './App.css';

function App() {
  const [employees, setEmployees] = useLocalStorage('employeeAccessData', []);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewEmployee, setViewEmployee] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    empNo: '',
    jobTitle: '',
    section: '',
    reportingTo: '',
    role: '',
    vpnIp: '',
    commencingDate: new Date().toISOString().split('T')[0],
    accessGrants: [],
    requestedBy: '',
    approvedBy: '',
    approvalMode: 'Email',
    approvalDate: new Date().toISOString().split('T')[0],
    notes: ''
  });

  // Handle role change and auto-populate access and VPN IP
  useEffect(() => {
    if (formData.role && !editMode) {
      const roleConfig = roleDefinitions[formData.role];
      if (roleConfig) {
        // Auto-populate default access grants
        const defaultGrants = roleConfig.defaultAccess.map(resource => ({
          resource,
          grantedDate: new Date().toISOString().split('T')[0],
          status: 'Active'
        }));

        // Get next available VPN IP for this role
        const existingIps = employees.map(emp => emp.vpnIp).filter(Boolean);
        const suggestedIp = getNextAvailableVpnIp(formData.role, existingIps);

        setFormData(prev => ({
          ...prev,
          accessGrants: defaultGrants,
          vpnIp: suggestedIp || prev.vpnIp
        }));
      }
    }
  }, [formData.role, editMode, employees]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleResourceToggle = (resource) => {
    setFormData(prev => ({
      ...prev,
      accessGrants: prev.accessGrants.some(r => r.resource === resource)
        ? prev.accessGrants.filter(r => r.resource !== resource)
        : [...prev.accessGrants, {
          resource,
          grantedDate: new Date().toISOString().split('T')[0],
          status: 'Active'
        }]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name || !formData.empNo || !formData.jobTitle || !formData.section || !formData.role || !formData.vpnIp) {
      alert('Please fill in all required fields');
      return;
    }

    if (editMode && editingEmployee) {
      setEmployees(prev => prev.map(emp =>
        emp.empNo === editingEmployee.empNo ? { ...formData, id: emp.id } : emp
      ));
      setEditMode(false);
      setEditingEmployee(null);
    } else {
      // Check if employee number already exists
      if (employees.some(emp => emp.empNo === formData.empNo)) {
        alert('Employee number already exists!');
        return;
      }

      // Check if VPN IP already exists
      if (employees.some(emp => emp.vpnIp === formData.vpnIp)) {
        alert('VPN IP address already assigned to another employee!');
        return;
      }

      setEmployees(prev => [...prev, {
        ...formData,
        id: `EMP${String(prev.length + 1).padStart(3, '0')}`
      }]);
    }

    setShowModal(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      name: '',
      empNo: '',
      jobTitle: '',
      section: '',
      reportingTo: '',
      role: '',
      vpnIp: '',
      commencingDate: new Date().toISOString().split('T')[0],
      accessGrants: [],
      requestedBy: '',
      approvedBy: '',
      approvalMode: 'Email',
      approvalDate: new Date().toISOString().split('T')[0],
      notes: ''
    });
  };

  const handleEdit = (emp) => {
    setEditingEmployee(emp);
    setFormData(emp);
    setEditMode(true);
    setShowModal(true);
  };

  const handleRevokeAccess = (empNo, resource) => {
    if (confirm(`Are you sure you want to revoke access to "${resource}"?`)) {
      setEmployees(prev => prev.map(emp => {
        if (emp.empNo === empNo) {
          return {
            ...emp,
            accessGrants: emp.accessGrants.map(grant =>
              grant.resource === resource
                ? { ...grant, status: 'Revoked', revokedDate: new Date().toISOString().split('T')[0] }
                : grant
            )
          };
        }
        return emp;
      }));
    }
  };

  const handleDeleteEmployee = (empNo) => {
    if (confirm('Are you sure you want to remove this employee record? This action cannot be undone.')) {
      setEmployees(prev => prev.filter(emp => emp.empNo !== empNo));
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditMode(false);
    setEditingEmployee(null);
    resetForm();
  };

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.empNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.section.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (emp.role && emp.role.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const totalActiveAccess = filteredEmployees.reduce(
    (sum, emp) => sum + (emp.accessGrants?.filter(g => g.status === 'Active').length || 0),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-8 mb-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                Synergy Access Management
              </h1>
              <p className="text-gray-600">ES/IS Access Change Update Form</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => exportToCSV(employees)}
                disabled={employees.length === 0}
                className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download size={20} />
                Export Report
              </button>
              <button
                onClick={() => {
                  setShowModal(true);
                  setEditMode(false);
                  resetForm();
                }}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg"
              >
                <Plus size={20} />
                Add Employee Access
              </button>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search by name, employee number, section, or role..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            {filteredEmployees.length > 0 ? (
              <table className="w-full">
                <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                  <tr>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Emp. No</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Name</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Job Title</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Section</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Role</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Active Access</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Commencing Date</th>
                    <th className="px-4 py-4 text-left text-sm font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEmployees.map((emp, idx) => {
                    const activeAccess = emp.accessGrants?.filter(g => g.status === 'Active').length || 0;
                    return (
                      <tr
                        key={emp.id}
                        className={idx % 2 === 0 ? 'bg-white hover:bg-gray-50' : 'bg-gray-50 hover:bg-gray-100'}
                      >
                        <td className="px-4 py-4 text-sm font-medium text-gray-900">{emp.empNo}</td>
                        <td className="px-4 py-4 text-sm text-gray-800">{emp.name}</td>
                        <td className="px-4 py-4 text-sm text-gray-700">{emp.jobTitle}</td>
                        <td className="px-4 py-4 text-sm text-gray-700">{emp.section}</td>
                        <td className="px-4 py-4">
                          <span className={`px-2 py-1 text-xs rounded-full font-semibold ${emp.role === 'STAFF DEV' ? 'bg-blue-100 text-blue-800' :
                              emp.role === 'STAFF MGMT' ? 'bg-purple-100 text-purple-800' :
                                emp.role === 'INTERN-STAFF' ? 'bg-orange-100 text-orange-800' :
                                  emp.role === 'INTERN-MGMT' ? 'bg-pink-100 text-pink-800' :
                                    'bg-gray-100 text-gray-800'
                            }`}>
                            {emp.role || 'N/A'}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-800 font-semibold">
                            {activeAccess} Resources
                          </span>
                        </td>
                        <td className="px-4 py-4 text-sm text-gray-700">{emp.commencingDate}</td>
                        <td className="px-4 py-4">
                          <div className="flex gap-2">
                            <button
                              onClick={() => setViewEmployee(emp)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                              title="View Details"
                            >
                              <Eye size={18} />
                            </button>
                            <button
                              onClick={() => handleEdit(emp)}
                              className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                              title="Edit"
                            >
                              <Edit size={18} />
                            </button>
                            <button
                              onClick={() => handleDeleteEmployee(emp.empNo)}
                              className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Search size={48} className="mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  {searchTerm ? 'No employees found' : 'No employees yet'}
                </h3>
                <p className="text-gray-500 mb-4">
                  {searchTerm
                    ? 'Try adjusting your search terms'
                    : 'Click "Add Employee Access" to get started'
                  }
                </p>
              </div>
            )}
          </div>

          {/* Footer Stats */}
          <div className="mt-6 flex justify-between items-center">
            <div className="text-sm text-gray-600">
              Total Employees: <span className="font-semibold">{filteredEmployees.length}</span>
            </div>
            <div className="text-sm text-gray-600">
              Total Active Access Grants: <span className="font-semibold">{totalActiveAccess}</span>
            </div>
          </div>
        </div>

        {/* Modals */}
        <EmployeeModal
          showModal={showModal}
          editMode={editMode}
          formData={formData}
          handleInputChange={handleInputChange}
          handleResourceToggle={handleResourceToggle}
          handleSubmit={handleSubmit}
          onClose={handleCloseModal}
        />

        <EmployeeDetails
          employee={viewEmployee}
          onClose={() => setViewEmployee(null)}
          onEdit={handleEdit}
          onRevokeAccess={handleRevokeAccess}
        />
      </div>
    </div>
  );
}

export default App;