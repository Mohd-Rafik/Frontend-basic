import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export const submitOnboarding = async (data) => {
    const res = await axios.post(`${API}/onboarding/submit`, data);
    return res.data;
};

export const getOnboardingList = async () => {
    const res = await axios.get(`${API}/onboarding/list`);
    return res.data;
};

export const deleteOnboarding = async (id) => {
    const res = await axios.delete(`${API}/onboarding/${id}`);
    return res.data;
};

export const updateOnboarding = async (id, data) => {
    const res = await axios.put(`${API}/onboarding/${id}`, data);
    return res.data;
};