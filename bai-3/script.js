function tinhDiem() {
    var a = parseFloat(document.getElementById("text_1").value);
    var b = parseFloat(document.getElementById("text_2").value);
    var nam = document.getElementById("select").value;
    var k;

    if (isNaN(a) || isNaN(b) || a < 0 || a > 10 || b < 0 || b > 10) {
        document.getElementById("result").value = "";
        document.getElementById("display").textContent = "Nhập điểm từ 0 đến 10.";
        return;
    }

    if (nam == "1") {
        k = (a + b * 2) / 3;
    } else if (nam == "2") {
        k = (a * 2 + b * 3) / 5;
    } else {
        k = (a * 3 + b * 4) / 7;
    }

    document.getElementById("result").value = k;

    if (k >= 9) {
        document.getElementById("display").textContent = "Học sinh giỏi";
    } else if (k >= 7) {
        document.getElementById("display").textContent = "Học sinh khá";
    } else if (k >= 5) {
        document.getElementById("display").textContent = "Học sinh trung bình";
    } else {
        document.getElementById("display").textContent = "Học sinh yếu";
    }
}

function xoaDiem() {
    document.getElementById("text_1").value = "";
    document.getElementById("text_2").value = "";
    document.getElementById("select").selectedIndex = 0;
    document.getElementById("result").value = "";
    document.getElementById("display").textContent = "";
}