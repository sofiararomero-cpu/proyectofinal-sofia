//array donde guardamos los libros
let carrito = [];
//let palabra para crear una variable que puede cambiar su valor
//en este caso creó una variable llamada carito que será un arreglo vacio

//botones agregar
let botones = document.querySelectorAll(".agregar-carrito");
//creó una variable llamada botenes
//document estoy mandando a llamar toda la pagina web
//queySelectorAll va a buscar todos los elementoa que coincidan a que?
// a lo que esta dentro del parentesis, que ese es el nombre que creamos en html
//entonces hace eato: Busca en rodo el HRML todos los elementos que tengan la clase "gregar -carrito" y guardalos en la variable botones

//elementos del modal
let modal = document.getElementById("modal-carrito");
//getElementoById() busca un elemento en el HTML que tenga ese ID dentro del parentesis, o sea modal-carrito que esta en html, cuando lo encuentra lo guarda en la variable modal
let lista = document.getElementById("lista-carrito");
let totalElemento = document.getElementById("total");
let cerrar = document.getElementById("cerrar-carrito");
//icono del carrito
let iconoCarrito = document.getElementById("icono-carrito");
//mismo caso para los otros 3
// para que hace eso? JS busca elementos del HTML para poder controlarlos o modificarlos, como: mostrar u ocultar  elementos, cambiar texto , agregar contenido nuevo, etc.

//abrir carrito desde icono
iconoCarrito.addEventListener("click", function (e) {

    e.preventDefault();

    modal.style.display = "flex";
});
//Ocupamos la variable que creamos arriba llamada iconoCarrito  que seria la representación de la patita o del carrito, dentro del parentesis addEventListener es la funcion que permite que algo suceda cuando pasa un evento en ese elemento. Al hacer click function (e)  lo que queremos que pase cuando ocurre el evento. Esto se llama funcion callback. entonces  la e representa el evento que pasara.
//e.prevent(); entonces se ocupa para que no haga el efecto que esta por default en html, o sea navagar y poder ocupar o abrir el carrito.
//Entonces modal.style.display-"flex"; acuerdense que modal es la variable que cree
// Recuerda que en CSS modal-carrito lo oculta con display none, y con esta linea cambiamos a display flex pero cuando? al click


//cerrar carrito
cerrar.addEventListener("click", function () {

    modal.style.display = "none";
});
//ok, ya abrimos con esa accion una interfaz en medio, ahora necesito cerrar, por eso esra lineas. Declare arriba cerra, lo mando a llamar. Misma explicación que la anterior pero en este caso actua el boton para cerrar, por eso none

