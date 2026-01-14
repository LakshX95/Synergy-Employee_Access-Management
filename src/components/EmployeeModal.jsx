import { resources } from '../data/resources';
import { getAllRoleNames, roleDefinitions, getNextAvailableVpnIp } from '../data/roleDefinitions';

const EmployeeModal = ({
    showModal,
    editMode,
    formData,
    handleInputChange,
    handleResourceToggle,
    handleSubmit,
    onClose
}) => {
    if (!showModal) return null;

    return (
        <div className="fixed inset-0 bg-black flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">
                    {editMode ? 'Update Employee Access' : 'Grant Employee Access'}
                </h2>

                <div className="space-y-6">
                    {/* Employee Information */}
                    <div className="bg-blue-50 p-6 rounded-lg">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Employee Information</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Employee Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Enter full name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Employee No <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="empNo"
                                    value={formData.empNo}
                                    onChange={handleInputChange}
                                    required
                                    disabled={editMode}
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
                                    placeholder="e.g., EMP001"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Job Title <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="jobTitle"
                                    value={formData.jobTitle}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., Software Engineer"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Section <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="section"
                                    value={formData.section}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="e.g., Engineering"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Reporting To <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="reportingTo"
                                    value={formData.reportingTo}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Manager name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Commencing Date <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    name="commencingDate"
                                    value={formData.commencingDate}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Employee Role <span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">Select Role</option>
                                    {getAllRoleNames().map(roleName => (
                                        <option key={roleName} value={roleName}>{roleName}</option>
                                    ))}
                                </select>
                                {formData.role && roleDefinitions[formData.role] && (
                                    <p className="mt-2 text-xs text-gray-600">
                                        {roleDefinitions[formData.role].description}
                                    </p>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    VPN IP Address <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="vpnIp"
                                    value={formData.vpnIp}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="e.g., 10.50.0.50"
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                                {formData.role && roleDefinitions[formData.role] && (
                                    <p className="mt-2 text-xs text-gray-600">
                                        Allowed range: {roleDefinitions[formData.role].vpnRange.start} - {roleDefinitions[formData.role].vpnRange.end}
                                    </p>
                                )}
                            </div>
                        </div>
                        {formData.role && roleDefinitions[formData.role] && (
                            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <p className="text-sm font-medium text-blue-900">
                                    💡 Recommended Access for {formData.role}:
                                </p>
                                <p className="text-xs text-blue-700 mt-1">
                                    {roleDefinitions[formData.role].defaultAccess.length} resources will be auto-selected below
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Approval Information */}
                    <div className="bg-green-50 p-6 rounded-lg">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">Approval Information</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Requested By <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="requestedBy"
                                    value={formData.requestedBy}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Requester name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Approved By <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="approvedBy"
                                    value={formData.approvedBy}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    placeholder="Approver name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Approval Mode <span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="approvalMode"
                                    value={formData.approvalMode}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="Email">Email</option>
                                    <option value="Verbal">Verbal</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    Approval Date <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="date"
                                    name="approvalDate"
                                    value={formData.approvalDate}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Access Resources */}
                    <div className="bg-purple-50 p-6 rounded-lg">
                        <h3 className="text-lg font-semibold mb-4 text-gray-800">
                            Access Resources
                            <span className="ml-2 text-sm font-normal text-gray-600">
                                ({formData.accessGrants?.length || 0} selected)
                            </span>
                        </h3>
                        {Object.entries(resources).map(([category, items]) => (
                            <div key={category} className="mb-6 last:mb-0">
                                <h4 className="font-semibold text-md mb-3 text-indigo-700">{category}</h4>
                                <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto border border-purple-200 rounded-lg p-3 bg-white">
                                    {items.map(resource => (
                                        <label
                                            key={resource}
                                            className="flex items-center gap-3 p-3 border-2 rounded-lg hover:bg-purple-50 cursor-pointer transition"
                                        >
                                            <input
                                                type="checkbox"
                                                checked={formData.accessGrants?.some(r => r.resource === resource) || false}
                                                onChange={() => handleResourceToggle(resource)}
                                                className="rounded w-5 h-5 text-blue-600 focus:ring-2 focus:ring-blue-500"
                                            />
                                            <span className="text-sm">{resource}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Notes */}
                    <div>
                        <label className="block text-sm font-medium mb-2 text-gray-700">
                            Notes (Optional)
                        </label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleInputChange}
                            rows="3"
                            className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Add any additional notes or comments..."
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-4 justify-end pt-4 border-t">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition font-medium text-gray-700"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleSubmit}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium shadow-lg"
                        >
                            {editMode ? 'Update Access' : 'Grant Access'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeModal;