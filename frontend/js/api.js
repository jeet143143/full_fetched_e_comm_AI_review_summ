const API_URL = '/api';

const api = {
    async request(endpoint, options = {}) {
        const token = localStorage.getItem('token');
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        if (token) {
            headers.Authorization = `Bearer ${token}`;
        }

        try {
            const response = await fetch(`${API_URL}${endpoint}`, {
                ...options,
                headers,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Something went wrong');
            }

            return data;
        } catch (error) {
            throw error;
        }
    },

    auth: {
        login: (credentials) => api.request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
        register: (userData) => api.request('/auth/register', { method: 'POST', body: JSON.stringify(userData) }),
        logout: () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login.html';
        }
    },

    products: {
        getAll: () => api.request('/products'),
        getOne: (id) => api.request(`/products/${id}`),
        create: (product) => api.request('/products', { method: 'POST', body: JSON.stringify(product) }),
        update: (id, product) => api.request(`/products/${id}`, { method: 'PUT', body: JSON.stringify(product) }),
        delete: (id) => api.request(`/products/${id}`, { method: 'DELETE' }),
    },

    reviews: {
        getByProduct: (productId) => api.request(`/reviews/${productId}`),
        create: (review) => api.request('/reviews', { method: 'POST', body: JSON.stringify(review) }),
        delete: (id) => api.request(`/reviews/${id}`, { method: 'DELETE' }),
        getAll: () => api.request('/reviews')
    },

    ai: {
        getSummary: (productId) => api.request(`/summary/${productId}`)
    }
};
