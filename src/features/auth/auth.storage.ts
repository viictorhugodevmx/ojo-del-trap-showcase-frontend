const TOKEN_KEY = 'ojo_del_trap_admin_token';

export const setAdminToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const getAdminToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

export const removeAdminToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
};

export const isAdminAuthenticated = (): boolean => {
  return Boolean(getAdminToken());
};