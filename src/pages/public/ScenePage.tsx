import { useEffect, useMemo, useState } from 'react';
import {
  getPublicScenePostsRequest,
  type PublicScenePostItem,
  type PublicScenePostType,
} from '../../features/scene-posts/scene-post.public.service';

const ScenePage = () => {
  const [posts, setPosts] = useState<PublicScenePostItem[]>([]);
  const [selectedType, setSelectedType] = useState<'all' | PublicScenePostType>('all');
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const filteredPosts = useMemo(() => {
    const sorted = [...posts].sort((a, b) => {
      const aTime = a.publishedAt ? new Date(a.publishedAt).getTime() : 0;
      const bTime = b.publishedAt ? new Date(b.publishedAt).getTime() : 0;
      return bTime - aTime;
    });

    if (selectedType === 'all') {
      return sorted;
    }

    return sorted.filter((post) => post.type === selectedType);
  }, [posts, selectedType]);

  useEffect(() => {
    const loadScenePosts = async () => {
      setLoading(true);
      setErrorMessage('');

      try {
        const response = await getPublicScenePostsRequest();
        setPosts(response.data);
      } catch (error) {
        console.error('Load public scene posts error:', error);
        setErrorMessage('No se pudieron cargar los scene posts públicos.');
      } finally {
        setLoading(false);
      }
    };

    loadScenePosts();
  }, []);

  return (
    <section className="public-page-wrap">
      <p className="eyebrow">En Escena</p>
      <h2 className="page-title">Scene</h2>
      <p className="page-copy">
        Archivo vivo de conciertos, fotos, videos y behind the scenes desde el backend real.
      </p>

      <div className="public-filter-row">
        <button
          className={`filter-btn ${selectedType === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedType('all')}
        >
          Todo
        </button>
        <button
          className={`filter-btn ${selectedType === 'photo' ? 'active' : ''}`}
          onClick={() => setSelectedType('photo')}
        >
          Photos
        </button>
        <button
          className={`filter-btn ${selectedType === 'video' ? 'active' : ''}`}
          onClick={() => setSelectedType('video')}
        >
          Videos
        </button>
        <button
          className={`filter-btn ${selectedType === 'bts' ? 'active' : ''}`}
          onClick={() => setSelectedType('bts')}
        >
          BTS
        </button>
      </div>

      {loading ? (
        <p className="page-copy">Cargando scene posts...</p>
      ) : errorMessage ? (
        <p className="form-error">{errorMessage}</p>
      ) : filteredPosts.length === 0 ? (
        <p className="page-copy">Todavía no hay scene posts publicados para esta vista.</p>
      ) : (
        <div className="public-card-grid">
          {filteredPosts.map((post) => (
            <article key={post._id} className="public-card">
              <div className="public-card-image">
                <img src={post.coverUrl} alt={post.title} />
              </div>

              <div className="public-card-body">
                <div className="public-card-top">
                  <span className="public-chip">{post.type}</span>
                  <span className="public-chip">
                    {post.featured ? 'featured' : 'standard'}
                  </span>
                </div>

                <h3>{post.title}</h3>
                <p>{post.caption || 'Sin caption disponible.'}</p>

                {post.tags?.length ? (
                  <div className="public-tags">
                    {post.tags.map((tag) => (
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
  );
};

export default ScenePage;