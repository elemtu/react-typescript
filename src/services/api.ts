import type { Products } from '../model/product';

const api_url = 'https://dummyjson.com/products';

export const fetchProducts = async (): Promise<Products[]> => {
  try {
    const response = await fetch(api_url)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data: Products[] = await response.json();
    return data;
  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : 'there was an error...';
    console.log('errorMsg', errorMsg);
    return [];
  }
}


