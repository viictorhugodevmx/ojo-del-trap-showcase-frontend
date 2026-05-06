import { NavLink, Outlet } from 'react-router-dom';
import './PublicLayout.css';

const PublicLayout = () => {
  return (
    <div className="public-layout">
      <header className="public-header">
        <div className="container public-header__inner">
          <NavLink to="/" className="public-header__logo">
            OJO DEL TRAP
          </NavLink>

          <nav className="public-header__nav">
            <a href="/#hero">Home</a>
            <a href="/#director">Director</a>
            <a href="/#escena">En Escena</a>
            <a href="/#store">Store</a>
            <a href="/#contacto">Contacto</a>
          </nav>

          <div className="public-header__links">
            <NavLink to="/videos" className="secondary-btn">Videos</NavLink>
            <NavLink to="/scene" className="secondary-btn">Scene</NavLink>
            <NavLink to="/store" className="secondary-btn">Store</NavLink>
          </div>
        </div>
      </header>

      <main className="container public-layout__content">
        <Outlet />
      </main>
    </div>
  );
};

export default PublicLayout;