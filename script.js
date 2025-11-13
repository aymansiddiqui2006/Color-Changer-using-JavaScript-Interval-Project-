const body = document.getElementById('body');
const start = document.getElementById('start');
const stop = document.getElementById('stop');

const colors = function () {
    const hex = "0123456789ABCDEF";
    let hexcolor = "#";
    for (let i = 0; i < 6; i++) {
        hexcolor += hex[Math.floor(Math.random() * 16)];
    }
    return hexcolor;
}

let st;
const startchange = function () {
    st = setInterval(bodi, 2000)
    function bodi() {
        document.body.style.backgroundColor = colors();
    }

}

const stopchange = function () {
    clearInterval(st);
}

start.addEventListener('click', startchange);
stop.addEventListener('click', stopchange);