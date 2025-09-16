// auth.js

// Save user token to localStorage
export const login = (UserKey) => {
  if (UserKey) {
    localStorage.setItem("Userkey", UserKey);
  }
};

// Remove user token from localStorage
export const logout = () => {
    localStorage.removeItem("Userkey");
    localStorage.removeItem("UserName");
    localStorage.removeItem("ProfileImage");
    window.location.href = "/login"; // redirect to login
};

// Check if user is logged in
export const isLoggedIn = () => {
  return localStorage.getItem("Userkey") !== null;
};

// Get current user token
export const getToken = () => {
  return localStorage.getItem("Userkey");
};
