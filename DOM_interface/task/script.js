const display = document.querySelector(".display");

function showItem(imagePath, audioPath) {
    display.innerHTML = `
        <img src="${imagePath}" alt="Item image">
        <audio autoplay>
            <source src="${audioPath}" type="audio/mpeg">
        </audio>
    `;
}

function TurnApple(){
   showItem("./image/Glossy Red Apple with Leaf.png", "./audio/Doms_task_asset_audio_apple.mp3");
}   
function TurnBat() {
    showItem("./image/james-wainscoat-NBEAMs2N47k-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-10-49-53.mp3");
}

function TurnCat() {
    showItem("./image/manja-vitolic-gKXKBY-C-Dk-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-10-51-46.mp3");
}

function TurnDog() {
    showItem("./image/oscar-sutton-yihlaRCCvd4-unsplash.jpg", "./audio/Doms_task_asset_audio_dog.mp3");
}

function TurnElephant() {
    showItem("./image/nam-anh-QJbyG6O0ick-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-13-52-59.mp3");
}

function TurnFish() {
    showItem("./image/zhengtao-tang-V7SKRhXskv8-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-13-51-35.mp3");
}

function TurnGrapes() {
    showItem("./image/grapes.png", "./audio/ttsmaker-file-2026-12-20-13-56-30.mp3");
}

function TurnHouse() {
    showItem("./image/todd-kent-178j8tJrNlc-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-10-55-59.mp3");
}

function TurnIron() {
    showItem("./image/spencer-liao-wG-ubSgSMq0-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-13-44-5.mp3");
}

function TurnJug() {
    showItem("./image/kara-eads-5h25Q3vehSE-unsplash - Copy.jpg", "./audio/ttsmaker-file-2026-12-20-11-8-51.mp3");
}

function TurnKite() {
    showItem("./image/this-life-s-illusions-gOMPcY6QzxU-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-13-53-58.mp3");
}

function Turnlamb() {
    showItem("./image/bill-fairs-1j9Yrl0nW10-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-13-31-43.mp3");
}

function Turnmango() {
    showItem("./image/allec-gomes-7CMH2a9Vumo-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-11-11-39.mp3");
}

function Turnnest() {
    showItem("./image/luke-brugger-ZWZdoy2hoNE-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-11-6-29.mp3");
}

function Turnorange() {
    showItem("./image/mae-mu-U1iYwZ8Dx7k-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-13-38-25.mp3");
}

function Turnpeacock() {
    showItem("./image/marina-martum-GaRy3fENCDU-unsplash.jpg", "./audio/ttsmaker-file-2026-12-20-11-3-4.mp3");
}
