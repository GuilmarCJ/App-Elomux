import { mockUsers } from '../mocks/data';

const delay = (ms) => new Promise(res => setTimeout(res, ms));

// TASK 4: authService simulating /api/auth/login
export const authService = {
  login: async (email, password) => {
    await delay(800);
    const user = mockUsers.find(u => u.email === email && u.password === password);
    if (!user) throw { response: { data: { message: 'Credenciales incorrectas' }, status: 401 } };
    const token = btoa(`${user.id}:${user.email}:${Date.now()}`);
    const { password: _, ...safeUser } = user;
    return { token, user: safeUser };
  },
  refreshToken: async (token) => {
    await delay(300);
    return { token: btoa(`refresh:${Date.now()}`), expiresIn: 3600 };
  }
};
