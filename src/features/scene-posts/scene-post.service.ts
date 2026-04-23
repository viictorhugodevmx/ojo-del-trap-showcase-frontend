import { api } from '../../services/api';
import { getAdminToken } from '../auth/auth.storage';

export type ScenePostType = 'photo' | 'video' | 'bts';

export interface ScenePostItem {
  _id: string;
  title: string;
  slug: string;
  caption: string;
  type: ScenePostType;
  coverUrl: string;
  mediaUrls: string[];
  eventDate?: string;
  publishedAt?: string;
  tags: string[];
  featured: boolean;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ScenePostPayload {
  title: string;
  slug: string;
  caption: string;
  type: ScenePostType;
  coverUrl: string;
  mediaUrls: string[];
  eventDate: string;
  publishedAt: string;
  tags: string[];
  featured: boolean;
  isPublished: boolean;
}

interface ScenePostsResponse {
  success: boolean;
  message: string;
  data: ScenePostItem[];
}

interface ScenePostResponse {
  success: boolean;
  message: string;
  data: ScenePostItem;
}

const buildAuthHeaders = () => {
  const token = getAdminToken();

  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getAdminScenePostsRequest = async (): Promise<ScenePostsResponse> => {
  const response = await api.get<ScenePostsResponse>('/scene-posts', {
    headers: buildAuthHeaders(),
  });

  return response.data;
};

export const createScenePostRequest = async (
  payload: ScenePostPayload
): Promise<ScenePostResponse> => {
  const response = await api.post<ScenePostResponse>('/scene-posts', payload, {
    headers: buildAuthHeaders(),
  });

  return response.data;
};

export const updateScenePostRequest = async (
  postId: string,
  payload: Partial<ScenePostPayload>
): Promise<ScenePostResponse> => {
  const response = await api.patch<ScenePostResponse>(
    `/scene-posts/${postId}`,
    payload,
    {
      headers: buildAuthHeaders(),
    }
  );

  return response.data;
};