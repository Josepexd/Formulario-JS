//El punto de partida de este programa es el botón "Calcular".

//1. Almacenamos la referencia al botón en una constante
const btnCalcularPrecio = document.getElementById("calcularPrecio");

//2. Agregamos un "Event Listener" al botón de "Calcular" para controlar lo que sucede cuando el usuario hace clic en él.

btnCalcularPrecio.addEventListener("click", function(e){
    //3. Evitamos que el formulario se envíe y recargue la página
    e.preventDefault(); //El form no se manda

    //4. Capturamos los valores de los campos que el usuario introdujo en los campos del formulario

    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const iva = document.getElementById("iva").value;

    //5. Establecer el valor del IVA
    let valorIva = 0;

    if(iva == 1){
        valorIva = 0.13;//IVA del 13%
    }
    else{
        valorIva = 0//Sin IVA
    }

    //6. Calcular precios
    //Calcular IVA del producto

    if(precio >= 0){
            //7. Mostrar el resultado al usuario

        const precioFinal = precio + (precio*valorIva)
        document.getElementById("nombreProducto").textContent = nombre;
    document.getElementById("precioOriginal").textContent = precio.toFixed(2);
    document.getElementById("precioFinal").textContent = precioFinal.toFixed(2);
    
    document.getElementById("resultados").classList.remove("d-none");
    }else{
        alert("No se pueden agragar valores negativos o nulos");
    }
    
    
});