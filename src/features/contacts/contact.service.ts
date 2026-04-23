import { api } from '../../services/api';
import { getAdminToken } from '../auth/auth.storage';

export type ContactLeadStatus = 'new' | 'reviewed' | 'closed';

export interface ContactItem {
  _id: string;
  name: string;
  email?: string;
  phone?: string;
  message: string;
  source: string;
  status: ContactLeadStatus;
  notes: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactUpdatePayload {
  status: ContactLeadStatus;
  notes: string;
}

interface ContactsResponse {
  success: boolean;
  message: string;
  data: ContactItem[];
}

interface ContactResponse {
  success: boolean;
  message: string;
  data: ContactItem;
}

const buildAuthHeaders = () => {
  const token = getAdminToken();

  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getAdminContactsRequest = async (): Promise<ContactsResponse> => {
  const response = await api.get<ContactsResponse>('/contacts', {
    headers: buildAuthHeaders(),
  });

  return response.data;
};

export const updateContactRequest = async (
  contactId: string,
  payload: ContactUpdatePayload
): Promise<ContactResponse> => {
  const response = await api.patch<ContactResponse>(
    `/contacts/${contactId}`,
    payload,
    {
      headers: buildAuthHeaders(),
    }
  );

  return response.data;
};