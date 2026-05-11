import axiosInstance from "@/lib/axiosInstance";

export const getTopics = async (params = {}) => {
    const res = await axiosInstance.get('/topics', { params });
    return res.data;
};

export const getTopicById = async (id) => {
    const res = await axiosInstance.get(`/topics/${id}`);
    return res.data;
};

export const createTopic = async (data) => {
    const payload = {
        name: data.name,
        alias: data.alias,
        description: data.description,
        status: data.status ?? 1,
        trash: 0,
    };

    const res = await axiosInstance.post('/topics', payload);
    return res.data;
};

export const updateTopic = async (id, data) => {
    const res = await axiosInstance.put(`/topics/${id}`, data);
    return res.data;
};

export const deleteTopic = async (id) => {
    const res = await axiosInstance.delete(`/topics/${id}`);
    return res.data;
};
