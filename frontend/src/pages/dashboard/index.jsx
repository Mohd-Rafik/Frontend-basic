import { useEffect, useState } from "react";
import {
    getOnboardingList,
    deleteOnboarding,
    updateOnboarding,
} from "../../services/api";
import { toast, ToastContainer } from "react-toastify";
import {
    FaEdit,
    FaTrash,
    FaTimes,
    FaSave,
} from "react-icons/fa";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import "react-toastify/dist/ReactToastify.css";

export default function DashboardPage() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [editingItemId, setEditingItemId] = useState(null);
    const [editData, setEditData] = useState({ personal: {}, company: {} });
    const [saving, setSaving] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [deleteTargetId, setDeleteTargetId] = useState(null);

    const loadData = async () => {
        setLoading(true);
        setError(null);
        try {
            const list = await getOnboardingList();
            setData(list);
        } catch (err) {
            setError("Failed to load data.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);


    const openEditModal = (item) => {
        setEditingItemId(item.id);
        setEditData({
            personal: { ...item.personal },
            company: { ...(item.company ?? {}) },
        });
        setIsEditModalOpen(true);
    };

    const closeEditModal = () => {
        setEditingItemId(null);
        setEditData({ personal: {}, company: {} });
        setIsEditModalOpen(false);
    };

    const hasEditCompanyData = () => {
        return Object.values(editData.company).some(
            (value) => value !== undefined && value !== null && value.toString().trim() !== ""
        );
    };

    const handleEditChange = (section, field, value) => {
        setEditData((prev) => ({
            ...prev,
            [section]: {
                ...prev[section],
                [field]: value,
            },
        }));
    };

    const handleSave = async () => {
        if (!editingItemId) return;
        setSaving(true);
        setError(null);
        try {
            const payload = { personal: editData.personal };
            if (hasEditCompanyData()) {
                payload.company = editData.company;
            }
            const updated = await updateOnboarding(editingItemId, payload);
            setData((prev) => prev.map((item) => (item.id === editingItemId ? updated : item)));
            toast.success("Record updated successfully.");
            closeEditModal();
        } catch (err) {
            setError("Failed to update record.");
        } finally {
            setSaving(false);
        }
    };

    const openDeleteModal = (id) => {
        setDeleteTargetId(id);
        setIsDeleteModalOpen(true);
    };

    const closeDeleteModal = () => {
        setDeleteTargetId(null);
        setIsDeleteModalOpen(false);
    };

    const handleDelete = async () => {
        if (!deleteTargetId) return;
        setLoading(true);
        setError(null);
        try {
            await deleteOnboarding(deleteTargetId);
            await loadData();
            toast.success("Record deleted successfully.");
            closeDeleteModal();
        } catch (err) {
            setError("Failed to delete record.");
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <ToastContainer position="top-right" />
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Onboarding Records</h1>
                        <p className="text-sm text-gray-500">
                            Manage onboarding records connected to your FastAPI JSON backend.
                        </p>
                    </div>
                </div>

                {data.length === 0 ? (
                    <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
                        No records found.
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {data.map((item) => (
                            <div
                                key={item.id}
                                className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm transition hover:shadow-md"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <p className="text-xs uppercase tracking-[0.2em] text-blue-600">{item.company?.industry || "No Industry"}</p>
                                        <h2 className="text-lg font-semibold text-gray-900">{item.personal.full_name}</h2>
                                        <p className="text-sm text-gray-500">{item.personal.email}</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(item)}
                                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:border-blue-300 hover:text-blue-600"
                                        >
                                            <FaEdit />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => openDeleteModal(item.id)}
                                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-red-200 text-red-600 transition hover:bg-red-50"
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>

                                <div className="mt-4 space-y-3 text-sm text-gray-600">
                                    <div className="rounded-2xl bg-gray-50 p-3">
                                        <p className="font-semibold text-gray-800">Personal</p>
                                        <p>Email: {item.personal.email}</p>
                                        <p>Phone: {item.personal.phone}</p>
                                        <p>Gender: {item.personal.gender}</p>
                                    </div>
                                    <div className="rounded-2xl bg-gray-50 p-3">
                                        <p className="font-semibold text-gray-800">Company</p>
                                        <p>{item.company?.company_name || "No company info provided"}</p>
                                        <p>Email: {item.company?.company_email || "N/A"}</p>
                                        <p>Website: {(item.company?.website && item.company.website !== "") ? item.company.website : "N/A"}</p>
                                        <p>Industry: {item.company?.industry || "N/A"}</p>
                                        <p>Address: {item.company?.address || "N/A"}</p>
                                    </div>
                                </div>

                                <p className="mt-4 text-xs text-gray-400">Created {new Date(item.created_at).toLocaleDateString()}</p>
                            </div>
                        ))}
                    </div>
                )}

            </div>

            {isEditModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
                    <div className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-2xl">
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">Edit Record</h2>
                                <p className="text-sm text-gray-500">Update personal and company details.</p>
                            </div>
                            <button
                                type="button"
                                onClick={closeEditModal}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:bg-gray-100"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <div className="mt-6 grid gap-4 md:grid-cols-2">
                            <div className="space-y-3">
                                <label className="block text-sm font-medium text-gray-700">Full Name</label>
                                <input
                                    value={editData.personal.full_name || ""}
                                    onChange={(e) => handleEditChange("personal", "full_name", e.target.value)}
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                                />
                                <label className="block text-sm font-medium text-gray-700">Email</label>
                                <input
                                    value={editData.personal.email || ""}
                                    onChange={(e) => handleEditChange("personal", "email", e.target.value)}
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                                />
                                <label className="block text-sm font-medium text-gray-700">Phone</label>
                                <input
                                    value={editData.personal.phone || ""}
                                    onChange={(e) => handleEditChange("personal", "phone", e.target.value)}
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                                />
                                <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                                <DayPicker
                                    mode="single"
                                    selected={
                                        editData.personal.date_of_birth
                                            ? editData.personal.date_of_birth instanceof Date
                                                ? editData.personal.date_of_birth
                                                : new Date(editData.personal.date_of_birth)
                                            : undefined
                                    }
                                    onSelect={(date) => handleEditChange("personal", "date_of_birth", date)}
                                    className="rounded-2xl border border-gray-300 bg-white p-2 text-sm text-gray-900 focus-within:border-blue-500"
                                />
                                <label className="block text-sm font-medium text-gray-700">Gender</label>
                                <input
                                    value={editData.personal.gender || ""}
                                    onChange={(e) => handleEditChange("personal", "gender", e.target.value)}
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                                />
                            </div>

                            <div className="space-y-3">
                                <label className="block text-sm font-medium text-gray-700">Company Name</label>
                                <input
                                    value={editData.company.company_name || ""}
                                    onChange={(e) => handleEditChange("company", "company_name", e.target.value)}
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                                />
                                <label className="block text-sm font-medium text-gray-700">Company Email</label>
                                <input
                                    value={editData.company.company_email || ""}
                                    onChange={(e) => handleEditChange("company", "company_email", e.target.value)}
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                                />
                                <label className="block text-sm font-medium text-gray-700">Company Phone</label>
                                <input
                                    value={editData.company.company_phone || ""}
                                    onChange={(e) => handleEditChange("company", "company_phone", e.target.value)}
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                                />
                                <label className="block text-sm font-medium text-gray-700">Industry</label>
                                <input
                                    value={editData.company.industry || ""}
                                    onChange={(e) => handleEditChange("company", "industry", e.target.value)}
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                                />
                                <label className="block text-sm font-medium text-gray-700">Website</label>
                                <input
                                    value={editData.company.website || ""}
                                    onChange={(e) => handleEditChange("company", "website", e.target.value)}
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                                />
                                <label className="block text-sm font-medium text-gray-700">Address</label>
                                <textarea
                                    rows={3}
                                    value={editData.company.address || ""}
                                    onChange={(e) => handleEditChange("company", "address", e.target.value)}
                                    className="w-full rounded-2xl border border-gray-300 bg-gray-50 px-4 py-3 text-sm text-gray-900 focus:border-blue-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={closeEditModal}
                                className="inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={handleSave}
                                disabled={saving}
                                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                <FaSave className="mr-2" /> {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {isDeleteModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6">
                    <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
                        <div className="flex items-center justify-between gap-3">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">Confirm Deletion</h2>
                                <p className="text-sm text-gray-500">This action will permanently remove the record.</p>
                            </div>
                            <button
                                type="button"
                                onClick={closeDeleteModal}
                                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-gray-600 transition hover:bg-gray-100"
                            >
                                <FaTimes />
                            </button>
                        </div>
                        <div className="mt-6 space-y-4 text-sm text-gray-700">
                            <p>Are you sure you want to delete this onboarding record?</p>
                            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={closeDeleteModal}
                                    className="inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-5 py-3 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    className="inline-flex items-center justify-center rounded-2xl bg-red-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-red-700"
                                >
                                    Delete Record
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
