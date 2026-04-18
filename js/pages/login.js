import { state } from '../state.js';
import { showToast } from '../utils.js';

export function renderLogin() {
  const container = document.createElement('div');
  container.className = 'login-page';

  container.innerHTML = `
    <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; padding: 2rem 0;">
      <div class="login-card" style="margin-bottom: auto; margin-top: auto;">
        <div class="login-header">
          <div style="margin-bottom: 2rem; display: flex; flex-direction: column; align-items: center; width: 100%;">
            <svg width=\"300\" height=\"170\" viewBox=\"0 0 400 200\" xmlns=\"http://www.w3.org/2000/svg\">
              <defs>
                <linearGradient id=\"metalGradLogin\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">
                  <stop offset=\"0%\" style=\"stop-color:#ffffff;stop-opacity:1\" />
                  <stop offset=\"50%\" style=\"stop-color:#a0a0a0;stop-opacity:1\" />
                  <stop offset=\"100%\" style=\"stop-color:#707070;stop-opacity:1\" />
                </linearGradient>
                <filter id=\"depth3dLogin\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\">
                  <feGaussianBlur in=\"SourceAlpha\" stdDeviation=\"2.5\" result=\"blur\" />
                  <feSpecularLighting in=\"blur\" surfaceScale=\"7\" specularConstant=\"1.2\" specularExponent=\"35\" lighting-color=\"#ffffff\" result=\"specOut\">
                    <fePointLight x=\"-5000\" y=\"-10000\" z=\"20000\" />
                  </feSpecularLighting>
                  <feComposite in=\"specOut\" in2=\"SourceAlpha\" operator=\"in\" result=\"specOut\" />
                  <feComposite in=\"SourceGraphic\" in2=\"specOut\" operator=\"arithmetic\" k1=\"0\" k2=\"1\" k3=\"1\" k4=\"0\" result=\"litGraphic\" />
                  <feDropShadow dx=\"5\" dy=\"5\" stdDeviation=\"3\" flood-opacity=\"0.5\" />
                </filter>
              </defs>
              <g filter=\"url(#depth3dLogin)\">
                <text x=\"135\" y=\"100\" text-anchor=\"middle\" style=\"font: bold 90px sans-serif; fill: url(#metalGradLogin);\">C</text>
                <path transform=\"translate(165, 20) scale(0.95)\" d=\"M35 5 C15 5 0 20 0 35 C0 60 35 90 35 90 C35 90 70 60 70 35 C70 20 55 5 35 5 ZM 35 50 C27 50 20 43 20 35 C20 27 27 20 35 20 C43 20 50 27 50 35 C50 43 43 50 35 50 Z\" fill=\"url(#metalGradLogin)\"/>
                <text x=\"265\" y=\"100\" text-anchor=\"middle\" style=\"font: bold 90px sans-serif; fill: url(#metalGradLogin);\">M</text>
                <text x=\"200\" y=\"160\" text-anchor=\"middle\" style=\"font: 900 17px serif; fill: #ffffff; letter-spacing: 2px; text-transform: uppercase;\">COMMERCIAL REAL ESTATE</text>
              </g>
            </svg>
          </div>
          <p style="opacity: 0.7; font-size: 1.1rem; margin-top: -10px;">Premium Real Estate Management</p>
        </div>
        
        <form id="login-form">
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" id="email" class="form-input" required placeholder="inter ur account">
          </div>
          
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" id="password" class="form-input" required placeholder="Enter your password">
          </div>
          
          <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
            Sign In <i class="fa-solid fa-arrow-right"></i>
          </button>
        </form>
      </div>

      <div class="login-page-footer" style="width: 100%; text-align: center; color: rgba(255,255,255,0.4); font-size: 0.85rem; padding: 2rem 20px 1rem;">
        <p style="margin-bottom: 0.5rem;">&copy; 2024 Commercial Real Estate. All Rights Reserved.</p>
        <div style="display: flex; flex-wrap: wrap; gap: 15px; justify-content: center; align-items: center;">
          <span style="color: rgba(255,255,255,0.6);">Owner: <strong style="color: #ffffff;">Ahmed Abbas</strong></span>
          <span style="color: rgba(255,255,255,0.2);">|</span>
          <span style="color: rgba(255,255,255,0.6);">Developed by:</span>
          <a href="https://www.linkedin.com/in/abdelrhman-osama-389834310" target="_blank" style="color: rgba(255,255,255,0.5); text-decoration: none; transition: color 0.3s; display: flex; align-items: center; gap: 5px;">
            <i class="fa-brands fa-linkedin"></i> Abdelrhman Osama
          </a>
          <a href="https://www.linkedin.com/in/omar-ahmed-78673334a" target="_blank" style="color: rgba(255,255,255,0.5); text-decoration: none; transition: color 0.3s; display: flex; align-items: center; gap: 5px;">
            <i class="fa-brands fa-linkedin"></i> Omar Ahmed
          </a>
        </div>
      </div>
    </div>
  `;

  const form = container.querySelector('#login-form');
  const emailInput = container.querySelector('#email');
  const passInput = container.querySelector('#password');


  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('#email').value;
    const password = form.querySelector('#password').value;
    
    if (state.login(email, password)) {
      showToast('Welcome back to MapCom!', 'success');
      window.location.hash = '/';
    } else {
      showToast('Invalid credentials. Check email/password.', 'error');
      const card = container.querySelector('.login-card');
      card.style.transform = 'translateX(10px)';
      setTimeout(() => card.style.transform = 'translateX(-10px)', 100);
      setTimeout(() => card.style.transform = 'translateX(10px)', 200);
      setTimeout(() => card.style.transform = 'translateX(0)', 300);
    }
  });

  return container;
}
