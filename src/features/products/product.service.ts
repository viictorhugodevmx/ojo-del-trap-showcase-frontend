import { api } from '../../services/api';
import { getAdminToken } from '../auth/auth.storage';

export interface ProductItem {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  previewMockupUrl: string;
  category: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductPayload {
  name: string;
  slug: string;
  description: string;
  price: number;
  previewMockupUrl: string;
  category: string;
  isActive: boolean;
}

interface ProductsResponse {
  success: boolean;
  message: string;
  data: ProductItem[];
}

interface ProductResponse {
  success: boolean;
  message: string;
  data: ProductItem;
}

const buildAuthHeaders = () => {
  const token = getAdminToken();

  return {
    Authorization: `Bearer ${token}`,
  };
};

export const getAdminProductsRequest = async (): Promise<ProductsResponse> => {
  const response = await api.get<ProductsResponse>('/products', {
    headers: buildAuthHeaders(),
  });

  return response.data;
};

export const createProductRequest = async (
  payload: ProductPayload
): Promise<ProductResponse> => {
  const response = await api.post<ProductResponse>('/products', payload, {
    headers: buildAuthHeaders(),
  });

  return response.data;
};

export const updateProductRequest = async (
  productId: string,
  payload: Partial<ProductPayload>
): Promise<ProductResponse> => {
  const response = await api.patch<ProductResponse>(
    `/products/${productId}`,
    payload,
    {
      headers: buildAuthHeaders(),
    }
  );

  return response.data;
};