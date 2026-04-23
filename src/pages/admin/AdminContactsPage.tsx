import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import {
  getAdminContactsRequest,
  updateContactRequest,
  type ContactItem,
  type ContactLeadStatus,
} from '../../features/contacts/contact.service';

const AdminContactsPage = () => {
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [selectedContact, setSelectedContact] = useState<ContactItem | null>(null);
  const [status, setStatus] = useState<ContactLeadStatus>('new');
  const [notes, setNotes] = useState('');
  const [loadingList, setLoadingList] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const sortedContacts = useMemo(() => {
    return [...contacts].sort((a, b) => {
      const aTime = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const bTime = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      return bTime - aTime;
    });
  }, [contacts]);

  const loadContacts = async () => {
    setLoadingList(true);
    setErrorMessage('');

    try {
      const response = await getAdminContactsRequest();
      setContacts(response.data);
    } catch (error) {
      console.error('Load admin contacts error:', error);
      setErrorMessage('No se pudieron cargar los contactos del admin.');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  useEffect(() => {
    if (!successMessage) return;

    const timer = window.setTimeout(() => {
      setSuccessMessage('');
    }, 2500);

    return () => window.clearTimeout(timer);
  }, [successMessage]);

  const handleSelect = (contact: ContactItem) => {
    setSelectedContact(contact);
    setStatus(contact.status);
    setNotes(contact.notes || '');
    setErrorMessage('');
    setSuccessMessage('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedContact) return;

    setSaving(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      await updateContactRequest(selectedContact._id, {
        status,
        notes,
      });

      setSuccessMessage('Lead actualizado correctamente.');
      await loadContacts();

      const updatedSelected = contacts.find((item) => item._id === selectedContact._id);
      if (updatedSelected) {
        setSelectedContact({
          ...updatedSelected,
          status,
          notes,
        });
      }
    } catch (error) {
      console.error('Update contact error:', error);
      setErrorMessage('No se pudo actualizar el lead.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="admin-page-wrap admin-manager-page">
      <div className="admin-page-head">
        <div>
          <p className="eyebrow">Admin / Contacts</p>
          <h2 className="page-title">Contacts Manager</h2>
          <p className="page-copy">
            Revisa y actualiza los leads recibidos desde la web.
          </p>
        </div>
      </div>

      <div className="admin-manager-grid">
        <article className="admin-info-card">
          <h3>Listado de leads</h3>

          {loadingList ? (
            <p className="page-copy">Cargando leads...</p>
          ) : sortedContacts.length === 0 ? (
            <p className="page-copy">Todavía no hay leads registrados.</p>
          ) : (
            <div className="admin-list">
              {sortedContacts.map((contact) => (
                <button
                  key={contact._id}
                  className="admin-list-item"
                  onClick={() => handleSelect(contact)}
                >
                  <div>
                    <strong>{contact.name}</strong>
                    <p>{contact.email || contact.phone || 'Sin dato adicional'}</p>
                  </div>

                  <div className="admin-list-meta">
                    <span>Fuente: {contact.source}</span>
                    <span>Estado: {contact.status}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </article>

        <article className="admin-form-card">
          <h3>{selectedContact ? 'Editar lead' : 'Selecciona un lead'}</h3>

          {!selectedContact ? (
            <p className="page-copy">
              Haz click en un lead del listado para revisar su detalle y actualizarlo.
            </p>
          ) : (
            <form className="admin-form-stack" onSubmit={handleSubmit}>
              <div className="admin-info-card">
                <p><strong>Nombre:</strong> {selectedContact.name}</p>
                <p><strong>Email:</strong> {selectedContact.email || '—'}</p>
                <p><strong>Phone:</strong> {selectedContact.phone || '—'}</p>
                <p><strong>Source:</strong> {selectedContact.source}</p>
                <p><strong>Mensaje:</strong> {selectedContact.message}</p>
              </div>

              <label className="field">
                <span>Status</span>
                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(event.target.value as ContactLeadStatus)
                  }
                >
                  <option value="new">new</option>
                  <option value="reviewed">reviewed</option>
                  <option value="closed">closed</option>
                </select>
              </label>

              <label className="field">
                <span>Notes</span>
                <textarea
                  rows={5}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Notas internas sobre este lead..."
                />
              </label>

              {errorMessage ? <p className="form-error">{errorMessage}</p> : null}
              {successMessage ? <p className="form-success">{successMessage}</p> : null}

              <button className="primary-btn" type="submit" disabled={saving}>
                {saving ? 'Guardando...' : 'Actualizar lead'}
              </button>
            </form>
          )}
        </article>
      </div>
    </section>
  );
};

export default AdminContactsPage;