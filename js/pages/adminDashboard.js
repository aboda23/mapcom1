import { state } from '../state.js';
import { t } from '../i18n.js';
import { showToast } from '../utils.js';

export function renderAdminDashboard() {
  const container = document.createElement('div');
  container.className = 'container';
  
  const currentUser = state.getCurrentUser();
  if (!currentUser) return container;

  const isOwner = currentUser.role === 'owner';
  const allUsers = state.get('users') || [];
  const properties = state.get('properties') || [];
  const tasks = state.get('tasks') || [];

  const staffCount = allUsers.filter(u => u.role !== 'owner').length;
  const pendingTasks = tasks.filter(t => t.status !== 'completed').length;

  container.innerHTML = `
    <div style="margin-bottom: 2rem; display:flex; justify-content:space-between; align-items:center;">
      <div>
        <h1 style="font-size: 2rem; color: var(--color-text);">${isOwner ? 'Director Dashboard' : 'Admin Dashboard'}</h1>
        <p style="color: var(--color-text-muted);">Welcome back, ${currentUser.name}.</p>
      </div>
      <div style="background:var(--color-primary); color:black; padding:0.5rem 1rem; border-radius:8px; font-weight:700; font-size:0.8rem;">
        ROLE: ${currentUser.role.toUpperCase()}
      </div>
    </div>

    <div class="grid-3" style="margin-bottom:2.5rem;">
      <div class="stat-card" style="background:var(--color-bg-card); padding:1.5rem; border-radius:15px; border:1px solid var(--color-border);">
        <h4 style="color:var(--color-text-muted); font-size:0.8rem; text-transform:uppercase;">Staff</h4>
        <p style="font-size:2rem; font-weight:700; color:var(--color-primary);">${staffCount}</p>
      </div>
      <div class="stat-card" style="background:var(--color-bg-card); padding:1.5rem; border-radius:15px; border:1px solid var(--color-border);">
        <h4 style="color:var(--color-text-muted); font-size:0.8rem; text-transform:uppercase;">Properties</h4>
        <p style="font-size:2rem; font-weight:700; color:var(--color-primary);">${properties.length}</p>
      </div>
      <div class="stat-card" style="background:var(--color-bg-card); padding:1.5rem; border-radius:15px; border:1px solid var(--color-border);">
        <h4 style="color:var(--color-text-muted); font-size:0.8rem; text-transform:uppercase;">Pending Tasks</h4>
        <p style="font-size:2rem; font-weight:700; color:var(--color-primary);">${pendingTasks}</p>
      </div>
    </div>

    <div class="grid-2" style="display:grid; grid-template-columns: 1.2fr 0.8fr; gap:2rem;">
      <div class="admin-panel" style="background:var(--color-bg-card); border-radius:15px; padding:1.5rem; border:1px solid var(--color-border);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem;">
          <h3><i class="fa-solid fa-users-gear"></i> Staff</h3>
          ${isOwner ? `<button class="btn btn-primary btn-sm" id="btn-add-user"><i class="fa-solid fa-plus"></i> Add</button>` : ''}
        </div>
        <div class="table-container" style="overflow-x:auto;">
          <table style="width:100%; border-collapse:collapse;">
            <thead>
              <tr style="text-align:left; border-bottom:1px solid var(--color-border);">
                <th style="padding:1rem 0.5rem;">User</th>
                <th style="padding:1rem 0.5rem;">Role</th>
                <th style="padding:1rem 0.5rem;">Action</th>
              </tr>
            </thead>
            <tbody>
              ${allUsers.filter(u => u.id !== currentUser.id).map(u => `
                <tr style="border-bottom:1px solid rgba(255,255,255,0.05);">
                  <td style="padding:1rem 0.5rem;">
                    <div style="font-weight:600;">${u.name}</div>
                    <div style="font-size:0.7rem; color:var(--color-text-muted);">${u.email}</div>
                  </td>
                  <td style="padding:1rem 0.5rem;">
                    ${isOwner ? `
                      <select class="role-select" data-id="${u.id}" style="background:rgba(255,255,255,0.05); color: #fff; border:1px solid rgba(212,175,55,0.4); border-radius:4px; font-size:0.7rem; font-weight:700; padding:4px 8px; cursor:pointer;">
                        <option value="employee" style="background:#111;" ${u.role === 'employee' ? 'selected' : ''}>EMPLOYEE</option>
                        <option value="admin" style="background:#111;" ${u.role === 'admin' ? 'selected' : ''}>ADMIN</option>
                        <option value="owner" style="background:#111;" ${u.role === 'owner' ? 'selected' : ''}>OWNER</option>
                      </select>
                    ` : `<span style="font-size:0.7rem; font-weight:700; color:var(--color-primary);">${u.role.toUpperCase()}</span>`}
                  </td>
                  <td style="padding:1rem 0.5rem;">
                    ${isOwner ? `
                      <div style="display:flex; gap:0.5rem;">
                        <button class="btn-icon btn-edit-user" data-id="${u.id}" style="color:var(--color-primary);"><i class="fa-solid fa-pen-to-square"></i></button>
                        <button class="btn-icon btn-del-user" data-id="${u.id}" style="color:#e74c3c;"><i class="fa-solid fa-trash"></i></button>
                      </div>
                    ` : '<i class="fa-solid fa-lock" style="opacity:0.3;"></i>'}
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="admin-panel" style="background:var(--color-bg-card); border-radius:15px; padding:1.5rem; border:1px solid var(--color-border);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem;">
          <h3><i class="fa-solid fa-tasks"></i> Tasks</h3>
          <button class="btn btn-outline btn-sm" id="btn-assign-task"><i class="fa-solid fa-plus"></i> New</button>
        </div>
        <div style="display:flex; flex-direction:column; gap:1rem; max-height:400px; overflow-y:auto;">
          ${tasks.length > 0 ? tasks.slice().reverse().map(t => {
            const assignee = allUsers.find(u => u.id === t.assignedTo);
            return `<div style="background:rgba(255,255,255,0.03); padding:0.8rem; border-radius:10px; border-left:3px solid var(--color-primary);">
              <div style="font-weight:600; font-size:0.9rem;">${t.title}</div>
              <div style="font-size:0.75rem; color:var(--color-text-muted);">To: ${assignee?assignee.name:'Unknown'} | ${t.status}</div>
            </div>`;
          }).join('') : '<p style="text-align:center; opacity:0.5; padding:1rem;">No tasks</p>'}
        </div>
      </div>
    </div>

    <!-- Modals -->
    <div id="modal-user" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:2000; align-items:center; justify-content:center; backdrop-filter:blur(5px);">
      <div class="card" style="width:90%; max-width:400px; padding:2rem;">
        <h2 id="modal-user-title" style="margin-bottom:1.5rem;">Add Staff</h2>
        <form id="form-user">
          <input type="hidden" id="u-id">
          <div class="form-group"><label>Name</label><input type="text" id="u-name" class="form-input" required></div>
          <div class="form-group"><label>Email</label><input type="email" id="u-email" class="form-input" required></div>
          <div class="form-group"><label>Password</label><input type="text" id="u-pass" class="form-input" required></div>
          <div class="form-group"><label>Role</label><select id="u-role" class="form-input"><option value="employee">Employee</option><option value="admin">Admin</option><option value="owner">Owner</option></select></div>
          <div style="display:flex; gap:1rem; margin-top:1.5rem;">
            <button type="submit" class="btn btn-primary" style="flex:1;">Save</button>
            <button type="button" class="btn btn-outline btn-close-modal" style="flex:1;">Cancel</button>
          </div>
        </form>
      </div>
    </div>

    <div id="modal-task" style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); z-index:2000; align-items:center; justify-content:center; backdrop-filter:blur(5px);">
      <div class="card" style="width:90%; max-width:400px; padding:2rem;">
        <h2 style="margin-bottom:1.5rem;">Assign Task</h2>
        <form id="form-task">
          <div class="form-group"><label>Title</label><input type="text" id="t-title" class="form-input" required></div>
          <div class="form-group"><label>Desc</label><textarea id="t-desc" class="form-input" required></textarea></div>
          <div class="form-group"><label>Assign To</label><select id="t-assignee" class="form-input">
            ${allUsers.filter(u => u.id !== currentUser.id && (isOwner || u.role === 'employee')).map(u => `<option value="${u.id}">${u.name}</option>`).join('')}
          </select></div>
          <div style="display:flex; gap:1rem; margin-top:1.5rem;">
            <button type="submit" class="btn btn-primary" style="flex:1;">Assign</button>
            <button type="button" class="btn btn-outline btn-close-modal" style="flex:1;">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  `;

  attachEvents(container, isOwner, currentUser);
  return container;
}

function attachEvents(container, isOwner, currentUser) {
  const modalUser = container.querySelector('#modal-user');
  const modalTask = container.querySelector('#modal-task');

  container.querySelectorAll('.btn-close-modal').forEach(btn => {
    btn.onclick = () => { if(modalUser) modalUser.style.display = 'none'; if(modalTask) modalTask.style.display = 'none'; };
  });

  if (isOwner && container.querySelector('#btn-add-user')) {
    container.querySelector('#btn-add-user').onclick = () => {
      container.querySelector('#modal-user-title').textContent = 'Add New Staff';
      container.querySelector('#u-id').value = '';
      container.querySelector('#form-user').reset();
      modalUser.style.display = 'flex';
    };

    container.querySelectorAll('.btn-edit-user').forEach(btn => {
      btn.onclick = (e) => {
        const id = parseInt(e.currentTarget.dataset.id);
        const users = state.get('users') || [];
        const u = users.find(x => x.id === id);
        if (u) {
          container.querySelector('#modal-user-title').textContent = 'Edit Staff Member';
          container.querySelector('#u-id').value = u.id;
          container.querySelector('#u-name').value = u.name;
          container.querySelector('#u-email').value = u.email;
          container.querySelector('#u-pass').value = u.password;
          container.querySelector('#u-role').value = u.role;
          modalUser.style.display = 'flex';
        }
      };
    });

    container.querySelector('#form-user').onsubmit = (e) => {
      e.preventDefault();
      const users = state.get('users') || [];
      const id = container.querySelector('#u-id').value;
      const userData = {
        id: id ? parseInt(id) : Date.now(),
        name: container.querySelector('#u-name').value,
        email: container.querySelector('#u-email').value,
        password: container.querySelector('#u-pass').value,
        role: container.querySelector('#u-role').value
      };

      if (id) {
        const idx = users.findIndex(u => u.id === parseInt(id));
        if (idx !== -1) users[idx] = userData;
        // If editing self, update current session
        if (userData.id === currentUser.id) state.set('currentUser', userData);
      } else {
        users.push(userData);
      }

      state.set('users', users);
      modalUser.style.display = 'none';
      window.dispatchEvent(new Event('hashchange'));
      showToast(id ? 'User updated successfully!' : 'User added successfully!', 'success');
    };

    container.querySelectorAll('.btn-del-user').forEach(btn => {
      btn.onclick = (e) => {
        if (confirm('Remove user?')) {
          const id = parseInt(e.currentTarget.dataset.id);
          state.set('users', (state.get('users') || []).filter(u => u.id !== id));
          window.dispatchEvent(new Event('hashchange'));
        }
      };
    });

    // Handle role changes
    container.querySelectorAll('.role-select').forEach(select => {
      select.onchange = (e) => {
        const id = parseInt(e.target.dataset.id);
        const newRole = e.target.value;
        const users = state.get('users') || [];
        const idx = users.findIndex(u => u.id === id);
        if (idx !== -1) {
          users[idx].role = newRole;
          state.set('users', users);
          showToast(`Role updated to ${newRole.toUpperCase()}`, 'success');
        }
      };
    });
  }

  if (container.querySelector('#btn-assign-task')) {
    container.querySelector('#btn-assign-task').onclick = () => modalTask.style.display = 'flex';
    container.querySelector('#form-task').onsubmit = (e) => {
      e.preventDefault();
      const tasks = state.get('tasks') || [];
      tasks.push({ id: Date.now(), title: container.querySelector('#t-title').value, description: container.querySelector('#t-desc').value, assignedTo: parseInt(container.querySelector('#t-assignee').value), assignedBy: currentUser.id, status: 'pending' });
      state.set('tasks', tasks); modalTask.style.display = 'none'; window.dispatchEvent(new Event('hashchange'));
    };
  }
}
