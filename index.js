const { Telegraf } = require("telegraf");
const axios = require("axios");

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => ctx.reply("Gửi link Douyin cho tôi. Tôi sẽ tải video không watermark cho bạn."));

bot.on("text", async (ctx) => {
    const url = ctx.message.text;

    // Kiểm tra link Douyin
    if (!url.includes("douyin.com") && !url.includes("iesdouyin")) {
        return ctx.reply("Hãy gửi link Douyin hợp lệ.");
    }

    ctx.reply("Đang tải video, vui lòng chờ...");

    try {
        const api = `https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`;
        const res = await axios.get(api);
        const videoLink = res.data.data.play; // link video không watermark

        await ctx.replyWithVideo({ url: videoLink });
    } catch (err) {
        ctx.reply("Không thể tải video. Hãy thử lại link khác.");
    }
});

bot.launch();