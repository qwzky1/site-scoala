console.log("Salut din JavaScript!");
let elevi = 25;
const scoala = "Atelierul";
console.log(elevi);
console.log(scoala);

elevi = 30;
console.log(elevi);
const profesor = "Andrei";
let lectii = 17;
console.log(profesor);
lectii = lectii + 1;
console.log(lectii);
console.log(5 + 3);
const btn = document.querySelector("#btn-schimba");
const titlu = document.querySelector("#titlu-demo");
console.log(btn);
btn.addEventListener("click", function () {
    console.log("Butonul a fost apăsat");
    titlu.textContent = "M-ai apăsat!";
    titlu.style.color = "#e8492f";
    titlu.style.backgroundColor = "#f5ecdb";
});

const btnReset = document.querySelector(".btn-reset");
btnReset.addEventListener("click", function () {
    titlu.textContent = "Salut, vizitatorule!";
    titlu.style.color = "#16140f";
});

const logo = document.querySelector("nav a");
const btnLogo = document.querySelector("#btn-logo");
btnLogo.addEventListener("click", function () {
    logo.textContent = "Atelierul ✦";
});

const titluActual = titlu.textContent;
console.log("Titlul spune acum:", titluActual);



const mesaj = document.querySelector("#mesaj-tema");
const btnTema = document.querySelector("#btn-tema");

btnTema.addEventListener("click", function () {
    mesaj.textContent = "Mesaj activat!";
    mesaj.style.color = "#4e6147";
    console.log("Mesajul a fost aprins");
});


const butonPanou = document.querySelector("#buton-panou");
const panou = document.querySelector("#panou-info1");
butonPanou.addEventListener("click", function () {
    panou.classList.toggle("ascuns");
    butonPanou.textContent = "Comută detaliile";
    console.log("Panoul a fost ascuns");
});

const butonPret = document.querySelector("#buton-pret");
const panouPret = document.querySelector(".panou-pret");
butonPret.addEventListener("click", function () {
    panouPret.classList.toggle("ascuns");
});

const btnDeschide = document.querySelector("#btn-deschide");
const btnInchide = document.querySelector("#btn-inchide");
btnDeschide.addEventListener("click", function () {
    panou.classList.remove("ascuns");
});
btnInchide.addEventListener("click", function () {
    panou.classList.add("ascuns");
});

const esteAscuns = panou.classList.contains("ascuns");
console.log("Panoul e ascuns?", esteAscuns);

const btnFaq = document.querySelector("#btn-faq");
const raspuns = document.querySelector("#raspuns-faq");
btnFaq.addEventListener("click", function () {
    raspuns.classList.toggle("ascuns");
    console.log("Răspuns vizibil?", !raspuns.classList.contains("ascuns"));
});

let scor = 5;
if (scor > 10) {
    console.log("Scor mare!");
} else {
    console.log("Scor mic.");
}

const rol = "profesor";
if (rol === "profesor") {
    console.log("Bine ai venit, profesore!");
} else {
    console.log("Bine ai venit!");
}

const butonToggle = document.querySelector("#buton-toggle");
const panouInfo = document.querySelector("#panou-info2");
butonToggle.addEventListener("click", function () {
    if (panouInfo.classList.contains("ascuns")) {
        panouInfo.classList.remove("ascuns");
        butonToggle.textContent = "Închide"
    } else {
        panouInfo.classList.add("ascuns");
        butonToggle.textContent = "Deschide";
    }
});


const btnLocuri = document.querySelector("#btn-locuri");
const mesajLocuri = document.querySelector("#mesaj-locuri");
let locuriLibere = 1;
btnLocuri.addEventListener("click", function () {
    if (locuriLibere > 0) {
        mesajLocuri.textContent = "Mai sunt locuri libere!";
    } else if (locuriLibere === 0) {
        mesajLocuri.textContent = "Tocmai s-au ocupat toate!";
    } else {
        mesajLocuri.textContent = "Ne pare rău, nu mai sunt locuri.";
    }
});

const btnNumara = document.querySelector("#btn-numara");
const mesajNumar = document.querySelector("#mesaj-numar");
let elevii = 0;
btnNumara.addEventListener("click", function () {
    elevii = elevii + 1;
    mesajNumar.textContent = "Elevi înscriși: " + elevii;
    if (elevii >= 5) {
        mesajNumar.textContent = "Grupă completă! (5 elevi)";
    }
});

