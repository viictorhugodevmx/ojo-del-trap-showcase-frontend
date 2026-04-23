import { api } from '../../services/api';

export interface PublicProductItem {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  previewMockupUrl: string;
  category: string;
  isActive: boolean;
}

interface PublicProductsResponse {
  success: boolean;
  message: string;
  data: PublicProductItem[];
}

export const getPublicProductsRequest = async (): Promise<PublicProductsResponse> => {
  const response = await api.get<PublicProductsResponse>('/products/public');
  return response.data;
};