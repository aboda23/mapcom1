import { state } from '../state.js';
import { showToast } from '../utils.js';
import { t } from '../i18n.js';

export function renderEmployeeDashboard() {
  const container = document.createElement('div');
  container.className = 'container';
  
  const user = state.getCurrentUser();
  const allTasks = state.get('tasks');
  const tasks = allTasks.filter(t => t.assignedTo === user.id);

  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress');
  const doneTasks = tasks.filter(t => t.status === 'done');

  const allMessages = state.get('messages') || [];
  const userMessages = allMessages.filter(m => m.to === user.id);

  function renderTaskCards(taskList) {
    return taskList.map(task => `
      <div class="task-card">
        <h4 style="margin-bottom: 0.5rem; color: var(--color-text);">${task.title}</h4>
        <p style="font-size: 0.85rem; color: var(--color-text-muted); margin-bottom: 1rem;">${task.description}</p>
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span class="badge badge-${task.status.replace('-', '')}">${t(task.status === 'in-progress' ? 'inProgress' : task.status)}</span>
          ${task.status !== 'done' ? `<button class="btn btn-primary mark-done-btn" data-id="${task.id}" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;">${t('markDone')}</button>` : ''}
        </div>
      </div>
    `).join('') || `<p style="color: var(--color-text-muted); font-size: 0.9rem; text-align: center; padding: 1rem 0;">${t('noTasks')}</p>`;
  }

  container.innerHTML = `
    <div style="margin-bottom: 2rem;">
      <h1 style="font-size: 2rem; color: var(--color-text);">${t('employeeDashboard')}</h1>
      <p style="color: var(--color-text-muted);">${t('welcomeBack')}, ${user.name}</p>
    </div>

    <div class="grid-2">
      <!-- Task Board -->
      <div>
        <h3 style="margin-bottom: 1rem;"><i class="fa-solid fa-list-check" style="color: var(--color-accent); margin-right: 0.5rem;"></i> ${t('myTasks')}</h3>
        <div class="kanban-board" style="grid-template-columns: 1fr; gap: 1rem;">
          
          <div class="kanban-column">
            <div class="kanban-header">
              <span>${t('pending')}</span>
              <span class="badge" style="background: var(--color-surface);">${pendingTasks.length}</span>
            </div>
            <div class="kanban-tasks">
              ${renderTaskCards(pendingTasks)}
            </div>
          </div>

          <div class="kanban-column">
            <div class="kanban-header">
              <span>${t('inProgress')}</span>
              <span class="badge" style="background: var(--color-surface);">${inProgressTasks.length}</span>
            </div>
            <div class="kanban-tasks">
              ${renderTaskCards(inProgressTasks)}
            </div>
          </div>

          <div class="kanban-column">
            <div class="kanban-header">
              <span>${t('done')}</span>
              <span class="badge" style="background: var(--color-surface);">${doneTasks.length}</span>
            </div>
            <div class="kanban-tasks">
              ${renderTaskCards(doneTasks)}
            </div>
          </div>

        </div>
      </div>

      <!-- Messages and Data Form -->
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        
        <!-- Messages -->
        <div>
          <h3 style="margin-bottom: 1rem;"><i class="fa-regular fa-envelope" style="color: var(--color-accent); margin-right: 0.5rem;"></i> ${t('messagesFromAdmin')}</h3>
          <div class="card" style="padding: 1.5rem; max-height: 300px; overflow-y: auto;">
            ${userMessages.length > 0 ? userMessages.map(msg => `
              <div style="padding: 1rem; border-bottom: 1px solid var(--color-border); ${userMessages.indexOf(msg) === userMessages.length - 1 ? 'border-bottom: none;' : ''}">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                  <strong style="color: var(--color-accent);">${msg.from}</strong>
                  <span style="font-size: 0.75rem; color: var(--color-text-muted);">${new Date(msg.date).toLocaleDateString()}</span>
                </div>
                <p style="font-size: 0.9rem; color: var(--color-text);">${msg.content}</p>
              </div>
            `).join('') : `<p style="color: var(--color-text-muted); font-size: 0.9rem; text-align: center; padding: 1rem 0;">${t('noMessages')}</p>`}
          </div>
        </div>

        <!-- Add Data Form -->
        <div>
          <h3 style="margin-bottom: 1rem;"><i class="fa-solid fa-file-circle-plus" style="color: var(--color-accent); margin-right: 0.5rem;"></i> ${t('submitData')}</h3>
          <div class="card" style="padding: 2rem;">
            <form id="submit-data-form">
              <div class="form-group">
                <label class="form-label">${t('clientName')}</label>
                <input type="text" id="client-name" class="form-input" required placeholder="Ahmed Ali">
              </div>
              <div class="form-group">
                <label class="form-label">${t('clientPhone')}</label>
                <input type="tel" id="client-phone" class="form-input" required placeholder="01012345678">
              </div>
              <div class="form-group">
                <label class="form-label">${t('clientIG')} (Optional)</label>
                <input type="url" id="client-ig" class="form-input" placeholder="https://instagram.com/ahmed">
              </div>
              <div class="form-group">
                <label class="form-label">${t('description')}</label>
                <textarea id="data-desc" class="form-input" required placeholder="Details..." rows="3" style="resize: vertical;"></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%;">
                ${t('submitToAdmin')} <i class="fa-solid fa-paper-plane"></i>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  `;

  // Handle Mark as Done
  container.querySelectorAll('.mark-done-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const taskId = parseInt(e.currentTarget.dataset.id);
      const allTasks = state.get('tasks');
      const taskIndex = allTasks.findIndex(t => t.id === taskId);
      if (taskIndex !== -1) {
        allTasks[taskIndex].status = 'done';
        state.set('tasks', allTasks);
        showToast('Task marked as done!', 'success');
        window.dispatchEvent(new Event('hashchange')); // Re-render
      }
    });
  });

  // Handle form submission
  const form = container.querySelector('#submit-data-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const clientName = form.querySelector('#client-name').value;
    const clientPhone = form.querySelector('#client-phone').value;
    const clientIG = form.querySelector('#client-ig').value;
    const description = form.querySelector('#data-desc').value;
    
    // Simulate delay
    const btn = form.querySelector('button');
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Submitting...';
    btn.disabled = true;

    setTimeout(() => {
      const leads = state.get('leads') || [];
      const newId = leads.length > 0 ? Math.max(...leads.map(l => l.id)) + 1 : 1;
      
      leads.push({
        id: newId,
        from: user.id,
        clientName,
        clientPhone,
        clientIG,
        description,
        date: new Date().toISOString()
      });
      state.set('leads', leads);

      showToast(`Data submitted successfully to admin!`, 'success');
      form.reset();
      btn.innerHTML = originalText;
      btn.disabled = false;
    }, 1000);
  });

  return container;
}
