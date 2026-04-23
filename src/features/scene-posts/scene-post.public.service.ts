import { api } from '../../services/api';

export type PublicScenePostType = 'photo' | 'video' | 'bts';

export interface PublicScenePostItem {
  _id: string;
  title: string;
  slug: string;
  caption: string;
  type: PublicScenePostType;
  coverUrl: string;
  mediaUrls: string[];
  eventDate?: string;
  publishedAt?: string;
  tags: string[];
  featured: boolean;
  isPublished: boolean;
}

interface PublicScenePostsResponse {
  success: boolean;
  message: string;
  data: PublicScenePostItem[];
}

export const getPublicScenePostsRequest = async (): Promise<PublicScenePostsResponse> => {
  const response = await api.get<PublicScenePostsResponse>('/scene-posts/public');
  return response.data;
};