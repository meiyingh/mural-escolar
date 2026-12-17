
/* =========================================
   1. SELEÇÃO DOS ELEMENTOS HTML
========================================= */

const messageForm = document.getElementById("message-form");

const authorName = document.getElementById("author-name");
const authorRole = document.getElementById("author-role");
const messageCategory = document.getElementById("message-category");
const messageText = document.getElementById("message-text");

const messageBoard = document.getElementById("message-board");

const counterNumber = document.getElementById("counter-number");

const currentCharacters = document.getElementById("current-characters");

const filterButtons = document.querySelectorAll(".filter-btn");

const emptyMessage = document.getElementById("empty-message");


/* =========================================
   2. ARMAZENAMENTO DE MENSAGENS
========================================= */

// Recupera as mensagens salvas no navegador.

let messages = JSON.parse(
    localStorage.getItem("muralMessages")
) || [];


/* =========================================
   3. NOMES DAS CATEGORIAS
========================================= */

const categoryNames = {
    agradecimento: "Agradecimento",
    natal: "Boas festas",
    despedida: "Despedida",
    inspiracao: "Inspiração"
};


/* =========================================
   4. SALVAR MENSAGENS
========================================= */

function saveMessages() {

    localStorage.setItem(
        "muralMessages",
        JSON.stringify(messages)
    );

}


/* =========================================
   5. CRIAR CARTÃO DE MENSAGEM
========================================= */

function createMessageCard(message) {

    // Criação do elemento principal.

    const card = document.createElement("article");

    card.classList.add(
        "message-card",
        message.category
    );


    // Categoria da mensagem.

    const category = document.createElement("span");

    category.classList.add("message-category");

    category.textContent =
        categoryNames[message.category] || "Mensagem";


    // Título do cartão.

    const title = document.createElement("h3");

    title.textContent = "Uma mensagem especial";


    // Conteúdo da mensagem.

    const content = document.createElement("p");

    content.textContent = message.text;


    // Nome do autor.

    const author = document.createElement("span");

    author.classList.add("message-author");

    author.textContent = message.author;


    // Identificação do autor.

    const role = document.createElement("span");

    role.classList.add("message-role");

    role.textContent = message.role;


    // Organização dos elementos.

    card.appendChild(category);
    card.appendChild(title);
    card.appendChild(content);
    card.appendChild(author);
    card.appendChild(role);


    return card;

}


/* =========================================
   6. EXIBIR MENSAGENS NO MURAL
========================================= */

function renderMessages(filter = "todos") {

    // Limpa os cartões existentes.

    messageBoard.innerHTML = "";


    // Filtra as mensagens de acordo com a categoria.

    const filteredMessages = filter === "todos"
        ? messages
        : messages.filter(message =>
            message.category === filter
        );


    // Percorre as mensagens e cria os cartões.

    filteredMessages.forEach(message => {

        const card = createMessageCard(message);

        messageBoard.appendChild(card);

    });


    // Atualiza o contador.

    updateMessageCounter();


    // Exibe ou oculta a mensagem de vazio.

    if (filteredMessages.length === 0) {

        emptyMessage.classList.remove("hidden");

    } else {

        emptyMessage.classList.add("hidden");

    }

}


/* =========================================
   7. ATUALIZAR CONTADOR DE MENSAGENS
========================================= */

function updateMessageCounter() {

    counterNumber.textContent = messages.length;

}


/* =========================================
   8. PUBLICAR NOVA MENSAGEM
========================================= */

messageForm.addEventListener("submit", function(event) {

    // Impede o recarregamento da página.

    event.preventDefault();


    // Captura os valores dos campos.

    const name = authorName.value.trim();

    const role = authorRole.value;

    const category = messageCategory.value;

    const text = messageText.value.trim();


    // Validação dos campos.

    if (!name || !role || !category || !text) {

        alert("Por favor, preencha todos os campos.");

        return;

    }


    // Cria o objeto da mensagem.

    const newMessage = {

        id: Date.now(),

        author: name,

        role: role,

        category: category,

        text: text,

        date: new Date().toLocaleDateString("pt-BR")

    };


    // Adiciona a nova mensagem ao início da lista.

    messages.unshift(newMessage);


    // Salva no navegador.

    saveMessages();


    // Atualiza o mural.

    renderMessages();


    // Limpa o formulário.

    messageForm.reset();


    // Reinicia o contador de caracteres.

    currentCharacters.textContent = "0";


    // Retorna o filtro para todas as mensagens.

    filterButtons.forEach(button => {

        button.classList.remove("active");

        if (button.dataset.filter === "todos") {

            button.classList.add("active");

        }

    });


    // Confirma a publicação.

    alert("Sua mensagem foi publicada com sucesso!");


    // Leva o visitante até o mural.

    document.getElementById("mural").scrollIntoView({

        behavior: "smooth"

    });

});


/* =========================================
   9. FILTROS DE CATEGORIA
========================================= */

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        // Remove a classe ativa dos outros botões.

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        // Ativa o botão selecionado.

        this.classList.add("active");


        // Captura a categoria escolhida.

        const selectedFilter = this.dataset.filter;


        // Atualiza o mural.

        renderMessages(selectedFilter);

    });

});


/* =========================================
   10. CONTADOR DE CARACTERES
========================================= */

messageText.addEventListener("input", function() {

    const totalCharacters = this.value.length;

    currentCharacters.textContent = totalCharacters;

});


/* =========================================
   11. CARREGAR MENSAGENS AO ABRIR O SITE
========================================= */

function initializeMural() {

    // Recupera e exibe as mensagens salvas.

    renderMessages();


    // Inicializa o contador.

    updateMessageCounter();

}


// Inicializa o mural.

initializeMural();
