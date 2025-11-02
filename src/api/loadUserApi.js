import axiosClient from './axiosClient';

const userApi = {
  getAll: async () => {
    const response = await axiosClient.get("/users");
    return response.data;
  },
  getById: async (id) => {
    const response = await axiosClient.get(`/users/${id}`);
    return response.data;
  },
  create: async (userData) => {
    const response = await axiosClient.post("/users", userData);
    return response.data;
  },
  update: async (id, userData) => {
    const response = await axiosClient.put(`/users/${id}`, userData);
    return response.data;
  },
  delete: async (id) => {
    const response = await axiosClient.delete(`/users/${id}`);
    return response.data;
  },
};

export default userApi;