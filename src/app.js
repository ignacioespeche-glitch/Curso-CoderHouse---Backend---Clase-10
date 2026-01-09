// ==========================
// IMPORTS
// ==========================
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const handlebars = require("express-handlebars");

// ==========================
// APP + SERVER
// ==========================
const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = 8080;

// ==========================
// CONFIG HANDLEBARS
// ==========================
app.engine("handlebars", handlebars.engine());
app.set("views", "./src/views");
app.set("view engine", "handlebars");

// ==========================
// MIDDLEWARES
// ==========================
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("./src/public"));

// ==========================
// DATA (simulado en memoria)
// ==========================
let products = [
  { id: 1, title: "Producto 1", price: 100 },
  { id: 2, title: "Producto 2", price: 200 },
  { id: 3, title: "Producto 3", price: 300 }
];

// ==========================
// ROUTES
// ==========================

// vista home (handlebars normal)
app.get("/", (req, res) => {
  res.render("home", { products });
});

// vista realtime
app.get("/realtimeproducts", (req, res) => {
  res.render("realtimeproducts");
});

// ==========================
// SOCKET.IO
// ==========================
io.on("connection", socket => {
  console.log("🟢 Cliente conectado");

  // enviar productos al conectarse
  socket.emit("products", products);

  // agregar producto
  socket.on("addProduct", data => {
    const newProduct = {
      id: products.length ? products[products.length - 1].id + 1 : 1,
      title: data.title,
      price: Number(data.price)
    };

    products.push(newProduct);
    io.emit("products", products);
  });

  // eliminar producto
  socket.on("deleteProduct", pid => {
    products = products.filter(p => p.id !== Number(pid));
    io.emit("products", products);
  });
});

// ==========================
// START SERVER
// ==========================
server.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
