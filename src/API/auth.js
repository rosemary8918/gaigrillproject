
import API from './apiclient';

export const signup = (userData) => API.post('/Signup', userData);

export const login = (credentials) => API.post('/Login', credentials);
