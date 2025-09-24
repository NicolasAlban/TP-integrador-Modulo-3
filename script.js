    const productos = [
      "Teclado",
      "mousee",
      "Mousepad",
      "Notebook Lenovo",
      "Switch TP-Link",
      "Auriculares"
    ];

    const tabla = document.getElementById("tabla-productos");

    // Crear 5 filas
    for (let i = 0; i < 5; i++) {
      let fila = document.createElement("tr");

      // Cantidad
      let tdCantidad = document.createElement("td");
      tdCantidad.innerHTML = `<input type="number" min="0" value="0" class="cantidad">`;
      fila.appendChild(tdCantidad);

      // Producto
      let tdProducto = document.createElement("td");
      let select = `<select class="producto"><option value="">Seleccionar Producto</option>`;
      productos.forEach(p => {
        select += `<option value="${p}">${p}</option>`;
      });
      select += `</select>`;
      tdProducto.innerHTML = select;
      fila.appendChild(tdProducto);

      // Precio Unitario
      let tdPrecioU = document.createElement("td");
      tdPrecioU.innerHTML = `<input type="number" min="0" value="0" class="precio-unitario">`;
      fila.appendChild(tdPrecioU);

      // Precio total fila
      let tdPrecio = document.createElement("td");
      tdPrecio.innerHTML = `<span class="precio">0.00</span>`;
      fila.appendChild(tdPrecio);

      tabla.appendChild(fila);
    }

    function calcularTotal() {
      let subtotal = 0;
      const cantidades = document.querySelectorAll(".cantidad");
      const preciosU = document.querySelectorAll(".precio-unitario");
      const precios = document.querySelectorAll(".precio");

      for (let i = 0; i < cantidades.length; i++) {
        const cantidad = parseFloat(cantidades[i].value) || 0;
        const precioU = parseFloat(preciosU[i].value) || 0;
        const precio = cantidad * precioU;
        precios[i].textContent = precio.toFixed(2);
        subtotal += precio;
      }

      const iva = subtotal * 0.21;
      const total = subtotal + iva;
      const ahora12 = total / 12;
      const ahora18 = (total * 1.75) / 18;

      document.getElementById("subtotal").textContent = subtotal.toFixed(2);
      document.getElementById("iva").textContent = iva.toFixed(2);
      document.getElementById("total").textContent = total.toFixed(2);
      document.getElementById("ahora12").textContent = ahora12.toFixed(2);
      document.getElementById("ahora18").textContent = ahora18.toFixed(2);
    }

    function imprimir() {
      window.print();
    }

    async function exportarPDF() {
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      let cliente = document.getElementById("cliente").value || "Cliente no especificado";

      doc.setFontSize(14);
      doc.text("Presupuesto de Equipos", 20, 20);
      doc.setFontSize(12);
      doc.text("Cliente: " + cliente, 20, 30);

      let y = 40;
      const filas = document.querySelectorAll("#tabla-productos tr");
      filas.forEach((fila) => {
        const cantidad = fila.querySelector(".cantidad").value;
        const producto = fila.querySelector(".producto").value;
        const precioU = fila.querySelector(".precio-unitario").value;
        const precio = fila.querySelector(".precio").textContent;
        if (cantidad > 0 && producto !== "") {
          doc.text(`${cantidad} x ${producto} - $${precioU} c/u = $${precio}`, 20, y);
          y += 10;
        }
      });

      y += 10;
      doc.text("Subtotal: $" + document.getElementById("subtotal").textContent, 20, y);
      y += 10;
      doc.text("IVA: $" + document.getElementById("iva").textContent, 20, y);
      y += 10;
      doc.text("Total: $" + document.getElementById("total").textContent, 20, y);
      y += 10;
      doc.text("Ahora 12: $" + document.getElementById("ahora12").textContent + " por cuota", 20, y);
      y += 10;
      doc.text("Ahora 18: $" + document.getElementById("ahora18").textContent + " por cuota", 20, y);

      doc.save("presupuesto.pdf");
    }