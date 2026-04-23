import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdminRequest } from '../../features/auth/auth.service';
import { setAdminToken } from '../../features/auth/auth.storage';

const AdminLoginPage = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: 'admin@ojodeltrap.com',
    password: 'Admin12345',
  });
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setLoading(true);

    try {
      const response = await loginAdminRequest(formData);
      setAdminToken(response.data.token);
      navigate('/admin');
    } catch (error) {
      console.error('Admin login error:', error);
      setErrorMessage('No se pudo iniciar sesión. Revisa tus credenciales.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-page-wrap">
      <p className="eyebrow">Admin Auth</p>
      <h2 className="page-title">Admin Login</h2>
      <p className="page-copy">
        Inicia sesión para administrar videos, scene posts, fotos y productos.
      </p>

      <form className="admin-form-card" onSubmit={handleSubmit}>
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            value={formData.email}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, email: event.target.value }))
            }
            placeholder="admin@ojodeltrap.com"
          />
        </label>

        <label className="field">
          <span>Password</span>
          <input
            type="password"
            value={formData.password}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, password: event.target.value }))
            }
            placeholder="********"
          />
        </label>

        {errorMessage ? <p className="form-error">{errorMessage}</p> : null}

        <button className="primary-btn" type="submit" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar al admin'}
        </button>
      </form>
    </section>
  );
};

export default AdminLoginPage;