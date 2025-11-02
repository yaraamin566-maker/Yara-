export interface Product {
  id: number;
  name: string;
  nameEn: string;
  description: string;
  price: number;
  image: string;
  category: string;
  colors: string[];
  inStock: boolean;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor: string;
}
