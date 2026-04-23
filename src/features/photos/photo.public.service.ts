import { api } from '../../services/api';

export interface PublicStorePhotoItem {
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
}

interface PublicStorePhotosResponse {
  success: boolean;
  message: string;
  data: PublicStorePhotoItem[];
}

export const getStorePhotosRequest = async (): Promise<PublicStorePhotosResponse> => {
  const response = await api.get<PublicStorePhotosResponse>('/photos/store');
  return response.data;
};