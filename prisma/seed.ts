import { PrismaClient, Category } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const products = [
  {
    slug: "oversized-vintage-tee",
    name: "Oversized Vintage Tee",
    description:
      "A relaxed, oversized fit tee with a vintage wash. Pairs well with joggers or jeans for an easy streetwear look.",
    material: "100% heavyweight cotton (240gsm)",
    sizeGuide: "Runs true to size. Size up for an extra baggy fit.",
    price: 32000,
    discountPrice: 28000,
    category: Category.TSHIRTS,
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["Black", "Sand"],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200",
      "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=1200",
    ],
    stock: 40,
    isFeatured: true,
    isBestSeller: true,
  },
  {
    slug: "essential-pullover-hoodie",
    name: "Essential Pullover Hoodie",
    description:
      "Heavyweight fleece hoodie with a boxy fit, dropped shoulders and a soft brushed interior.",
    material: "80% cotton, 20% polyester fleece",
    sizeGuide: "Oversized fit. True to size for a relaxed look.",
    price: 45000,
    discountPrice: null,
    category: Category.HOODIES,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Grey", "Black", "Navy"],
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1200",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1200",
    ],
    stock: 25,
    isFeatured: true,
    isNewArrival: true,
  },
  {
    slug: "straight-fit-cargo-trousers",
    name: "Straight Fit Cargo Trousers",
    description:
      "Utility-inspired cargo trousers with multiple pockets and an adjustable waist.",
    material: "Cotton twill",
    sizeGuide: "True to size. Check waist measurement in size guide.",
    price: 38000,
    discountPrice: 33000,
    category: Category.TROUSERS,
    sizes: ["30", "32", "34", "36"],
    colors: ["Khaki", "Black"],
    images: [
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200",
    ],
    stock: 18,
    isNewArrival: true,
  },
  {
    slug: "classic-slim-jeans",
    name: "Classic Slim Jeans",
    description: "Stretch denim slim jeans that hold their shape all day.",
    material: "98% cotton, 2% elastane",
    sizeGuide: "Slim through the hip and thigh. Size up for a relaxed fit.",
    price: 30000,
    discountPrice: null,
    category: Category.JEANS,
    sizes: ["30", "32", "34", "36", "38"],
    colors: ["Dark Blue", "Black"],
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200",
    ],
    stock: 32,
    isBestSeller: true,
  },
  {
    slug: "varsity-bomber-jacket",
    name: "Varsity Bomber Jacket",
    description: "Bold varsity bomber jacket with ribbed cuffs and hem.",
    material: "Polyester shell, cotton-blend lining",
    sizeGuide: "True to size.",
    price: 65000,
    discountPrice: 55000,
    category: Category.JACKETS,
    sizes: ["M", "L", "XL"],
    colors: ["Black/Red"],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1200",
    ],
    stock: 12,
    isFeatured: true,
  },
  {
    slug: "canvas-low-top-sneakers",
    name: "Canvas Low-Top Sneakers",
    description: "Everyday canvas sneakers with a cushioned footbed.",
    material: "Canvas upper, rubber sole",
    sizeGuide: "Order your usual shoe size.",
    price: 27000,
    discountPrice: null,
    category: Category.SHOES,
    sizes: ["40", "41", "42", "43", "44"],
    colors: ["White", "Black"],
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1200",
    ],
    stock: 20,
    isNewArrival: true,
  },
  {
    slug: "logo-strap-crossbody-bag",
    name: "Logo Strap Crossbody Bag",
    description: "Compact crossbody bag with adjustable strap and zip pockets.",
    material: "Vegan leather",
    sizeGuide: "One size.",
    price: 22000,
    discountPrice: 18000,
    category: Category.ACCESSORIES,
    sizes: ["One Size"],
    colors: ["Black", "Brown"],
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200",
    ],
    stock: 15,
    isBestSeller: true,
  },
];

const testimonials = [
  {
    customerName: "Amaka O.",
    message:
      "Delivery was fast and the hoodie quality is way better than I expected for the price!",
    rating: 5,
  },
  {
    customerName: "Chidi E.",
    message: "My go-to store for streetwear now. Sizes run true and packaging is neat.",
    rating: 5,
  },
  {
    customerName: "Fatima B.",
    message: "Got free shipping on my first order and the tee is now my favourite.",
    rating: 4,
  },
];

const shippingRates = [
  { state: "Lagos", fee: 1500 },
  { state: "Abuja (FCT)", fee: 2500 },
  { state: "Ogun", fee: 2000 },
  { state: "Rivers", fee: 3000 },
  { state: "Oyo", fee: 2500 },
  { state: "Kano", fee: 3500 },
  { state: "Enugu", fee: 3000 },
  { state: "Kaduna", fee: 3500 },
  { state: "Delta", fee: 3000 },
  { state: "Edo", fee: 2800 },
];

async function main() {
  const adminPassword = await bcrypt.hash("Admin123!", 10);
  await prisma.user.upsert({
    where: { email: "admin@tumblerstores.ng" },
    update: {},
    create: {
      firstName: "Tumbler",
      lastName: "Admin",
      email: "admin@tumblerstores.ng",
      phone: "+2348000000000",
      password: adminPassword,
      role: "ADMIN",
      emailVerified: true,
    },
  });

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }

  for (const t of testimonials) {
    const existing = await prisma.testimonial.findFirst({
      where: { customerName: t.customerName, message: t.message },
    });
    if (!existing) {
      await prisma.testimonial.create({ data: t });
    }
  }

  for (const rate of shippingRates) {
    await prisma.shippingRate.upsert({
      where: { state: rate.state },
      update: { fee: rate.fee },
      create: rate,
    });
  }

  await prisma.settings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      freeShippingEnabled: true,
      freeShippingMinOrder: null,
      defaultShippingFee: 3000,
    },
  });

  console.log("Seed complete. Admin login: admin@tumblerstores.ng / Admin123!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
