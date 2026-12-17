import { apiClient } from './http'

export const postsApi = {
  async getAll(params = {}) {
    return await apiClient.get('/posts', { params })
  },

  async getByUser(user_id, params = {}) {
    return await apiClient.get('/posts', { params: { user_id, ...params } })
  },

  async getByGroup(group_id, params = {}) {
    return await apiClient.get('/posts', { params: { group_id, ...params } })
  },

  async create(data) {
    return await apiClient.post('/posts', data)
  },

  async update(post_id, params= {}){
    return apiClient.patch(`/posts/${post_id}`, params);
  },

  async delete(id) {
    return await apiClient.delete(`/posts/${id}`, {responseType: 'text'})
  }
}
