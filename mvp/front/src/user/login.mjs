export async function loginUser(email, password) {
<<<<<<< HEAD
  const response = await fetch("http://localhost:4242/config/login", {
=======
  const response = await fetch("http://localhost:4242/api/config/login", {
>>>>>>> 656521b (Fixed the router pathing)
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email,
      password
    })
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.msg || data.message || "Login failed");
  }

  return data;
}
