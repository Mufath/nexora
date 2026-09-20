export interface SalesDataPoint {
  date: string;
  quantity: number;
}

export interface ForecastResult {
  predictedDailyDemand: number;
  totalDemand: number;
  confidence: string;
  method: string;
  dataQuality: string;
  historicalDays: number;
  factors: string[];
}

/**
 * Calculates the Simple Moving Average (SMA)
 */
export function calculateMovingAverage(salesData: SalesDataPoint[], period: number): number {
  if (salesData.length === 0) return 0;
  const recent = salesData.slice(-period);
  const sum = recent.reduce((acc, curr) => acc + curr.quantity, 0);
  return sum / (recent.length > 0 ? recent.length : 1);
}

/**
 * Calculates the Weighted Moving Average (WMA)
 */
export function calculateWeightedMovingAverage(salesData: SalesDataPoint[], period: number): number {
  if (salesData.length === 0) return 0;
  const recent = salesData.slice(-period);
  let weightSum = 0;
  let weightedTotal = 0;

  recent.forEach((data, index) => {
    const weight = index + 1; // More recent data gets higher weight
    weightedTotal += data.quantity * weight;
    weightSum += weight;
  });

  return weightSum === 0 ? 0 : weightedTotal / weightSum;
}

/**
 * Calculates Exponential Smoothing
 */
export function calculateExponentialSmoothing(salesData: SalesDataPoint[], alpha: number = 0.3): number {
  if (salesData.length === 0) return 0;
  let smoothed = salesData[0].quantity;
  for (let i = 1; i < salesData.length; i++) {
    smoothed = alpha * salesData[i].quantity + (1 - alpha) * smoothed;
  }
  return smoothed;
}

/**
 * Calculates Seasonal Baseline for a specific day of the week
 */
export function calculateSeasonalBaseline(salesData: SalesDataPoint[], dayOfWeek: number): number {
  const sameDayData = salesData.filter(d => new Date(d.date).getDay() === dayOfWeek);
  if (sameDayData.length === 0) return calculateMovingAverage(salesData, 7); // Fallback
  
  const sum = sameDayData.reduce((acc, curr) => acc + curr.quantity, 0);
  return sum / sameDayData.length;
}

/**
 * Calculates Demand Variability (Mean, Standard Deviation, Coefficient of Variation)
 */
export function calculateDemandVariability(salesData: SalesDataPoint[]): { mean: number, stdDev: number, cv: number } {
  if (salesData.length === 0) return { mean: 0, stdDev: 0, cv: 0 };
  
  const mean = salesData.reduce((acc, curr) => acc + curr.quantity, 0) / salesData.length;
  
  const variance = salesData.reduce((acc, curr) => acc + Math.pow(curr.quantity - mean, 2), 0) / salesData.length;
  const stdDev = Math.sqrt(variance);
  
  const cv = mean === 0 ? 0 : stdDev / mean;
  
  return { mean, stdDev, cv };
}

/**
 * Determines confidence level based on data points and consistency
 */
export function getConfidenceLevel(dataPoints: number, consistency: number): string {
  if (dataPoints < 7) return 'Low';
  
  // consistency could be represented by coefficient of variation (cv). Lower cv = higher consistency.
  // Assuming consistency param here is a 0-1 scale where 1 is highly consistent
  if (dataPoints >= 30 && consistency >= 0.8) return 'High';
  if (dataPoints >= 14 && consistency >= 0.6) return 'Medium-High';
  if (dataPoints >= 7 && consistency >= 0.4) return 'Medium';
  
  return 'Low';
}

/**
 * Main function that picks the best method to generate a demand forecast
 */
export function generateDemandForecast(salesData: SalesDataPoint[], horizon: number): ForecastResult {
  const dataPoints = salesData.length;
  const factors: string[] = [];
  
  if (dataPoints === 0) {
    return {
      predictedDailyDemand: 0,
      totalDemand: 0,
      confidence: 'Low',
      method: 'None',
      dataQuality: 'No Data',
      historicalDays: 0,
      factors: ['No historical data available']
    };
  }

  const { cv } = calculateDemandVariability(salesData);
  const consistency = Math.max(0, 1 - cv); // rough translation of cv to consistency 0-1
  const confidence = getConfidenceLevel(dataPoints, consistency);
  let dataQuality = dataPoints < 7 ? 'Poor' : (consistency > 0.7 ? 'Good' : 'Fair');

  let predictedDailyDemand = 0;
  let method = '';

  if (dataPoints < 7) {
    predictedDailyDemand = calculateMovingAverage(salesData, dataPoints);
    method = 'Simple Moving Average';
    factors.push('Limited data points (< 7 days)');
  } else if (cv > 0.5) {
    // High variability, exponential smoothing might be better to catch recent trends
    predictedDailyDemand = calculateExponentialSmoothing(salesData, 0.4);
    method = 'Exponential Smoothing';
    factors.push('High demand variability detected');
  } else {
    // Stable demand, weighted moving average to prioritize recent but stay stable
    predictedDailyDemand = calculateWeightedMovingAverage(salesData, 7);
    method = 'Weighted Moving Average';
    factors.push('Stable demand patterns');
  }

  // Adjust for potential stockouts (zero sales might be stockouts, not zero demand)
  const zeroSalesDays = salesData.filter(d => d.quantity === 0).length;
  if (zeroSalesDays > dataPoints * 0.2) {
    factors.push('Potential stockout periods detected, demand might be underestimated');
    dataQuality = 'Questionable';
  }

  predictedDailyDemand = Math.max(0, predictedDailyDemand); // Ensure non-negative

  return {
    predictedDailyDemand,
    totalDemand: predictedDailyDemand * horizon,
    confidence,
    method,
    dataQuality,
    historicalDays: dataPoints,
    factors
  };
}
