/**
 * Calculates the Reorder Point (ROP)
 * ROP = (Average Daily Demand * Lead Time in Days) + Safety Stock
 */
export function calculateReorderPoint(avgDailyDemand: number, leadTimeDays: number, safetyStock: number): number {
  return Math.ceil((avgDailyDemand * leadTimeDays) + safetyStock);
}

/**
 * Calculates Safety Stock
 * Standard formula using service level factor (Z-score). Default service level ~95% (Z=1.65).
 */
export function calculateSafetyStock(
  avgDailyDemand: number, 
  demandStdDev: number, 
  leadTimeDays: number, 
  serviceLevel: number = 1.65 // Z-score for 95% service level
): number {
  // Safety Stock = Z * stdDev * sqrt(Lead Time)
  const safetyStock = serviceLevel * demandStdDev * Math.sqrt(leadTimeDays);
  return Math.ceil(safetyStock);
}

/**
 * Calculates Economic Order Quantity (EOQ)
 * EOQ = sqrt( (2 * Annual Demand * Order Cost) / Holding Cost per unit )
 */
export function calculateEOQ(annualDemand: number, orderCost: number, holdingCost: number): number {
  if (holdingCost <= 0) return 0;
  const eoq = Math.sqrt((2 * annualDemand * orderCost) / holdingCost);
  return Math.ceil(eoq);
}

/**
 * Determines the current stock status
 */
export function getStockStatus(
  available: number, 
  rop: number, 
  avgDailyDemand: number, 
  forecastDemand: number
): 'Healthy' | 'Low' | 'Critical' | 'Overstock' {
  if (available <= 0) return 'Critical';
  if (available <= rop * 0.5) return 'Critical';
  if (available <= rop) return 'Low';
  
  // If stock is more than 3 times the ROP, might be overstock (arbitrary heuristic, adjust as needed)
  if (available > rop * 3 && rop > 0) return 'Overstock';
  
  return 'Healthy';
}

/**
 * Estimates the number of days until stockout
 */
export function estimateStockoutDays(availableStock: number, dailyDemand: number): number | null {
  if (dailyDemand <= 0) return null; // Avoid division by zero, practically infinite days
  if (availableStock <= 0) return 0;
  
  return parseFloat((availableStock / dailyDemand).toFixed(1));
}
