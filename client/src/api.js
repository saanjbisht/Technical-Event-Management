import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:5000/api' });

export const setToken = (t) => {
  if (t) api.defaults.headers.common['Authorization'] = `Bearer ${t}`;
  else delete api.defaults.headers.common['Authorization'];
};
export default api;
