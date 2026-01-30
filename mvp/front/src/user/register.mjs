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
  console.log(data)

  if (!response.ok) {
    throw new Error(data.msg || data.message || "Registration failed");
  }
  
  localStorage.setItem("token", data.token); 
  localStorage.setItem("userId", data.id);

  console.log("Token being sent:", localStorage.getItem("token"));


  return data;
}
