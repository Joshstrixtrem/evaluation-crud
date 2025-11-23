export function validatePost({ title, body }) {
    // Validar que existan
    if (!title || title.trim().length === 0) {
        return { valid: false, message: 'El título es requerido' };
    }
    
    if (!body || body.trim().length === 0) {
        return { valid: false, message: 'El cuerpo es requerido' };
    }
    
    // Validar longitud mínima
    if (title.trim().length < 3) {
        return { valid: false, message: 'El título debe tener al menos 3 caracteres' };
    }
    
    if (body.trim().length < 10) {
        return { valid: false, message: 'El cuerpo debe tener al menos 10 caracteres' };
    }
    
    // Validar longitud máxima (prevención)
    if (title.length > 200) {
        return { valid: false, message: 'El título no puede exceder 200 caracteres' };
    }
    
    if (body.length > 5000) {
        return { valid: false, message: 'El cuerpo no puede exceder 5000 caracteres' };
    }
    
    return { valid: true };
}