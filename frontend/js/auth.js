/* ============================================================================
   APEX MOTORS 3D — AUTHENTICATION MODULE
   Username & Password only + Pre-seeded Admin ("sudheerreddy" / "supra")
   ============================================================================ */

(function (global) {
  const STORAGE_USERS_KEY = 'apex_motors_3d_users_v1';
  const STORAGE_SESSION_KEY = 'apex_motors_3d_session_v1';

  const DEFAULT_ADMIN = {
    username: 'sudheerreddy',
    password: 'supra',
    role: 'admin',
    createdAt: '2026-01-01T00:00:00Z'
  };

  function safeStorageGet(key) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Sandbox fallback: keep state in memory
    }
  }

  function safeStorageRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (err) {
      // Ignore storage error
    }
  }

  let memoryUsers = safeStorageGet(STORAGE_USERS_KEY) || [DEFAULT_ADMIN];
  if (!memoryUsers.some(u => u.username.toLowerCase() === 'sudheerreddy')) {
    memoryUsers.unshift(DEFAULT_ADMIN);
    safeStorageSet(STORAGE_USERS_KEY, memoryUsers);
  }

  let currentSession = safeStorageGet(STORAGE_SESSION_KEY) || null;

  const AuthService = {
    getCurrentUser() {
      return currentSession;
    },

    isLoggedIn() {
      return Boolean(currentSession);
    },

    isAdmin() {
      return Boolean(currentSession && currentSession.role === 'admin');
    },

    getAllUsers() {
      return memoryUsers.map(u => ({
        username: u.username,
        role: u.role,
        createdAt: u.createdAt
      }));
    },

    signUp(username, password) {
      const cleanUser = (username || '').trim();
      const cleanPass = (password || '').trim();

      if (cleanUser.length < 3) {
        return { ok: false, error: 'Username must be at least 3 characters long.' };
      }
      if (!/^[a-zA-Z0-9_.-]+$/.test(cleanUser)) {
        return { ok: false, error: 'Username may only contain letters, numbers, underscores, dots, or hyphens.' };
      }
      if (cleanPass.length < 4) {
        return { ok: false, error: 'Password must be at least 4 characters long.' };
      }

      const exists = memoryUsers.some(u => u.username.toLowerCase() === cleanUser.toLowerCase());
      if (exists) {
        return { ok: false, error: 'That username is already registered. Try logging in instead.' };
      }

      const newUser = {
        username: cleanUser,
        password: cleanPass,
        role: 'member',
        createdAt: new Date().toISOString()
      };

      memoryUsers.push(newUser);
      safeStorageSet(STORAGE_USERS_KEY, memoryUsers);

      currentSession = { username: newUser.username, role: newUser.role };
      safeStorageSet(STORAGE_SESSION_KEY, currentSession);

      return { ok: true, user: currentSession };
    },

    login(username, password) {
      const cleanUser = (username || '').trim();
      const cleanPass = (password || '').trim();

      if (!cleanUser || !cleanPass) {
        return { ok: false, error: 'Please enter both username and password.' };
      }

      const found = memoryUsers.find(
        u => u.username.toLowerCase() === cleanUser.toLowerCase() && u.password === cleanPass
      );

      if (!found) {
        return { ok: false, error: 'Invalid username or password. Check credentials or create an account.' };
      }

      currentSession = { username: found.username, role: found.role };
      safeStorageSet(STORAGE_SESSION_KEY, currentSession);
      return { ok: true, user: currentSession };
    },

    signOut() {
      currentSession = null;
      safeStorageRemove(STORAGE_SESSION_KEY);
      return { ok: true };
    }
  };

  global.AuthService = AuthService;
})(window);
