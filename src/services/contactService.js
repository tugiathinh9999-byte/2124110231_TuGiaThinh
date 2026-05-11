import axiosInstance from "@/lib/axiosInstance";

// 🔥 Lấy danh sách
export const getContacts = async (params = {}) => {
    const res = await axiosInstance.get("/contacts", { params });
    return res.data;
};

// 🔥 Thêm
export const createContact = async (data) => {
    const payload = {
        email: data.email,
        title: data.name,        // 👈 map lại
        content: data.message,   // 👈 map lại
        phone: data.phone,
        status: 1
    };

    const res = await axiosInstance.post("/contacts", payload);
    return res.data;
};

// 🔥 Lấy 1 contact
export const getContactById = async (id) => {
    const res = await axiosInstance.get(`/contacts/${id}`);
    return res.data;
};

// 🔥 Sửa
export const updateContact = async (id, data) => {
    const res = await axiosInstance.put(`/contacts/${id}`, data);
    return res.data;
};

// 🔥 Xóa
export const deleteContact = async (id) => {
    const res = await axiosInstance.delete(`/contacts/${id}`);
    return res.data;
};