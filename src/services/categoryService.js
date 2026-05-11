import axiosInstance from "@/lib/axiosInstance";

// 🔥 Lấy danh sách
export const getCategories = async (params = {}) => {
    const res = await axiosInstance.get('/categories', {
        params: params,
    });
    return res.data;
};

// 🔥 Thêm category (FIX luôn lỗi status)
export const createCategory = async (data) => {
    const payload = {
        cat_name: data.cat_name,
        alias: data.alias,
        parent_id: data.parent_id ?? 0,
        status: data.status ?? 1,   // 🔥 FIX lỗi ở đây
        trash: 0                   // mặc định chưa xóa
    };

    const res = await axiosInstance.post('/categories', payload);
    return res.data;
};

// 🔥 Get single category
export const getCategoryById = async (id) => {
    const res = await axiosInstance.get(`/categories/${id}`);
    return res.data;
};

// 🔥 Update
export const updateCategory = async (id, data) => {
    const res = await axiosInstance.put(`/categories/${id}`, data);
    return res.data;
};

// 🔥 Delete (soft delete)
export const deleteCategory = async (id) => {
    const res = await axiosInstance.delete(`/categories/${id}`);
    return res.data;
};