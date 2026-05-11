import axiosInstance from "@/lib/axiosInstance";

// 🔥 Lấy danh sách brand
export const getBrands = async (params = {}) => {
    const res = await axiosInstance.get('/brands', {
        params: params,
    });
    return res.data;
};

// 🔥 Lấy 1 brand theo ID
export const getBrandById = async (id) => {
    const res = await axiosInstance.get(`/brands/${id}`);
    return res.data;
};

// 🔥 Tạo brand
export const createBrand = async (data) => {
    const payload = {
        brand_name: data.brand_name,
        slug: data.slug ?? data.brand_name.toLowerCase().replace(/\s+/g, "-"),
        status: data.status ?? 1,
        trash: 0
    };

    console.log("Payload:", payload);

    const res = await axiosInstance.post('/brands', payload);
    return res.data;
};

// 🔥 Cập nhật brand
export const updateBrand = async (id, data) => {
    console.log("📤 Data gửi update:", data);

    const res = await axiosInstance.put(`/brands/${id}`, data);

    console.log("📥 Response:", res.data);

    return res.data;
};

// 🔥 Xóa (soft delete)
export const deleteBrand = async (id) => {
    console.log("🗑️ ID xóa:", id);

    const res = await axiosInstance.delete(`/brands/${id}`);

    console.log("📥 Response delete:", res.data);

    return res.data;
};