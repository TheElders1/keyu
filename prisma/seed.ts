import { PrismaClient, Category, Gender } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const products = [
  {
    slug: "oversized-vintage-tee",
    name: "Oversized Vintage Tee",
    description:
      "A heavyweight cotton tee cut generously oversized and finished with a vintage wash for a lived-in look from day one. Drops easily over joggers or jeans for an effortless streetwear fit that only gets better with washing.",
    material: "100% heavyweight cotton (240gsm)",
    sizeGuide: "Runs true to size. Size up for an extra baggy fit.",
    price: 32000,
    discountPrice: 28000,
    gender: Gender.UNISEX,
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
      "A heavyweight fleece hoodie built for cold Harmattan mornings, with dropped shoulders, a boxy fit, and a soft brushed interior that keeps its warmth wash after wash. The kind of hoodie you reach for first, whether you're layering up or wearing it alone.",
    material: "80% cotton, 20% polyester fleece",
    sizeGuide: "Oversized fit. True to size for a relaxed look.",
    price: 45000,
    discountPrice: null,
    gender: Gender.UNISEX,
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
      "Utility-inspired cargo trousers cut from durable cotton twill, with multiple pockets built for actually carrying things and an adjustable waist for a fit that holds all day. Straight through the leg, easy to dress up or down.",
    material: "Cotton twill",
    sizeGuide: "True to size. Check waist measurement in size guide.",
    price: 38000,
    discountPrice: 33000,
    gender: Gender.MEN,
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
    description:
      "Slim-fit stretch denim that moves with you and holds its shape through a full day on your feet. A wardrobe staple that goes from the office to the weekend without missing a step.",
    material: "98% cotton, 2% elastane",
    sizeGuide: "Slim through the hip and thigh. Size up for a relaxed fit.",
    price: 30000,
    discountPrice: null,
    gender: Gender.MEN,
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
    description:
      "A bold varsity bomber with ribbed cuffs and hem for a snug, structured fit over any outfit. Statement outerwear that layers cleanly over a hoodie or tee without adding bulk.",
    material: "Polyester shell, cotton-blend lining",
    sizeGuide: "True to size.",
    price: 65000,
    discountPrice: 55000,
    gender: Gender.MEN,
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
    description:
      "Everyday canvas sneakers with a cushioned footbed built for hours on your feet, from commute to campus. A clean, low-top silhouette that pairs with practically everything in your closet.",
    material: "Canvas upper, rubber sole",
    sizeGuide: "Order your usual shoe size.",
    price: 27000,
    discountPrice: null,
    gender: Gender.UNISEX,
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
    description:
      "A compact crossbody in vegan leather, with an adjustable strap and zip pockets sized for your phone, cards, and keys. Structured enough to hold its shape, light enough to forget you're wearing it.",
    material: "Vegan leather",
    sizeGuide: "One size.",
    price: 22000,
    discountPrice: 18000,
    gender: Gender.WOMEN,
    category: Category.ACCESSORIES,
    sizes: ["One Size"],
    colors: ["Black", "Brown"],
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1200",
    ],
    stock: 15,
    isBestSeller: true,
  },
  {
    slug: "high-waist-straight-jeans",
    name: "High-Waist Straight Jeans",
    description:
      "A high-waist, straight-leg cut in rigid denim that holds its shape and pairs equally well with a fitted top or an oversized layer. Built to be the one pair you reach for on repeat.",
    material: "99% cotton, 1% elastane",
    sizeGuide: "True to size through the waist. Straight through the hip and leg.",
    price: 34000,
    discountPrice: null,
    gender: Gender.WOMEN,
    category: Category.JEANS,
    sizes: ["28", "30", "32", "34"],
    colors: ["Light Blue", "Black"],
    images: [
      "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=1200",
    ],
    stock: 22,
    isNewArrival: true,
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

  // Demo login for client review — pre-verified so no email step is needed.
  // Remove or change this account before opening the site to real customers.
  const testPassword = await bcrypt.hash("Test1234!", 10);
  await prisma.user.upsert({
    where: { email: "test@test.com" },
    update: {},
    create: {
      firstName: "Test",
      lastName: "Customer",
      email: "test@test.com",
      phone: "+2348011111111",
      password: testPassword,
      role: "CUSTOMER",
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

  console.log("Seed complete.");
  console.log("Admin login: admin@tumblerstores.ng / Admin123!");
  console.log("Demo customer login: test@test.com / Test1234!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
