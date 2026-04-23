import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  createPhotoRequest,
  getAdminPhotosRequest,
  updatePhotoRequest,
  type PhotoItem,
  type PhotoPayload,
} from '../../features/photos/photo.service';

const initialForm: PhotoPayload = {
  title: '',
  slug: '',
  description: '',
  imageUrl: '',
  collection: 'general',
  tags: [],
  isStoreEnabled: false,
  isFeatured: false,
  isPublished: false,
};

const AdminPhotosPage = () => {
  const [photos, setPhotos] = useState<PhotoItem[]>([]);
  const [formData, setFormData] = useState<PhotoPayload>(initialForm);
  const [tagsInput, setTagsInput] = useState('');
  const [editingPhotoId, setEditingPhotoId] = useState<string | null>(null);
  const [loadingList, setLoadingList] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const sortedPhotos = useMemo(() => {
    return [...photos].sort((a, b) => {
      if (a.isFeatured === b.isFeatured) return 0;
      return a.isFeatured ? -1 : 1;
    });
  }, [photos]);

  const loadPhotos = async () => {
    setLoadingList(true);
    setErrorMessage('');

    try {
      const response = await getAdminPhotosRequest();
      setPhotos(response.data);
    } catch (error) {
      console.error('Load admin photos error:', error);
      setErrorMessage('No se pudieron cargar las fotos del admin.');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadPhotos();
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
    setEditingPhotoId(null);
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

      if (editingPhotoId) {
        await updatePhotoRequest(editingPhotoId, payload);
        setSuccessMessage('Foto actualizada correctamente.');
      } else {
        await createPhotoRequest(payload);
        setSuccessMessage('Foto creada correctamente.');
      }

      await loadPhotos();
      resetForm();
    } catch (error) {
      console.error('Save photo error:', error);
      setErrorMessage('No se pudo guardar la foto.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (photo: PhotoItem) => {
    setEditingPhotoId(photo._id);
    setSuccessMessage('');
    setErrorMessage('');
    setTagsInput((photo.tags || []).join(', '));

    setFormData({
      title: photo.title,
      slug: photo.slug,
      description: photo.description || '',
      imageUrl: photo.imageUrl,
      collection: photo.collection || 'general',
      tags: photo.tags || [],
      isStoreEnabled: photo.isStoreEnabled,
      isFeatured: photo.isFeatured,
      isPublished: photo.isPublished,
    });
  };

  return (
    <section className="admin-page-wrap admin-manager-page">
      <div className="admin-page-head">
        <div>
          <p className="eyebrow">Admin / Photos</p>
          <h2 className="page-title">Photos Manager</h2>
          <p className="page-copy">
            Crea, edita y revisa las fotos del showcase y del print store.
          </p>
        </div>

        {editingPhotoId ? (
          <button className="secondary-btn" onClick={resetForm}>
            Cancelar edición
          </button>
        ) : null}
      </div>

      <div className="admin-manager-grid">
        <article className="admin-form-card">
          <h3>{editingPhotoId ? 'Editar foto' : 'Nueva foto'}</h3>

          <form className="admin-form-stack" onSubmit={handleSubmit}>
            <label className="field">
              <span>Título</span>
              <input
                type="text"
                value={formData.title}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, title: event.target.value }))
                }
                placeholder="Festival Photo 01"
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
                placeholder="festival-photo-01"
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
                placeholder="Describe la foto..."
              />
            </label>

            <label className="field">
              <span>Image URL</span>
              <input
                type="text"
                value={formData.imageUrl}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    imageUrl: event.target.value,
                  }))
                }
                placeholder="https://..."
              />
            </label>

            <div className="admin-form-row">
              <label className="field">
                <span>Colección</span>
                <input
                  type="text"
                  value={formData.collection}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      collection: event.target.value,
                    }))
                  }
                  placeholder="festival-archive"
                />
              </label>

              <label className="field">
                <span>Tags (separados por coma)</span>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(event) => setTagsInput(event.target.value)}
                  placeholder="festival, live, print"
                />
              </label>
            </div>

            <div className="admin-form-row">
              <label className="checkbox-field">
                <input
                  type="checkbox"
                  checked={formData.isStoreEnabled}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      isStoreEnabled: event.target.checked,
                    }))
                  }
                />
                <span>Habilitada para store</span>
              </label>

              <label className="checkbox-field">
                <input
                  type="checkbox"
                  checked={formData.isFeatured}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      isFeatured: event.target.checked,
                    }))
                  }
                />
                <span>Featured</span>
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
                : editingPhotoId
                ? 'Actualizar foto'
                : 'Crear foto'}
            </button>
          </form>
        </article>

        <article className="admin-info-card">
          <h3>Listado de fotos</h3>

          {loadingList ? (
            <p className="page-copy">Cargando fotos...</p>
          ) : sortedPhotos.length === 0 ? (
            <p className="page-copy">Todavía no hay fotos registradas.</p>
          ) : (
            <div className="admin-list">
              {sortedPhotos.map((photo) => (
                <button
                  key={photo._id}
                  className="admin-list-item"
                  onClick={() => handleEdit(photo)}
                >
                  <div>
                    <strong>{photo.title}</strong>
                    <p>{photo.slug}</p>
                  </div>

                  <div className="admin-list-meta">
                    <span>{photo.isFeatured ? 'Featured' : 'Normal'}</span>
                    <span>{photo.isStoreEnabled ? 'Store ON' : 'Store OFF'}</span>
                    <span>{photo.isPublished ? 'Publicado' : 'Borrador'}</span>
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

export default AdminPhotosPage;