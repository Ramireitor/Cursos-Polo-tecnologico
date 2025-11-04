function mostrarToast(mensaje){
  const el = document.createElement('div');
  el.textContent = mensaje;
  el.style.position = 'fixed';
  el.style.right = '20px';
  el.style.bottom = '20px';
  el.style.background = 'linear-gradient(90deg,#0b3d91,#3b82f6)';
  el.style.color = 'white';
  el.style.padding = '10px 14px';
  el.style.borderRadius = '10px';
  el.style.boxShadow = '0 6px 18px rgba(2,6,23,0.12)';
  document.body.appendChild(el);
  setTimeout(()=> el.remove(), 3500);
}

function enviarFormulario(e){
  e.preventDefault();
  const nombre = document.getElementById('nombre').value || 'Amigo';
  mostrarToast('Gracias, ' + nombre + '. Mensaje recibido.');
  document.getElementById('contactForm').reset();
  return false;
}
