let lista = JSON.parse(localStorage.getItem('classlist_data')) || [];
let meta = localStorage.getItem('classlist_meta') || 0;

window.onload = function() {
    document.getElementById('nome').addEventListener('input', filtrarEntrada);
    document.getElementById('sobrenome').addEventListener('input', filtrarEntrada);

    if (meta > 0) {
        if (lista.length >= meta) {
            mostrar('passo3');
            renderizar();
        } else {
            mostrar('passo2');
            atualizarHeader();
        }
    }
};

function filtrarEntrada(e) {
    e.target.value = e.target.value.replace(/[0-9!@#$%^&*()_+={}\[\]:;"'<>,.?\/\\|`~]/g, '');
}

function mostrar(id) {
    document.querySelectorAll('.container').forEach(c => c.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}

function iniciar() {
    const q = parseInt(document.getElementById('qtdTotal').value);
    if (isNaN(q) || q <= 0) return;
    meta = q;
    localStorage.setItem('classlist_meta', meta);
    mostrar('passo2');
    atualizarHeader();
}

function proximo() {
    let nome = document.getElementById('nome').value.trim();
    let sobrenome = document.getElementById('sobrenome').value.trim();
    let data = document.getElementById('dataNasc').value;
    let classe = document.getElementById('classe').value;
    let periodo = document.getElementById('periodo').value;
    let genero = document.getElementById('genero').value;

    if (!nome || !sobrenome || !data || !classe || !periodo || !genero) {
        alert("Preencha todos os campos.");
        return;
    }

    lista.push({
        nomeCompleto: `${nome} ${sobrenome}`,
        nasc: data,
        classe: classe,
        periodo: periodo,
        genero: genero
    });

    localStorage.setItem('classlist_data', JSON.stringify(lista));

    if (lista.length < meta) {
        document.querySelectorAll('#passo2 input, #passo2 select').forEach(i => i.value = "");
        atualizarHeader();
    } else {
        mostrar('passo3');
        renderizar();
    }
}

function renderizar() {
    const corpo = document.getElementById('corpoTabela');
    corpo.innerHTML = "";
    lista.forEach(a => {
        const linha = `<tr>
            <td>${a.nomeCompleto}</td>
            <td>${a.nasc}</td>
            <td>${a.classe}</td>
            <td>${a.periodo}</td>
            <td>${a.genero}</td>
        </tr>`;
        corpo.innerHTML += linha;
    });
}

function atualizarHeader() {
    document.getElementById('contadorTitulo').innerText = `Aluno ${lista.length + 1} de ${meta}`;
}

function resetar() {
    if (confirm("Resetar sistema?")) {
        localStorage.clear();
        location.reload();
    }
}