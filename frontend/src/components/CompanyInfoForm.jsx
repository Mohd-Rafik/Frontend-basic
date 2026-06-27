const INDUSTRIES = [
    "Technology",
    "Education",
    "Healthcare",
    "Finance",
    "Retail",
    "Manufacturing",
    "Other"
];

export default function CompanyInfoForm({ data, onChange, onBack, onSubmit, loading, onSkip, showSkip }) {
    const Field = ({ label, name, type = "text", options, required = true }) => (
        <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            {options ? (
                <select
                    value={data[name] || ""}
                    onChange={(e) => onChange({ ...data, [name]: e.target.value })}
                    className="w-full rounded-2xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                    <option value="">Select {label}</option>
                    {options.map((o) => (
                        <option key={o} value={o}>{o}</option>
                    ))}
                </select>
            ) : (
                <input
                    type={type}
                    value={data[name] || ""}
                    onChange={(e) => onChange({ ...data, [name]: e.target.value })}
                    placeholder={`Enter ${label.toLowerCase()}`}
                    className="w-full rounded-2xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
            )}
        </div>
    );

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-lg font-semibold text-gray-900">Company Information</h2>
                <p className="text-sm text-gray-500">Enter your company details.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Field label="Company Name" name="company_name" />
                <Field label="Company Email" name="company_email" type="email" />
                <Field label="Company Phone" name="company_phone" type="tel" />
                <Field label="Industry" name="industry" options={INDUSTRIES} />
                <Field label="Website" name="website" type="url" required={false} />
            </div>

            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address <span className="text-red-500">*</span>
                </label>
                <textarea
                    value={data.address || ""}
                    onChange={(e) => onChange({ ...data, address: e.target.value })}
                    placeholder="Enter full address"
                    rows={3}
                    className="w-full rounded-2xl border border-gray-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100"
                >
                    Back
                </button>
                <div className="flex flex-col gap-3 sm:flex-row">
                    {showSkip && (
                        <button
                            type="button"
                            onClick={onSkip}
                            disabled={loading}
                            className="inline-flex items-center justify-center rounded-full border border-gray-300 bg-gray-50 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            Skip Company
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={onSubmit}
                        disabled={loading}
                        className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Submitting..." : "Submit"}
                    </button>
                </div>
            </div>
        </div>
    );
}
