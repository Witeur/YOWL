export async function registerUser(pseudonym, email, password) {
  const response = await fetch("http://localhost:4242/api/config/register", {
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

  const text = await response.text();
  let data;

  try {
    data = text ? JSON.parse(text) : {};
  } catch (error) { 
    console.error("REGISTER ERROR: Server response is not JSON:", text);
    throw new Error("Invalid JSON returned by server");
  }

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  console.log("Server response:", data);
  return data;
}
