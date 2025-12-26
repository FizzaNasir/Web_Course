let baseUrl = "http://localhost:3000"
async function search() {
  const term = document.getElementById("searchTerm").value;
  const limit = document.getElementById("limit").value;

  const res = await fetch(`${baseUrl}/api/search?term=${term}&limit=${limit}`);
  const data = await res.json();
  document.getElementById("queryResult").innerText = data.message;
}

async function getUser() {
  const id = document.getElementById("userId").value;

  const res = await fetch(`${baseUrl}/api/user/${id}`);
  const data = await res.json();
  document.getElementById("urlResult").innerText = data.message;
}

async function loginUser(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const body = Object.fromEntries(formData.entries());
  const res = await fetch(`${baseUrl}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json();
  document.getElementById("loginResult").innerText = data.message;
};
