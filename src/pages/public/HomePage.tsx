import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <section className="public-home-wrap">
      <div className="public-hero-card">
        <p className="eyebrow">Raw Luxury / Creative Showcase</p>
        <h2 className="page-title">OJO DEL TRAP</h2>
        <p className="page-copy public-hero-copy">
          Dirección creativa, conciertos, visuales y archivo vivo conectados ya a una base funcional real.
        </p>

        <div className="public-hero-actions">
          <Link className="primary-btn" to="/videos">
            Ver videos
          </Link>
          <Link className="secondary-btn" to="/scene">
            Explorar En Escena
          </Link>
          <Link className="secondary-btn" to="/store">
            Ver store
          </Link>
          <Link className="secondary-btn" to="/contact">
            Contactar
          </Link>
        </div>
      </div>

      <div className="public-card-grid public-home-grid">
        <article className="public-card">
          <div className="public-card-body">
            <div className="public-card-top">
              <span className="public-chip">Director Mode</span>
            </div>
            <h3>Videos</h3>
            <p>Visuales publicados desde backend real, listos para evolucionar a experiencia premium.</p>
            <Link className="secondary-btn" to="/videos">
              Ir a videos
            </Link>
          </div>
        </article>

        <article className="public-card">
          <div className="public-card-body">
            <div className="public-card-top">
              <span className="public-chip">En Escena</span>
            </div>
            <h3>Scene</h3>
            <p>Fotos, videos y BTS conectados a scene posts reales desde la API.</p>
            <Link className="secondary-btn" to="/scene">
              Ir a scene
            </Link>
          </div>
        </article>

        <article className="public-card">
          <div className="public-card-body">
            <div className="public-card-top">
              <span className="public-chip">Print Store</span>
            </div>
            <h3>Store</h3>
            <p>Fotos habilitadas y catálogo base de productos activos consumidos desde backend.</p>
            <Link className="secondary-btn" to="/store">
              Ir a store
            </Link>
          </div>
        </article>

        <article className="public-card">
          <div className="public-card-body">
            <div className="public-card-top">
              <span className="public-chip">Contacto</span>
            </div>
            <h3>Lead Capture</h3>
            <p>Formulario público conectado a contactos reales visibles después en admin.</p>
            <Link className="secondary-btn" to="/contact">
              Ir a contacto
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
};

export default HomePage;