export interface ProductContext {
  id: string;
  name: string;
  category?: string;
  unitCost: number;
}

export interface InventoryContext {
  currentStock: number;
  safetyStock: number;
  reorderPoint: number;
}

export interface ForecastContext {
  avgDailyDemand: number;
  leadTimeDays: number;
}

export interface SupplierContext {
  id: string;
  name: string;
  minimumOrderQuantity: number;
  orderCost: number;
  holdingCost: number;
}

export interface CashflowContext {
  projectedCash: number;
}

export interface PurchaseRecommendation {
  productId: string;
  productName: string;
  what: string;
  why: string;
  impact: string;
  action: string;
  confidence: 'High' | 'Medium' | 'Low';
  quantity: number;
  cost: number;
  cashImpact: string;
  urgency: 'P0' | 'P1' | 'P2' | 'P3';
}

export interface ScenarioResult {
  projectedStockAfterLeadTime: number;
  cashAfterPurchase: number;
  stockoutRisk: string;
  coverageDays: number;
}

/**
 * Generates a purchase recommendation based on inventory, forecast, and cashflow parameters.
 */
export function generatePurchaseRecommendation(params: {
  product: ProductContext;
  inventory: InventoryContext;
  forecast: ForecastContext;
  supplier: SupplierContext;
  cashflow: CashflowContext;
  minCashReserve: number;
  externalSignals?: any;
}): PurchaseRecommendation {
  const { product, inventory, forecast, supplier, cashflow, minCashReserve } = params;
  
  const leadTimeDemand = forecast.avgDailyDemand * forecast.leadTimeDays;
  const projectedStockLevel = inventory.currentStock - leadTimeDemand;
  
  let recommendedQty = 0;
  let urgency: 'P0' | 'P1' | 'P2' | 'P3' = 'P3';
  let why = '';
  let impact = '';
  let action = 'No action needed.';
  let confidence: 'High' | 'Medium' | 'Low' = 'Medium';
  
  if (inventory.currentStock <= inventory.reorderPoint) {
    // Need to order
    // Using a simplified EOQ or safety stock refill approach
    // Target stock = ROP + Safety Stock + (Daily Demand * Order Cycle)
    // Simplified target: leadTimeDemand + safetyStock * 2
    const targetStock = inventory.reorderPoint + inventory.safetyStock * 2;
    recommendedQty = Math.max(supplier.minimumOrderQuantity, targetStock - inventory.currentStock);
    recommendedQty = Math.ceil(recommendedQty);
    
    if (inventory.currentStock <= inventory.safetyStock) {
      urgency = 'P0';
      why = `Stok saat ini (${inventory.currentStock}) berada di bawah Safety Stock (${inventory.safetyStock}).`;
      impact = 'Risiko tinggi kehabisan stok yang mengakibatkan hilangnya penjualan.';
      action = 'Segera lakukan pemesanan.';
      confidence = 'High';
    } else {
      urgency = 'P1';
      why = `Stok telah mencapai Reorder Point (${inventory.reorderPoint}).`;
      impact = 'Pemenuhan stok tepat waktu untuk menghindari kekurangan selama lead time.';
      action = 'Lakukan pemesanan sesuai rekomendasi kuantitas.';
      confidence = 'High';
    }
  } else {
    urgency = 'P3';
    why = 'Stok masih di atas Reorder Point.';
    impact = 'Stok mencukupi untuk memenuhi permintaan terprediksi.';
    recommendedQty = 0;
  }

  let totalCost = recommendedQty * product.unitCost;
  let finalQty = recommendedQty;

  // Cashflow adjustment
  if (totalCost > 0) {
    const availableBudget = cashflow.projectedCash - minCashReserve;
    if (availableBudget < totalCost) {
      if (availableBudget > 0) {
        // Partial purchase
        const partial = calculatePartialPurchase(recommendedQty, product.unitCost, availableBudget);
        finalQty = Math.max(supplier.minimumOrderQuantity, partial.quantity);
        totalCost = finalQty * product.unitCost;
        if (totalCost > availableBudget) {
           // Can't even afford MOQ safely
           urgency = 'P0';
           action = 'Arus kas tidak cukup untuk memenuhi minimum pemesanan. Cari alternatif pendanaan atau kurangi pengeluaran.';
           why += ' Namun, kas terproyeksi di bawah batas aman untuk pemesanan.';
        } else {
           action = `Beli sebagian stok karena batasan kas. Target awal ${recommendedQty}, disesuaikan menjadi ${finalQty}.`;
           why += ' Penyesuaian karena batasan arus kas.';
        }
      } else {
        finalQty = 0;
        totalCost = 0;
        urgency = 'P0';
        action = 'Tunda pemesanan. Arus kas terproyeksi tidak mencukupi batas aman.';
        why += ' Tidak ada anggaran tersedia saat ini.';
      }
    }
  }

  return {
    productId: product.id,
    productName: product.name,
    what: `Beli ${finalQty} unit ${product.name}`,
    why,
    impact,
    action,
    confidence,
    quantity: finalQty,
    cost: totalCost,
    cashImpact: `Arus kas akan berkurang sebesar Rp${totalCost.toLocaleString('id-ID')}`,
    urgency
  };
}

/**
 * Calculates partial purchase quantity based on available budget.
 */
export function calculatePartialPurchase(requiredQty: number, unitCost: number, availableBudget: number): { quantity: number, cost: number, coverageDays: number } {
  if (unitCost <= 0) return { quantity: requiredQty, cost: 0, coverageDays: 0 };
  
  let affordableQty = Math.floor(availableBudget / unitCost);
  if (affordableQty > requiredQty) affordableQty = requiredQty;
  if (affordableQty < 0) affordableQty = 0;
  
  return {
    quantity: affordableQty,
    cost: affordableQty * unitCost,
    coverageDays: 0 // Would require daily demand to calculate precisely
  };
}

/**
 * Prioritizes purchase recommendations.
 */
export function prioritizeRecommendations(recommendations: PurchaseRecommendation[]): PurchaseRecommendation[] {
  const priorityScore = {
    'P0': 4,
    'P1': 3,
    'P2': 2,
    'P3': 1
  };
  
  return [...recommendations].sort((a, b) => {
    if (priorityScore[a.urgency] !== priorityScore[b.urgency]) {
      return priorityScore[b.urgency] - priorityScore[a.urgency];
    }
    // Secondary sort by cost descending
    return b.cost - a.cost;
  });
}

/**
 * Simulates a scenario to understand the impact of a purchase.
 */
export function simulateScenario(params: {
  purchaseQty: number;
  unitCost: number;
  currentCash: number;
  dailyDemand: number;
  currentStock: number;
  minReserve: number;
}): ScenarioResult {
  const { purchaseQty, unitCost, currentCash, dailyDemand, currentStock, minReserve } = params;
  
  const totalCost = purchaseQty * unitCost;
  const cashAfterPurchase = currentCash - totalCost;
  
  const projectedStockAfterLeadTime = currentStock + purchaseQty; // Simplified, not accounting for demand during lead time here without lead time param
  
  let stockoutRisk = 'Low';
  if (projectedStockAfterLeadTime < dailyDemand * 7) stockoutRisk = 'High';
  else if (projectedStockAfterLeadTime < dailyDemand * 14) stockoutRisk = 'Medium';
  
  const coverageDays = dailyDemand > 0 ? projectedStockAfterLeadTime / dailyDemand : 999;
  
  return {
    projectedStockAfterLeadTime,
    cashAfterPurchase,
    stockoutRisk,
    coverageDays: parseFloat(coverageDays.toFixed(1))
  };
}
