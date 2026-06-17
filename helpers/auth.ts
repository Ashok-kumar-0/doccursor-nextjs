export const isPatientLoggedIn = () => {
  if (typeof window === "undefined") return false;

  return !!localStorage.getItem("token");
};

export const getPatientToken = () => {
  if (typeof window === "undefined") return null;

  return localStorage.getItem("token");
};

export const getPatientUser = () => {
  if (typeof window === "undefined") return null;

  const user = localStorage.getItem("user");

  return user ? JSON.parse(user) : null;
};