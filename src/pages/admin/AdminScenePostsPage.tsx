import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  createScenePostRequest,
  getAdminScenePostsRequest,
  updateScenePostRequest,
  type ScenePostItem,
  type ScenePostPayload,
} from '../../features/scene-posts/scene-post.service';

const initialForm: ScenePostPayload = {
  title: '',
  slug: '',
  caption: '',
  type: 'photo',
  coverUrl: '',
  mediaUrls: [],
  eventDate: '',
  publishedAt: '',
  tags: [],
  featured: false,
  isPublished: false,
};

const AdminScenePostsPage = () => {
  const [posts, setPosts] = useState<ScenePostItem[]>([]);
  const [formData, setFormData] = useState<ScenePostPayload>(initialForm);
  const [tagsInput, setTagsInput] = useState('');
  const [mediaUrlsInput, setMediaUrlsInput] = useState('');
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [loadingList, setLoadingList] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const sortedPosts = useMemo(() => {
    return [...posts].sort((a, b) => {
      const aTime = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const bTime = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return bTime - aTime;
    });
  }, [posts]);

  const loadPosts = async () => {
    setLoadingList(true);
    setErrorMessage('');

    try {
      const response = await getAdminScenePostsRequest();
      setPosts(response.data);
    } catch (error) {
      console.error('Load admin scene posts error:', error);
      setErrorMessage('No se pudieron cargar los scene posts.');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadPosts();
  }, []);

  useEffect(() => {
    if (!successMessage) return;

    const timer = window.setTimeout(() => {
      setSuccessMessage('');
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [successMessage]);

  const resetForm = () => {
    setFormData(initialForm);
    setTagsInput('');
    setMediaUrlsInput('');
    setEditingPostId(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const payload = {
        ...formData,
        tags: tagsInput
          .split(',')
          .map((tag) => tag.trim())
          .filter(Boolean),
        mediaUrls: mediaUrlsInput
          .split(',')
          .map((url) => url.trim())
          .filter(Boolean),
      };

      if (editingPostId) {
        await updateScenePostRequest(editingPostId, payload);
        setSuccessMessage('Scene post actualizado correctamente.');
      } else {
        await createScenePostRequest(payload);
        setSuccessMessage('Scene post creado correctamente.');
      }

      await loadPosts();
      resetForm();
    } catch (error) {
      console.error('Save scene post error:', error);
      setErrorMessage('No se pudo guardar el scene post.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (post: ScenePostItem) => {
    setEditingPostId(post._id);
    setSuccessMessage('');
    setErrorMessage('');
    setTagsInput((post.tags || []).join(', '));
    setMediaUrlsInput((post.mediaUrls || []).join(', '));

    setFormData({
      title: post.title,
      slug: post.slug,
      caption: post.caption || '',
      type: post.type,
      coverUrl: post.coverUrl,
      mediaUrls: post.mediaUrls || [],
      eventDate: post.eventDate ? post.eventDate.slice(0, 10) : '',
      publishedAt: post.publishedAt ? post.publishedAt.slice(0, 16) : '',
      tags: post.tags || [],
      featured: post.featured,
      isPublished: post.isPublished,
    });
  };

  return (
    <section className="admin-page-wrap admin-manager-page">
      <div className="admin-page-head">
        <div>
          <p className="eyebrow">Admin / Scene Posts</p>
          <h2 className="page-title">Scene Posts Manager</h2>
          <p className="page-copy">
            Crea, edita y revisa los posts de En Escena desde el panel admin.
          </p>
        </div>

        {editingPostId ? (
          <button className="secondary-btn" onClick={resetForm}>
            Cancelar edición
          </button>
        ) : null}
      </div>

      <div className="admin-manager-grid">
        <article className="admin-form-card">
          <h3>{editingPostId ? 'Editar scene post' : 'Nuevo scene post'}</h3>

          <form className="admin-form-stack" onSubmit={handleSubmit}>
            <label className="field">
              <span>Título</span>
              <input
                type="text"
                value={formData.title}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, title: event.target.value }))
                }
                placeholder="Festival diary 01"
              />
            </label>

            <label className="field">
              <span>Slug</span>
              <input
                type="text"
                value={formData.slug}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, slug: event.target.value }))
                }
                placeholder="festival-diary-01"
              />
            </label>

            <label className="field">
              <span>Caption</span>
              <textarea
                rows={4}
                value={formData.caption}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, caption: event.target.value }))
                }
                placeholder="Describe el post..."
              />
            </label>

            <div className="admin-form-row">
              <label className="field">
                <span>Tipo</span>
                <select
                  value={formData.type}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      type: event.target.value as ScenePostPayload['type'],
                    }))
                  }
                >
                  <option value="photo">photo</option>
                  <option value="video">video</option>
                  <option value="bts">bts</option>
                </select>
              </label>

              <label className="field">
                <span>Cover URL</span>
                <input
                  type="text"
                  value={formData.coverUrl}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      coverUrl: event.target.value,
                    }))
                  }
                  placeholder="https://..."
                />
              </label>
            </div>

            <label className="field">
              <span>Media URLs (separadas por coma)</span>
              <input
                type="text"
                value={mediaUrlsInput}
                onChange={(event) => setMediaUrlsInput(event.target.value)}
                placeholder="https://img1..., https://img2..."
              />
            </label>

            <div className="admin-form-row">
              <label className="field">
                <span>Event Date</span>
                <input
                  type="date"
                  value={formData.eventDate}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      eventDate: event.target.value,
                    }))
                  }
                />
              </label>

              <label className="field">
                <span>Published At</span>
                <input
                  type="datetime-local"
                  value={formData.publishedAt}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      publishedAt: event.target.value,
                    }))
                  }
                />
              </label>
            </div>

            <label className="field">
              <span>Tags (separados por coma)</span>
              <input
                type="text"
                value={tagsInput}
                onChange={(event) => setTagsInput(event.target.value)}
                placeholder="festival, live, backstage"
              />
            </label>

            <div className="admin-form-row">
              <label className="checkbox-field">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      featured: event.target.checked,
                    }))
                  }
                />
                <span>Featured</span>
              </label>

              <label className="checkbox-field">
                <input
                  type="checkbox"
                  checked={formData.isPublished}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      isPublished: event.target.checked,
                    }))
                  }
                />
                <span>Publicado</span>
              </label>
            </div>

            {errorMessage ? <p className="form-error">{errorMessage}</p> : null}
            {successMessage ? <p className="form-success">{successMessage}</p> : null}

            <button className="primary-btn" type="submit" disabled={saving}>
              {saving
                ? 'Guardando...'
                : editingPostId
                ? 'Actualizar scene post'
                : 'Crear scene post'}
            </button>
          </form>
        </article>

        <article className="admin-info-card">
          <h3>Listado de scene posts</h3>

          {loadingList ? (
            <p className="page-copy">Cargando scene posts...</p>
          ) : sortedPosts.length === 0 ? (
            <p className="page-copy">Todavía no hay scene posts registrados.</p>
          ) : (
            <div className="admin-list">
              {sortedPosts.map((post) => (
                <button
                  key={post._id}
                  className="admin-list-item"
                  onClick={() => handleEdit(post)}
                >
                  <div>
                    <strong>{post.title}</strong>
                    <p>{post.slug}</p>
                  </div>

                  <div className="admin-list-meta">
                    <span>Tipo: {post.type}</span>
                    <span>{post.isPublished ? 'Publicado' : 'Borrador'}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </article>
      </div>
    </section>
  );
};

export default AdminScenePostsPage;