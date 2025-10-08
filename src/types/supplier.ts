/**
 * Shared supplier-related type definitions
 * Used across Amazon Explorer and TikTok Trends components
 */

export interface SupplierInfo {
  id: string;
  name: string;
  supplier_name?: string; // Alternative name field
  location: string;
  verification_status: string;
  verification_badge: string;
  verified_supplier?: boolean; // Boolean verification status
  years_in_business: number;
  main_products: string | string[]; // Can be string or array
  certifications: string[];
  contact_method: string;
  ai_match_score: number;
  match_explanation: string;
  moq: number;
  min_order_quantity?: number; // Alternative MOQ field
  lead_time: string;
  estimated_price: string;
  contact_url: string;
  response_rate: string;
  trade_assurance: boolean;
  rating?: number; // Supplier rating
  total_transactions?: number; // Total transactions count
  // Additional optional properties
  price_per_unit?: string;
  minimum_order?: number;
}

export interface SupplierDiscoveryResponse {
  status: string;
  analysis_time: number;
  product_info: {
    title: string;
    category: string;
    asin?: string; // For Amazon products
    id?: string; // For TikTok products
    brand?: string; // For Amazon products
    price: string;
  };
  suppliers: SupplierInfo[];
  total_suppliers: number;
  analysis_summary: {
    criteria_analyzed: string[];
    top_match_score: number;
  };
  // Optional nested data structure for some API responses
  data?: {
    suppliers: SupplierInfo[];
    analysis_time: number;
  };
}
