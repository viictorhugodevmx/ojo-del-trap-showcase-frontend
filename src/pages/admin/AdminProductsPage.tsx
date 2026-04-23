import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  createProductRequest,
  getAdminProductsRequest,
  updateProductRequest,
  type ProductItem,
  type ProductPayload,
} from '../../features/products/product.service';

const initialForm: ProductPayload = {
  name: '',
  slug: '',
  description: '',
  price: 0,
  previewMockupUrl: '',
  category: 'general',
  isActive: true,
};

const AdminProductsPage = () => {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [formData, setFormData] = useState<ProductPayload>(initialForm);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [loadingList, setLoadingList] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => a.name.localeCompare(b.name));
  }, [products]);

  const loadProducts = async () => {
    setLoadingList(true);
    setErrorMessage('');

    try {
      const response = await getAdminProductsRequest();
      setProducts(response.data);
    } catch (error) {
      console.error('Load admin products error:', error);
      setErrorMessage('No se pudieron cargar los productos del admin.');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadProducts();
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
    setEditingProductId(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const payload = {
        ...formData,
        price: Number(formData.price),
      };

      if (editingProductId) {
        await updateProductRequest(editingProductId, payload);
        setSuccessMessage('Producto actualizado correctamente.');
      } else {
        await createProductRequest(payload);
        setSuccessMessage('Producto creado correctamente.');
      }

      await loadProducts();
      resetForm();
    } catch (error) {
      console.error('Save product error:', error);
      setErrorMessage('No se pudo guardar el producto.');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (product: ProductItem) => {
    setEditingProductId(product._id);
    setSuccessMessage('');
    setErrorMessage('');

    setFormData({
      name: product.name,
      slug: product.slug,
      description: product.description || '',
      price: product.price,
      previewMockupUrl: product.previewMockupUrl,
      category: product.category || 'general',
      isActive: product.isActive,
    });
  };

  return (
    <section className="admin-page-wrap admin-manager-page">
      <div className="admin-page-head">
        <div>
          <p className="eyebrow">Admin / Products</p>
          <h2 className="page-title">Products Manager</h2>
          <p className="page-copy">
            Crea, edita y revisa los productos base del print store.
          </p>
        </div>

        {editingProductId ? (
          <button className="secondary-btn" onClick={resetForm}>
            Cancelar edición
          </button>
        ) : null}
      </div>

      <div className="admin-manager-grid">
        <article className="admin-form-card">
          <h3>{editingProductId ? 'Editar producto' : 'Nuevo producto'}</h3>

          <form className="admin-form-stack" onSubmit={handleSubmit}>
            <label className="field">
              <span>Nombre</span>
              <input
                type="text"
                value={formData.name}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, name: event.target.value }))
                }
                placeholder="Poster Mate A3"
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
                placeholder="poster-mate-a3"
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
                placeholder="Describe el producto..."
              />
            </label>

            <div className="admin-form-row">
              <label className="field">
                <span>Precio</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={formData.price}
                  onChange={(event) =>
                    setFormData((prev) => ({
                      ...prev,
                      price: Number(event.target.value),
                    }))
                  }
                />
              </label>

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
                  placeholder="poster"
                />
              </label>
            </div>

            <label className="field">
              <span>Preview Mockup URL</span>
              <input
                type="text"
                value={formData.previewMockupUrl}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    previewMockupUrl: event.target.value,
                  }))
                }
                placeholder="https://..."
              />
            </label>

            <label className="checkbox-field">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(event) =>
                  setFormData((prev) => ({
                    ...prev,
                    isActive: event.target.checked,
                  }))
                }
              />
              <span>Activo</span>
            </label>

            {errorMessage ? <p className="form-error">{errorMessage}</p> : null}
            {successMessage ? <p className="form-success">{successMessage}</p> : null}

            <button className="primary-btn" type="submit" disabled={saving}>
              {saving
                ? 'Guardando...'
                : editingProductId
                ? 'Actualizar producto'
                : 'Crear producto'}
            </button>
          </form>
        </article>

        <article className="admin-info-card">
          <h3>Listado de productos</h3>

          {loadingList ? (
            <p className="page-copy">Cargando productos...</p>
          ) : sortedProducts.length === 0 ? (
            <p className="page-copy">Todavía no hay productos registrados.</p>
          ) : (
            <div className="admin-list">
              {sortedProducts.map((product) => (
                <button
                  key={product._id}
                  className="admin-list-item"
                  onClick={() => handleEdit(product)}
                >
                  <div>
                    <strong>{product.name}</strong>
                    <p>{product.slug}</p>
                  </div>

                  <div className="admin-list-meta">
                    <span>Categoría: {product.category}</span>
                    <span>${product.price}</span>
                    <span>{product.isActive ? 'Activo' : 'Inactivo'}</span>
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

export default AdminProductsPage;