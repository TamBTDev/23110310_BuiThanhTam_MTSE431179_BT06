const { sequelize } = require('./src/config/database');
const Category = require('./src/models/category');
const Product = require('./src/models/product');
const ProductImage = require('./src/models/productImage');
require('dotenv').config();

const seedData = async () => {
  try {
    // Connect to database
    await sequelize.authenticate();
    console.log('✓ Connected to database');

    // Sync models
    await sequelize.sync({ force: true });
    console.log('✓ Models synced');

    // Create categories
    const categories = await Category.bulkCreate([
      {
        name: 'Điện thoại',
        description: 'Các sản phẩm điện thoại di động',
        slug: 'dien-thoai'
      },
      {
        name: 'Laptop',
        description: 'Máy tính xách tay hiệu suất cao',
        slug: 'laptop'
      },
      {
        name: 'Tablet',
        description: 'Máy tính bảng tiện lợi',
        slug: 'tablet'
      },
      {
        name: 'Phụ kiện',
        description: 'Phụ kiện công nghệ đa dạng',
        slug: 'phu-kien'
      }
    ]);
    console.log('✓ Created 4 categories');

    // Create products
    const products = await Product.bulkCreate([
      {
        name: 'iPhone 15 Pro Max',
        description: 'Điện thoại cao cấp với màn hình OLED 6.7 inch, chip A17 Pro, camera 48MP',
        price: 29990000,
        originalPrice: 34990000,
        discount: 14,
        stock: 50,
        sold: 150,
        viewCount: 620,
        rating: 4.8,
        image: 'https://via.placeholder.com/300x300?text=iPhone+15+Pro+Max',
        slug: 'iphone-15-pro-max',
        categoryId: categories[0].id,
        isPromoted: true,
        isNew: true
      },
      {
        name: 'Samsung Galaxy S24 Ultra',
        description: 'Flagship Samsung với AI tích hợp, camera 200MP, pin 5000mAh',
        price: 26990000,
        originalPrice: 29990000,
        discount: 10,
        stock: 45,
        sold: 200,
        viewCount: 710,
        rating: 4.7,
        image: 'https://via.placeholder.com/300x300?text=Galaxy+S24+Ultra',
        slug: 'samsung-galaxy-s24-ultra',
        categoryId: categories[0].id,
        isPromoted: true,
        isNew: true
      },
      {
        name: 'MacBook Pro 14" M3',
        description: 'Laptop chuyên nghiệp với chip M3, 8GB RAM, 512GB SSD',
        price: 34990000,
        originalPrice: 39990000,
        discount: 12,
        stock: 20,
        sold: 85,
        viewCount: 290,
        rating: 4.9,
        image: 'https://via.placeholder.com/300x300?text=MacBook+Pro+M3',
        slug: 'macbook-pro-14-m3',
        categoryId: categories[1].id,
        isPromoted: true,
        isNew: false
      },
      {
        name: 'Dell XPS 15',
        description: 'Laptop mạnh mẽ với Intel i7, RTX 4060, màn hình OLED 4K',
        price: 32990000,
        originalPrice: 36990000,
        discount: 11,
        stock: 25,
        sold: 120,
        viewCount: 360,
        rating: 4.6,
        image: 'https://via.placeholder.com/300x300?text=Dell+XPS+15',
        slug: 'dell-xps-15',
        categoryId: categories[1].id,
        isPromoted: false,
        isNew: true
      },
      {
        name: 'iPad Pro 12.9"',
        description: 'Tablet cao cấp với chip M2, màn hình ProMotion 120Hz',
        price: 18990000,
        originalPrice: 20990000,
        discount: 9,
        stock: 40,
        sold: 110,
        viewCount: 410,
        rating: 4.7,
        image: 'https://via.placeholder.com/300x300?text=iPad+Pro+12',
        slug: 'ipad-pro-12-9',
        categoryId: categories[2].id,
        isPromoted: true,
        isNew: false
      },
      {
        name: 'Samsung Galaxy Tab S9 Ultra',
        description: 'Tablet Samsung cao cấp với màn hình 14.6 inch AMOLED',
        price: 17990000,
        originalPrice: 19990000,
        discount: 10,
        stock: 35,
        sold: 95,
        viewCount: 260,
        rating: 4.5,
        image: 'https://via.placeholder.com/300x300?text=Tab+S9+Ultra',
        slug: 'samsung-galaxy-tab-s9-ultra',
        categoryId: categories[2].id,
        isPromoted: false,
        isNew: false
      },
      {
        name: 'AirPods Pro 2',
        description: 'Tai nghe không dây với chống ồn chủ động, chip H2',
        price: 5990000,
        originalPrice: 6990000,
        discount: 14,
        stock: 100,
        sold: 350,
        viewCount: 860,
        rating: 4.8,
        image: 'https://via.placeholder.com/300x300?text=AirPods+Pro+2',
        slug: 'airpods-pro-2',
        categoryId: categories[3].id,
        isPromoted: true,
        isNew: false
      },
      {
        name: 'Sony WH-1000XM5',
        description: 'Tai nghe chống ồn hàng đầu với âm thanh Hi-Res',
        price: 7990000,
        originalPrice: 8990000,
        discount: 11,
        stock: 60,
        sold: 180,
        viewCount: 540,
        rating: 4.9,
        image: 'https://via.placeholder.com/300x300?text=Sony+WH+1000XM5',
        slug: 'sony-wh-1000xm5',
        categoryId: categories[3].id,
        isPromoted: true,
        isNew: true
      },
      {
        name: 'OnePlus 12',
        description: 'Điện thoại flagship OnePlus với Snapdragon 8 Gen 3',
        price: 16990000,
        originalPrice: 18990000,
        discount: 11,
        stock: 55,
        sold: 175,
        viewCount: 330,
        rating: 4.6,
        image: 'https://via.placeholder.com/300x300?text=OnePlus+12',
        slug: 'oneplus-12',
        categoryId: categories[0].id,
        isPromoted: false,
        isNew: true
      },
      {
        name: 'Xiaomi 14 Ultra',
        description: 'Smartphone Xiaomi cao cấp với camera chuyên nghiệp',
        price: 14990000,
        originalPrice: 16990000,
        discount: 12,
        stock: 48,
        sold: 142,
        viewCount: 280,
        rating: 4.5,
        image: 'https://via.placeholder.com/300x300?text=Xiaomi+14+Ultra',
        slug: 'xiaomi-14-ultra',
        categoryId: categories[0].id,
        isPromoted: false,
        isNew: false
      },
      {
        name: 'ASUS ROG Ally',
        description: 'Laptop gaming di động với GPU RTX 4050',
        price: 24990000,
        originalPrice: 27990000,
        discount: 11,
        stock: 15,
        sold: 50,
        viewCount: 210,
        rating: 4.4,
        image: 'https://via.placeholder.com/300x300?text=ASUS+ROG+Ally',
        slug: 'asus-rog-ally',
        categoryId: categories[1].id,
        isPromoted: false,
        isNew: true
      },
      {
        name: 'Google Pixel 8 Pro',
        description: 'Flagship Google với AI Magic Eraser, camera 50MP',
        price: 19990000,
        originalPrice: 22990000,
        discount: 13,
        stock: 42,
        sold: 128,
        viewCount: 470,
        rating: 4.7,
        image: 'https://via.placeholder.com/300x300?text=Google+Pixel+8+Pro',
        slug: 'google-pixel-8-pro',
        categoryId: categories[0].id,
        isPromoted: true,
        isNew: true
      }
    ]);
    console.log('✓ Created 12 products');

    // Add product images
    for (let i = 0; i < products.length; i++) {
      await ProductImage.bulkCreate([
        {
          productId: products[i].id,
          image: `https://via.placeholder.com/300x300?text=${products[i].name}+1`,
          order: 1
        },
        {
          productId: products[i].id,
          image: `https://via.placeholder.com/300x300?text=${products[i].name}+2`,
          order: 2
        },
        {
          productId: products[i].id,
          image: `https://via.placeholder.com/300x300?text=${products[i].name}+3`,
          order: 3
        }
      ]);
    }
    console.log('✓ Added product images');

    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
