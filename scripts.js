// Đổi màu nền
function changeColor(color) {
    document.body.style.backgroundColor = color;

    // lưu localStorage
    localStorage.setItem("bgColor", color);
}

// Khi load trang -> lấy màu đã lưu
window.onload = function () {
    const savedColor = localStorage.getItem("bgColor");

    if (savedColor) {
        document.body.style.backgroundColor = savedColor;
    }
};