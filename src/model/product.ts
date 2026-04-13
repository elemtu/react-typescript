export interface Products {
  limit: string;
  skip: string;
  products: Details[];
  total: number;
}

export interface UseProductsResult {
  details: Details[];
  isLoading: boolean;
  error: string | null;
  total: number;
  uniqueCategories: string[];
  findById: (id?: string | number) => Details | undefined; 
  findByTitle: (title: string) => Details | undefined;
  filterByCategory: (category?: string | null) => Details[];
}

export interface Details {
  availabilityStatus: string;
  brand: string;
  category: string;
  description: string;
  dimensions: [];
  discountPercentage: number;
  id: number;
  images: [];
  minimumOrderQuantity: number;
  price: number;
  rating: number;
  returnPolicy: string;
  reviews: [];
  shippingInformation: string;
  sku: string;
  stock: number;
  tags: [];
  thumbnail: string;
  title: string;
  warrantyInformation: string;
  weight: number;
}
