export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  category: string
  sizes: Array<string>
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Classic Cotton Tee',
    image: '/placeholder.png',
    description:
      'A soft, breathable cotton t-shirt cut for everyday wear. Pre-shrunk fabric holds its shape wash after wash, with a relaxed fit that layers easily under a jacket or on its own.',
    shortDescription: '100% organic cotton, relaxed fit, everyday essential.',
    price: 28,
    category: 'Tops',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 2,
    name: 'Heavyweight Hoodie',
    image: '/placeholder.png',
    description:
      'Stay warm without the bulk. This heavyweight fleece hoodie features a brushed interior, ribbed cuffs, and a kangaroo pocket built for cool mornings and late nights.',
    shortDescription: 'Brushed fleece interior, kangaroo pocket, true to size.',
    price: 64,
    category: 'Outerwear',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 3,
    name: 'Tapered Denim Jeans',
    image: '/placeholder.png',
    description:
      'A modern tapered fit built from rigid selvedge denim that softens with wear. Reinforced stitching at the stress points means these jeans are made to last.',
    shortDescription: 'Tapered fit, rigid selvedge denim, reinforced seams.',
    price: 89,
    category: 'Bottoms',
    sizes: ['28', '30', '32', '34', '36'],
  },
  {
    id: 4,
    name: 'Merino Wool Sweater',
    image: '/placeholder.png',
    description:
      'Fine-gauge merino wool knit into a crew-neck sweater that regulates temperature naturally. Lightweight enough for layering, warm enough to wear alone.',
    shortDescription: 'Fine-gauge merino wool, crew neck, naturally breathable.',
    price: 95,
    category: 'Tops',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 5,
    name: 'All-Weather Field Jacket',
    image: '/placeholder.png',
    description:
      'A water-resistant field jacket with a durable canvas shell and quilted lining. Multiple utility pockets keep essentials close on the move.',
    shortDescription: 'Water-resistant canvas shell, quilted lining, utility pockets.',
    price: 148,
    category: 'Outerwear',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 6,
    name: 'Relaxed Chino Shorts',
    image: '/placeholder.png',
    description:
      'Lightweight cotton twill shorts with a relaxed fit and a clean, tailored finish. A warm-weather staple that pairs with everything from tees to button-downs.',
    shortDescription: 'Cotton twill, relaxed fit, tailored finish.',
    price: 45,
    category: 'Bottoms',
    sizes: ['28', '30', '32', '34', '36'],
  },
  {
    id: 7,
    name: 'Everyday Crew Socks (3-Pack)',
    image: '/placeholder.png',
    description:
      'Combed cotton crew socks with reinforced heels and toes for durability. Sold as a set of three in a versatile neutral colorway.',
    shortDescription: 'Combed cotton, reinforced heel and toe, set of 3.',
    price: 18,
    category: 'Accessories',
    sizes: ['One Size'],
  },
  {
    id: 8,
    name: 'Structured Wool Cap',
    image: '/placeholder.png',
    description:
      'A structured six-panel cap made from brushed wool with a soft-touch finish. An adjustable strap ensures a comfortable, secure fit.',
    shortDescription: 'Brushed wool, six-panel structure, adjustable strap.',
    price: 32,
    category: 'Accessories',
    sizes: ['One Size'],
  },
]

export default products