// Aqui viene lo bueno , ear lo chido que hace todo 
//BOTONES AGREGAR
botones.forEach(function(boton){
    //mando a llamara a la variable botones, bien, foreach  es un ciclo especial para java, aquí hará que recorra cada botón  de la lista, uno por uno
    //functio(boto) ejecuta la función para cada botón individualmente,
    boton.addEventListener("click", function(e) {
        //mismo caso, mando a llamar a boton y recuerden que esa función de addEventListener("click", functiom (e)es al accionar es al accionar con el click 
        e.preventDefault();

        //Para que no se vaya a otro lado
        let libro = boton.closest(".libros_libros, .cont_recomendaciones div");
        //Seguimos con libros, donde ocupamos al boton y con closet busca el contenedo más cercano que coincida con el selector. De donde? de libros_libros que es el contenedor de html y de recomendaciones, pero aqui cre que lo eliminaremos el que explique
        let titulo = libro.querySelector("h3").textContent;
        //extrar información; querySelector (h3) busca la etiqueta html h3 dentro del contenedo libro y lo asigna a titulo
        let autor = libro.querySelector("p").textContent;
        //lo mismo de h3
        let precioElemento = libro.querySelector("strong");
        //lo mismo de h3
        let precio = 0;
        // el precio es un avariabñe que hay que fijar en 0. para que el acumulador inicie en 0
        if (precioElemento){
            //si existe un elemento de precio hara:
            precio = precioElemento.textContent
                //esto asigna la cadena de texto que representa el precio a la variable precio. Por ahora precio es todavía un string 
                .replace("$","")
                // replace quita el $ 
                .replace(",","")
            precio = parseFloat(precio);
            //parseFloat ocupa numeros o sea flotantes convierte la cadena en numero decimal

            // para que hacemos eso? pues lo datos en html son string o conocidos como caracteres que som elementos que no podemos sumar y los estamos convirtiendo en flotantes para hacer operaciones

        }
        let producto = {
            titulo: titulo,
            autor: autor,
            precio: precio

        };
        //esto de aqui arriba es un objeto: para almacenar al carrito los atributos que estan dentro, es muy parecido a la estructura de diccionario de python, que seria clave-valor
        carrito.push(producto);
        //carrito es el array que esta arriba, parq que lo ocupo, para ir agregando conforme a los clicks al array, con que método? con push() dentro de el. tengo que decirle que dato agregaré

        mostrarCarrito();
        //Funcion que me aytudara a recorrer el array y después me ayudar a crrea lista dentro de el, del carrito o modal. Sin este el usuario final, no se ve NADA de Nada

        modal.style.display = "flex";
        //Este es el eencargado de que el usuario vea de una vex el carrito, mando a llamar modal.style es para ocupar estilos, recueran eso? y display es en css que hara que muestre un elemento y el fle es para que se muestre el contenedor

    });

});

//MOSTRAR CARRITO
function mostrarCarrito() {
    // Creamos o declaramos una funcion llamada mostrarCarrito siempre pide los parentesis, este ayudará que cada cez que le demos click a comprar, mande la funcion para actualizar

    lista.innerHTML = "";

    //lista en html es el ul e innerHTML  es "todo el elemento que esta en HTML", le asignará los dos "", eso evita que se repita el libro ahora, después se podria hacer que agregue un contador

    let total = 0;
    //los precios los sumaresmos  y ocuparemos total = 0

    carrito.forEach(function (producto) {
        // mi array del carrito. mi ciclo que recorra cada libro one a one
        let item = document.createElement("ul");

        // Crea una variable item y tambien donde le asignaremos un elemento dinámico que esta vacio, que elemento listas, para cuando se agregue aparezcn los libros, por eso ul

        item.textContent = producto.titulo + " - $" + producto.precio;
        //ocupamos la variabñe item y también ocupamos al object llamado producto de arriba o sea, un ejemplo, combre del libro, autos y precio, los datos reales y textContent es el que ayuda a que se vea visible el ul

        lista.appendChild(item);
        //como es lista appenChild lo agrega al final parecido a phyton

        total += producto.precio;
        //como acumulador; total=total+ el precio  que esta en el objeto del producto

    });
    totalElemento.textContent = "$" + total;

    //totalElemento es el <span  id="total">$0</span> dentro del modal.
    // quiero que se vaya actualizando cada vez que le de click entonces solo se agrega esto= "$" modal

}
const header = document.querySelector("header");
//creo una variable llamada header para poder seleccionar la etiqueta

// Se añade clase por defecto al cargar la página
header.classList.add("default");
//permite manipula las clases CSS del elemento.
//y add(default) agrega la calse default.

window.addEventListener("scroll", () => {
    //window representa la ventana del navegador
    //addEvent... es para "escuchar" un evento, pero este evento es el scroll para poder bajar!
    //la flecha me ayuda a que se ejecutará solo cuando hagamos scroll

    if (window.scrollY > 50) {
        //cuando se hace el scroll 50px o más pixeles hacia abajo
        header.classList.add("scrolled"); // este funciona con CSS para cambiar el estilo

        header.classList.remove("default");
        //Si existe mas Clases al mismo tiempo los quita para que no haya problema

    }
    else {
        header.classList.remove("scrolled");
        header.classList.add("default");
        // si no cumple con la condición anterior no hará nada 
    }

});




