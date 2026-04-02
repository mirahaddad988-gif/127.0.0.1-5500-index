function toggleDark() {
    document.body.classList.toggle("dark");
}
function choosePath(type) {

let result = document.getElementById("resultBox");

if(type === "btec") {
    result.innerHTML = "🔥 مناسب لك BTEC لأنك تحب التطبيق والعمل العملي!";
}
else {
    result.innerHTML = "📚 مناسب لك التوجيهي لأنك تفضل الدراسة الأكاديمية!";
}
}
