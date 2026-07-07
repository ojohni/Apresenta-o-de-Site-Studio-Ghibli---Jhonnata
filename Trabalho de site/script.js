const pesquisa = document.getElementById("pesquisa");
const filmes = document.querySelectorAll(".filme");

pesquisa.addEventListener("keyup", function(){

    let texto = pesquisa.value.toLowerCase();

    filmes.forEach(function(filme){

        let nome = filme.innerText.toLowerCase();

        if(nome.indexOf(texto) != -1){
            filme.style.display = "block";
        }else{
            filme.style.display = "none";
        }

    });

});

function ordenar(){

    let catalogo = document.getElementById("catalogo");

    let lista = [];

    for(let i = 0; i < catalogo.children.length; i++){
        lista.push(catalogo.children[i]);
    }

    lista.sort(function(a, b){

        if(a.innerText > b.innerText){
            return 1;
        }

        if(a.innerText < b.innerText){
            return -1;
        }

        return 0;

    });

    for(let i = 0; i < lista.length; i++){
        catalogo.appendChild(lista[i]);
    }

}