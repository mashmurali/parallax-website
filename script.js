let text = document.getElementById(`text`);
let leaf = document.getElementById(`leaf`);
let hill1 = document.getElementById(`hill1`);
let hill4 = document.getElementById(`hill4`);
let hill5 = document.getElementById(`hill5`);
let tree1 = document.getElementById(`tree1`);
let tree2 = document.getElementById(`tree2`);
let hill6 = document.getElementById(`hill6`);
let land1 = document.getElementById(`land1`);
let land2 = document.getElementById(`land2`);



window.addEventListener(`scroll`, () => {
    let value = window.scrollY;

    text.style.marginTop = value * 3 + `px`;
    leaf.style.left = value * 1.5 + `px`;
    hill4.style.left = value * -1.5 + `px`;
    hill5.style.left = value * 1.5 + `px`;
    hill1.style.top = value * 1.8 + `px`;
    tree1.style.left = value * -1.5 + `px`;
    tree2.style.top = value * -1 + `px`;
    tree2.style.left = value * 1.5 + `px`;
    tree1.style.top = value * -1.5 + `px`;
    hill6.style.top = value * 1.5 + `px`;
    hill6.style.left = value * -1.5 + `px`;
    land1.style.left = value * 1.5 + `px`;
    land2.style.left = value * -1.5 + `px`;


});

