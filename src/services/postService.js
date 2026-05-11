import axiosInstance from "@/lib/axiosInstance";

export const getPosts = async (params = {}) => {
    const res = await axiosInstance.get("/posts", { params });
    return res.data;
};

export const getTopics = async (params = {}) => {
    const res = await axiosInstance.get("/topics", { params });
    return res.data;
};

export const getPostById = async (id) => {
    const res = await axiosInstance.get(`/posts/${id}`);
    return res.data;
};

export const createPost = async (data, isFormData = false) => {
    const config = isFormData ? { headers: { "Content-Type": "multipart/form-data" } } : {};
    const res = await axiosInstance.post("/posts", data, config);
    return res.data;
};

export const updatePost = async (id, data, isFormData = false) => {
    const config = isFormData ? { headers: { "Content-Type": "multipart/form-data" } } : {};
    const res = await axiosInstance.put(`/posts/${id}`, data, config);
    return res.data;
};

export const deletePost = async (id) => {
    const res = await axiosInstance.delete(`/posts/${id}`);
    return res.data;
};