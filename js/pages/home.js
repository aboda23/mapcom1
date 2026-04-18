import { state } from '../state.js';


export function renderHome() {
  const container = document.createElement('div');
  container.className = 'container';
  
  const user = state.getCurrentUser();

  container.innerHTML = `
    <div class="hero-modern" style="display: flex; align-items: center; gap: 4rem; min-height: 70vh; padding: 2rem 0;">
      <div class="hero-text" style="flex: 1;">
        <span class="badge" style="background: rgba(212, 175, 55, 0.1); color: var(--color-accent); margin-bottom: 1.5rem; display: inline-block;">Premium Real Estate</span>
        <h1 style="font-size: 3.5rem; line-height: 1.2; margin-bottom: 1.5rem; color: var(--color-text);">Welcome to MapCom<br>Real Estate System</h1>
        <p style="font-size: 1.25rem; margin-bottom: 2.5rem; color: var(--color-text-muted); max-width: 500px;">
          Manage premium properties, track tasks, and oversee your real estate portfolio with our modern dashboard.
        </p>
        <div style="display: flex; gap: 1rem;">
          <button id="btn-properties" class="btn btn-primary">
            Explore Properties <i class="fa-solid fa-arrow-right"></i>
          </button>
          <button id="btn-dashboard" class="btn btn-outline">
            Go to Dashboard
          </button>
        </div>
      </div>
      <div class="hero-image-container" style="flex: 1; position: relative;">
        <div style="position: absolute; top: -20px; left: -20px; width: 100%; height: 100%; border: 2px solid var(--color-accent); border-radius: var(--radius-xl); z-index: 0;"></div>
        <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80" alt="Luxury Real Estate" style="width: 100%; height: 500px; object-fit: cover; border-radius: var(--radius-xl); position: relative; z-index: 1; box-shadow: var(--shadow-lg);">
        
        <!-- Floating Stats Card -->
        <div class="card" style="position: absolute; bottom: -30px; left: -40px; z-index: 2; padding: 1.5rem; display: flex; align-items: center; gap: 1rem; animation: float 6s ease-in-out infinite;">
          <div style="width: 3rem; height: 3rem; background: var(--color-accent); color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.25rem;">
            <i class="fa-solid fa-house-chimney-window"></i>
          </div>
          <div>
            <h4 style="margin: 0; font-size: 1.2rem;">200+</h4>
            <p style="margin: 0; font-size: 0.85rem; color: var(--color-text-muted);">Premium Properties</p>
          </div>
        </div>
      </div>
    </div>
    
    <div class="grid-3" style="margin-top: 5rem;">
      <div class="card" style="padding: 2rem; text-align: center;">
        <i class="fa-solid fa-building" style="font-size: 2.5rem; color: var(--color-accent); margin-bottom: 1rem;"></i>
        <h3>Premium Properties</h3>
        <p style="color: var(--color-text-muted); margin-top: 0.5rem;">Manage and showcase high-end real estate listings.</p>
      </div>
      <div class="card" style="padding: 2rem; text-align: center;">
        <i class="fa-solid fa-list-check" style="font-size: 2.5rem; color: var(--color-accent); margin-bottom: 1rem;"></i>
        <h3>Task Management</h3>
        <p style="color: var(--color-text-muted); margin-top: 0.5rem;">Track employee progress and assignments effortlessly.</p>
      </div>
      <div class="card" style="padding: 2rem; text-align: center;">
        <i class="fa-solid fa-chart-line" style="font-size: 2.5rem; color: var(--color-accent); margin-bottom: 1rem;"></i>
        <h3>Analytics</h3>
        <p style="color: var(--color-text-muted); margin-top: 0.5rem;">Monitor system usage and property market stats.</p>
      </div>
    </div>
  `;

  container.querySelector('#btn-properties').addEventListener('click', () => {
    window.location.hash = '/properties';
  });

  container.querySelector('#btn-dashboard').addEventListener('click', () => {
    window.location.hash = '/dashboard';
  });

  return container;
}
