if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('Service Worker registrado con éxito:', registration.scope);
      })
      .catch(err => {
        console.log('Fallo en el registro del Service Worker:', err);
      });
  });
}
document.addEventListener('DOMContentLoaded', () => {
  const products = [
    { name: 'Libreta Profesional', price: 45.50 },
    { name: 'Paquete de Plumas (12 pzs)', price: 30.00 },
    { name: 'Memoria USB 32GB', price: 120.00 }
  ];
  const container = document.getElementById('content-container');
  setTimeout(() => {
    let contentHTML = '<h2>Productos de Papelería</h2><ul>';
    products.forEach(product => {
      contentHTML += `<li>${product.name} - <strong>$${product.price.toFixed(2)}</strong></li>`;
    });
    contentHTML += '</ul>';
    
    container.innerHTML = contentHTML;
  }, 1000);
});