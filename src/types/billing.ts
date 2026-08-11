export interface BillingPeriod {
  id: string;
  period: string; 
  status: 'Draft' | 'Needs Review' | 'Ready' | 'Finalized';
  rate_per_kwh: number;
  main_bill_id?: string | null;
  created_at: string;
  updated_at: string;
  finalized_at?: string | null;
}

export interface MeterReading {
  id: string;
  submeter_id: string;
  billing_period_id: string;
  previous_reading: number;
  current_reading: number;
  consumption_kwh: number;
  created_at: string;
  updated_at: string;
}