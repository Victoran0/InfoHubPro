import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://en.wikipedia.org/w/api.php',
  headers: { 'Content-Type': 'application/json' }
});

// Example of an interceptor
apiClient.interceptors.response.use(
  response => response,
  error => {
    // Handle global errors here
    return Promise.reject(error);
  }
);

export const searchWikipedia = (searchTerm: string) => {
  return apiClient.get(`?action=query&list=search&srsearch=${searchTerm}&format=json`);
};