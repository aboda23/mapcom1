import { state } from '../state.js';
import { t } from '../i18n.js';

export function renderProperties() {
  const container = document.createElement('div');
  container.className = 'container';
  
  const user = state.getCurrentUser();
  const isAdminOrOwner = user && (user.role === 'admin' || user.role === 'owner');
  let currentFilter = 'All';

  function renderHeader() {
    return `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 2rem;">
        <div>
          <h1 style="font-size: 2rem; color: var(--color-text);">${t('properties') || 'Properties'}</h1>
          <p style="color: var(--color-text-muted);">Explore our premium real estate portfolio</p>
        </div>
        ${isAdminOrOwner ? `<button id="add-property-btn" class="btn btn-primary" style="padding: 1rem 1.5rem; font-size: 1.1rem; box-shadow: var(--shadow-gold);"><i class="fa-solid fa-plus-circle"></i> Add New Property</button>` : ''}
      </div>
      <div class="filters" id="property-filters" style="margin-bottom: 2rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
        <input type="text" id="search-input" class="form-input" style="width: 250px; margin-right: 1rem;" placeholder="Search...">
        <button class="filter-btn active" data-type="All">All</button>
        <button class="filter-btn" data-type="Apartments">Apartments</button>
        <button class="filter-btn" data-type="Villas">Villas</button>
        <button class="filter-btn" data-type="Offices">Offices</button>
        <button class="filter-btn" data-type="Shops">Shops</button>
      </div>
      <div id="property-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); z-index: 2000; align-items: center; justify-content: center; backdrop-filter: blur(5px);">
        <div class="card" style="width: 90%; max-width: 650px; padding: 2rem; max-height: 90vh; overflow-y: auto;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;"><h2 id="modal-title">Property Details</h2><button class="btn-icon" id="close-modal-btn"><i class="fa-solid fa-xmark"></i></button></div>
          <form id="property-form">
            <input type="hidden" id="p-id">
            <div class="form-group"><label>Title</label><input type="text" id="p-title" class="form-input" required></div>
            <div class="grid-2" style="display:grid; grid-template-columns: 1fr 1fr; gap:1rem;">
              <div class="form-group"><label>Type</label><select id="p-type" class="form-input"><option value="Apartments">Apartments</option><option value="Villas">Villas</option><option value="Offices">Offices</option><option value="Shops">Shops</option></select></div>
              <div class="form-group"><label>Area (m²)</label><input type="number" id="p-area" class="form-input" required></div>
            </div>
            <div class="grid-2" style="display:grid; grid-template-columns: 1fr 1fr; gap:1rem;">
              <div class="form-group"><label>Price/m²</label><input type="number" id="p-price" class="form-input" required></div>
              <div class="form-group"><label>Owner</label><input type="text" id="p-owner" class="form-input" required></div>
            </div>
            <div class="form-group"><label>Location</label><input type="text" id="p-location" class="form-input"></div>
            <div class="form-group"><label>Maps HTML</label><textarea id="p-map" class="form-input" rows="2"></textarea></div>
            <div class="form-group"><label>Images</label><input type="file" id="p-images" class="form-input" multiple accept="image/*"><div id="modal-image-preview" style="display:flex; gap:0.5rem; margin-top:0.5rem; flex-wrap:wrap;"></div></div>
            <button type="submit" class="btn btn-primary w-100" style="padding:1rem; margin-top:1rem;">SAVE</button>
          </form>
        </div>
      </div>
    `;
  }

  function renderGrid() {
    const all = state.get('properties') || [];
    const search = container.querySelector('#search-input')?.value.toLowerCase() || '';
    let filtered = all.filter(p => p && ((p.title||'').toLowerCase().includes(search) || (p.owner||'').toLowerCase().includes(search)) && (currentFilter === 'All' || p.type === currentFilter));
    
    filtered.sort((a, b) => {
      if (a.status === 'sold' && b.status !== 'sold') return 1;
      if (a.status !== 'sold' && b.status === 'sold') return -1;
      return 0;
    });

    return `
      <div class="grid-3" style="display:grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap:2rem;">
        ${filtered.map(p => {
          const isSold = p.status === 'sold';
          const total = (p.totalprice || 0).toLocaleString();
          return `
          <div class="card property-card" data-id="${p.id}" style="position:relative; background:${isSold?'#0a0a0a':'var(--color-bg-card)'}; border-color:${isSold?'#222':'var(--color-border)'}; opacity:${isSold?0.8:1}">
            ${isSold ? `<div style="position:absolute; top:1rem; right:1rem; background:black; color:white; padding:0.2rem 0.6rem; border-radius:4px; z-index:10; font-weight:700; border:1px solid #444;">SOLD</div>` : ''}
            <img src="${p.images?.[0] || 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400'}" style="width:100%; height:200px; object-fit:cover; border-radius:12px 12px 0 0; filter:${isSold?'grayscale(100%) brightness(0.5)':'none'};">
            <div style="padding:1.5rem;">
              <h3 style="margin:0 0 0.5rem 0; color:${isSold?'#888':'var(--color-text)'};">${p.title}</h3>
              <p style="color:var(--color-text-muted); font-size:0.85rem; margin-bottom:1rem;"><i class="fa-solid fa-location-dot"></i> ${p.location || 'New Cairo'}</p>
              <div style="font-weight:700; color:white; font-size:1.1rem; margin-bottom:1.5rem;">EGP ${total}</div>
              <div style="display:flex; gap:0.5rem; flex-wrap:wrap;">
                <button class="btn btn-outline btn-view" style="flex:1; min-width:80px;">View</button>
                ${isAdminOrOwner ? `
                  <button class="btn btn-primary btn-edit" style="flex:1; min-width:80px;"><i class="fa-solid fa-pen"></i> Edit</button>
                  <button class="btn btn-outline btn-sold-toggle" style="padding:0.5rem; border-color:${isSold?'var(--color-primary)':'#f39c12'}; color:${isSold?'var(--color-primary)':'#f39c12'};" title="${isSold?'Undo Sold':'Mark as Sold'}">
                    <i class="fa-solid ${isSold?'fa-rotate-left':'fa-check-double'}"></i>
                  </button>
                  <button class="btn btn-outline btn-delete" style="padding:0.5rem; border-color:#e74c3c; color:#e74c3c;" title="Delete"><i class="fa-solid fa-trash"></i></button>
                ` : ''}
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>
    `;
  }

  function updateView() {
    container.innerHTML = renderHeader() + renderGrid();
    const modal = container.querySelector('#property-modal');
    const form = container.querySelector('#property-form');
    const imgPreview = container.querySelector('#modal-image-preview');

    container.querySelector('#search-input')?.addEventListener('input', () => {
      const grid = container.querySelector('.grid-3');
      if (grid) grid.outerHTML = renderGrid();
      attachGridEvents();
    });

    container.querySelectorAll('.filter-btn').forEach(btn => {
      btn.onclick = () => {
        container.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.type;
        updateView();
      };
    });

    const addBtn = container.querySelector('#add-property-btn');
    if (addBtn) addBtn.onclick = () => {
      form.reset(); container.querySelector('#p-id').value = '';
      container.querySelector('#modal-title').textContent = 'Add New Property';
      imgPreview.innerHTML = ''; modal.style.display = 'flex';
    };
    const closeBtn = container.querySelector('#close-modal-btn');
    if (closeBtn) closeBtn.onclick = () => modal.style.display = 'none';

    form.onsubmit = (e) => {
      e.preventDefault();
      const id = container.querySelector('#p-id').value;
      const all = state.get('properties') || [];
      const imgs = Array.from(imgPreview.querySelectorAll('img')).map(img => img.src);
      const area = parseFloat(container.querySelector('#p-area').value) || 0;
      const price = parseFloat(container.querySelector('#p-price').value) || 0;

      const data = {
        id: id ? parseInt(id) : Date.now(),
        title: container.querySelector('#p-title').value,
        type: container.querySelector('#p-type').value,
        area, pricePerMeter: price, owner: container.querySelector('#p-owner').value,
        location: container.querySelector('#p-location').value, mapEmbed: container.querySelector('#p-map').value,
        totalprice: area * price, status: 'available', createdBy: user ? user.id : 1,
        images: imgs.length > 0 ? imgs : (id ? (all.find(x => x.id === parseInt(id))?.images || []) : [])
      };

      if (id) { const idx = all.findIndex(x => x.id === parseInt(id)); if (idx !== -1) all[idx] = { ...all[idx], ...data }; }
      else all.push(data);

      state.set('properties', all); modal.style.display = 'none'; updateView();
    };

    function attachGridEvents() {
      container.querySelectorAll('.btn-view').forEach(btn => btn.onclick = (e) => window.location.hash = `/property/${e.target.closest('.property-card').dataset.id}`);
      container.querySelectorAll('.btn-edit').forEach(btn => btn.onclick = (e) => {
        const id = parseInt(e.target.closest('.property-card').dataset.id);
        const p = (state.get('properties') || []).find(x => x.id === id);
        if (p) {
          container.querySelector('#modal-title').textContent = 'Edit Property';
          container.querySelector('#p-id').value = p.id;
          container.querySelector('#p-title').value = p.title;
          container.querySelector('#p-type').value = p.type;
          container.querySelector('#p-area').value = p.area;
          container.querySelector('#p-price').value = p.pricePerMeter;
          container.querySelector('#p-owner').value = p.owner;
          container.querySelector('#p-location').value = p.location || '';
          container.querySelector('#p-map').value = p.mapEmbed || '';
          imgPreview.innerHTML = (p.images || []).map(src => `<img src="${src}" style="width:50px; height:50px; object-fit:cover; border-radius:4px;">`).join('');
          modal.style.display = 'flex';
        }
      });

      container.querySelectorAll('.btn-sold-toggle').forEach(btn => btn.onclick = (e) => {
        const id = parseInt(e.target.closest('.property-card').dataset.id);
        const all = state.get('properties') || [];
        const idx = all.findIndex(x => x.id === id);
        if (idx !== -1) {
          const nextStatus = all[idx].status === 'sold' ? 'available' : 'sold';
          all[idx].status = nextStatus;
          state.set('properties', all);
          
          // Sync to map as well
          let mapLocs = state.get('mapLocations') || [];
          const mIdx = mapLocs.findIndex(x => x.id === id);
          if (mIdx !== -1) { mapLocs[mIdx].status = nextStatus; state.set('mapLocations', mapLocs); }
          
          updateView();
        }
      });

      container.querySelectorAll('.btn-delete').forEach(btn => btn.onclick = (e) => {
        if (confirm('Delete property?')) {
          const id = parseInt(e.target.closest('.property-card').dataset.id);
          state.set('properties', (state.get('properties')||[]).filter(x => x.id !== id));
          state.set('mapLocations', (state.get('mapLocations')||[]).filter(x => x.id !== id));
          updateView();
        }
      });
    }
    attachGridEvents();
  }

  updateView();
  return container;
}
