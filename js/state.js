// State management with double-redundant fallback
const initialData = {
  language: 'en',
  users: [
    { id: 1, name: 'Ahmad Abbas', email: 'ahmadabbas.commercial@gmail.com', password: 'password', role: 'owner', phone: '+20123456789' },
    { id: 2, name: 'Admin Manager', email: 'admin@mapcom.com', password: 'password', role: 'admin', phone: '+20111222333' },
    { id: 3, name: 'Employee User', email: 'employee@mapcom.com', password: 'password', role: 'employee', phone: '+20100000000' }
  ],
  properties: [], mapLocations: [], files: [], tasks: [], messages: [], leads: [], currentUser: null
};

export const state = {
  get(key) {
    try {
      const data = localStorage.getItem(`mapcom_${key}`);
      if (data) return JSON.parse(data);
    } catch (e) { console.error("Get Error:", key); }
    return initialData[key] || [];
  },
  set(key, value) {
    try { localStorage.setItem(`mapcom_${key}`, JSON.stringify(value)); }
    catch (e) { console.error("Set Error:", key); }
  },
  init() {
    Object.keys(initialData).forEach(key => {
      if (localStorage.getItem(`mapcom_${key}`) === null) this.set(key, initialData[key]);
    });
  },
  login(email, password) {
    const e = email.trim().toLowerCase();
    const p = password.trim();
    
    // 1. Try saved users
    const users = this.get('users') || [];
    let u = users.find(x => x.email.toLowerCase() === e && x.password === p);
    
    // 2. Dual-check: Try initial defaults if not found
    if (!u) {
      u = initialData.users.find(x => x.email.toLowerCase() === e && x.password === p);
      if (u) {
        // Recover account into saved users if it was missing
        if (!users.find(x => x.id === u.id)) {
          users.push(u);
          this.set('users', users);
        }
      }
    }

    if (u) { this.set('currentUser', u); return true; }
    return false;
  },
  logout() { this.set('currentUser', null); },
  getCurrentUser() { return this.get('currentUser'); },
  updateUser(data) {
    const u = this.getCurrentUser(); if (!u) return;
    const updated = { ...u, ...data }; this.set('currentUser', updated);
    const users = this.get('users'); const i = users.findIndex(x => x.id === u.id);
    if (i !== -1) { users[i] = updated; this.set('users', users); }
  }
};
