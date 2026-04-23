import { useEffect, useMemo, useState } from 'react';
import {
  getStorePhotosRequest,
  type PublicStorePhotoItem,
} from '../../features/photos/photo.public.service';
import {
  getPublicProductsRequest,
  type PublicProductItem,
} from '../../features/products/product.public.service';

const StorePage = () => {
  const [photos, setPhotos] = useState<PublicStorePhotoItem[]>([]);
  const [products, setProducts] = useState<PublicProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const sortedPhotos = useMemo(() => {
    return [...photos].sort((a, b) => {
      if (a.isFeatured === b.isFeatured) return 0;
      return a.isFeatured ? -1 : 1;
    });
  }, [photos]);

  const sortedProducts = useMemo(() => {
    return [...products].sort((a, b) => a.name.localeCompare(b.name));
  }, [products]);

  useEffect(() => {
    const loadStoreData = async () => {
      setLoading(true);
      setErrorMessage('');

      try {
        const [photosResponse, productsResponse] = await Promise.all([
          getStorePhotosRequest(),
          getPublicProductsRequest(),
        ]);

        setPhotos(photosResponse.data);
        setProducts(productsResponse.data);
      } catch (error) {
        console.error('Load store data error:', error);
        setErrorMessage('No se pudo cargar la información de la tienda.');
      } finally {
        setLoading(false);
      }
    };

    loadStoreData();
  }, []);

  return (
    <section className="public-page-wrap">
      <p className="eyebrow">Print Store</p>
      <h2 className="page-title">Store</h2>
      <p className="page-copy">
        Fotos habilitadas para tienda y catálogo base de productos desde el backend real.
      </p>

      {loading ? (
        <p className="page-copy">Cargando tienda...</p>
      ) : errorMessage ? (
        <p className="form-error">{errorMessage}</p>
      ) : (
        <>
          <section className="store-section-block">
            <div className="store-section-head">
              <h3>Fotos disponibles</h3>
              <p className="page-copy">
                Selección pública de imágenes habilitadas para print store.
              </p>
            </div>

            {sortedPhotos.length === 0 ? (
              <p className="page-copy">Todavía no hay fotos habilitadas para tienda.</p>
            ) : (
              <div className="public-card-grid">
                {sortedPhotos.map((photo) => (
                  <article key={photo._id} className="public-card">
                    <div className="public-card-image">
                      <img src={photo.imageUrl} alt={photo.title} />
                    </div>

                    <div className="public-card-body">
                      <div className="public-card-top">
                        <span className="public-chip">{photo.collection}</span>
                        <span className="public-chip">
                          {photo.isFeatured ? 'featured' : 'standard'}
                        </span>
                      </div>

                      <h3>{photo.title}</h3>
                      <p>{photo.description || 'Sin descripción disponible.'}</p>

                      {photo.tags?.length ? (
                        <div className="public-tags">
                          {photo.tags.map((tag) => (
                            <span key={tag} className="public-tag">
                              {tag}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="store-section-block">
            <div className="store-section-head">
              <h3>Productos disponibles</h3>
              <p className="page-copy">
                Catálogo base de productos activos para futuras impresiones.
              </p>
            </div>

            {sortedProducts.length === 0 ? (
              <p className="page-copy">Todavía no hay productos activos en tienda.</p>
            ) : (
              <div className="public-card-grid">
                {sortedProducts.map((product) => (
                  <article key={product._id} className="public-card">
                    <div className="public-card-image">
                      <img src={product.previewMockupUrl} alt={product.name} />
                    </div>

                    <div className="public-card-body">
                      <div className="public-card-top">
                        <span className="public-chip">{product.category}</span>
                        <span className="public-chip">${product.price}</span>
                      </div>

                      <h3>{product.name}</h3>
                      <p>{product.description || 'Sin descripción disponible.'}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </section>
  );
};

export default StorePage;