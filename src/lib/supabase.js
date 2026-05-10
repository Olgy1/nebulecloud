import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://xeseogjvuqsrmvebcmgh.supabase.co";

const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhlc2VvZ2p2dXFzcm12ZWJjbWdoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg0MDU1MzUsImV4cCI6MjA5Mzk4MTUzNX0.0Yw75piviSUkDCy-G12jXAAA21ugn_Uyvy8wbT-vax4";

let supabaseInstance;

export const supabase =

  supabaseInstance ??

  createClient(supabaseUrl, supabaseKey);