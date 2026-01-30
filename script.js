const API1 = "https://dummyjson.com/posts";
const API2 = "https://dummyjson.com/products";
const API3 = "https://dummyjson.com/todos";

const tableBody = document.getElementById("tableBody");
const btn = document.getElementById("startBtn");

// render data in table
function displayData(data, type) {
  data.forEach((item) => {
    const row = `<tr>
            <td><strong>${type}</strong></td>
            <td>${item.id}</td>
            <td>${item.title || item.body || item.todo}</td>
        </tr>`;
    tableBody.innerHTML += row;
  });
}

// --- Promise API 1 (Posts) ---
function PromiseAPI1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch(API1)
        .then((res) => res.json())
        .then((data) => {
          displayData(data.posts, "POST");
          console.log("API 1 Resolved");
          resolve(true);
        });
    }, 1000);
  });
}

// --- Promise API 2 (Products) ---
function PromiseAPI2() {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch(API2)
        .then((res) => res.json())
        .then((data) => {
          displayData(data.products, "PRODUCT");
          console.log("API 2 Resolved");
          resolve(true);
        });
    }, 2000);
  });
}

// --- Promise API 3 (Todos) ---
function PromiseAPI3() {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch(API3)
        .then((res) => res.json())
        .then((data) => {
          displayData(data.todos, "TODO");
          console.log("API 3 Resolved");
          resolve(true);
        });
    }, 3000);
  });
}

// --- Main Chain  ---
btn.addEventListener("click", async () => {
  try {
    const success1 = await PromiseAPI1();

    if (success1) {
      const success2 = await PromiseAPI2();

      if (success2) {
        await PromiseAPI3();
        console.log("All APIs fetched in sequence using async/await!");
      }
    }
  } catch (err) {
    console.error("Error in chain:", err);
  }
});
