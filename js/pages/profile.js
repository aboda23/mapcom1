import { state } from '../state.js';

export function renderProfile() {
  const user = state.getCurrentUser();
  const container = document.createElement('div');
  container.className = 'profile-container';

  container.innerHTML = `
    <div class="profile-card">
      <div class="profile-header">
        <div class="profile-avatar-wrapper">
          <img src="${user.profilePic || 'https://ui-avatars.com/api/?name=' + user.name}" id="profile-pic-preview" class="profile-avatar">
          <label for="profile-pic-input" class="avatar-edit-btn">
            <i class="fa-solid fa-camera"></i>
          </label>
          <input type="file" id="profile-pic-input" accept="image/*" style="display: none;">
        </div>
        <div>
          <h2>${user.name}</h2>
          <p class="text-muted">${user.role.charAt(0).toUpperCase() + user.role.slice(1)} Account</p>
        </div>
      </div>

      <form id="profile-form">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="profile-name" class="form-control" value="${user.name}" required>
        </div>
        <div class="form-group">
          <label>Phone Number</label>
          <input type="tel" id="profile-phone" class="form-control" value="${user.phone || ''}" placeholder="01xxxxxxxxx">
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="profile-email" class="form-control" value="${user.email}" required>
        </div>
        <div class="form-group">
          <label>Password</label>
          <input type="text" id="profile-pass" class="form-control" value="${user.password}" required>
        </div>
        
        <button type="submit" class="btn btn-primary w-100" style="margin-top: 1rem;">Save Changes</button>
      </form>

      ${user.role === 'employee' ? `
        <div class="contact-admin-section">
          <h3>Need help?</h3>
          <p class="text-muted">Contact the administrator directly for any technical issues.</p>
          <a href="https://wa.me/201001234567" target="_blank" class="whatsapp-btn">
            <i class="fa-brands fa-whatsapp"></i> Contact via WhatsApp
          </a>
        </div>
      ` : ''}
    </div>
  `;

  // Image Upload Logic
  const picInput = container.querySelector('#profile-pic-input');
  const picPreview = container.querySelector('#profile-pic-preview');

  picInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        picPreview.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  });

  // Form Submit
  const form = container.querySelector('#profile-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const updatedData = {
      name: container.querySelector('#profile-name').value,
      phone: container.querySelector('#profile-phone').value,
      email: container.querySelector('#profile-email').value,
      password: container.querySelector('#profile-pass').value,
      profilePic: picPreview.src
    };

    state.updateUser(updatedData);
    import('../utils.js').then(m => m.showToast('Profile updated successfully!', 'success'));
    setTimeout(() => location.reload(), 1000);
  });

  return container;
}
