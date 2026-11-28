//Clase abstracta Plato
class Plato{
    constructor(nombre, precio){
        if(new.target === Plato){
            throw new TypeError("No se puede instanciar la clase abstracta Plato");
        }
        this.nombre = nombre;
        this.precio = precio;

    }

    //Contrato: todo plato tiene un icono, pero cada subclase debe definirlo
    icono(){
        throw new Error(`${this.constructor.name} debe implementar el método icono ()`);
    }
}

//Subclases concretas de Plato
class Hamburguesa extends Plato{
    icono(){
        return "🍔";
    }
}

class Pizza extends Plato{
    icono(){
        return "🍕";
    }
}

class Bebida extends Plato{
    icono(){
        return "🥤";
    }
}

//Interacción con la página principal
const platos =[];
const formulario = document.getElementById("formulario");
const carta = document.getElementById("carta");
const toast = document.getElementById("toast");
let animar = {plato: null, clase:""};

function campo(id){
    return document.getElementById(id);
}

//activar toast y mostrar la información
function avisar(tipo, texto){
    toast.className = "";
    void toast.offsetWidth; // Restaurar animación
    toast.className = tipo;
    toast.textContent = texto;
}

function pesos(valor){
    return "$" + valor.toLocaleString("es-CO");
    
}

//Crea etiqueta para imprimir tarjeta
function el(etiqueta, clase, texto){
    const nodo = document.createElement(etiqueta);
    nodo.className = clase;
    if(texto !== undefined)  nodo.textContent = texto;
    return nodo;
}

//Funcion dibujar cada comanda en un tarjeta
function dibujar() {
  carta.innerHTML = "";
  if (platos.length === 0) {
    carta.append(el("p", "vacio", "El menú está vacío. Agrega el primer plato."));
  }
  for (const p of platos) {
    const tarjeta = el("article", "tarjeta");
    if (p === animar.plato) tarjeta.classList.add(animar.clase);
    const info = el("div", "info");
    info.append(el("b", "", p.nombre), el("small", "", p.constructor.name));
    tarjeta.append(el("span", "ico", p.icono()), info, el("span", "precio", pesos(p.precio)));
    carta.append(tarjeta);
  }
  animar = { plato: null, clase: "" };   // cada animación se usa una sola vez
}

formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const tipo = campo("tipo").value;
    const nombre = campo("nombre").value;
    const precio = Number(campo("precio").value);

    let plato;
    if(tipo === "Hamburguesa") plato = new Hamburguesa(nombre, precio);
    else if(tipo === "Pizza") plato = new Pizza(nombre, precio);
    else plato = new Bebida(nombre, precio);

    platos.push(plato);
    animar = { plato, clase: "entra" };
    dibujar();
    avisar("ok", `Se agregó ${plato.icono()} ${plato.nombre} al menú`);
    formulario.reset();
});

dibujar();