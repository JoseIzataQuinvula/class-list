function calcBasico() {
    const n1 = parseFloat(document.getElementById('n1').value);
    const n2 = parseFloat(document.getElementById('n2').value);
    const op = document.getElementById('op').value;
    let r;
    
    if (isNaN(n1) || isNaN(n2)) return;

    if (op === '+') r = n1 + n2;
    else if (op === '-') r = n1 - n2;
    else if (op === '*') r = n1 * n2;
    else if (op === '/') r = n2 !== 0 ? n1 / n2 : "Div/0";
    
    document.getElementById('resBasico').innerText = r;
}

function resolver1Grau() {
    const a = parseFloat(document.getElementById('a1').value);
    const b = parseFloat(document.getElementById('b1').value);
    const display = document.getElementById('res1');

    if (a === 0 || isNaN(a)) {
        display.innerText = "Inválido";
        return;
    }
    display.innerText = "x = " + (-b / a).toFixed(2);
}

function resolver2Grau() {
    const a = parseFloat(document.getElementById('a2').value);
    const b = parseFloat(document.getElementById('b2').value);
    const c = parseFloat(document.getElementById('c2').value);
    const display = document.getElementById('res2');

    if (a === 0 || isNaN(a)) {
        display.innerText = "Não é 2º grau";
        return;
    }

    const delta = (b * b) - (4 * a * c);
    
    if (delta < 0) {
        display.innerText = "Delta negativo: sem raízes reais";
    } else {
        let x1 = (-b + Math.sqrt(delta)) / (2 * a);
        let x2 = (-b - Math.sqrt(delta)) / (2 * a);
        display.innerText = "x1: " + x1.toFixed(2) + " | x2: " + x2.toFixed(2);
    }
}