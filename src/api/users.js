import { apiClient } from './http'

export const usersApi = {
  getAll(params= {}){
    return apiClient.get("/users", { params });
  }
}
