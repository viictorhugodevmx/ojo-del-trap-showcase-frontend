import { api } from '../../services/api';

interface LoginAdminPayload {
  email: string;
  password: string;
}

interface LoginAdminResponse {
  success: boolean;
  message: string;
  data: {
    token: string;
    admin: {
      _id: string;
      name: string;
      email: string;
      role: string;
      isActive: boolean;
    };
  };
}

interface MeResponse {
  success: boolean;
  message: string;
  data: {
    _id: string;
    name: string;
    email: string;
    role: string;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
  };
}

export const loginAdminRequest = async (
  payload: LoginAdminPayload
): Promise<LoginAdminResponse> => {
  const response = await api.post<LoginAdminResponse>('/auth/login', payload);
  return response.data;
};

export const getAdminMeRequest = async (token: string): Promise<MeResponse> => {
  const response = await api.get<MeResponse>('/auth/me', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};