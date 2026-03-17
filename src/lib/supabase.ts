import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://pshxeyffoqwkkvhwdyas.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_rzmXdlAeVhe2nQCgcFKi1A_8bcMDERn';

export const supabase = createClient(supabaseUrl, supabaseKey);
