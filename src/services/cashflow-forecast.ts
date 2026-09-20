export interface RecurringExpense {
  amount: number;
  dayOfMonth: number;
}

export interface UpcomingPayable {
  amount: number;
  dueDate: string; // ISO format date string
}

export interface DailyCashflow {
  date: string;
  openingBalance: number;
  inflow: number;
  outflow: number;
  closingBalance: number;
}

export interface CashflowForecastResult {
  dailyProjections: DailyCashflow[];
  minimumCashPoint: { date: string; amount: number } | null;
}

/**
 * Generates a cashflow forecast for the given horizon.
 */
export function generateCashflowForecast(params: {
  currentCash: number;
  dailySalesAvg: number;
  recurringExpenses: RecurringExpense[];
  upcomingPayables: UpcomingPayable[];
  horizon: number;
}): CashflowForecastResult {
  const { currentCash, dailySalesAvg, recurringExpenses, upcomingPayables, horizon } = params;
  
  const dailyProjections: DailyCashflow[] = [];
  let currentBalance = currentCash;
  
  const today = new Date();
  
  let minimumCashPoint: { date: string; amount: number } | null = null;
  
  for (let i = 0; i < horizon; i++) {
    const projectionDate = new Date(today);
    projectionDate.setDate(today.getDate() + i);
    const dateStr = projectionDate.toISOString().split('T')[0];
    const dayOfMonth = projectionDate.getDate();
    
    let outflow = 0;
    
    // Add recurring expenses for this day
    const dayExpenses = recurringExpenses.filter(e => e.dayOfMonth === dayOfMonth);
    outflow += dayExpenses.reduce((sum, e) => sum + e.amount, 0);
    
    // Add upcoming payables for this day
    const dayPayables = upcomingPayables.filter(p => p.dueDate.startsWith(dateStr));
    outflow += dayPayables.reduce((sum, p) => sum + p.amount, 0);
    
    const inflow = dailySalesAvg; // Simplified assumption: average daily sales become cash inflow
    
    const openingBalance = currentBalance;
    const closingBalance = openingBalance + inflow - outflow;
    
    const dailyProjection: DailyCashflow = {
      date: dateStr,
      openingBalance,
      inflow,
      outflow,
      closingBalance
    };
    
    dailyProjections.push(dailyProjection);
    currentBalance = closingBalance;
    
    if (!minimumCashPoint || closingBalance < minimumCashPoint.amount) {
      minimumCashPoint = { date: dateStr, amount: closingBalance };
    }
  }
  
  return {
    dailyProjections,
    minimumCashPoint
  };
}

/**
 * Checks if the projected cash meets the minimum safety reserve.
 */
export function checkCashSafety(projectedCash: number, minReserve: number): { safe: boolean, margin: number, marginPercent: number } {
  const margin = projectedCash - minReserve;
  const safe = margin >= 0;
  const marginPercent = minReserve > 0 ? (margin / minReserve) * 100 : (projectedCash > 0 ? 100 : 0);
  
  return {
    safe,
    margin,
    marginPercent
  };
}
