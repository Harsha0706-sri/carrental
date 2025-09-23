import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://bjnstwkprfmueymgaujb.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJqbnN0d2twcmZtdWV5bWdhdWpiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1NTg0MDEsImV4cCI6MjA3MzEzNDQwMX0.H-eo1acD60eu5Kkd9QX_ohOm68kmvIJYOBor7sywYDY";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);