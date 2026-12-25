import axios from "axios";

const STOCK_API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/product';

const stockApi = axios.create({
  baseURL: STOCK_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


stockApi.interceptors.response.use(
  response => response,
  error => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const stockApiService = {

    getAllStock: () => stockApi.get('/products'),

    addStock: (stock) => stockApi.post('./addProduct', stock),

    updateStock: (id, stock) => stockApi.put(`${id}`, stock),

    deleteStock: (id) => stockApi.delete(`${id}`),

}

export default stockApi;