let botao = document.getElementById("botaoTema");
let icone = document.getElementById("iconeTema");
let textoBotao = document.getElementById("textoBotao");

botao.addEventListener("click", function() {

    // Adiciona ou remove o modo escuro
    document.body.classList.toggle("escuro");

    // Verifica se o modo escuro está ativo
    if (document.body.classList.contains("escuro")) {

        // Atualiza o ícone
        icone.classList.remove("fa-moon");
        icone.classList.add("fa-sun");

        // Atualiza o texto
        textoBotao.textContent = "Modo claro";

    } else {

        // Retorna o ícone da lua
        icone.classList.remove("fa-sun");
        icone.classList.add("fa-moon");

        // Retorna o texto
        textoBotao.textContent = "Modo escuro";

    }

});



let cursor = document.getElementById("cursor");

document.addEventListener("mousemove", function(evento) {

    cursor.style.left = evento.clientX + "px";
    cursor.style.top = evento.clientY + "px";

});



let linksMenu = document.querySelectorAll(".navbar-nav .nav-link");

linksMenu.forEach(function(link) {

    link.addEventListener("click", function() {

        let menu = document.getElementById("menuNavbar");

        if (menu.classList.contains("show")) {

            let navbar = bootstrap.Collapse.getInstance(menu);

            if (navbar) {
                navbar.hide();
            }

        }

    });

});

