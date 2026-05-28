export const handleLogout = async () => {
  try {
    const token = localStorage.getItem("token");

    await fetch("https://www.laxmayatechnologies.com/doccursor-admin/api/logout", {
      method: "POST", // change to GET if your API uses GET
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

  } catch (error) {
    console.error("Logout API Error:", error);
  } finally {
    // Clear local data even if API fails
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Remove role cookie
    document.cookie =
      "role=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

    // Redirect to login page
    window.location.href = "/login";
  }
};