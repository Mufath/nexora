import { IMPORT_FIELD_MAPPINGS } from '@/lib/constants';

export interface ParseResult {
  headers: string[];
  rows: any[];
}

export type ColumnMapping = Record<string, string>; // Maps system field (key) to CSV header (value)

export interface ValidationResult {
  isValid: boolean;
  errors: { row: number; field: string; message: string }[];
}

export interface NormalizedRow {
  [key: string]: any;
}

/**
 * Parses a simple CSV string into headers and rows.
 */
export function parseCSV(content: string): ParseResult {
  const lines = content.split(/\r?\n/).filter(line => line.trim() !== '');
  if (lines.length === 0) return { headers: [], rows: [] };

  // Simple CSV splitting (doesn't handle quotes perfectly, but sufficient for basic UMKM CSVs)
  const headers = lines[0].split(',').map(h => h.trim());
  const rows = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',');
    const rowObj: any = {};
    headers.forEach((header, index) => {
      rowObj[header] = values[index] ? values[index].trim() : '';
    });
    rows.push(rowObj);
  }

  return { headers, rows };
}

/**
 * Fuzzy match columns to system fields using IMPORT_FIELD_MAPPINGS.
 */
export function detectColumns(headers: string[]): ColumnMapping {
  const mapping: ColumnMapping = {};
  
  // Use provided IMPORT_FIELD_MAPPINGS or fallback to empty obj if undefined
  const fieldMappings = IMPORT_FIELD_MAPPINGS || {};

  headers.forEach(header => {
    const normalizedHeader = header.toLowerCase().replace(/[^a-z0-9]/g, '');
    
    // Find matching system field
    for (const [systemField, possibleNames] of Object.entries(fieldMappings)) {
      if (Array.isArray(possibleNames)) {
        const matchFound = possibleNames.some((name: string) => 
          normalizedHeader === name.toLowerCase().replace(/[^a-z0-9]/g, '') ||
          normalizedHeader.includes(name.toLowerCase().replace(/[^a-z0-9]/g, ''))
        );
        if (matchFound && !Object.values(mapping).includes(header)) {
          mapping[systemField] = header;
          break;
        }
      }
    }
  });

  return mapping;
}

/**
 * Validates data based on mapping rules (missing dates, negative qty, etc).
 */
export function validateImportData(rows: any[], mapping: ColumnMapping): ValidationResult {
  const errors: { row: number; field: string; message: string }[] = [];
  
  rows.forEach((row, index) => {
    const rowNum = index + 1; // 1-indexed for user readability
    
    // Date validation
    if (mapping['date'] && !row[mapping['date']]) {
      errors.push({ row: rowNum, field: mapping['date'], message: 'Date is missing.' });
    }

    // Quantity validation
    if (mapping['quantity']) {
      const qty = parseFloat(row[mapping['quantity']]);
      if (isNaN(qty)) {
        errors.push({ row: rowNum, field: mapping['quantity'], message: 'Quantity is not a valid number.' });
      } else if (qty < 0) {
        errors.push({ row: rowNum, field: mapping['quantity'], message: 'Quantity cannot be negative.' });
      }
    }

    // Product ID or Name required
    if ((!mapping['productId'] || !row[mapping['productId']]) && (!mapping['productName'] || !row[mapping['productName']])) {
        errors.push({ row: rowNum, field: 'Product', message: 'Either Product ID or Product Name is required.' });
    }
  });

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Normalizes dates and numbers for the system.
 */
export function normalizeImportData(rows: any[], mapping: ColumnMapping): NormalizedRow[] {
  return rows.map(row => {
    const normalized: NormalizedRow = {};
    
    // Copy all mapped fields
    for (const [systemField, csvHeader] of Object.entries(mapping)) {
      let value = row[csvHeader];
      
      // Normalize dates
      if (systemField === 'date' && value) {
        // Try to create valid ISO string
        try {
          normalized[systemField] = new Date(value).toISOString();
        } catch (e) {
          normalized[systemField] = value; // fallback
        }
      } 
      // Normalize numbers
      else if (['quantity', 'price', 'cost'].includes(systemField)) {
        // Remove currency symbols, commas, then parse
        if (typeof value === 'string') {
           value = value.replace(/Rp|\$|,/g, '').trim();
        }
        normalized[systemField] = parseFloat(value) || 0;
      }
      else {
        normalized[systemField] = value;
      }
    }
    
    // Keep unmapped data just in case? Usually not needed if strict
    // but we'll include raw data under a special key
    normalized._raw = row;
    
    return normalized;
  });
}

/**
 * Detects duplicate transactions based on date, product, and quantity.
 */
export function detectDuplicates(rows: NormalizedRow[], existingTransactions: any[] = []): { unique: NormalizedRow[], duplicates: NormalizedRow[] } {
  const unique: NormalizedRow[] = [];
  const duplicates: NormalizedRow[] = [];

  const createHash = (r: any) => `${r.date}_${r.productId || r.productName}_${r.quantity}`;

  const existingHashes = new Set(existingTransactions.map(createHash));
  const seenInBatch = new Set<string>();

  rows.forEach(row => {
    const hash = createHash(row);
    if (existingHashes.has(hash) || seenInBatch.has(hash)) {
      duplicates.push(row);
    } else {
      seenInBatch.add(hash);
      unique.push(row);
    }
  });

  return { unique, duplicates };
}
