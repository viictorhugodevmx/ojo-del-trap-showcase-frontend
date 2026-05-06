import { useEffect, useMemo, useState } from 'react';
import {
  getPublicVideosRequest,
  type PublicVideoItem,
} from '../../features/videos/video.public.service';
import VideoModal from '../../components/common/VideoModal';

const VideosPage = () => {
  const [videos, setVideos] = useState<PublicVideoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedVideo, setSelectedVideo] = useState<PublicVideoItem | null>(null);

  const sortedVideos = useMemo(() => {
    return [...videos].sort((a, b) => a.order - b.order);
  }, [videos]);

  useEffect(() => {
    const loadVideos = async () => {
      setLoading(true);
      setErrorMessage('');

      try {
        const response = await getPublicVideosRequest();
        setVideos(response.data);
      } catch (error) {
        console.error('Load public videos error:', error);
        setErrorMessage('No se pudieron cargar los videos públicos.');
      } finally {
        setLoading(false);
      }
    };

    loadVideos();
  }, []);

  return (
    <section className="public-page-wrap">
      <p className="eyebrow">Director Mode</p>
      <h2 className="page-title">Videos</h2>
      <p className="page-copy">
        Visuales publicados desde el backend real del showcase.
      </p>

      {loading ? (
        <p className="page-copy">Cargando videos...</p>
      ) : errorMessage ? (
        <p className="form-error">{errorMessage}</p>
      ) : sortedVideos.length === 0 ? (
        <p className="page-copy">Todavía no hay videos publicados.</p>
      ) : (
        <div className="public-card-grid">
          {sortedVideos.map((video) => (
            <article key={video._id} className="public-card">
              <div className="public-card-image">
                <img src={video.thumbnailUrl} alt={video.title} />
              </div>

              <div className="public-card-body">
                <div className="public-card-top">
                  <span className="public-chip">{video.category}</span>
                  <span className="public-chip">{video.duration || '—'}</span>
                </div>

                <h3>{video.title}</h3>
                <p>{video.description || 'Sin descripción disponible.'}</p>

                {video.tags?.length ? (
                  <div className="public-tags">
                    {video.tags.map((tag) => (
                      <span key={tag} className="public-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}

                <button
                  className="secondary-btn"
                  type="button"
                  onClick={() => setSelectedVideo(video)}
                >
                  Ver visual
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <VideoModal
        isOpen={Boolean(selectedVideo)}
        title={selectedVideo?.title || ''}
        description={selectedVideo?.description || ''}
        embedUrl={selectedVideo?.embedUrl || ''}
        onClose={() => setSelectedVideo(null)}
      />
    </section>
  );
};

export default VideosPage;