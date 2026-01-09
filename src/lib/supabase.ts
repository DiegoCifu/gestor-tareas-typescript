import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://octwfypvzknkwpplrsny.supabase.co';
const supabaseAnonKey = 'sb_publishable_caub8TEVHAFOtNLMekS2HQ_bf_fddw0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);