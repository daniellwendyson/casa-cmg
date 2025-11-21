function sim() {
    alert('TE AMO MUITO');
}

let flag = 1;
const n = document.getElementById("nao");

function nope() {
    if (flag === 1) {
        n.style.top = "65%";
        n.style.left = "20%";
        flag = 2;
    } else if (flag === 2) {
        n.style.top = "80%";
        n.style.left = "70%";
        flag = 3;
    } else if (flag === 3) {
        n.style.top = "60%";
        n.style.left = "60%";
        flag = 4;
    } else if (flag === 4) {
        n.style.top = "75%";
        n.style.left = "30%";
        flag = 5;
    } else if (flag === 5) {
        n.style.top = "80%";
        n.style.left = "70%";
        flag = 6;
    } else {
        n.style.top = "70%";
        n.style.left = "50%";
        flag = 1;
    }
}