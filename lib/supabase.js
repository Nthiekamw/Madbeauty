import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://nnbphvdwugbqeyxgpfbn.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_EfKFCSZ1qq68EZYehxAXxw_FmUCeDsu';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);