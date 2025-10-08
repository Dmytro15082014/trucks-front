import axios from 'axios';

const baseURL = process.env.NEXT_SERVER_API + '/api';

export const nextServer = axios.create({ baseURL, withCredentials: true });
