import axiosInstance from "@/lib/axiosInstance";
export const getProducts = async (params = {}) => {
    const res = await axiosInstance.get('/products', { params });

    // ❗ trả nguyên data, KHÔNG ép về mảng nữa
    return res.data;
};
export const createProduct = async (data, isFormData = false) => {
    const config = isFormData
        ? { headers: { "Content-Type": "multipart/form-data" } }
        : undefined;
    const res = await axiosInstance.post('/products', data, config);
    return res.data;
};
export const updateProduct = async (id, data, isFormData = false) => {
    const config = isFormData
        ? { headers: { "Content-Type": "multipart/form-data" } }
        : undefined;

    const res = await axiosInstance.put(`/products/${id}`, data, config);

    return res.data;
};

// 🔹 DELETE (soft)
export const deleteProduct = async (id) => {
    const { data } = await axiosInstance.put(`/products/${id}`, {
        status: 0
    });
    return data;
};
export const getNewProducts = async (limit = 4) => {
    const res = await axiosInstance.get('/products/new', {
        params: { limit }
    });

    return res.data;
};
export const getBestSellerProducts = async (id, limit = 4) => {
    const res = await axiosInstance.get('/products/bestseller', {
        params: { limit }
    });

    return res.data;
};
export const getRelatedProducts = async (id, limit = 4) => {
    const res = await axiosInstance.get(`/products/related/${id}`, {
        params: { limit }
    });
    return res.data;
};
export const getProductById = async (id) => {
    try {
        const res = await axiosInstance.get(`/products/${id}`);
        return res.data;
    } catch (error) {
        console.error("getProductById error:", error);
        return null; // cực kỳ quan trọng
    }
};