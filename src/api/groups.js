import { apiClient } from './http'

export const groupsApi = {
  getAll(params= {}){
    return apiClient.get("/groups", { params });
  },

  getById(group_id, params= {}){
    return apiClient.get(`/groups/${group_id}`, { params });
  },

  delete(group_id, params= {}){
    return apiClient.delete(`/groups/${group_id}`, { params });
  }
}
