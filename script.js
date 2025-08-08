fetch("/menu")
  .then(response => response.json())
  .then(data => {
    console.log("Platos del menú:", data);
    // Aquí podrías renderizar los platos en pantalla
  });
function reservarMesa(event) {
  event.preventDefault();
  const mensaje = document.getElementById("mensaje-reserva");
  mensaje.textContent = "¡Gracias! Tu reserva ha sido registrada.";
  setTimeout(() => {
    mensaje.textContent = "";
    event.target.reset();
  }, 3000);
}
// Efecto fade-in al hacer scroll
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".fade-in");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));
});

// Datos ficticios para platos típicos
const platos = ['Encocado de camarón', 'Cazuela de mariscos', 'Arroz con coco y pescado', 'Sancocho de bagre', 'Tostones con ceviche'];
const ventas = [120, 95, 150, 80, 110];

// Gráfico de barras: Ventas de Platos
const barCtx = document.getElementById('barChart').getContext('2d');
new Chart(barCtx, {
  type: 'bar',
  data: {
    labels: platos,
    datasets: [{
      label: 'Ventas por plato (último mes)',
      data: ventas,
      backgroundColor: [
        '#00bcd4cc',
        '#4caf50cc',
        '#ff9800cc',
        '#ff5722cc',
        '#9c27b0cc'
      ],
      borderColor: '#034f4f',
      borderWidth: 1
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});

// Gráfico de líneas: Visitantes por mes
const meses = ['Abr', 'May', 'Jun', 'Jul', 'Ago'];
const visitantes = [300, 420, 390, 480, 510];

const lineCtx = document.getElementById('lineChart').getContext('2d');
new Chart(lineCtx, {
  type: 'line',
  data: {
    labels: meses,
    datasets: [{
      label: 'Visitantes al restaurante',
      data: visitantes,
      borderColor: '#00695c',
      backgroundColor: '#80cbc4',
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }
});
