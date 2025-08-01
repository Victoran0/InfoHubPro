export interface Category {
  id: number;
  name: string;
  description?: string;
  icon?: string;
  color?: string;
  created_at: string;
}

export interface Entry {
  id: number;
  category_id: number;
  title: string;
  content: string;
  tags?: string; // Stored as a comma-separated string
  priority: 'low' | 'medium' | 'high';
  created_at: string;
  sync_status: 'synced' | 'pending' | 'failed';
}