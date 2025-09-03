import express from "express";
import { status } from "minecraft-server-util";

const app = express();
const PORT = 3000;

// 固定的 Minecraft 伺服器
const HOST = "127.0.0.1";
const MC_PORT = 25575;

// 提供靜態網頁
app.use(express.static("public"));

// Minecraft 狀態 API
app.get("/status", async (req, res) => {
    try {
        const result = await status(HOST, MC_PORT, { timeout: 5000 });
        res.json({
            online: true,
            host: HOST,
            port: MC_PORT,
            version: result.version.name,
            motd: result.motd.clean,
            players: {
                online: result.players.online,
                max: result.players.max,
                sample: result.players.sample || []
            }
        });
    } catch (err) {
        res.json({
            online: false,
            host: HOST,
            port: MC_PORT,
            error: err.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`✅ 網站已啟動: http://localhost:${PORT}`);
});
