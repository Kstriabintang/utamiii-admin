// Konfigurasi Supabase untuk dasbor admin (adindautami / utamiii.my.id).
// anon key AMAN di sini (publik). Keamanan dijaga Row Level Security: hanya admin yang LOGIN
// (authenticated) yang bisa MEMBACA hasil_kuis_utami. service_role TIDAK PERNAH ditaruh di sini.
export const SUPABASE_URL = "https://ypknxmrsnfnqzrvvzbhb.supabase.co";
export const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlwa254bXJzbmZucXpydnZ6YmhiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ3MDM2NTcsImV4cCI6MjEwMDI3OTY1N30.aPoYGVRrq2dStg-IKh2rb79LYqEi45BrzYrVSSAv0io";
export const isConfigured = () =>
  /^https:\/\/.+\.supabase\.co$/.test(SUPABASE_URL) && !/REPLACE/.test(SUPABASE_URL) && !/REPLACE/.test(SUPABASE_ANON_KEY);
