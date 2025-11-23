import { fail } from '@sveltejs/kit';
import { jsonPlaceholderAPI } from '$lib/server/api.js';
import { validatePost } from '$lib/utils/validation.js';

export async function load({ fetch }) {
    try {
        const posts = await jsonPlaceholderAPI.getPosts(fetch);
        return {
            posts: posts.slice(0, 10)
        };
    } catch (error) {
        console.error('Error loading posts:', error.message);
        return {
            posts: [],
            error: 'Error al cargar las publicaciones'
        };
    }
}

export const actions = {
    create: async ({ request, fetch }) => {
        const formData = await request.formData();
        const title = formData.get('title')?.toString() || '';
        const body = formData.get('body')?.toString() || '';

        // Validación
        const validation = validatePost({ title, body });
        if (!validation.valid) {
            return fail(400, {
                type: 'create',
                error: validation.message,
                fields: { title, body }
            });
        }

        try {
            const newPost = await jsonPlaceholderAPI.createPost({ 
                title, 
                body, 
                userId: 1 
            }, fetch);

            return {
                type: 'create',
                success: 'Publicación creada exitosamente',
                post: newPost
            };
        } catch (error) {
            console.error('Error creating post:', error.message);
            return fail(500, {
                type: 'create',
                error: 'Error al crear la publicación: ' + error.message,
                fields: { title, body }
            });
        }
    },

    update: async ({ request, fetch }) => {
        const formData = await request.formData();
        const id = formData.get('id')?.toString();
        const title = formData.get('title')?.toString() || '';
        const body = formData.get('body')?.toString() || '';

        if (!id) {
            return fail(400, {
                type: 'update',
                error: 'ID de publicación no proporcionado',
                fields: { title, body, id }
            });
        }

        // Validación
        const validation = validatePost({ title, body });
        if (!validation.valid) {
            return fail(400, {
                type: 'update',
                error: validation.message,
                fields: { title, body, id }
            });
        }

        try {
            const updatedPost = await jsonPlaceholderAPI.updatePost(
                Number(id), 
                { title, body }, 
                fetch
            );

            return {
                type: 'update',
                success: 'Publicación actualizada exitosamente',
                post: updatedPost
            };
        } catch (error) {
            console.error('Error updating post:', error.message);
            return fail(500, {
                type: 'update',
                error: 'Error al actualizar la publicación: ' + error.message,
                fields: { title, body, id }
            });
        }
    },

    delete: async ({ request, fetch }) => {
        const formData = await request.formData();
        const id = formData.get('id')?.toString();

        if (!id) {
            return fail(400, {
                type: 'delete',
                error: 'ID de publicación no proporcionado'
            });
        }

        try {
            await jsonPlaceholderAPI.deletePost(Number(id), fetch);
            
            return {
                type: 'delete',
                success: 'Publicación eliminada exitosamente',
                id: Number(id)
            };
        } catch (error) {
            console.error('Error deleting post:', error.message);
            return fail(500, {
                type: 'delete',
                error: 'Error al eliminar la publicación: ' + error.message
            });
        }
    }
};