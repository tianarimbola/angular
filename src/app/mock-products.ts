export interface Product {
  product_id: number;
  product_name: string;
  product_price: number;
  product_date: string; // ISO
  product_quantity: number;
  type_name?: string;
  size_name?: string;
  admin_name?: string;
  url_image?: string;
}

export const MOCK_PRODUCTS: Product[] = [
  {
    product_id: 1,
    product_name: 'Veste en cuir noir',
    product_price: 129900,
    product_date: new Date('2025-01-01T10:00:00Z').toISOString(),
    product_quantity: 5,
    type_name: 'Veste',
    size_name: 'M',
    admin_name: 'Andraina',
    url_image: 'https://picsum.photos/seed/leather/420/320'
  },
  {
    product_id: 2,
    product_name: 'Robe d’été fleurie',
    product_price: 79900,
    product_date: new Date('2025-02-02T10:00:00Z').toISOString(),
    product_quantity: 12,
    type_name: 'Robe',
    size_name: 'S',
    admin_name: 'Andraina',
    url_image: 'https://picsum.photos/seed/dress/420/320'
  },
  {
    product_id: 3,
    product_name: 'Jean slim bleu',
    product_price: 65900,
    product_date: new Date('2025-01-20T10:00:00Z').toISOString(),
    product_quantity: 20,
    type_name: 'Jean',
    size_name: 'L',
    admin_name: 'Andraina',
    url_image: 'https://picsum.photos/seed/jeans/420/320'
  },
  {
    product_id: 4,
    product_name: 'T-shirt basique blanc',
    product_price: 19900,
    product_date: new Date('2025-03-11T10:00:00Z').toISOString(),
    product_quantity: 50,
    type_name: 'T-shirt',
    size_name: 'M',
    admin_name: 'Andraina',
    url_image: 'https://picsum.photos/seed/tshirt/420/320'
  },
  {
    product_id: 5,
    product_name: 'Manteau camel élégant',
    product_price: 179900,
    product_date: new Date('2025-02-18T10:00:00Z').toISOString(),
    product_quantity: 3,
    type_name: 'Manteau',
    size_name: 'L',
    admin_name: 'Andraina',
    url_image: 'https://picsum.photos/seed/coat/420/320'
  },
  {
    product_id: 6,
    product_name: 'Chaussures en daim',
    product_price: 99000,
    product_date: new Date('2025-04-01T10:00:00Z').toISOString(),
    product_quantity: 10,
    type_name: 'Chaussures',
    size_name: '42',
    admin_name: 'Andraina',
    url_image: 'https://picsum.photos/seed/shoes/420/320'
  },
  {
    product_id: 7,
    product_name: 'Sac à main cuir',
    product_price: 89900,
    product_date: new Date('2025-03-14T10:00:00Z').toISOString(),
    product_quantity: 7,
    type_name: 'Accessoire',
    size_name: '',
    admin_name: 'Andraina',
    url_image: 'https://picsum.photos/seed/bag/420/320'
  },
  {
    product_id: 8,
    product_name: 'Pull laine col roulé',
    product_price: 55900,
    product_date: new Date('2025-01-28T10:00:00Z').toISOString(),
    product_quantity: 15,
    type_name: 'Pull',
    size_name: 'XL',
    admin_name: 'Andraina',
    url_image: 'https://picsum.photos/seed/sweater/420/320'
  },
  {
    product_id: 9,
    product_name: 'Short en jean',
    product_price: 34900,
    product_date: new Date('2025-05-02T10:00:00Z').toISOString(),
    product_quantity: 30,
    type_name: 'Short',
    size_name: 'M',
    admin_name: 'Andraina',
    url_image: 'https://picsum.photos/seed/shorts/420/320'
  },
  {
    product_id: 10,
    product_name: 'Casquette street style',
    product_price: 12900,
    product_date: new Date('2025-04-22T10:00:00Z').toISOString(),
    product_quantity: 100,
    type_name: 'Accessoire',
    size_name: '',
    admin_name: 'Andraina',
    url_image: 'https://picsum.photos/seed/cap/420/320'
  }
];