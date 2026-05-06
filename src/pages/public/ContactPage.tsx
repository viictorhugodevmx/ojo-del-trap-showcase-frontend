import { useState } from 'react';
import type { FormEvent } from 'react';
import { createPublicContactRequest } from '../../features/contacts/contact.public.service';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

const ContactPage = () => {
  const [formData, setFormData] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      await createPublicContactRequest({
        ...formData,
        source: 'website-contact-form',
      });

      setSuccessMessage('Tu mensaje fue enviado correctamente.');
      setFormData(initialForm);
    } catch (error) {
      console.error('Create public contact error:', error);
      setErrorMessage('No se pudo enviar tu mensaje. Inténtalo de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="public-page-wrap public-contact-wrap">
      <p className="eyebrow">Contacto</p>
      <h2 className="page-title">Hablemos de tu proyecto</h2>
      <p className="page-copy">
        Manda tu mensaje y quedará registrado en el sistema para seguimiento desde el admin.
      </p>

      <form className="public-contact-form" onSubmit={handleSubmit}>
        <div className="public-form-grid">
          <label className="field">
            <span>Nombre</span>
            <input
              type="text"
              value={formData.name}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, name: event.target.value }))
              }
              placeholder="Tu nombre"
            />
          </label>

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              value={formData.email}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, email: event.target.value }))
              }
              placeholder="tu@email.com"
            />
          </label>
        </div>

        <label className="field">
          <span>Teléfono</span>
          <input
            type="text"
            value={formData.phone}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, phone: event.target.value }))
            }
            placeholder="443..."
          />
        </label>

        <label className="field">
          <span>Mensaje</span>
          <textarea
            rows={6}
            value={formData.message}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, message: event.target.value }))
            }
            placeholder="Cuéntame sobre tu proyecto, idea o necesidad visual..."
          />
        </label>

        {errorMessage ? <p className="form-error">{errorMessage}</p> : null}
        {successMessage ? <p className="form-success">{successMessage}</p> : null}

        <button className="primary-btn" type="submit" disabled={loading}>
          {loading ? 'Enviando...' : 'Enviar mensaje'}
        </button>
      </form>
    </section>
  );
};

export default ContactPage;