require("dotenv").config();

const sequelize = require("./database");
const Producto = require("./models/Producto");

async function main() {
  try {
    await sequelize.sync();
    console.log("📦 Tabla sincronizada");

    // 1. CREAR PRODUCTO | (C)RUD: CREATE
    const nuevoProducto = await Producto.create({
      nombre: "Laptop",
      precio: 1200.5,
    });

    console.log("Producto creado:", nuevoProducto.toJSON());

    // 2. LEER PRODUCTOS | C(R)UD: READ
    const productos = await Producto.findAll();
    console.log(
      "Todos los productos:",
      productos.map((p) => p.toJSON())
    );

    const producto = await Producto.findByPk(1);
    if (producto) {
      console.log("Producto encontrado:", producto.toJSON());
    }

    // 3. ACTUALIZAR PRODUCTOS | CR(U)D: UPDATE
    await Producto.update({ precio: 1150.0 }, { where: { id: 1 } });

    console.log("Producto actualizado");

    // 4. ELIMINAR UN PRODUCTO | CRU(D): DELETE
    await Producto.destroy({
      where: { id: 2 },
    });

    console.log("Producto eliminado");
  } catch (error) {
    console.error("Error:", error);
  }
}

main();
