const marcas = ["Prada", "Gucci", "Louis Vuitton", "Balenciaga", "Dior", "Versace"];
let carrito = [];
let contador = 0;

const contenedor = document.querySelector(".productos");

marcas.forEach(marca => {
    for(let i = 1; i <= 10; i++) {

        const precio = Math.floor(Math.random() * 15000) + 5000;

        const producto = document.createElement("div");
        producto.classList.add("producto");

        producto.innerHTML = `
            <img src="https://source.unsplash.com/400x400/?luxury,fashion,${marca}" alt="${marca}">
            <h3>${marca} Producto ${i}</h3>
            <p>Q${precio.toLocaleString()}</p>
            <button onclick="agregarAlCarrito('${marca} Producto ${i}', ${precio})">
                Agregar al carrito
            </button>
        `;

        contenedor.appendChild(producto);
    }
});

function agregarAlCarrito(nombre, precio){
    carrito.push({nombre, precio});
    contador++;
    document.getElementById("contador").textContent = contador;
}

function mostrarCarrito(){
    const lista = document.getElementById("listaCarrito");
    const total = document.getElementById("total");
    lista.innerHTML = "";
    let suma = 0;

    carrito.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.nombre + " - Q" + item.precio.toLocaleString();
        lista.appendChild(li);
        suma += item.precio;
    });

    total.textContent = "Total: Q" + suma.toLocaleString();
    document.getElementById("modalCarrito").style.display = "block";
}

function cerrarCarrito(){
    document.getElementById("modalCarrito").style.display = "none";
}

function finalizarCompra(){
    alert("Compra realizada con éxito. Gracias por confiar en Casa Milan.");
    carrito = [];
    contador = 0;
    document.getElementById("contador").textContent = 0;
}