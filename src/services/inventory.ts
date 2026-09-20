export interface InventoryItem {
  id: string;
  productId: string;
  onHand: number;
  reserved: number;
  incoming: number;
  unitCost: number;
}

export interface InventoryUpdate {
  productId: string;
  quantityChange: number;
  type: 'SALE' | 'RECEIPT' | 'ADJUSTMENT';
  reason?: string;
}

/**
 * Calculates available stock (On Hand - Reserved)
 */
export function calculateAvailableStock(onHand: number, reserved: number): number {
  return Math.max(0, onHand - reserved);
}

/**
 * Calculates projected stock after incoming items arrive and forecasted demand is met
 */
export function calculateProjectedStock(available: number, incoming: number, forecastDemand: number): number {
  return (available + incoming) - forecastDemand;
}

/**
 * Gets a summary of the inventory
 */
export function getInventorySummary(inventory: InventoryItem[]): { 
  totalOnHand: number; 
  totalReserved: number; 
  totalAvailable: number; 
  totalIncoming: number; 
  totalValue: number; 
  statusCounts: { healthy: number; low: number; critical: number } 
} {
  let totalOnHand = 0;
  let totalReserved = 0;
  let totalAvailable = 0;
  let totalIncoming = 0;
  let totalValue = 0;
  
  const statusCounts = { healthy: 0, low: 0, critical: 0 };

  inventory.forEach(item => {
    totalOnHand += item.onHand;
    totalReserved += item.reserved;
    totalIncoming += item.incoming;
    
    const available = calculateAvailableStock(item.onHand, item.reserved);
    totalAvailable += available;
    
    totalValue += item.onHand * item.unitCost;
    
    // Simplistic status logic for summary purposes if ROP is unknown here
    if (available <= 0) statusCounts.critical++;
    else if (available < 10) statusCounts.low++; // Arbitrary threshold for demo
    else statusCounts.healthy++;
  });

  return {
    totalOnHand,
    totalReserved,
    totalAvailable,
    totalIncoming,
    totalValue,
    statusCounts
  };
}

/**
 * Processes a POS transaction to generate inventory movements.
 */
export function processTransaction(transactionItems: {productId: string, quantity: number}[]): InventoryUpdate[] {
  const updates: InventoryUpdate[] = [];

  // Group by product to handle duplicate products in a single transaction if any
  const aggregatedItems: Record<string, number> = {};
  
  transactionItems.forEach(item => {
    if (aggregatedItems[item.productId]) {
      aggregatedItems[item.productId] += item.quantity;
    } else {
      aggregatedItems[item.productId] = item.quantity;
    }
  });

  for (const [productId, quantity] of Object.entries(aggregatedItems)) {
    if (quantity > 0) {
      updates.push({
        productId,
        quantityChange: -quantity, // Decrease stock
        type: 'SALE',
        reason: 'POS Transaction'
      });
    }
  }

  return updates;
}
