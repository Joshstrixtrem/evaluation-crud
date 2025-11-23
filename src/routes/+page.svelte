<script>
    import { enhance } from '$app/forms';
    import { invalidateAll } from '$app/navigation';
    
    export let data;
    export let form;
    
    let posts = data.posts || [];
    let editingId = null;
    let showCreateForm = false;
    let isLoading = false;
    
    // Manejo reactivo de respuestas del formulario
    $: if (form) {
        handleFormResponse();
    }
    
    // Contador de publicaciones reactivo
    $: postCount = posts.length;
    
    function handleFormResponse() {
        if (form?.type === 'create' && form?.success) {
            // Agregar nueva publicación al inicio
            posts = [form.post, ...posts];
            showCreateForm = false;
            invalidateAll();
        }
        
        if (form?.type === 'update' && form?.success) {
            // Actualizar publicación existente
            posts = posts.map(post => 
                post.id === form.post.id ? form.post : post
            );
            editingId = null;
            invalidateAll();
        }
        
        if (form?.type === 'delete' && form?.success) {
            // Eliminar publicación
            posts = posts.filter(post => post.id !== form.id);
            invalidateAll();
        }
    }
    
    function startEditing(post) {
        editingId = post.id;
    }
    
    function cancelEditing() {
        editingId = null;
    }
    
    function cancelCreate() {
        showCreateForm = false;
    }
    
    // Enhanced form handler con estado de carga
    function enhancedForm(node) {
        return enhance(node, () => {
            isLoading = true;
            return async ({ update }) => {
                await update();
                isLoading = false;
            };
        });
    }
</script>

<svelte:head>
    <title>CRUD de Publicaciones - SvelteKit</title>
    <meta name="description" content="Sistema de gestión de publicaciones con operaciones CRUD completas" />
</svelte:head>

