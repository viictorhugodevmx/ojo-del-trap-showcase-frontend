import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  getPublicVideosRequest,
  type PublicVideoItem,
} from '../../features/videos/video.public.service';
import {
  getPublicScenePostsRequest,
  type PublicScenePostItem,
} from '../../features/scene-posts/scene-post.public.service';
import {
  getStorePhotosRequest,
  type PublicStorePhotoItem,
} from '../../features/photos/photo.public.service';
import {
  getPublicProductsRequest,
  type PublicProductItem,
} from '../../features/products/product.public.service';
import './HomePage.css';
import VideoModal from '../../components/common/VideoModal';

const HomePage = () => {
  const [videos, setVideos] = useState<PublicVideoItem[]>([]);
  const [scenePosts, setScenePosts] = useState<PublicScenePostItem[]>([]);
  const [storePhotos, setStorePhotos] = useState<PublicStorePhotoItem[]>([]);
  const [products, setProducts] = useState<PublicProductItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedVideo, setSelectedVideo] = useState<PublicVideoItem | null>(null);

  useEffect(() => {
    const loadHomeData = async () => {
      setLoading(true);
      setErrorMessage('');

      try {
        const [videosRes, sceneRes, photosRes, productsRes] = await Promise.all([
          getPublicVideosRequest(),
          getPublicScenePostsRequest(),
          getStorePhotosRequest(),
          getPublicProductsRequest(),
        ]);

        setVideos(videosRes.data);
        setScenePosts(sceneRes.data);
        setStorePhotos(photosRes.data);
        setProducts(productsRes.data);
      } catch (error) {
        console.error('Load home data error:', error);
        setErrorMessage('No se pudo cargar la información principal del showcase.');
      } finally {
        setLoading(false);
      }
    };

    loadHomeData();
  }, []);

  const previewVideos = useMemo(() => {
    return [...videos].sort((a, b) => a.order - b.order).slice(0, 2);
  }, [videos]);

  const previewScene = useMemo(() => {
    return [...scenePosts]
      .sort((a, b) => {
        const aTime = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
        const bTime = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
        return bTime - aTime;
      })
      .slice(0, 3);
  }, [scenePosts]);

  const previewPhotos = useMemo(() => {
    return [...storePhotos]
      .sort((a, b) => {
        if (a.isFeatured === b.isFeatured) return 0;
        return a.isFeatured ? -1 : 1;
      })
      .slice(0, 2);
  }, [storePhotos]);

  const previewProducts = useMemo(() => {
    return [...products].sort((a, b) => a.name.localeCompare(b.name)).slice(0, 3);
  }, [products]);

  return (
    <div className="home-page">
      <section id="hero" className="home-hero">
        <div className="home-hero__copy">
          <p className="eyebrow">Raw Luxury / Creative Showcase</p>
          <h2 className="page-title">OJO DEL TRAP</h2>
          <p className="page-copy home-hero__text">
            Dirección creativa, conciertos, visuales y archivo vivo en una sola
            experiencia. Esta landing ya resume contenido real del showcase sin
            saturarte de información.
          </p>

          <div className="home-hero__actions">
            <a className="primary-btn" href="#director">Ver director mode</a>
            <a className="secondary-btn" href="#escena">Explorar en escena</a>
            <a className="secondary-btn" href="#store">Ver print store</a>
            <a className="secondary-btn" href="#contacto">Contactar</a>
          </div>
        </div>

        <div className="home-hero__panel">
          <div className="home-hero__panel-label">Creative archive</div>

          <div className="home-hero__panel-box">
            {previewVideos[0]?.thumbnailUrl ? (
              <img src={previewVideos[0].thumbnailUrl} alt={previewVideos[0].title} />
            ) : (
              <div className="home-placeholder">Preview principal</div>
            )}
          </div>

          {previewVideos[0] ? (
            <div className="home-hero__panel-copy">
              <span className="public-chip">{previewVideos[0].category}</span>
              <h3>{previewVideos[0].title}</h3>
              <p>{previewVideos[0].description || 'Sin descripción disponible.'}</p>

              <div className="home-card__links">
                <button
                  className="primary-btn"
                  type="button"
                  onClick={() => setSelectedVideo(previewVideos[0])}
                >
                  Abrir visual
                </button>

                <Link className="secondary-btn" to="/videos">
                  Ver catálogo
                </Link>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {loading ? <p className="page-copy">Cargando landing...</p> : null}
      {!loading && errorMessage ? <p className="form-error">{errorMessage}</p> : null}

      {!loading && !errorMessage ? (
        <>
          <section id="director" className="home-section">
            <div className="home-section__head">
              <div>
                <p className="eyebrow">Director Mode</p>
                <h3 className="home-section__title">Videos recientes</h3>
              </div>

              <Link className="secondary-btn" to="/videos">
                Ver todos los videos
              </Link>
            </div>

            {previewVideos.length === 0 ? (
              <p className="page-copy">Todavía no hay videos publicados.</p>
            ) : (
              <div className="home-grid home-grid--2">
                {previewVideos.map((video) => (
                  <article key={video._id} className="home-card">
                    <div className="home-card__media home-card__media--video">
                      <img src={video.thumbnailUrl} alt={video.title} />
                    </div>

                    <div className="home-card__body">
                      <div className="home-card__chips">
                        <span className="public-chip">{video.category}</span>
                        <span className="public-chip">{video.duration || '—'}</span>
                      </div>

                      <h4>{video.title}</h4>
                      <p>{video.description || 'Sin descripción disponible.'}</p>

                      <div className="home-card__links">
                        <button
                          className="secondary-btn"
                          type="button"
                          onClick={() => setSelectedVideo(video)}
                        >
                          Ver visual
                        </button>
                        <Link className="secondary-btn" to="/videos">
                          Ir a catálogo
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section id="escena" className="home-section">
            <div className="home-section__head">
              <div>
                <p className="eyebrow">En Escena</p>
                <h3 className="home-section__title">Archivo vivo</h3>
              </div>

              <Link className="secondary-btn" to="/scene">
                Ver todos los scene posts
              </Link>
            </div>

            {previewScene.length === 0 ? (
              <p className="page-copy">Todavía no hay scene posts publicados.</p>
            ) : (
              <div className="home-grid home-grid--3">
                {previewScene.map((post) => (
                  <article key={post._id} className="home-card">
                    <div className="home-card__media">
                      <img src={post.coverUrl} alt={post.title} />
                    </div>

                    <div className="home-card__body">
                      <div className="home-card__chips">
                        <span className="public-chip">{post.type}</span>
                        <span className="public-chip">
                          {post.featured ? 'featured' : 'standard'}
                        </span>
                      </div>

                      <h4>{post.title}</h4>
                      <p>{post.caption || 'Sin caption disponible.'}</p>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section id="store" className="home-section">
            <div className="home-section__head">
              <div>
                <p className="eyebrow">Print Store</p>
                <h3 className="home-section__title">Fotos y productos destacados</h3>
              </div>

              <Link className="secondary-btn" to="/store">
                Ir a store completa
              </Link>
            </div>

            <div className="home-store">
              <div className="home-store__block">
                <h4 className="home-store__subtitle">Fotos</h4>

                {previewPhotos.length === 0 ? (
                  <p className="page-copy">Todavía no hay fotos para tienda.</p>
                ) : (
                  <div className="home-grid home-grid--2">
                    {previewPhotos.map((photo) => (
                      <article key={photo._id} className="home-card">
                        <div className="home-card__media">
                          <img src={photo.imageUrl} alt={photo.title} />
                        </div>

                        <div className="home-card__body">
                          <div className="home-card__chips">
                            <span className="public-chip">{photo.collection}</span>
                          </div>

                          <h4>{photo.title}</h4>
                          <p>{photo.description || 'Sin descripción disponible.'}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              <div className="home-store__block">
                <h4 className="home-store__subtitle">Productos</h4>

                {previewProducts.length === 0 ? (
                  <p className="page-copy">Todavía no hay productos activos.</p>
                ) : (
                  <div className="home-grid home-grid--3">
                    {previewProducts.map((product) => (
                      <article key={product._id} className="home-card">
                        <div className="home-card__media">
                          <img src={product.previewMockupUrl} alt={product.name} />
                        </div>

                        <div className="home-card__body">
                          <div className="home-card__chips">
                            <span className="public-chip">{product.category}</span>
                            <span className="public-chip">${product.price}</span>
                          </div>

                          <h4>{product.name}</h4>
                          <p>{product.description || 'Sin descripción disponible.'}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          <section id="contacto" className="home-section home-cta">
            <p className="eyebrow">Contacto</p>
            <h3 className="home-section__title">Si tu proyecto suena fuerte, tiene que verse fuerte.</h3>
            <p className="page-copy">
              Hablemos de visuales, conciertos, contenido o una propuesta para tu proyecto.
            </p>

            <div className="home-hero__actions">
              <Link className="primary-btn" to="/contact">
                Abrir formulario
              </Link>
              <a className="secondary-btn" href="#hero">
                Volver arriba
              </a>
            </div>
          </section>
        </>
      ) : null}

      <VideoModal
        isOpen={Boolean(selectedVideo)}
        title={selectedVideo?.title || ''}
        description={selectedVideo?.description || ''}
        embedUrl={selectedVideo?.embedUrl || ''}
        onClose={() => setSelectedVideo(null)}
      />
    </div>
  );
};

export default HomePage;