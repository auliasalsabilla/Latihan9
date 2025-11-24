import db from "./db.config.js";

class Product {
  // Get all products
  static getAll(callback) {
    const query = "SELECT * FROM products";
    db.query(query, (err, results) => {
      if (err) {
        return callback(err, null);
      }
      callback(null, results);
    });
  }

  // Get product by ID
  static getById(id, callback) {
    const query = "SELECT * FROM products WHERE id = ?";
    db.query(query, [id], (err, results) => {
      if (err) {
        return callback(err, null);
      }
      if (results.length === 0) {
        return callback(new Error("Product not found"), null);
      }
      callback(null, results[0]);
    });
  }

  // Create new product
  static create(data, callback) {
    const query = "INSERT INTO products (nama, deskripsi, harga, foto) VALUES (?, ?, ?, ?)";
    db.query(query, [data.nama, data.deskripsi, data.harga, data.foto], (err, results) => {
      if (err) {
        return callback(err, null);
      }
      callback(null, { id: results.insertId, ...data });
    });
  }

  // Update product
  static update(id, data, callback) {
    const query = "UPDATE products SET nama = ?, deskripsi = ?, harga = ?, foto = ? WHERE id = ?";
    db.query(query, [data.nama, data.deskripsi, data.harga, data.foto, id], (err, results) => {
      if (err) {
        return callback(err, null);
      }
      if (results.affectedRows === 0) {
        return callback(new Error("Product not found"), null);
      }
      callback(null, { id, ...data });
    });
  }

  // Delete product
  static delete(id, callback) {
    const query = "DELETE FROM products WHERE id = ?";
    db.query(query, [id], (err, results) => {
      if (err) {
        return callback(err, null);
      }
      if (results.affectedRows === 0) {
        return callback(new Error("Product not found"), null);
      }
      callback(null, { message: "Product deleted successfully" });
    });
  }
}

export default Product;