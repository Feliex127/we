async function loadStatus() {
    const res = await fetch("/status");
    const data = await res.json();

    const statusDiv = document.getElementById("status");
    const playersDiv = document.getElementById("players");

    if (data.online) {
        statusDiv.innerText = `✅ 在線中 | 版本: ${data.version} | 玩家 ${data.players.online}/${data.players.max}`;
        playersDiv.innerHTML = "";

        if (data.players.sample && data.players.sample.length > 0) {
            data.players.sample.forEach(p => {
                const div = document.createElement("div");
                div.className = "player";
                div.innerText = p.name;
                playersDiv.appendChild(div);
            });
        } else {
            playersDiv.innerText = "目前沒有玩家在線";
        }
    } else {
        statusDiv.innerText = "❌ 伺服器離線";
        playersDiv.innerHTML = "";
    }
}

// 進網頁就查詢一次，之後每 30 秒更新
loadStatus();
setInterval(loadStatus, 30000);
