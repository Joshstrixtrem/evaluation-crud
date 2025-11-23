const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const jsonPlaceholderAPI = {
    async getPosts(fetch) {
        try {
            const response = await fetch(`${BASE_URL}/posts`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return await response.json();
        } catch (error) {
            console.error('API Error - getPosts:', error.message);
            throw new Error('No se pudieron cargar las publicaciones');
        }
    },

    async createPost(postData, fetch) {
        try {
            const response = await fetch(`${BASE_URL}/posts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...postData,
                    userId: 1
                })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API Error - createPost:', error.message);
            throw new Error('No se pudo crear la publicación');
        }
    },

    async updatePost(id, postData, fetch) {
        try {
            const response = await fetch(`${BASE_URL}/posts/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...postData,
                    id,
                    userId: 1
                })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API Error - updatePost:', error.message);
            throw new Error('No se pudo actualizar la publicación');
        }
    },

    async deletePost(id, fetch) {
        try {
            const response = await fetch(`${BASE_URL}/posts/${id}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API Error - deletePost:', error.message);
            throw new Error('No se pudo eliminar la publicación');
        }
    }
};