import axiosInstance from "@/lib/axiosInstance";

// 🔥 Lấy danh sách banner
export const getBanners = async (params = {}) => {
    const res = await axiosInstance.get("/banners", { params });
    return res.data;
};

// 🔥 Thêm banner
export const createBanner = async (data) => {
    const payload = {
        name: data.name || "Banner mới",
        image: data.image || "",
        status: data.status ?? 1,
        position: data.position ?? 1
    };

    console.log("📤 Payload:", payload);

    const res = await axiosInstance.post("/banners", payload);
    return res.data;
};

// 🔥 Cập nhật banner
export const updateBanner = async (id, data) => {
    const res = await axiosInstance.put(`/banners/${id}`, data);
    return res.data;
};

// 🔥 Xóa banner
export const deleteBanner = async (id) => {
    const res = await axiosInstance.delete(`/banners/${id}`);
    return res.data;
};