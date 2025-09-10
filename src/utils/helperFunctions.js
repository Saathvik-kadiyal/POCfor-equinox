export const getUser = async ({ token }) => {
  try {
    const response = await fetch("https://dummyjson.com/auth/me", {
      method: "GET",
      headers: {
         'Authorization': `Bearer ${token}`,
      }
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data;

  } catch (error) {
    console.error("Error fetching user:", error);
    throw error; // re-throw so caller can handle it
  }
};
