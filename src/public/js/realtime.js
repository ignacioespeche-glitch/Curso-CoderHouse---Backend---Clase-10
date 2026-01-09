const socket = io();

// renderizar productos
socket.on("products", products => {
  const list = document.getElementById("productList");
  list.innerHTML = "";

  products.forEach(product => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>ID:</strong> ${product.id} -
      <strong>${product.title}</strong> - $${product.price}
    `;
    list.appendChild(li);
  });
});

// agregar producto
const addForm = document.getElementById("addProductForm");
addForm.addEventListener("submit", e => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const price = document.getElementById("price").value;

  socket.emit("addProduct", { title, price });

  addForm.reset();
});

// eliminar producto
const deleteForm = document.getElementById("deleteProductForm");
deleteForm.addEventListener("submit", e => {
  e.preventDefault();

  const pid = document.getElementById("pid").value;
  socket.emit("deleteProduct", pid);

  deleteForm.reset();
});
