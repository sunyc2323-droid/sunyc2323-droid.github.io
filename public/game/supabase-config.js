// Supabase configuration for the shared leaderboard.
// Project: qvlwhmzjndtmchllvygo (sunyc2323-droid)
//
// This is the PUBLIC publishable key, safe to ship in a static site.
// Security is enforced by row-level security (RLS) on the `leaderboard`
// table (public SELECT + INSERT only).
window.SUPABASE_CONFIG = {
  url: "https://qvlwhmzjndtmchllvygo.supabase.co",
  anonKey: "sb_publishable_raNkxVMTrlnZKETypHtspg_i23TEmzD",
  table: "leaderboard"
};
