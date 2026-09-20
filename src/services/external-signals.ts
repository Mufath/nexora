export interface ExternalSignal {
  type: 'HOLIDAY' | 'WEATHER' | 'TREND';
  name: string;
  date: string;
  tags?: string[];
  intensity?: number;
}

export interface ProcessedSignal {
  signal: ExternalSignal;
  relevanceScore: number;
  estimatedImpactPercent: number;
}

export interface Holiday {
  name: string;
  date: string; // MM-DD
  type: string;
}

const INDONESIAN_HOLIDAYS: Holiday[] = [
  { name: 'Tahun Baru Masehi', date: '01-01', type: 'FESTIVAL' },
  { name: 'Hari Raya Idul Fitri', date: '04-10', type: 'MAJOR_RELIGIOUS' }, // Approximate, changes yearly
  { name: 'Hari Kemerdekaan RI', date: '08-17', type: 'NATIONAL' },
  { name: 'Hari Raya Natal', date: '12-25', type: 'MAJOR_RELIGIOUS' },
  // Additional holidays can be added
];

/**
 * Filters relevance and maps external signals to potential impact.
 */
export function processExternalSignals(signals: ExternalSignal[], productCategory?: string): ProcessedSignal[] {
  return signals.map(signal => {
    let relevanceScore = 0.5; // Default medium relevance
    let estimatedImpactPercent = 0;

    if (signal.type === 'HOLIDAY') {
      relevanceScore = 0.8;
      estimatedImpactPercent = estimateHolidayImpact(signal.name);
    } else if (signal.type === 'WEATHER') {
      // Logic would depend on product category (e.g., umbrellas vs ice cream)
      if (productCategory === 'Food & Beverage' && signal.tags?.includes('Rain')) {
         relevanceScore = 0.6;
         estimatedImpactPercent = -10; // Negative impact
      }
    } else if (signal.type === 'TREND') {
      relevanceScore = 0.9;
      estimatedImpactPercent = (signal.intensity || 5) * 5; // e.g., intensity 1-10 mapped to 5-50%
    }

    return {
      signal,
      relevanceScore,
      estimatedImpactPercent
    };
  });
}

/**
 * Adjusts forecast based on external signals.
 */
export function calculateDemandAdjustment(baselineDemand: number, signals: ProcessedSignal[]): { adjustedDemand: number, adjustmentPercent: number, factors: string[] } {
  let totalAdjustmentPercent = 0;
  const factors: string[] = [];

  signals.forEach(ps => {
    // Weight the impact by relevance score
    const appliedImpact = ps.estimatedImpactPercent * ps.relevanceScore;
    totalAdjustmentPercent += appliedImpact;
    factors.push(`Signal: ${ps.signal.name} (Impact: ${appliedImpact.toFixed(1)}%)`);
  });

  // Cap adjustments to prevent extreme anomalies
  totalAdjustmentPercent = Math.max(-80, Math.min(200, totalAdjustmentPercent));

  const adjustedDemand = baselineDemand * (1 + (totalAdjustmentPercent / 100));

  return {
    adjustedDemand: Math.max(0, adjustedDemand),
    adjustmentPercent: totalAdjustmentPercent,
    factors
  };
}

/**
 * Returns upcoming Indonesian holidays within the specified days ahead.
 */
export function getUpcomingHolidays(daysAhead: number): Holiday[] {
  const today = new Date();
  const targetDate = new Date();
  targetDate.setDate(today.getDate() + daysAhead);
  
  const currentYear = today.getFullYear();

  return INDONESIAN_HOLIDAYS.filter(holiday => {
    // Parse holiday date for current year
    const [month, day] = holiday.date.split('-');
    const holidayDate = new Date(currentYear, parseInt(month) - 1, parseInt(day));
    
    // Check if it falls between today and targetDate
    return holidayDate >= today && holidayDate <= targetDate;
  });
}

/**
 * Estimates percentage impact on demand based on holiday type.
 */
export function estimateHolidayImpact(holidayType: string): number {
  const name = holidayType.toLowerCase();
  if (name.includes('idul fitri') || name.includes('lebaran')) {
    return 50; // 50% increase
  }
  if (name.includes('natal') || name.includes('tahun baru')) {
    return 30; 
  }
  if (name.includes('kemerdekaan')) {
    return 10;
  }
  return 5; // default slight bump
}
