import { api } from '../../services/api';

export interface PublicContactPayload {
  name: string;
  email?: string;
  phone?: string;
  message: string;
  source?: string;
}

interface PublicContactResponse {
  success: boolean;
  message: string;
  data: {
    _id: string;
    name: string;
    email?: string;
    phone?: string;
    message: string;
    source: string;
    status: string;
    notes: string;
    createdAt?: string;
    updatedAt?: string;
  };
}

export const createPublicContactRequest = async (
  payload: PublicContactPayload
): Promise<PublicContactResponse> => {
  const response = await api.post<PublicContactResponse>('/contacts', payload);
  return response.data;
};