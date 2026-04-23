import { api } from '../../services/api';

export interface PublicVideoItem {
  _id: string;
  title: string;
  slug: string;
  description: string;
  thumbnailUrl: string;
  embedUrl: string;
  duration: string;
  tags: string[];
  category: string;
  order: number;
  isPublished: boolean;
}

interface PublicVideosResponse {
  success: boolean;
  message: string;
  data: PublicVideoItem[];
}

export const getPublicVideosRequest = async (): Promise<PublicVideosResponse> => {
  const response = await api.get<PublicVideosResponse>('/videos/public');
  return response.data;
};