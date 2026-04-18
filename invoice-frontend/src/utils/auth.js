import jwtDecode from "jwt-decode";

export const getUser = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    return {
      username: decoded.unique_name,
      role: decoded.role,
      userId: decoded.UserId
    };
  } catch {
    return null;
  }
};