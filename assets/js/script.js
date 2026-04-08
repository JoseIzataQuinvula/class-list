function trocar(id) {
    // Esconde todas as telas
    document.querySelectorAll('.tela').forEach(t => t.style.display = 'none');
    // Mostra a selecionada
    document.getElementById(id).style.display = 'block';
}

// 1. Operações
function calcBasico() {
    const v1 = document.getElementById('n1').value;
    const v2 = document.getElementById('n2').value;
    const op = document.getElementById('op').value;
    const lista = document.getElementById('histBasico');

    if (v1 === "" || v2 === "") return;

    const n1 = parseFloat(v1);
    const n2 = parseFloat(v2);
    let r;

    if (op === '+') r = n1 + n2;
    else if (op === '-') r = n1 - n2;
    else if (op === '*') r = n1 * n2;
    else if (op === '/') r = n2 !== 0 ? n1 / n2 : "Erro: Div/0";

    const li = document.createElement('li');
    li.innerText = `${n1} ${op} ${n2} = ${r}`;
    lista.prepend(li);
}

// 2. 1º Grau
function resolver1() {
    const va = document.getElementById('a1').value;
    const vb = document.getElementById('b1').value;
    const lista = document.getElementById('hist1');

    if (va === "" || vb === "") return;
    const a = parseFloat(va);
    const b = parseFloat(vb);

    const li = document.createElement('li');
    if (a === 0) {
        li.innerText = `Erro: ${a}x + ${b} = 0 (a não pode ser 0)`;
    } else {
        let x = -b / a;
        li.innerText = `${a}x + ${b} = 0 | x = ${x.toFixed(2)}`;
    }
    lista.prepend(li);
}

// 3. 2º Grau
function resolver2() {
    const va = document.getElementById('a2').value;
    const vb = document.getElementById('b2').value;
    const vc = document.getElementById('c2').value;
    const lista = document.getElementById('hist2');

    if (va === "" || vb === "" || vc === "") return;
    const a = parseFloat(va);
    const b = parseFloat(vb);
    const c = parseFloat(vc);
    const li = document.createElement('li');

    if (a === 0) {
        li.innerText = "Erro: 'a' deve ser diferente de 0";
    } else {
        const d = (b * b) - (4 * a * c);
        if (d < 0) {
            li.innerText = `[a:${a} b:${b} c:${c}] -> Delta Negativo (${d})`;
        } else {
            const x1 = (-b + Math.sqrt(d)) / (2 * a);
            const x2 = (-b - Math.sqrt(d)) / (2 * a);
            li.innerText = `${a}x² + ${b}x + ${c} = 0 | x1: ${x1.toFixed(2)} | x2: ${x2.toFixed(2)}`;
        }
    }
    lista.prepend(li);
}