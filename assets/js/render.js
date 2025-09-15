function formatoMonedaCLP(valor){
  return valor.toLocaleString('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 });
}

function cardTemplate(p){
  const petsTxt  = p.pets  ? '<span class="text-success"><i class="fas fa-paw"></i> Mascotas permitidas</span>'
                           : '<span class="text-danger"><i class="fas fa-ban"></i> No se permiten mascotas</span>';

  const smokeTxt = p.smoke ? '<span class="text-success"><i class="fas fa-smoking"></i> Permitido fumar</span>'
                           : '<span class="text-danger"><i class="fas fa-smoking-ban"></i> No se permite fumar</span>';

  return `
    <div class="col-md-4 mb-4">
      <div class="card h-100">
        <img src="${p.src}" class="card-img-top" alt="${p.nombre}">
        <div class="card-body">
          <h5 class="card-title">${p.nombre}</h5>
          <p class="card-text">${p.descripcion}</p>
          <p><i class="fas fa-map-marker-alt"></i> ${p.ubicacion}</p>
          <p><i class="fas fa-bed"></i> ${p.habitaciones} Habitaciones |
             <i class="fas fa-bath"></i> ${p.banos} Baños</p>
          <p><i class="fas fa-dollar-sign"></i> ${formatoMonedaCLP(p.costo)}</p>
          <div class="d-flex gap-2 flex-wrap">
            ${smokeTxt}
            ${petsTxt}
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderCards(lista, contenedorSelector, limite = null){
  const cont = document.querySelector(contenedorSelector);
  if(!cont) return;

  let data = Array.isArray(lista) ? lista.slice() : [];
  if (limite) data = data.slice(0, limite);

  let html = '';
  for(const p of data){
    html += cardTemplate(p);
  }
  cont.innerHTML = html;
}
