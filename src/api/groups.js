import { apiClient } from './http'

export const groupsApi = {
  getAll(params= {}){
    return apiClient.get("/groups", { params });
  }
}
