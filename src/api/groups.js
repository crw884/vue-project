import { apiClient } from './http'

export const groupsApi = {
  getAll(params= {}){
    return apiClient.get("/groups", { params });
  },

  getById(group_id, params= {}){
    return apiClient.get(`/groups/${group_id}`, { params });
  },

  async create(data){
    return await apiClient.post(`/groups`, data);
  },

  async delete(group_id, params= {}){
    return await apiClient.delete(`/groups/${group_id}`, {responseType: 'text'});
  },

  async update(group_id, params= {}){
    return await apiClient.patch(`/groups/${group_id}`, params);
  }
}
