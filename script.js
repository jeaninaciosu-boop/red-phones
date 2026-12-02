
const produtosIniciais = [
    { modelo: "iPhone 17 Pro Max", armazenamento: "256GB - Titânio", preco: 8499.00 },
    { modelo: "iPhone 18 Pro e Pro Max", armazenamento: "512GB - Câmera Pro", preco: 9899.00 },
    { modelo: "iPhone Fold", armazenamento: "Tela Dobrável OLED", preco: 11499.00 },
    { modelo: "iPhone 16e", armazenamento: "128GB - Custo-benefício", preco: 4999.00 }
];

let aparelhos = JSON.parse(localStorage.getItem('redphones_aparelhos')) || produtosIniciais;

const formProduto = document.getElementById('form-produto');
const tabelaProdutos = document.getElementById('tabela-produtos');
const campoBusca = document.getElementById('campo-busca');
const btnCancelar = document.getElementById('btn-cancelar');

function renderizarTabela(filtro = '') {
    if (!tabelaProdutos) return;

    localStorage.setItem('redphones_aparelhos', JSON.stringify(aparelhos));
    tabelaProdutos.innerHTML = '';

    aparelhos
        .filter(item => item.modelo.toLowerCase().includes(filtro.toLowerCase()))
        .forEach((item) => {
            const indexReal = aparelhos.indexOf(item);
            const precoFormatado = Number(item.preco).toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
            });

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${item.modelo}</td>
                <td>${item.armazenamento}</td>
                <td>${precoFormatado}</td>
                <td>
                    <button type="button" onclick="prepararEdicao(${indexReal})">Editar</button>
                </td>
            `;
            tabelaProdutos.appendChild(tr);
        });
}

if (formProduto) {
    formProduto.addEventListener('submit', function(evento) {
        evento.preventDefault();

        const id = document.getElementById('produto-id').value;
        const modelo = document.getElementById('modelo').value.trim();
        const armazenamento = document.getElementById('armazenamento').value.trim();
        const preco = parseFloat(document.getElementById('preco').value);

        if (!modelo || !armazenamento || isNaN(preco)) {
            alert("Por favor, preencha todos os campos corretamente.");
            return;
        }

        if (id !== '') {
            aparelhos[id] = { modelo, armazenamento, preco };
            alert("Aparelho atualizado com sucesso!");
        } else {
            aparelhos.push({ modelo, armazenamento, preco });
            alert("Novo aparelho cadastrado com sucesso!");
        }

        resetarFormulario();
        renderizarTabela(campoBusca ? campoBusca.value : '');
    });

    if (btnCancelar) {
        btnCancelar.addEventListener('click', resetarFormulario);
    }

    if (campoBusca) {
        campoBusca.addEventListener('input', function() {
            renderizarTabela(this.value);
        });
    }

    renderizarTabela();
}

window.prepararEdicao = function(index) {
    const item = aparelhos[index];
    document.getElementById('produto-id').value = index;
    document.getElementById('modelo').value = item.modelo;
    document.getElementById('armazenamento').value = item.armazenamento;
    document.getElementById('preco').value = item.preco;

    document.getElementById('titulo-form').textContent = "Editar Aparelho";
    document.getElementById('btn-salvar').textContent = "Atualizar Produto";
    if (btnCancelar) btnCancelar.style.display = "inline-block";

    window.scrollTo({ top: 0, behavior: 'smooth' });
};

function resetarFormulario() {
    formProduto.reset();
    document.getElementById('produto-id').value = '';
    document.getElementById('titulo-form').textContent = "Cadastrar Novo Aparelho";
    document.getElementById('btn-salvar').textContent = "Salvar Produto";
    if (btnCancelar) btnCancelar.style.display = "none";
}

const botaoCupom = document.getElementById('btn-cupom');
const textoCupom = document.getElementById('mensagem-cupom');

if (botaoCupom) {
    botaoCupom.addEventListener('click', function() {
        textoCupom.textContent = "Cupom ativado! Use o código RED30 no final da compra.";
        botaoCupom.style.display = "none";
    });
}

document.addEventListener('click', function(evento) {
    if (evento.target.classList.contains('btn-interesse')) {
        const modeloEscolhido = evento.target.getAttribute('data-modelo');
        alert(`Ótima escolha! Você selecionou o ${modeloEscolhido}.`);
    }
});


const formContato = document.getElementById('form-contato');

if (formContato) {
    formContato.addEventListener('submit', function(evento) {
        evento.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        if (nome.length < 3) {
            alert("Erro: Por favor, digite um nome com pelo menos 3 letras.");
            return;
        }

        if (!email.includes('@') || !email.includes('.')) {
            alert("Erro: Por favor, insira um endereço de e-mail válido.");
            return;
        }

        if (mensagem.length < 10) {
            alert("Erro: A mensagem precisa ter pelo menos 10 caracteres.");
            return;
        }

        alert(`Obrigado, ${nome}! Sua mensagem foi validada e enviada com sucesso.`);
        formContato.reset();
    });
}
