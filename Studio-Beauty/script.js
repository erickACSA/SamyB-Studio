// MENU MOBILE

const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".menu");

if(menuBtn){

menuBtn.addEventListener("click", ()=>{

    menu.classList.toggle("ativo");

});

}


// fechar menu ao clicar

document.querySelectorAll(".menu a").forEach(link=>{

    link.addEventListener("click",()=>{

        menu.classList.remove("ativo");

    });

});




// ===============================
// CARROSSEL DE FUNDO DO HERO
// ===============================


const imagensHero = [

"img/studio1.jpeg",

"img/studio2.jpeg",

"img/cabelo1.jpeg",

"img/cabelo2.jpeg"

];


let imagemAtual = 0;


const hero = document.querySelector(".hero");



function trocarImagem(){


imagemAtual++;


if(imagemAtual >= imagensHero.length){

    imagemAtual = 0;

}



hero.style.background = `

linear-gradient(

rgba(255,235,242,.55),

rgba(255,248,245,.80)

),

url('${imagensHero[imagemAtual]}')

`;



hero.style.backgroundSize = "cover";

hero.style.backgroundPosition = "center";


}



setInterval(trocarImagem,5000);


// ANIMAÇÃO AO ROLAR


const elementos = document.querySelectorAll(
".service-card, .preco-card, .galeria img, .agenda-cards div, .diferenciais-grid div"
);



function animar(){

elementos.forEach(el=>{


let topo = el.getBoundingClientRect().top;


if(topo < window.innerHeight - 100){


el.style.opacity="1";

el.style.transform="translateY(0)";


}


});


}



window.addEventListener("scroll",animar);

animar();