import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// Helper to generate IDs for batch inserts
const genId = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

// Helper for dates
const addDays = (date: Date, days: number) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

const formatDate = (date: Date) => {
  return date.toISOString().split('T')[0].replace(/-/g, '');
};

async function main() {
  console.log('Cleaning up existing data...');
  // Delete in reverse order of dependencies
  await prisma.auditLog.deleteMany();
  await prisma.importJob.deleteMany();
  await prisma.alert.deleteMany();
  await prisma.recommendation.deleteMany();
  await prisma.externalSignal.deleteMany();
  await prisma.forecast.deleteMany();
  await prisma.expense.deleteMany();
  await prisma.cashFlow.deleteMany();
  
  await prisma.goodsReceiptItem.deleteMany();
  await prisma.goodsReceipt.deleteMany();
  await prisma.purchaseItem.deleteMany();
  await prisma.purchaseOrder.deleteMany();
  
  await prisma.supplierProduct.deleteMany();
  await prisma.supplier.deleteMany();
  
  await prisma.refund.deleteMany();
  await prisma.transactionItem.deleteMany();
  await prisma.transaction.deleteMany();
  
  await prisma.stockOpname.deleteMany();
  await prisma.inventoryMovement.deleteMany();
  await prisma.inventory.deleteMany();
  
  await prisma.productAlias.deleteMany();
  await prisma.product.deleteMany();
  await prisma.productCategory.deleteMany();
  
  await prisma.location.deleteMany();
  await prisma.user.deleteMany();
  await prisma.business.deleteMany();

  console.log('1. Creating Business, User, and Location...');
  const business = await prisma.business.create({
    data: {
      name: 'Toko Sinar Jaya',
      category: 'Toko Sembako',
      location: 'Jakarta',
      minCashReserve: 20000000,
      defaultLeadTime: 4,
    }
  });

  const hashedPassword = bcrypt.hashSync('password123', 10);
  await prisma.user.create({
    data: {
      email: 'owner@nexora.com',
      name: 'Owner Sinar Jaya',
      passwordHash: hashedPassword,
      role: 'Owner',
      businessId: business.id
    }
  });

  const location = await prisma.location.create({
    data: {
      name: 'Toko Utama',
      type: 'Store',
      address: 'Jl. Sudirman No. 45, Jakarta',
      businessId: business.id
    }
  });

  console.log('2. Creating Categories...');
  const categoriesData = [
    'Minuman', 'Makanan Ringan', 'Bahan Pokok', 'Perawatan', 'Alat Tulis', 'Rokok & Lainnya'
  ];
  
  const categoryMap = new Map();
  for (const catName of categoriesData) {
    const cat = await prisma.productCategory.create({
      data: { name: catName, businessId: business.id }
    });
    categoryMap.set(catName, cat.id);
  }

  console.log('3. Creating Products & Inventory...');
  const productsRaw = [
    // Minuman
    { sku: 'KA-250', name: 'Kopi Arabica 250g', cost: 80000, sell: 95000, cat: 'Minuman', stock: 15 }, // CRITICAL for demo
    { sku: 'KR-250', name: 'Kopi Robusta 250g', cost: 60000, sell: 75000, cat: 'Minuman', stock: 45 },
    { sku: 'TC-025', name: 'Teh Celup Sariwangi 25s', cost: 8000, sell: 12000, cat: 'Minuman', stock: 80 },
    { sku: 'SU-001', name: 'Susu Ultra Milk 1L', cost: 16000, sell: 19000, cat: 'Minuman', stock: 65 },
    { sku: 'AQ-600', name: 'Aqua 600ml', cost: 3000, sell: 4000, cat: 'Minuman', stock: 210 }, // OVERSTOCK
    { sku: 'PS-500', name: 'Pocari Sweat 500ml', cost: 7000, sell: 9000, cat: 'Minuman', stock: 40 },
    { sku: 'SP-150', name: 'Sprite 1.5L', cost: 14000, sell: 17000, cat: 'Minuman', stock: 30 },
    { sku: 'CC-150', name: 'Coca Cola 1.5L', cost: 14000, sell: 17000, cat: 'Minuman', stock: 35 },
    { sku: 'TBS-450', name: 'Teh Botol Sosro 450ml', cost: 4500, sell: 6000, cat: 'Minuman', stock: 85 },
    { sku: 'BB-189', name: 'Bear Brand 189ml', cost: 9500, sell: 12000, cat: 'Minuman', stock: 50 },
    { sku: 'KK-001', name: 'Kopi Kenangan Mantancino', cost: 8000, sell: 10000, cat: 'Minuman', stock: 30 },
    { sku: 'ABC-SK', name: 'ABC Susu Kopi', cost: 3500, sell: 5000, cat: 'Minuman', stock: 120 },
    
    // Makanan Ringan
    { sku: 'IM-001', name: 'Indomie Goreng', cost: 2800, sell: 3500, cat: 'Makanan Ringan', stock: 9 }, // LOW
    { sku: 'IM-002', name: 'Indomie Ayam Bawang', cost: 2700, sell: 3300, cat: 'Makanan Ringan', stock: 120 },
    { sku: 'CT-068', name: 'Chitato 68g', cost: 8000, sell: 11000, cat: 'Makanan Ringan', stock: 250 }, // OVERSTOCK warning
    { sku: 'TW-001', name: 'Tango Wafer', cost: 9000, sell: 12000, cat: 'Makanan Ringan', stock: 45 },
    { sku: 'QT-001', name: 'Qtela Singkong', cost: 14000, sell: 17000, cat: 'Makanan Ringan', stock: 35 },
    { sku: 'TN-001', name: 'Taro Net', cost: 4500, sell: 6000, cat: 'Makanan Ringan', stock: 60 },
    { sku: 'BB-001', name: 'Beng Beng', cost: 2000, sell: 3000, cat: 'Makanan Ringan', stock: 150 },
    { sku: 'SQ-001', name: 'SilverQueen 62g', cost: 14000, sell: 18000, cat: 'Makanan Ringan', stock: 20 },
    { sku: 'OR-001', name: 'Oreo', cost: 7500, sell: 10000, cat: 'Makanan Ringan', stock: 55 },
    { sku: 'BQ-001', name: 'Biskuat', cost: 6000, sell: 8000, cat: 'Makanan Ringan', stock: 40 },
    { sku: 'KG-001', name: 'Kacang Garuda 200g', cost: 12000, sell: 15000, cat: 'Makanan Ringan', stock: 25 },
    { sku: 'CC-002', name: 'Choki Choki', cost: 1000, sell: 1500, cat: 'Makanan Ringan', stock: 100 },

    // Bahan Pokok
    { sku: 'GP-001', name: 'Gula Pasir 1kg', cost: 14000, sell: 17000, cat: 'Bahan Pokok', stock: 45 },
    { sku: 'MG-002', name: 'Minyak Goreng Bimoli 2L', cost: 32000, sell: 38000, cat: 'Bahan Pokok', stock: 25 },
    { sku: 'BP-005', name: 'Beras Premium 5kg', cost: 65000, sell: 75000, cat: 'Bahan Pokok', stock: 30 },
    { sku: 'TA-001', name: 'Telur Ayam 1kg', cost: 26000, sell: 30000, cat: 'Bahan Pokok', stock: 15 },
    { sku: 'TT-001', name: 'Tepung Terigu Segitiga Biru 1kg', cost: 11000, sell: 14000, cat: 'Bahan Pokok', stock: 40 },
    { sku: 'GD-001', name: 'Garam Dolphin', cost: 3000, sell: 5000, cat: 'Bahan Pokok', stock: 60 },
    { sku: 'KB-520', name: 'Kecap Bango 520ml', cost: 22000, sell: 26000, cat: 'Bahan Pokok', stock: 20 },
    { sku: 'SA-001', name: 'Saus Sambal ABC 340ml', cost: 14000, sell: 17000, cat: 'Bahan Pokok', stock: 35 },
    { sku: 'BL-200', name: 'Blue Band 200g', cost: 8500, sell: 11000, cat: 'Bahan Pokok', stock: 25 },
    { sku: 'SK-200', name: 'Santan Kara 200ml', cost: 9000, sell: 12000, cat: 'Bahan Pokok', stock: 50 },
    { sku: 'MA-001', name: 'Masako Ayam 100g', cost: 4500, sell: 6000, cat: 'Bahan Pokok', stock: 80 },

    // Perawatan
    { sku: 'SL-001', name: 'Sabun Lifebuoy', cost: 4000, sell: 6000, cat: 'Perawatan', stock: 85 },
    { sku: 'SS-001', name: 'Shampo Sunsilk Sachet', cost: 1000, sell: 1500, cat: 'Perawatan', stock: 300 },
    { sku: 'PP-190', name: 'Pepsodent 190g', cost: 16000, sell: 19000, cat: 'Perawatan', stock: 40 },
    { sku: 'RM-001', name: 'Rexona Men', cost: 18000, sell: 22000, cat: 'Perawatan', stock: 25 },
    { sku: 'NL-001', name: 'Nivea Body Lotion', cost: 24000, sell: 30000, cat: 'Perawatan', stock: 15 },
    { sku: 'RA-700', name: 'Rinso Anti Noda 700g', cost: 22000, sell: 27000, cat: 'Perawatan', stock: 30 },
    { sku: 'SL-755', name: 'Sunlight 755ml', cost: 16000, sell: 20000, cat: 'Perawatan', stock: 45 },
    { sku: 'SK-001', name: 'SoKlin Lantai 780ml', cost: 12000, sell: 15000, cat: 'Perawatan', stock: 40 },
    { sku: 'BA-001', name: 'Baygon Aerosol 600ml', cost: 35000, sell: 42000, cat: 'Perawatan', stock: 20 },
    { sku: 'TP-250', name: 'Tisu Paseo 250s', cost: 18000, sell: 22000, cat: 'Perawatan', stock: 60 },

    // Alat Tulis
    { sku: 'PL-001', name: 'Pulpen Pilot', cost: 3000, sell: 5000, cat: 'Alat Tulis', stock: 120 },
    { sku: 'PJ-001', name: 'Pensil 2B Joyko', cost: 2000, sell: 4000, cat: 'Alat Tulis', stock: 150 },
    { sku: 'BS-001', name: 'Buku Tulis Sinar Dunia 58lbr', cost: 3500, sell: 5000, cat: 'Alat Tulis', stock: 200 },
    { sku: 'PK-001', name: 'Penghapus Kenko', cost: 1000, sell: 2000, cat: 'Alat Tulis', stock: 80 },
    { sku: 'TX-001', name: 'Tipe X Joyko', cost: 4000, sell: 6000, cat: 'Alat Tulis', stock: 45 },

    // Rokok & Lainnya
    { sku: 'RSM-01', name: 'Rokok Sampoerna Mild', cost: 25000, sell: 28000, cat: 'Rokok & Lainnya', stock: 80 },
    { sku: 'RGG-01', name: 'Rokok Gudang Garam Filter', cost: 21000, sell: 24000, cat: 'Rokok & Lainnya', stock: 65 },
    { sku: 'RDS-01', name: 'Rokok Djarum Super', cost: 22000, sell: 25000, cat: 'Rokok & Lainnya', stock: 70 },
    { sku: 'KT-001', name: 'Korek Api Tokai', cost: 2000, sell: 4000, cat: 'Rokok & Lainnya', stock: 110 }
  ];

  const dbProducts = [];
  const productMap = new Map(); // name -> product id

  for (const p of productsRaw) {
    const product = await prisma.product.create({
      data: {
        sku: p.sku,
        name: p.name,
        costPrice: p.cost,
        sellPrice: p.sell,
        categoryId: categoryMap.get(p.cat),
        businessId: business.id,
        inventory: {
          create: {
            locationId: location.id,
            onHand: p.stock,
            incoming: p.sku === 'IM-001' ? 100 : 0, // Some incoming for low stock
          }
        }
      },
      include: { inventory: true }
    });
    dbProducts.push(product);
    productMap.set(p.name, product);
  }

  console.log('4. Creating Suppliers & Links...');
  const suppliers = [
    { name: 'PT Indofood Sukses Makmur', leadTime: 3, terms: 'COD', cats: ['Makanan Ringan', 'Bahan Pokok'] },
    { name: 'CV Kopi Nusantara', leadTime: 5, terms: 'NET30', cats: ['Minuman'] },
    { name: 'UD Berkah Jaya', leadTime: 2, terms: 'COD', cats: ['Perawatan', 'Alat Tulis', 'Rokok & Lainnya'] },
  ];

  const dbSuppliers = [];
  for (const sup of suppliers) {
    const supplier = await prisma.supplier.create({
      data: {
        name: sup.name,
        paymentTerms: sup.terms,
        defaultLeadTime: sup.leadTime,
        reliability: 85 + Math.random() * 10,
        businessId: business.id
      }
    });
    dbSuppliers.push(supplier);

    // Link products to supplier
    const supProductsToLink = dbProducts.filter(p => {
      const pCatName = categoriesData.find(c => categoryMap.get(c) === p.categoryId);
      return sup.cats.includes(pCatName || '');
    });

    for (const sp of supProductsToLink) {
      await prisma.supplierProduct.create({
        data: {
          supplierId: supplier.id,
          productId: sp.id,
          price: sp.costPrice * 0.95, // Supplier price slightly lower
          moq: 10
        }
      });
    }
  }

  console.log('5. Generating 6 Months of Deterministic Transactions...');
  const now = new Date();
  const startDate = addDays(now, -180);
  
  const transactions = [];
  const transactionItems = [];
  const cashflows = [];
  
  let txCounter = 1;

  for (let i = 0; i <= 180; i++) {
    const currentDate = addDays(startDate, i);
    const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
    
    // 15-25 transactions per day (slightly more on weekends)
    const txCount = isWeekend ? 20 + Math.floor(Math.random() * 8) : 15 + Math.floor(Math.random() * 5);
    
    for (let j = 0; j < txCount; j++) {
      // Deterministic time of day (8 AM to 10 PM)
      const txTime = new Date(currentDate);
      txTime.setHours(8 + Math.floor(Math.random() * 14), Math.floor(Math.random() * 60));
      
      const isMorning = txTime.getHours() >= 8 && txTime.getHours() < 11;
      
      const txId = genId();
      let subtotal = 0;
      
      // 1 to 5 items per transaction
      const itemCount = 1 + Math.floor(Math.random() * 4);
      const items: any[] = [];
      
      for (let k = 0; k < itemCount; k++) {
        // Deterministic product selection
        let selectedProduct: any;
        const rand = Math.random();
        
        if (isMorning && rand < 0.4) {
          // Morning: 40% chance of coffee/drinks
          selectedProduct = dbProducts.find(p => p.categoryId === categoryMap.get('Minuman'));
        } else if (isWeekend && rand < 0.5) {
          // Weekend: 50% chance of snacks
          selectedProduct = dbProducts.find(p => p.categoryId === categoryMap.get('Makanan Ringan'));
        } else if (rand < 0.7) {
          // 20-30% staples
          selectedProduct = dbProducts.find(p => p.categoryId === categoryMap.get('Bahan Pokok'));
        } else {
          // Random
          selectedProduct = dbProducts[Math.floor(Math.random() * dbProducts.length)];
        }
        
        // Ensure no duplicates in same tx
        if (!selectedProduct || items.some(item => item.productId === selectedProduct.id)) {
          selectedProduct = dbProducts[Math.floor(Math.random() * dbProducts.length)];
        }
        
        const qty = selectedProduct.categoryId === categoryMap.get('Makanan Ringan') 
          ? 1 + Math.floor(Math.random() * 4) // snacks 1-4
          : (selectedProduct.name.includes('Beras') ? 1 : 1 + Math.floor(Math.random() * 2)); // others 1-2, rice 1
          
        const itemSubtotal = qty * selectedProduct.sellPrice;
        subtotal += itemSubtotal;
        
        items.push({
          id: genId(),
          transactionId: txId,
          productId: selectedProduct.id,
          quantity: qty,
          unitPrice: selectedProduct.sellPrice,
          subtotal: itemSubtotal,
          createdAt: txTime
        });
      }
      
      const pMethodRand = Math.random();
      const paymentMethod = pMethodRand < 0.6 ? 'Cash' : (pMethodRand < 0.85 ? 'QRIS' : 'Transfer');
      
      const txNo = `TRX-${formatDate(currentDate)}-${txCounter.toString().padStart(3, '0')}`;
      txCounter++;
      
      transactions.push({
        id: txId,
        transactionNo: txNo,
        date: txTime,
        subtotal: subtotal,
        discount: 0,
        tax: 0,
        total: subtotal,
        paymentMethod: paymentMethod,
        paymentAmount: paymentMethod === 'Cash' ? subtotal + (1000 - (subtotal % 1000 || 1000)) : subtotal,
        changeAmount: paymentMethod === 'Cash' ? (1000 - (subtotal % 1000 || 1000)) : 0,
        status: 'Completed',
        businessId: business.id,
        createdAt: txTime,
        updatedAt: txTime
      });
      
      transactionItems.push(...items);
      
      cashflows.push({
        id: genId(),
        type: 'IN',
        category: 'Sales',
        amount: subtotal,
        date: txTime,
        description: `Sales ${txNo}`,
        reference: txId,
        businessId: business.id,
        createdAt: txTime
      });
    }
  }

  console.log(`Inserting ${transactions.length} transactions and ${transactionItems.length} items...`);
  
  // Batch insert in chunks to avoid SQLite limits
  const chunkSize = 1000;
  for (let i = 0; i < transactions.length; i += chunkSize) {
    await prisma.transaction.createMany({ data: transactions.slice(i, i + chunkSize) });
  }
  
  for (let i = 0; i < transactionItems.length; i += chunkSize) {
    await prisma.transactionItem.createMany({ data: transactionItems.slice(i, i + chunkSize) });
  }

  for (let i = 0; i < cashflows.length; i += chunkSize) {
    await prisma.cashFlow.createMany({ data: cashflows.slice(i, i + chunkSize) });
  }

  console.log('6. Creating Expenses and CashFlow OUT...');
  const expenses = [];
  const outCashFlows = [];
  
  for (let i = 0; i <= 6; i++) {
    const monthDate = new Date();
    monthDate.setMonth(now.getMonth() - i);
    
    // Rent (1st of month)
    const rentDate = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
    if (rentDate >= startDate && rentDate <= now) {
      outCashFlows.push({
        id: genId(), type: 'OUT', category: 'Rent', amount: 5000000,
        date: rentDate, description: 'Monthly Rent', businessId: business.id
      });
    }
    
    // Utilities (5th of month)
    const utilitiesDate = new Date(monthDate.getFullYear(), monthDate.getMonth(), 5);
    if (utilitiesDate >= startDate && utilitiesDate <= now) {
      outCashFlows.push({
        id: genId(), type: 'OUT', category: 'Utilities', amount: 1500000,
        date: utilitiesDate, description: 'Electricity & Water', businessId: business.id
      });
    }
    
    // Salary (25th of month)
    const salaryDate = new Date(monthDate.getFullYear(), monthDate.getMonth(), 25);
    if (salaryDate >= startDate && salaryDate <= now) {
      outCashFlows.push({
        id: genId(), type: 'OUT', category: 'Salary', amount: 8000000,
        date: salaryDate, description: 'Employee Salaries', businessId: business.id
      });
    }
  }

  await prisma.cashFlow.createMany({ data: outCashFlows });

  console.log('7. Creating Purchase Orders...');
  for (let i = 0; i < 8; i++) {
    const sup = dbSuppliers[i % dbSuppliers.length];
    const poDate = addDays(now, -60 + (i * 7)); // Spread POs over last 2 months
    const isReceived = poDate < addDays(now, -10);
    const isDraft = i === 7;
    
    const poStatus = isDraft ? 'Draft' : (isReceived ? 'Received' : 'Sent');
    
    const po = await prisma.purchaseOrder.create({
      data: {
        poNumber: `PO-${formatDate(poDate)}-00${i+1}`,
        supplierId: sup.id,
        status: poStatus,
        totalAmount: 1500000 + (Math.random() * 2000000),
        expectedArrival: addDays(poDate, sup.defaultLeadTime),
        businessId: business.id,
        createdAt: poDate,
        updatedAt: poDate
      }
    });

    if (poStatus === 'Received') {
      await prisma.goodsReceipt.create({
        data: {
          purchaseOrderId: po.id,
          receivedDate: addDays(poDate, sup.defaultLeadTime),
          createdAt: addDays(poDate, sup.defaultLeadTime)
        }
      });
      
      await prisma.cashFlow.create({
        data: {
          type: 'OUT',
          category: 'Purchasing',
          amount: po.totalAmount,
          date: addDays(poDate, sup.defaultLeadTime), // Assumes paid on receipt for COD
          description: `Payment for ${po.poNumber}`,
          reference: po.id,
          businessId: business.id
        }
      });
    }
  }

  console.log('8. Creating External Signals, Alerts & Recommendations...');
  
  await prisma.externalSignal.createMany({
    data: [
      { businessId: business.id, type: 'holiday', title: 'Hari Raya Idul Fitri', date: new Date(), endDate: addDays(now, 2), impactEstimate: 20, status: 'Active', category: 'Bahan Pokok' },
      { businessId: business.id, type: 'event', title: 'Festival Kuliner Jakarta', date: addDays(now, 14), endDate: addDays(now, 16), impactEstimate: 35, status: 'Active', category: 'Minuman' },
      { businessId: business.id, type: 'weather', title: 'Musim Hujan', date: addDays(now, -10), endDate: addDays(now, 60), impactEstimate: -10, status: 'Active' },
    ]
  });

  const kopiArabica = productMap.get('Kopi Arabica 250g');
  const indomie = productMap.get('Indomie Goreng');
  const pocari = productMap.get('Pocari Sweat 500ml');
  const chitato = productMap.get('Chitato 68g');

  await prisma.forecast.createMany({
    data: [
      { businessId: business.id, productId: kopiArabica.id, type: 'demand', date: now, horizon: 7, predictedValue: 42, confidence: 'High', method: 'AI_PROPHET' },
      { businessId: business.id, productId: indomie.id, type: 'demand', date: now, horizon: 7, predictedValue: 85, confidence: 'High', method: 'AI_PROPHET' },
      { businessId: business.id, type: 'cashflow', date: now, horizon: 30, predictedValue: 18000000, confidence: 'Medium', method: 'AI_PROPHET' },
    ]
  });

  await prisma.recommendation.createMany({
    data: [
      {
        businessId: business.id,
        productId: kopiArabica.id,
        type: 'restock',
        priority: 'P0',
        title: 'Critical Stockout Risk: Kopi Arabica 250g',
        description: 'Stock is at 15 units, estimated to run out in 2.7 days based on recent high demand.',
        reasoning: 'Morning demand for coffee has spiked by 25%. Current stock of 15 units will not cover the expected weekend sales.',
        action: 'Create Purchase Order',
        quantity: 50,
        estimatedCost: 50 * kopiArabica.costPrice, // 4M
        cashImpact: -(50 * kopiArabica.costPrice),
        projectedCash: 16000000,
        confidence: 'High',
        status: 'Pending'
      },
      {
        businessId: business.id,
        type: 'cashflow_warning',
        priority: 'P0',
        title: 'Supplier Payment Due Tomorrow',
        description: 'Payment of Rp3.500.000 for CV Kopi Nusantara is due tomorrow.',
        reasoning: 'You have a NET30 payment term approaching deadline.',
        action: 'Review Cashflow',
        confidence: 'High',
        status: 'Pending'
      },
      {
        businessId: business.id,
        productId: indomie.id,
        type: 'restock',
        priority: 'P1',
        title: 'Restock Alert: Indomie Goreng',
        description: 'Stock approaching reorder point.',
        reasoning: 'Stock at 9 units. Average daily demand is 12 units.',
        action: 'Add to next PO',
        quantity: 200,
        confidence: 'Medium',
        status: 'Pending'
      },
      {
        businessId: business.id,
        productId: pocari.id,
        type: 'price_alert',
        priority: 'P2',
        title: 'Demand Declining: Pocari Sweat',
        description: 'Sales down 15% over the last two weeks.',
        reasoning: 'Likely due to Musim Hujan weather pattern.',
        action: 'Hold Restock',
        confidence: 'Medium',
        status: 'Pending'
      },
      {
        businessId: business.id,
        productId: chitato.id,
        type: 'overstock',
        priority: 'P2',
        title: 'Overstock Warning: Chitato',
        description: 'Current stock of 250 units exceeds 30-day demand forecast.',
        reasoning: 'Capital is tied up in slow-moving inventory.',
        action: 'Run Promotion',
        confidence: 'High',
        status: 'Pending'
      }
    ]
  });

  await prisma.alert.createMany({
    data: [
      { businessId: business.id, type: 'stockout_risk', severity: 'Critical', title: 'Stockout Imminent', message: 'Kopi Arabica 250g will stock out in < 3 days.' },
      { businessId: business.id, type: 'cashflow_risk', severity: 'High', title: 'Cash Reserve Warning', message: 'Projected cashflow falls below Rp20.000.000 reserve next week.' },
      { businessId: business.id, type: 'unusual_sales', severity: 'Medium', title: 'Sales Spike', message: 'Snack category sales up 40% this weekend.' },
      { businessId: business.id, type: 'payment_due', severity: 'High', title: 'Payment Reminder', message: 'Invoice #INV-902 due tomorrow (CV Kopi Nusantara).' },
      { businessId: business.id, type: 'forecast_deviation', severity: 'Medium', title: 'Forecast Update', message: 'Upcoming Festival Kuliner Jakarta increased beverage forecasts by 35%.' },
    ]
  });

  console.log('Seeding completed successfully! 🚀');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
