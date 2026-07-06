import axios from 'axios';

const api = axios.create({
	baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',
	withCredentials: true,
});

export const shortenUrl = async ({ url }) => {
	const response = await api.post('/api/url/shorten', {
		url,
	});

	return response.data;
};

export const shortCode = async (value) => {
	const response = await api.get(`/${value}`);

	return response.data;
};