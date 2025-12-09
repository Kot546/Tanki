const skins = {
    blue: "синий.webp",
    gold: "золатай.jpeg",
    rainbow: "vrajina.jpg"
};

let currentSkin = null;

document.getElementById("donateBtn").onclick = () => {
    document.getElementById("donateMenu").style.display = "block";
};

function closeDonateMenu() {
    document.getElementById("donateMenu").style.display = "none";
}

function buySkin(skinName) {
    currentSkin = new Image();
    currentSkin.src = skins[skinName];

    currentSkin.onload = () => {
        images.tank = currentSkin; // меняем скин
        alert("Скин успешно куплен и применён!");
    };

    closeDonateMenu();
}

ctx.drawImage(images.tank, player.x, player.y, player.width, player.height);

function openDonate() {
    document.getElementById("donateMenu").style.display = "block";
}

function closeDonate() {
    document.getElementById("donateMenu").style.display = "none";
}

function buySkin(skinName) {
    alert("После оплаты скин будет добавлен вручную: " + skinName);
}
