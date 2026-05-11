import axiosInstance from "@/lib/axiosInstance";

export const getUsers = async (params = {}) => {
    const res = await axiosInstance.get('/users', { params });
    return res.data;
};

export const getUserById = async (id) => {
    const res = await axiosInstance.get(`/users/${id}`);
    return res.data;
};

export const createUser = async (data) => {
    const payload = {
        username: data.username,
        fullname: data.fullname,
        email: data.email,
        phone: data.phone,
        password: data.password,
        status: data.status ?? 1,
    };

    const res = await axiosInstance.post('/users', payload);
    return res.data;
};

export const updateUser = async (id, data) => {
    const res = await axiosInstance.put(`/users/${id}`, data);
    return res.data;
};

export const deleteUser = async (id) => {
    const res = await axiosInstance.delete(`/users/${id}`);
    return res.data;
};
