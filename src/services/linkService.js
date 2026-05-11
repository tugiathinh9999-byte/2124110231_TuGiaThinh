import axiosInstance from "@/lib/axiosInstance";

// 🔥 1. Lấy danh sách link
export const getLinks = async (params = {}) => {
    const res = await axiosInstance.get("/links", { params });
    return res.data;
};

// 🔥 2. Thêm link
export const createLink = async (data) => {
    const payload = {
        name: data.name || "",
        url: data.url || "",
        position: data.position ?? 1,
        status: data.status ?? 1
    };

    console.log("📤 Payload:", payload);

    const res = await axiosInstance.post("/links", payload);
    return res.data;
};

// 🔥 3. Lấy 1 link theo ID
export const getLinkById = async (id) => {
    const res = await axiosInstance.get(`/links/${id}`);
    return res.data;
};

// 🔥 4. Cập nhật link
export const updateLink = async (id, data) => {
    const res = await axiosInstance.put(`/links/${id}`, data);
    return res.data;
};

// 🔥 5. Xóa link
export const deleteLink = async (id) => {
    const res = await axiosInstance.delete(`/links/${id}`);
    return res.data;
};