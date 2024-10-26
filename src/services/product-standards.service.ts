import {
  DecreaseQuantityProduct,
  DocumentDecreaseQuantityProductResponse,
  OptionsDocumentResponse,
  ResponseDataDocument,
} from '../models';
import { queryString } from '../utils';
import { axiosInstanceAuth } from './axios-instance-auth';
import { config } from 'dotenv';

config();

const BASE_URL = `${process.env.MART_API_POS_INVENTORY}/api/pos/v2/product-standards`;

export async function decreaseProductsQuantityService(
  decrease_products: DecreaseQuantityProduct[],
  options?: OptionsDocumentResponse,
): Promise<ResponseDataDocument<DocumentDecreaseQuantityProductResponse>> {
  const query = queryString([
    { name: 'select', value: options?.select?.join(',') || undefined },
    { name: 'lang', value: options?.language || 'en' },
    { name: 'response_type', value: options?.response_type || undefined },
  ]);

  try {
    const res = await axiosInstanceAuth.put(
      `/decrease_product_quantity${query}`,
      { decrease_products: decrease_products },
      { baseURL: BASE_URL, withCredentials: true },
    );
    return res.data;
  } catch (error: any) {
    return error.response.data;
  }
}
