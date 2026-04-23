import { NavLink, Outlet } from 'react-router-dom';

const AdminLayout = () => {
  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <h2 className="admin-logo">OJO ADMIN</h2>

        <nav className="admin-nav">
          <NavLink to="/admin">Dashboard</NavLink>
          <NavLink to="/admin/videos">Videos</NavLink>
          <NavLink to="/admin/scene-posts">Scene Posts</NavLink>
          <NavLink to="/admin/photos">Photos</NavLink>
          <NavLink to="/admin/products">Products</NavLink>
          <NavLink to="/admin/contacts">Contacts</NavLink>
          <NavLink to="/admin/login">Login</NavLink>
        </nav>
      </aside>

      <section className="admin-content">
        <Outlet />
      </section>
    </div>
  );
};

export default AdminLayout;