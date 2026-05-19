let ventas = [];

const servicios = [
  "Tiquetes Aéreos",
  "Hospedaje",
  "Alquiler de Vehículos",
  "Pasadías Turísticos"
];

function agregarVenta() {

  const nombre = document.getElementById("nombre").value.trim();
  const servicio = parseInt(document.getElementById("servicio").value);
  const valor = parseFloat(document.getElementById("valor").value);

  if (!nombre || isNaN(valor)) return;

  ventas.push({
    nombre,
    servicio: servicios[servicio],
    valor
  });

  document.getElementById("nombre").value = "";
  document.getElementById("valor").value = "";

  render();
}

function render() {

  const lista = document.getElementById("lista");

  let total = 0;
  let html = "";

  for (let i = 0; i < ventas.length; i++) {
    html += `<p>${ventas[i].nombre} — ${ventas[i].servicio} — $${ventas[i].valor}</p>`;
    total += ventas[i].valor;
  }

  document.getElementById("totalVentas").innerText = total;
  document.getElementById("cantidadVentas").innerText = ventas.length;

  lista.innerHTML = html;
}

function reiniciar() {
  ventas = [];
  render();
}