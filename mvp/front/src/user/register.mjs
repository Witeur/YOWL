export async function registerUser(pseudonym, email, password) {
  console.log(pseudonym, email, password);
  const response = await fetch("http://localhost:4242/config/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      pseudonym,
      email,
      password
    })
  });

  const data = await response.json();
    console.log("Server response:", data);

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  localStorage.setItem("token", data[0].token); 
  localStorage.setItem("userId", data[0].id);

  return data;
}
