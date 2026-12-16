import { apiClient } from './http'

export const groupsApi = {
  getAll(params= {}){
    return apiClient.get("/groups", { params });
  },

  getById(group_id, params= {}){
    return apiClient.get(`/groups/${group_id}`, { params });
  },

  create(data){
    return apiClient.post(`/groups`, data);
  },

  delete(group_id, params= {}){
    return apiClient.delete(`/groups/${group_id}`, { params });
  },

  update(group_id, params= {}){
    return apiClient.patch(`/groups/${group_id}`, params);
  }
}
