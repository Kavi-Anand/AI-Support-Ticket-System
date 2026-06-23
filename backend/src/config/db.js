import { createClient } from '@supabase/supabase-js';
import logger from '../utils/logger.js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  logger.error('CRITICAL: Supabase environment configuration is missing! Ensure SUPABASE_URL and SUPABASE_ANON_KEY are set.');
}

// Defensive sanitization: strip any trailing /rest/v1/ from the project URL
const cleanUrl = supabaseUrl ? supabaseUrl.trim().replace(/\/rest\/v1\/?$/, '') : '';

// Export the Supabase client
export const supabase = createClient(
  cleanUrl || 'https://placeholder-url.supabase.co', 
  supabaseKey || 'placeholder-key'
);

logger.info(`Supabase client initialized with endpoint: ${cleanUrl}`);
