export interface Task {
  id: string; // Supabase usará strings tipo '550e8400-e29b...'
  title: string;
  description: string;
  completed: boolean;
  priority: 'Baja' | 'Media' | 'Alta';
  created_at?: string; 
}