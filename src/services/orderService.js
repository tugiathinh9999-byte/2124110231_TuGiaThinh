import axiosInstance from "@/lib/axiosInstance";

// 🔥 GET
export const getOrders = async (params = {}) => {
    const res = await axiosInstance.get('/orders', { params });
    return res.data;
};

// 🔥 GET SINGLE
export const getOrderById = async (id) => {
    const res = await axiosInstance.get(`/orders/${id}`);
    return res.data;
};

// 🔥 CREATE
export const createOrder = async (data) => {
    const res = await axiosInstance.post("/orders", data);
    return res.data;
};

// 🔥 UPDATE
export const updateOrder = async (id, data) => {
    const res = await axiosInstance.put(`/orders/${id}`, data);
    return res.data;
};

// 🔥 DELETE
export const deleteOrder = async (id) => {
    const res = await axiosInstance.delete(`/orders/${id}`);
    return res.data;
};