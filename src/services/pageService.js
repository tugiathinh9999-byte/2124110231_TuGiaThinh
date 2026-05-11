import axiosInstance from "@/lib/axiosInstance";

// GET
export const getPages = async (params = {}) => {
    const res = await axiosInstance.get("/pages", { params });
    return res.data;
};

// POST
export const createPage = async (data) => {
    const res = await axiosInstance.post("/pages", data);
    return res.data;
};

// PUT
export const updatePage = async (id, data) => {
    const res = await axiosInstance.put(`/pages/${id}`, data);
    return res.data;
};

// DELETE
export const deletePage = async (id) => {
    const res = await axiosInstance.delete(`/pages/${id}`);
    return res.data;
};