const btnMod = document.querySelector("#btn-mod");
const corp = document.querySelector("body");




btnMod.addEventListener("click", function () {
    if (!corp.classList.contains("mod-intunecat")) {
        corp.classList.add("mod-intunecat");              
        btnMod.textContent = "Mod luminos";
    } else {
        corp.classList.remove("mod-intunecat");       
        btnMod.textContent = "Mod întunecat";
    }
});

const carduri = document.querySelectorAll(".card-info");
console.log("Câte carduri:", carduri.length);
carduri.forEach(function (card) {
    console.log("Card:", card.textContent);
});

carduri.forEach(function (card) {
    card.style.color = "#3548ec";
});

carduri.forEach(function (card) {
    card.addEventListener("click", function () {
        card.classList.toggle("activ");
    });
});

const linkuri = document.querySelectorAll("nav a");
linkuri.forEach(function (link) {
    link.style.fontWeight = "bold";
});

carduri.forEach(function (card, i) {
    i++;
    console.log("Cardul numărul", i, "este", card.textContent);
});

carduri.forEach(function (card, i) {
    if (i === 0) {
        card.style.fontSize = "20px";
        } else {
            card.style.fontSize = "16px";
            }
});

const materii = document.querySelectorAll(".materie");
materii.forEach(function (buton) {
    buton.addEventListener("click", function () {
        materii.forEach(function (b) {
            b.classList.remove("selectata");
        });
        buton.classList.add("selectata");
    });
});

const formNume = document.querySelector("#form-nume");
const campNume = document.querySelector("#camp-nume");
const raspunsNume = document.querySelector("#raspuns-nume");
const campEmail = document.querySelector("#camp-email");

formNume.addEventListener("submit", function (event) {
    event.preventDefault();
    const nume = campNume.value;
    const email = campEmail.value;

    if (nume === "") {
            raspunsNume.textContent = "Te rugăm să-ți scrii numele.";            
        }else{        
            if(email===""){
                raspunsNume.textContent = "Te rugăm să-ți scrii e-mailul.";
            }       
        }
    
    if(nume!=="" && email!==""){
            raspunsNume.textContent = "Mulțumim, " + nume + " ("+email+")!";
        }    
});

campNume.addEventListener("input", function () {
    console.log("Acum scrie:", campNume.value);
})


const formNews = document.querySelector("#form-news");
const campNews = document.querySelector("#camp-news");
const raspunsNews = document.querySelector("#raspuns-news");

formNews.addEventListener("submit", function (event) {
    event.preventDefault();
    const email = campNews.value;
    if (email === "") {
        raspunsNews.textContent = "Scrie un email, te rugăm.";
        } else {
            raspunsNews.textContent = "Te-ai abonat cu " + email;
            campNews.value = "";
        }
});




const btnDetalii = document.querySelector("#btn-detalii");
const panouDetalii = document.querySelector("#panou-detalii");


btnDetalii.addEventListener("click", function () {
    panouDetalii.classList.toggle("ascuns");
}); 


const btnInscrie = document.querySelector("#btn-inscrie");
const campElev = document.querySelector("#camp-elev");
const mesajInscriere = document.querySelector("#mesaj-inscriere");
const listaElevi = document.querySelector("#lista-elevi");

btnInscrie.addEventListener("click", function () {
    const nume = campElev.value;
    if (nume === "") {
        mesajInscriere.textContent = "Scrie un nume, te rugăm.";
    } else {
        const elementNou = document.createElement("li");
        elementNou.textContent = nume;
        listaElevi.appendChild(elementNou);
        campElev.value = "";
        const cati = listaElevi.querySelectorAll("li").length;
        mesajInscriere.textContent = "S-au înscris " + cati + " elevi.";

        const toti = listaElevi.querySelectorAll("li");
        toti.forEach(function (el) {
            el.style.fontWeight = "bold";
        })
    }
});

const btnSterge = document.querySelector("#btn-sterge");

btnSterge.addEventListener("click", function () {
    if (listaElevi.querySelectorAll("li").length === 0) {
        mesajInscriere.textContent = "Lista e deja goală.";
        return;
    }
  listaElevi.textContent = "";
  mesajInscriere.textContent = "Lista a fost golită.";
});   





    








