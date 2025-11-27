// Simple auth helpers using localStorage, replace with better solution later
const TOKEN_KEY = "app_token";
const USER_KEY = "app_user";

export const auth = {
  saveToken: (token) => localStorage.setItem(TOKEN_KEY, token),
  getToken: () => localStorage.getItem(TOKEN_KEY),
  saveUser: (user) => localStorage.setItem(USER_KEY, JSON.stringify(user)),
  getUser: () => {
    const u = localStorage.getItem(USER_KEY);
    return u ? JSON.parse(u) : null;
  },
  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
  isAuthenticated: () => !!localStorage.getItem(TOKEN_KEY),
  isCustomer: () => {
    const user = auth.getUser();
    return user && ["CUSTOMER", "ROLE_CUSTOMER"].includes(user.role.toUpperCase());
  }

};
