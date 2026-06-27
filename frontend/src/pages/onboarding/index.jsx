import { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import { FaCheckCircle, FaBuilding, FaUser } from "react-icons/fa";
import { submitOnboarding } from "../../services/api";
import PersonalInfoForm from "../../components/PersonalInfoForm";
import CompanyInfoForm from "../../components/CompanyInfoForm";
import StepIndicator from "../../components/StepIndicator";
import "react-toastify/dist/ReactToastify.css";

const defaultPersonal = {
    full_name: "",
    email: "",
    phone: "",
    date_of_birth: "",
    gender: ""
};

const defaultCompany = {
    company_name: "",
    company_email: "",
    company_phone: "",
    address: "",
    industry: "",
    website: ""
};

export default function OnboardingPage() {
    const [step, setStep] = useState(0);
    const [personal, setPersonal] = useState(defaultPersonal);
    const [company, setCompany] = useState(defaultCompany);
    const [submittedData, setSubmittedData] = useState(null);
    const [loading, setLoading] = useState(false);

    const hasCompanyData = () => {
        return Object.values(company).some((value) => value !== undefined && value !== null && value.toString().trim() !== "");
    };

    const validatePersonal = () => {
        const errors = [];

        if (!personal.full_name.trim()) errors.push("Full name is required.");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email)) errors.push("Valid personal email is required.");
        if (!/^\+?[\d\s-]{10,}$/.test(personal.phone)) errors.push("Valid personal phone number is required.");
        if (!personal.date_of_birth) errors.push("Date of birth is required.");
        if (!personal.gender) errors.push("Gender is required.");

        if (errors.length) {
            errors.forEach((message) => toast.error(message));
            return false;
        }

        return true;
    };

    const validateCompany = () => {
        if (!hasCompanyData()) return true;

        const errors = [];

        if (!company.company_name.trim()) errors.push("Company name is required.");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(company.company_email)) errors.push("Valid company email is required.");
        if (!/^\+?[\d\s-]{10,}$/.test(company.company_phone)) errors.push("Valid company phone number is required.");
        if (!company.address.trim()) errors.push("Company address is required.");
        if (!company.industry) errors.push("Company industry is required.");

        if (errors.length) {
            errors.forEach((message) => toast.error(message));
            return false;
        }

        return true;
    };

    const handlePersonalNext = () => {
        if (!validatePersonal()) return;
        setStep(1);
    };

    const handleSubmit = async () => {
        if (!validateCompany()) return;

        setLoading(true);
        try {
            const payload = { personal };
            if (hasCompanyData()) {
                payload.company = company;
            }

            const savedRecord = await submitOnboarding(payload);
            setSubmittedData(savedRecord);
            toast.success("Data saved successfully.");
            setStep(0);
            setPersonal(defaultPersonal);
            setCompany(defaultCompany);
        } catch (error) {
            toast.error("Unable to save data. Please try again.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleSkipCompany = async () => {
        setLoading(true);
        try {
            const savedRecord = await submitOnboarding({ personal });
            setSubmittedData(savedRecord);
            toast.success("Data saved successfully without company details.");
            setStep(0);
            setPersonal(defaultPersonal);
            setCompany(defaultCompany);
        } catch (error) {
            toast.error("Unable to save data. Please try again.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
            <ToastContainer position="top-right" autoClose={3000} />
            <div className="mx-auto w-full max-w-5xl bg-white rounded-3xl border border-gray-200 shadow-sm p-6 md:p-10">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-gray-900">Onboarding Form</h1>
                    <p className="mt-2 text-gray-500">Fill in your personal and company information step by step.</p>
                </div>

                <StepIndicator currentStep={step} steps={["Personal Info", "Company Info"]} />

                {step === 0 && (
                    <div className="rounded-3xl border border-gray-100 bg-gray-50 p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500 text-white">
                                <FaUser />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
                                <p className="text-sm text-gray-500">Complete this section first.</p>
                            </div>
                        </div>
                        <PersonalInfoForm data={personal} onChange={setPersonal} onNext={handlePersonalNext} />
                    </div>
                )}

                {step === 1 && (
                    <div className="rounded-3xl border border-gray-100 bg-gray-50 p-6 shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-500 text-white">
                                <FaBuilding />
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">Company Information</h2>
                                <p className="text-sm text-gray-500">Now enter your company details and submit.</p>
                            </div>
                        </div>
                        <CompanyInfoForm
                            data={company}
                            onChange={setCompany}
                            onBack={() => setStep(0)}
                            onSubmit={handleSubmit}
                            onSkip={handleSkipCompany}
                            loading={loading}
                            showSkip
                        />
                    </div>
                )}

                {submittedData && (
                    <div className="mt-10 rounded-3xl border border-blue-100 bg-blue-50 p-6">
                        <div className="flex items-center gap-3 text-blue-900 mb-4">
                            <FaCheckCircle className="h-6 w-6" />
                            <h2 className="text-lg font-semibold">Submitted Data</h2>
                        </div>
                        <div className="grid gap-6 lg:grid-cols-2">
                            <div className="space-y-3 rounded-2xl bg-white p-5 shadow-sm">
                                <h3 className="text-sm font-semibold text-gray-800">Personal Information</h3>
                                <p className="text-sm text-gray-600">Name: {submittedData.personal.full_name}</p>
                                <p className="text-sm text-gray-600">Email: {submittedData.personal.email}</p>
                                <p className="text-sm text-gray-600">Phone: {submittedData.personal.phone}</p>
                                <p className="text-sm text-gray-600">DOB: {submittedData.personal.date_of_birth}</p>
                                <p className="text-sm text-gray-600">Gender: {submittedData.personal.gender}</p>
                            </div>
                            <div className="space-y-3 rounded-2xl bg-white p-5 shadow-sm">
                                <h3 className="text-sm font-semibold text-gray-800">Company Information</h3>
                                <p className="text-sm text-gray-600">Company: {submittedData.company.company_name}</p>
                                <p className="text-sm text-gray-600">Email: {submittedData.company.company_email}</p>
                                <p className="text-sm text-gray-600">Phone: {submittedData.company.company_phone}</p>
                                <p className="text-sm text-gray-600">Industry: {submittedData.company.industry}</p>
                                <p className="text-sm text-gray-600">Address: {submittedData.company.address}</p>
                                {submittedData.company.website && (
                                    <p className="text-sm text-gray-600">Website: {submittedData.company.website}</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
