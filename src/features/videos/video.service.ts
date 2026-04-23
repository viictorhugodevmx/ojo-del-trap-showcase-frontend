import { api } from '../../services/api';
import { getAdminToken } from '../auth/auth.storage';

export interface VideoItem {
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
  createdAt?: string;
  updatedAt?: string;
}

export interface VideoPayload {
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

interface VideosResponse {
  success: boolean;
  message: string;
  data: VideoItem[];
}

interface VideoResponse {
  success: boolean;
  message: string;
  data: VideoItem;
}

const buildAuthHeaders = () => {
  const token = getAdminToken();

  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getAdminVideosRequest = async (): Promise<VideosResponse> => {
  const response = await api.get<VideosResponse>('/videos', {
    headers: buildAuthHeaders(),
  });

  return response.data;
};

export const createVideoRequest = async (
  payload: VideoPayload
): Promise<VideoResponse> => {
  const response = await api.post<VideoResponse>('/videos', payload, {
    headers: buildAuthHeaders(),
  });

  return response.data;
};

export const updateVideoRequest = async (
  videoId: string,
  payload: Partial<VideoPayload>
): Promise<VideoResponse> => {
  const response = await api.patch<VideoResponse>(`/videos/${videoId}`, payload, {
    headers: buildAuthHeaders(),
  });

  return response.data;
};