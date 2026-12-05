import axios from 'axios';

const configured = (import.meta.env.VITE_API_BASE_URL || '').trim();
let baseURL = '';
if (configured) {
  const target = new URL(configured);
  const local = ['127.0.0.1', 'localhost', '[::1]'].includes(target.hostname);
  if (!(target.protocol === 'https:' || (target.protocol === 'http:' && local)) ||
      target.username || target.password || target.search || target.hash ||
      target.pathname !== '/') throw new Error('VITE_API_BASE_URL debe ser un origen HTTPS o HTTP local');
  baseURL = target.origin;
}
const clienteAxios = axios.create({ baseURL, timeout: 15000 });
export default clienteAxios;
