import { NavLink, Outlet } from 'react-router-dom';

const PublicLayout = () => {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container nav-bar">
          <NavLink to="/" className="logo-link">
            <h1 className="logo">OJO DEL TRAP</h1>
          </NavLink>

          <nav className="nav-links">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/videos">Videos</NavLink>
            <NavLink to="/scene">En Escena</NavLink>
            <NavLink to="/store">Store</NavLink>
            <NavLink to="/contact">Contacto</NavLink>
          </nav>
        </div>
      </header>

      <main className="container page-content">
        <Outlet />
      </main>
    </div>
  );
};

export default PublicLayout;