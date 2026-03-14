import { query } from "./_generated/server";

// Fungsi ini akan mengambil SEMUA jadwal dari database
export const get = query({
  args: {}, 
  handler: async (ctx) => {
    return await ctx.db.query("schedules").collect();
  },
});

//yudi