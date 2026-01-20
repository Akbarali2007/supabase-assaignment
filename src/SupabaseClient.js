import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://qbsiboivlhxnejdkbzsx.supabase.co";
const supabaseAnonKey = "sb_publishable_4fAY3axCv2PI6I8c-yTk9w_oWR6IL_W";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);

// import { createClient } from "@supabase/supabase-js";

// const supabaseUrl = "https://qbsiboivlhxnejdkbzsx.supabase.co"
// const supabaseKey = "sb_publishable_4fAY3axCv2PI6I8c-yTk9w_oWR6IL_W"

// export const supabase = createClient(supabaseUrl,supabaseKey)
