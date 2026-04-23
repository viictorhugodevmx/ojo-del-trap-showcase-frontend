import { api } from '../../services/api';
import { getAdminToken } from '../auth/auth.storage';

export interface PhotoItem {
  _id: string;
  title: string;
  slug: string;
  description: string;
  imageUrl: string;
  collection: string;
  tags: string[];
  isStoreEnabled: boolean;
  isFeatured: boolean;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface PhotoPayload {
  title: string;
  slug: string;
  description: string;
  imageUrl: string;
  collection: string;
  tags: string[];
  isStoreEnabled: boolean;
  isFeatured: boolean;
  isPublished: boolean;
}

interface PhotosResponse {
  success: boolean;
  message: string;
  data: PhotoItem[];
}

interface PhotoResponse {
  success: boolean;
  message: string;
  data: PhotoItem;
}

const buildAuthHeaders = () => {
  const token = getAdminToken();

  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getAdminPhotosRequest = async (): Promise<PhotosResponse> => {
  const response = await api.get<PhotosResponse>('/photos', {
    headers: buildAuthHeaders(),
  });

  return response.data;
};

export const createPhotoRequest = async (
  payload: PhotoPayload
): Promise<PhotoResponse> => {
  const response = await api.post<PhotoResponse>('/photos', payload, {
    headers: buildAuthHeaders(),
  });

  return response.data;
};

export const updatePhotoRequest = async (
  photoId: string,
  payload: Partial<PhotoPayload>
): Promise<PhotoResponse> => {
  const response = await api.patch<PhotoResponse>(`/photos/${photoId}`, payload, {
    headers: buildAuthHeaders(),
  });

  return response.data;
};