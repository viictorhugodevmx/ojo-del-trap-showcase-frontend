import './VideoModal.css';

interface VideoModalProps {
  isOpen: boolean;
  title: string;
  description?: string;
  embedUrl?: string;
  onClose: () => void;
}

const VideoModal = ({
  isOpen,
  title,
  description,
  embedUrl,
  onClose,
}: VideoModalProps) => {
  if (!isOpen) return null;

  return (
    <div className="video-modal" onClick={onClose}>
      <div
        className="video-modal__card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="video-modal__head">
          <div>
            <p className="eyebrow">Director Mode</p>
            <h3 className="video-modal__title">{title}</h3>
            {description ? (
              <p className="video-modal__description">{description}</p>
            ) : null}
          </div>

          <button className="video-modal__close" onClick={onClose} type="button">
            ✕
          </button>
        </div>

        <div className="video-modal__body">
          {embedUrl ? (
            <div className="video-modal__frame-wrap">
              <iframe
                className="video-modal__frame"
                src={embedUrl}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ) : (
            <div className="video-modal__empty">
              No hay video disponible para este visual.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoModal;