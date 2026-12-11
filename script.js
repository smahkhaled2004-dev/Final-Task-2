let welcomeBtn = document.getElementById("welcomeBtn");

welcomeBtn.onclick = function() {
    document.getElementById("welcomeMessage").innerHTML =
        "أهلاً وسهلاً بك في صفحتنا عن الذكاء الاصطناعي! ❤️";
};
let colorBtn = document.getElementById("colorBtn");

colorBtn.onclick = function() {
    document.body.style.backgroundColor = "#dceef2";
};