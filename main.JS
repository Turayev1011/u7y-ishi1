// const api = document.querySelector("#api");

// const getData = async () => {
//   const response = await fetch("https://api.escuelajs.co/api/v1/products/");
//   const data = await response.json();

//   api.innerHTML = "";

//   data.forEach(item => {
//     const div = document.createElement("div");
//     div.classList.add("product");
//     div.innerHTML = `
//       <img src="${item.images[0]}" alt="${item.title}">
//       <h3>${item.title}</h3>
//       <p>💲 ${item.price}</p>
//     `;
//     api.appendChild(div);
//   });
// };

// getData();


const userContainer = document.getElementById("user-container");
const searchInput = document.getElementById("search");
const darkModeBtn = document.getElementById("darkModeBtn");

let users = [];

async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  users = await res.json();
  showUsers(users);
}

function showUsers(data) {
  userContainer.innerHTML = "";
  data.forEach(user => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <h2>Ismi: ${user.name}</h2>
      <p><strong>Username:</strong> ${user.username}</p>
      <p><strong>Manzil:</strong> ${user.address.street}</p>
      <p><strong>Email:</strong> ${user.email}</p>
    `;
    userContainer.appendChild(div);
  });
}

searchInput.addEventListener("input", (e) => {
  const searchValue = e.target.value.toLowerCase();
  const filtered = users.filter(user =>
    user.name.toLowerCase().includes(searchValue) 
    user.username.toLowerCase().includes(searchValue) 
    user.email.toLowerCase().includes(searchValue)
  );
  showUsers(filtered);
});

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  darkModeBtn.textContent = 
    document.body.classList.contains("dark") ? "Light Mode" : "Dark Mode";
});

getUsers();