<div class="app-container">
    <!-- Header -->
    <header class="app-header">
        <div class="header-content">
            <div class="header-title">
                <h1>Gestor de Publicaciones</h1>
                <p class="subtitle">Sistema CRUD completo con SvelteKit</p>
            </div>
            <div class="header-stats">
                <div class="stat-card">
                    <span class="stat-number">{postCount}</span>
                    <span class="stat-label">Publicaciones</span>
                </div>
            </div>
        </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
        <!-- Actions Section -->
        <section class="actions-section">
            <div class="section-header">
                <h2>Acciones</h2>
            </div>
            <div class="actions-grid">
                <button 
                    class="action-btn primary" 
                    on:click={() => showCreateForm = true}
                    disabled={isLoading}
                >
                    <span class="btn-icon"></span>
                    <span class="btn-text">Nueva Publicación</span>
                </button>
            </div>
        </section>

        <!-- Create Form -->
        {#if showCreateForm}
        <section class="form-section">
            <div class="form-container">
                <div class="form-header">
                    <h3>Crear Nueva Publicación</h3>
                    <button class="close-btn" on:click={cancelCreate}>×</button>
                </div>
                <form method="POST" action="?/create" use:enhancedForm>
                    <div class="form-grid">
                        <div class="form-group">
                            <label for="create-title" class="form-label">Título</label>
                            <input
                                type="text"
                                id="create-title"
                                name="title"
                                value={form?.fields?.title || ''}
                                class="form-input {form?.type === 'create' && form?.error ? 'error' : ''}"
                                placeholder="Ingresa un título descriptivo..."
                                required
                            />
                        </div>
                        
                        <div class="form-group full-width">
                            <label for="create-body" class="form-label">Contenido</label>
                            <textarea
                                id="create-body"
                                name="body"
                                rows="5"
                                class="form-textarea {form?.type === 'create' && form?.error ? 'error' : ''}"
                                placeholder="Escribe el contenido de tu publicación..."
                                required
                            >{form?.fields?.body || ''}</textarea>
                        </div>
                    </div>
                    
                    {#if form?.type === 'create' && form?.error}
                    <div class="error-message">
                        <span class="error-icon"></span>
                        {form.error}
                    </div>
                    {/if}
                    
                    <div class="form-actions">
                        <button type="submit" class="btn success" disabled={isLoading}>
                            {isLoading ? 'Creando...' : 'Crear Publicación'}
                        </button>
                        <button type="button" class="btn secondary" on:click={cancelCreate} disabled={isLoading}>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </section>
        {/if}

        <!-- Posts List -->
        <section class="posts-section">
            <div class="section-header">
                <h2>Publicaciones Existentes</h2>
                {#if posts.length === 0}
                <div class="empty-state">
                    <span class="empty-icon"></span>
                    <h3>No hay publicaciones</h3>
                    <p>Crea tu primera publicación usando el botón superior</p>
                </div>
                {/if}
            </div>
            
            <div class="posts-grid">
                {#each posts as post (post.id)}
                <article class="post-card {editingId === post.id ? 'editing' : ''}">
                    {#if editingId === post.id}
                    <!-- Edit Mode -->
                    <form method="POST" action="?/update" use:enhancedForm class="edit-form">
                        <input type="hidden" name="id" value={post.id} />
                        
                        <div class="form-group">
                            <label for="edit-title-{post.id}" class="form-label">Título</label>
                            <input
                                type="text"
                                id="edit-title-{post.id}"
                                name="title"
                                value={post.title}
                                class="form-input {form?.type === 'update' && form?.error && form.fields?.id == post.id ? 'error' : ''}"
                                required
                            />
                        </div>
                        
                        <div class="form-group">
                            <label for="edit-body-{post.id}" class="form-label">Contenido</label>
                            <textarea
                                id="edit-body-{post.id}"
                                name="body"
                                rows="4"
                                class="form-textarea {form?.type === 'update' && form?.error && form.fields?.id == post.id ? 'error' : ''}"
                                required
                            >{post.body}</textarea>
                        </div>
                        
                        {#if form?.type === 'update' && form?.error && form.fields?.id == post.id}
                        <div class="error-message">
                            <span class="error-icon"></span>
                            {form.error}
                        </div>
                        {/if}
                        
                        <div class="form-actions compact">
                            <button type="submit" class="btn success" disabled={isLoading}>
                                {isLoading ? 'Guardando...' : 'Guardar'}
                            </button>
                            <button type="button" class="btn secondary" on:click={cancelEditing} disabled={isLoading}>
                                Cancelar
                            </button>
                        </div>
                    </form>
                    {:else}
                    <!-- View Mode -->
                    <div class="post-content">
                        <header class="post-header">
                            <h3 class="post-title">{post.title}</h3>
                            <span class="post-badge">ID: {post.id}</span>
                        </header>
                        
                        <div class="post-body">
                            <p>{post.body}</p>
                        </div>
                        
                        <footer class="post-footer">
                            <div class="post-actions">
                                <button 
                                    class="btn warning" 
                                    on:click={() => startEditing(post)}
                                    disabled={isLoading}
                                >
                                     Editar
                                </button>
                                <form method="POST" action="?/delete" use:enhancedForm style="display: inline;">
                                    <input type="hidden" name="id" value={post.id} />
                                    <button type="submit" class="btn danger" disabled={isLoading}>
                                         Eliminar
                                    </button>
                                </form>
                            </div>
                        </footer>
                    </div>
                    {/if}
                </article>
                {/each}
            </div>
        </section>
    </main>

    <!-- Notifications -->
    {#if form?.success}
    <div class="notification success">
        <span class="notification-icon"></span>
        <span class="notification-text">{form.success}</span>
    </div>
    {/if}

    <!-- Loading Overlay -->
    {#if isLoading}
    <div class="loading-overlay">
        <div class="loading-spinner"></div>
        <span>Procesando...</span>
    </div>
    {/if}
</div>

<style>
    /* Variables CSS */
    :global(:root) {
        --primary-color: #3b82f6;
        --success-color: #10b981;
        --warning-color: #f59e0b;
        --danger-color: #ef4444;
        --secondary-color: #6b7280;
        --background-color: #f8fafc;
        --surface-color: #ffffff;
        --text-primary: #1f2937;
        --text-secondary: #6b7280;
        --border-color: #e5e7eb;
        --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        --radius: 8px;
    }

    /* Reset y base */
    :global(*) {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    :global(body) {
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        min-height: 100vh;
        color: var(--text-primary);
        line-height: 1.6;
    }

    .app-container {
        min-height: 100vh;
        padding: 20px;
    }

    /* Header */
    .app-header {
        background: var(--surface-color);
        border-radius: var(--radius);
        padding: 24px;
        margin-bottom: 24px;
        box-shadow: var(--shadow);
        border: 1px solid var(--border-color);
    }

    .header-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 20px;
    }

    .header-title h1 {
        font-size: 2rem;
        font-weight: 700;
        color: var(--text-primary);
        margin-bottom: 4px;
    }

    .subtitle {
        color: var(--text-secondary);
        font-size: 1rem;
    }

    .stat-card {
        background: linear-gradient(135deg, var(--primary-color), #1d4ed8);
        color: white;
        padding: 16px 24px;
        border-radius: var(--radius);
        text-align: center;
        min-width: 120px;
    }

    .stat-number {
        display: block;
        font-size: 2rem;
        font-weight: 700;
        line-height: 1;
    }

    .stat-label {
        font-size: 0.875rem;
        opacity: 0.9;
    }

    /* Main Content */
    .main-content {
        max-width: 1200px;
        margin: 0 auto;
    }

    .section-header {
        margin-bottom: 20px;
    }

    .section-header h2 {
        font-size: 1.5rem;
        font-weight: 600;
        color: var(--text-primary);
    }

    /* Actions */
    .actions-section {
        background: var(--surface-color);
        border-radius: var(--radius);
        padding: 24px;
        margin-bottom: 24px;
        box-shadow: var(--shadow);
    }

    .actions-grid {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
    }

    .action-btn {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 12px 20px;
        border: none;
        border-radius: var(--radius);
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
        text-decoration: none;
    }

    .action-btn.primary {
        background: var(--primary-color);
        color: white;
    }

    .action-btn.primary:hover:not(:disabled) {
        background: #2563eb;
        transform: translateY(-1px);
    }

    .action-btn:disabled {
        opacity: 0.6;
        cursor: not-allowed;
        transform: none !important;
    }

    /* Forms */
    .form-section {
        background: var(--surface-color);
        border-radius: var(--radius);
        padding: 0;
        margin-bottom: 24px;
        box-shadow: var(--shadow);
        overflow: hidden;
    }

    .form-container {
        padding: 24px;
    }

    .form-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 16px;
        border-bottom: 1px solid var(--border-color);
    }

    .form-header h3 {
        font-size: 1.25rem;
        font-weight: 600;
        color: var(--text-primary);
    }

    .close-btn {
        background: none;
        border: none;
        font-size: 1.5rem;
        cursor: pointer;
        color: var(--text-secondary);
        padding: 4px;
        border-radius: 4px;
    }

    .close-btn:hover {
        background: var(--border-color);
    }

    .form-grid {
        display: grid;
        gap: 16px;
    }

    .form-group {
        display: flex;
        flex-direction: column;
    }

    .form-group.full-width {
        grid-column: 1 / -1;
    }

    .form-label {
        font-weight: 500;
        margin-bottom: 6px;
        color: var(--text-primary);
    }

    .form-input,
    .form-textarea {
        padding: 12px;
        border: 2px solid var(--border-color);
        border-radius: var(--radius);
        font-size: 1rem;
        transition: all 0.2s ease;
        background: var(--surface-color);
    }

    .form-input:focus,
    .form-textarea:focus {
        outline: none;
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .form-input.error,
    .form-textarea.error {
        border-color: var(--danger-color);
        box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
    }

    .form-textarea {
        resize: vertical;
        min-height: 120px;
        font-family: inherit;
    }

    .error-message {
        background: #fef2f2;
        color: var(--danger-color);
        padding: 12px 16px;
        border-radius: var(--radius);
        border: 1px solid #fecaca;
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 16px 0;
    }

    /* Buttons */
    .btn {
        padding: 10px 20px;
        border: none;
        border-radius: var(--radius);
        font-weight: 500;
        cursor: pointer;
        transition: all 0.2s ease;
        font-size: 0.875rem;
    }

    .btn.success {
        background: var(--success-color);
        color: white;
    }

    .btn.success:hover:not(:disabled) {
        background: #059669;
    }

    .btn.warning {
        background: var(--warning-color);
        color: white;
    }

    .btn.warning:hover:not(:disabled) {
        background: #d97706;
    }

    .btn.danger {
        background: var(--danger-color);
        color: white;
    }

    .btn.danger:hover:not(:disabled) {
        background: #dc2626;
    }

    .btn.secondary {
        background: var(--secondary-color);
        color: white;
    }

    .btn.secondary:hover:not(:disabled) {
        background: #4b5563;
    }

    .form-actions {
        display: flex;
        gap: 12px;
        margin-top: 20px;
    }

    .form-actions.compact {
        margin-top: 16px;
    }

    /* Posts Grid */
    .posts-section {
        background: var(--surface-color);
        border-radius: var(--radius);
        padding: 24px;
        box-shadow: var(--shadow);
    }

    .empty-state {
        text-align: center;
        padding: 48px 24px;
        color: var(--text-secondary);
    }

    .empty-icon {
        font-size: 3rem;
        margin-bottom: 16px;
        display: block;
    }

    .posts-grid {
        display: grid;
        gap: 20px;
    }

    .post-card {
        background: var(--surface-color);
        border: 1px solid var(--border-color);
        border-radius: var(--radius);
        padding: 20px;
        transition: all 0.2s ease;
    }

    .post-card:hover {
        box-shadow: var(--shadow);
        transform: translateY(-2px);
    }

    .post-card.editing {
        border-color: var(--primary-color);
        box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    .post-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 12px;
    }

    .post-title {
        font-size: 1.125rem;
        font-weight: 600;
        color: var(--text-primary);
        margin: 0;
        flex: 1;
        margin-right: 12px;
    }

    .post-badge {
        background: var(--background-color);
        color: var(--text-secondary);
        padding: 4px 8px;
        border-radius: 4px;
        font-size: 0.75rem;
        font-weight: 500;
    }

    .post-body {
        color: var(--text-primary);
        line-height: 1.6;
        margin-bottom: 16px;
    }

    .post-body p {
        margin: 0;
    }

    .post-footer {
        border-top: 1px solid var(--border-color);
        padding-top: 16px;
    }

    .post-actions {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
    }

    /* Edit Form */
    .edit-form {
        width: 100%;
    }

    /* Notifications */
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 20px;
        border-radius: var(--radius);
        box-shadow: var(--shadow);
        display: flex;
        align-items: center;
        gap: 8px;
        z-index: 1000;
        animation: slideInRight 0.3s ease;
    }

    .notification.success {
        background: var(--success-color);
        color: white;
    }

    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    /* Loading */
    .loading-overlay {
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 16px;
        color: white;
        z-index: 9999;
    }

    .loading-spinner {
        width: 40px;
        height: 40px;
        border: 4px solid rgba(255, 255, 255, 0.3);
        border-left: 4px solid white;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }

    @keyframes spin {
        to {
            transform: rotate(360deg);
        }
    }

    /* Responsive */
    @media (max-width: 768px) {
        .app-container {
            padding: 12px;
        }

        .header-content {
            flex-direction: column;
            align-items: stretch;
            text-align: center;
        }

        .header-title h1 {
            font-size: 1.5rem;
        }

        .form-actions {
            flex-direction: column;
        }

        .post-actions {
            flex-direction: column;
        }

        .btn {
            width: 100%;
        }

        .post-header {
            flex-direction: column;
            gap: 8px;
        }

        .post-title {
            margin-right: 0;
        }
    }

    @media (min-width: 769px) {
        .posts-grid {
            grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
        }
    }
</style>