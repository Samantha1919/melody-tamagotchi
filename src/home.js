const element = document.getElementById("percent");

let percent = 4;

element.textContent = percent + "%"; // je recup la valeur du pourcnt en js et je laffiche dans le html

setInterval(() => {
    percent--; // jaugmente la valeur de ce pourcentage ttes les 5 sec

    element.textContent = percent + "%"; // jaffiche la variabke dcp qui est modiifie tt les 5 sec et je laffiche en html


if (percent <= 0){
    element.textContent = "you are dead";
}
}, 5000);
