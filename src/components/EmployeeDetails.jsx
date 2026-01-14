const EmployeeDetails = ({ employee, onClose, onEdit, onRevokeAccess }) => {
    if (!employee) return null;

    return (
        <div className="fixed inset-0 bg-black flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Employee Access Details</h2>

                <div className="space-y-6">
                    {/* Employee Information */}
                    <div className="bg-blue-50 p-6 rounded-lg">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Employee Information</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Employee No</p>
                                <p className="font-semibold text-gray-900">{employee.empNo}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Name</p>
                                <p className="font-semibold text-gray-900">{employee.name}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Job Title</p>
                                <p className="font-semibold text-gray-900">{employee.jobTitle}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Section</p>
                                <p className="font-semibold text-gray-900">{employee.section}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Reporting To</p>
                                <p className="font-semibold text-gray-900">{employee.reportingTo}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Commencing Date</p>
                                <p className="font-semibold text-gray-900">{employee.commencingDate}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Role</p>
                                <p className="font-semibold text-gray-900">
                                    <span className={`px-2 py-1 text-xs rounded-full ${employee.role === 'STAFF DEV' ? 'bg-blue-100 text-blue-800' :
                                        employee.role === 'STAFF MGMT' ? 'bg-purple-100 text-purple-800' :
                                            employee.role === 'INTERN-STAFF' ? 'bg-orange-100 text-orange-800' :
                                                employee.role === 'INTERN-MGMT' ? 'bg-pink-100 text-pink-800' :
                                                    'bg-gray-100 text-gray-800'
                                        }`}>
                                        {employee.role || 'N/A'}
                                    </span>
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">VPN IP Address</p>
                                <p className="font-semibold text-gray-900 font-mono">{employee.vpnIp || 'N/A'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Approval Details */}
                    <div className="bg-green-50 p-6 rounded-lg">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Approval Details</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Requested By</p>
                                <p className="font-semibold text-gray-900">{employee.requestedBy}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Approved By</p>
                                <p className="font-semibold text-gray-900">{employee.approvedBy}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Approval Mode</p>
                                <p className="font-semibold text-gray-900">{employee.approvalMode}</p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-600 mb-1">Approval Date</p>
                                <p className="font-semibold text-gray-900">{employee.approvalDate}</p>
                            </div>
                        </div>
                    </div>

                    {/* Access Grants */}
                    <div className="bg-purple-50 p-6 rounded-lg">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-gray-800">Access Grants</h3>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-semibold">
                                    Active: {employee.accessGrants?.filter(g => g.status === 'Active').length || 0}
                                </span>
                                <span className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full font-semibold">
                                    Revoked: {employee.accessGrants?.filter(g => g.status === 'Revoked').length || 0}
                                </span>
                            </div>
                        </div>

                        {employee.accessGrants && employee.accessGrants.length > 0 ? (
                            <div className="space-y-2 max-h-80 overflow-y-auto">
                                {employee.accessGrants.map((grant, idx) => (
                                    <div
                                        key={idx}
                                        className={`p-4 rounded-lg border-2 ${grant.status === 'Active'
                                            ? 'bg-white border-green-200'
                                            : 'bg-gray-100 border-gray-300'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start">
                                            <div className="flex-1">
                                                <p className="font-semibold text-gray-900">{grant.resource}</p>
                                                <div className="flex gap-4 mt-2 text-sm text-gray-600">
                                                    <span>Granted: {grant.grantedDate}</span>
                                                    {grant.revokedDate && <span>Revoked: {grant.revokedDate}</span>}
                                                </div>
                                            </div>
                                            <div className="flex gap-2 items-center">
                                                <span
                                                    className={`px-3 py-1 text-xs rounded-full font-semibold ${grant.status === 'Active'
                                                        ? 'bg-green-100 text-green-800'
                                                        : 'bg-red-100 text-red-800'
                                                        }`}
                                                >
                                                    {grant.status}
                                                </span>
                                                {grant.status === 'Active' && (
                                                    <button
                                                        onClick={() => {
                                                            onRevokeAccess(employee.empNo, grant.resource);
                                                            onClose();
                                                        }}
                                                        className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition"
                                                    >
                                                        Revoke
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500">
                                No access grants found for this employee
                            </div>
                        )}
                    </div>

                    {/* Notes */}
                    {employee.notes && (
                        <div className="bg-yellow-50 p-6 rounded-lg">
                            <h3 className="text-lg font-semibold mb-2 text-gray-800">Notes</h3>
                            <p className="text-gray-700">{employee.notes}</p>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex justify-end gap-3 pt-4 border-t">
                        <button
                            onClick={onClose}
                            className="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition font-medium"
                        >
                            Close
                        </button>
                        <button
                            onClick={() => {
                                onEdit(employee);
                                onClose();
                            }}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium"
                        >
                            Edit Access
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDetails;