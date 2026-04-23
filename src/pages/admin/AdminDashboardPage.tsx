import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAdminMeRequest } from '../../features/auth/auth.service';
import {
  getAdminToken,
  isAdminAuthenticated,
  removeAdminToken,
} from '../../features/auth/auth.storage';

interface AdminProfile {
  _id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
}

const AdminDashboardPage = () => {
  const navigate = useNavigate();

  const [adminProfile, setAdminProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const loadAdminProfile = async () => {
      const token = getAdminToken();

      if (!token || !isAdminAuthenticated()) {
        setLoading(false);
        setErrorMessage('No hay sesión activa.');
        return;
      }

      try {
        const response = await getAdminMeRequest(token);
        setAdminProfile(response.data);
      } catch (error) {
        console.error('Get admin me error:', error);
        removeAdminToken();
        setErrorMessage('Tu sesión expiró o ya no es válida.');
      } finally {
        setLoading(false);
      }
    };

    loadAdminProfile();
  }, []);

  const handleLogout = () => {
    removeAdminToken();
    navigate('/admin/login');
  };

  return (
    <section className="admin-page-wrap">
      <div className="admin-page-head">
        <div>
          <p className="eyebrow">Admin Panel</p>
          <h2 className="page-title">Dashboard</h2>
        </div>

        <button className="secondary-btn" onClick={handleLogout}>
          Cerrar sesión
        </button>
      </div>

      {loading ? (
        <p className="page-copy">Cargando sesión...</p>
      ) : errorMessage ? (
        <div className="admin-info-card">
          <p className="page-copy">{errorMessage}</p>
        </div>
      ) : (
        <div className="admin-grid">
          <article className="admin-info-card">
            <h3>Sesión activa</h3>
            <p><strong>Nombre:</strong> {adminProfile?.name}</p>
            <p><strong>Email:</strong> {adminProfile?.email}</p>
            <p><strong>Rol:</strong> {adminProfile?.role}</p>
            <p><strong>Activo:</strong> {adminProfile?.isActive ? 'Sí' : 'No'}</p>
          </article>

          <article className="admin-info-card">
            <h3>Siguiente paso</h3>
            <p>
              Desde aquí después montaremos los managers reales de videos, scene posts,
              photos, products y contacts.
            </p>
          </article>
        </div>
      )}
    </section>
  );
};

export default AdminDashboardPage;