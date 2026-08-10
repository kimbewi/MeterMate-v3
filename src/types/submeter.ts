export interface Submeter {
  id: string;
  name: string;
  description: string | null;
  location: string | null;
  meter_identifier: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}