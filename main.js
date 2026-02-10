let result = document.querySelector('.result');

let slopCalc = document.querySelector('.slop .calc');
slopCalc.onclick = () => {
    slop();
}

function slop() {
    result.style.padding = '20px';
    result.innerHTML = ``;
    result.style.color = '#662249'

    let x0 = parseInt(document.querySelector('.slop #x0').value);
    let xEnd = parseInt(document.querySelector('.slop #xEnd').value);
    let y0 = parseInt(document.querySelector('.slop #y0').value);
    let yEnd = parseInt(document.querySelector('.slop #yEnd').value);

    if (!isNaN(x0) && !isNaN(xEnd) && !isNaN(y0) && !isNaN(yEnd)) {        
        let dx = xEnd - x0;
        let dy = yEnd - y0;
        let m = dy / dx;
        let sx, sy;

        if (Math.abs(dx) > Math.abs(dy)) {
            sx = xEnd >= x0 ? 1 : -1;
            sy = m * sx;
        } else {
            sy = yEnd >= y0 ? 1 : -1;
            sx = sy / m;
        }

        let tempX = x0, tempY = y0;
        result.innerHTML += `(${Math.round(tempX)}, ${Math.round(tempY)})`;
        while (!(Math.round(tempX) === Math.round(xEnd) && Math.round(tempY) === Math.round(yEnd))) {
            tempX += sx;
            tempY += sy;
            result.innerHTML += `, (${Math.round(tempX)}, ${Math.round(tempY)})`;
        }
    } else {
        result.innerHTML = '( ˘︹˘ ) أدخل أرقاماً ثم أعد المحاولة';
        result.style.color = 'rgb(201, 26, 26)'
    }
}