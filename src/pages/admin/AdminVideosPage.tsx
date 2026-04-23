import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  createVideoRequest,
  getAdminVideosRequest,
  updateVideoRequest,
  type VideoItem,
  type VideoPayload,
} from '../../features/videos/video.service';

const initialForm: VideoPayload = {
  title: '',
  slug: '',
  description: '',
  thumbnailUrl: '',
  embedUrl: '',
  duration: '',
  tags: [],
  category: 'music-video',
  order: 0,
  isPublished: false,
};

const AdminVideosPage = () => {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [formData, setFormData] = useState<VideoPayload>(initialForm);
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [loadingList, setLoadingList] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const [tagsInput, setTagsInput] = useState('');

  const sortedVideos = useMemo(() => {
    return [...videos].sort((a, b) => a.order - b.order);
  }, [videos]);

  const loadVideos = async () => {
    setLoadingList(true);
    setErrorMessage('');

    try {
      const response = await getAdminVideosRequest();
      setVideos(response.data);
    } catch (error) {
      console.error('Load admin videos error:', error);
      setErrorMessage('No se pudieron cargar los videos del admin.');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadVideos();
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
    setEditingVideoId(null);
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
      };

      if (editingVideoId) {
        await updateVideoRequest(editingVideoId, payload);
        setSuccessMessage('Video actualizado correctamente.');
      } else {
        await createVideoRequest(payload);
        setSuccessMessage('Video creado correctamente.');
      }

      await loadVideos();
      resetForm();

      resetForm();
      await loadVideos();
    } catch (error) {
      console.error('Save video error:', error);
      setErrorMessage('No se pudo guardar el video.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (video: VideoItem) => {
    setEditingVideoId(video._id);
    setSuccessMessage('');
    setErrorMessage('');
    setFormData({
      title: video.title,
      slug: video.slug,
      description: video.description || '',
      thumbnailUrl: video.thumbnailUrl,
      embedUrl: video.embedUrl,
      duration: video.duration || '',
      tags: video.tags || [],
      category: video.category || 'music-video',
      order: video.order || 0,
      isPublished: video.isPublished,
    });
    setTagsInput((video.tags || []).join(', '));
  };

  return (
    <section className="admin-page-wrap admin-manager-page">
      <div className="admin-page-head">
        <div>
          <p className="eyebrow">Admin / Videos</p>
          <h2 className="page-title">Videos Manager</h2>
          <p className="page-copy">
            Crea, edita y revisa los videos del showcase desde el panel admin.
          </p>
        </div>

        {editingVideoId ? (
          <button className="secondary-btn" onClick={resetForm}>
            Cancelar edición
          </button>
        ) : null}
      </div>

      <div className="admin-manager-grid">
        <article className="admin-form-card">
          <h3>{editingVideoId ? 'Editar video' : 'Nuevo video'}</h3>

          <form className="admin-form-stack" onSubmit={handleSubmit}>
            <label className="field">
              <span>Título</span>
              <input
                type="text"
                value={formData.title}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, title: event.target.value }))
                }
                placeholder="Director's Cut 01"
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
                placeholder="directors-cut-01"
              />
            </label>

            <label className="field">
              <span>Descripción</span>
              <textarea
                rows={4}
                value={formData.description}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: event.target.value,
                  }))
                }
                placeholder="Describe el visual..."
              />
            </label>

            <label className="field">
              <span>Thumbnail URL</span>
              <input
                type="text"
                value={formData.thumbnailUrl}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    thumbnailUrl: event.target.value,
                  }))
                }
                placeholder="https://..."
              />
            </label>

            <label className="field">
              <span>Embed URL</span>
              <input
                type="text"
                value={formData.embedUrl}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    embedUrl: event.target.value,
                  }))
                }
                placeholder="https://www.youtube.com/embed/..."
              />
            </label>

            <div className="admin-form-row">
              <label className="field">
                <span>Duración</span>
                <input
                  type="text"
                  value={formData.duration}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      duration: event.target.value,
                    }))
                  }
                  placeholder="03:48"
                />
              </label>

              <label className="field">
                <span>Orden</span>
                <input
                  type="number"
                  value={formData.order}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      order: Number(event.target.value),
                    }))
                  }
                />
              </label>
            </div>

            <div className="admin-form-row">
              <label className="field">
                <span>Categoría</span>
                <input
                  type="text"
                  value={formData.category}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: event.target.value,
                    }))
                  }
                  placeholder="music-video"
                />
              </label>

              <label className="field">
                <span>Tags (separados por coma)</span>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(event) => setTagsInput(event.target.value)}
                  placeholder="director, showcase, live"
                />
              </label>
            </div>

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

            {errorMessage ? <p className="form-error">{errorMessage}</p> : null}
            {successMessage ? <p className="form-success">{successMessage}</p> : null}

            <button className="primary-btn" type="submit" disabled={saving}>
              {saving
                ? 'Guardando...'
                : editingVideoId
                ? 'Actualizar video'
                : 'Crear video'}
            </button>
          </form>
        </article>

        <article className="admin-info-card">
          <h3>Listado de videos</h3>

          {loadingList ? (
            <p className="page-copy">Cargando videos...</p>
          ) : sortedVideos.length === 0 ? (
            <p className="page-copy">Todavía no hay videos registrados.</p>
          ) : (
            <div className="admin-list">
              {sortedVideos.map((video) => (
                <button
                  key={video._id}
                  className="admin-list-item"
                  onClick={() => handleEdit(video)}
                >
                  <div>
                    <strong>{video.title}</strong>
                    <p>{video.slug}</p>
                  </div>

                  <div className="admin-list-meta">
                    <span>Orden: {video.order}</span>
                    <span>{video.isPublished ? 'Publicado' : 'Borrador'}</span>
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

export default AdminVideosPage;