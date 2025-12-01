import db from "./db.config.js";

class User {
  // Get all users
  static getAll(callback) {
    const query = "SELECT * FROM users";
    db.query(query, (err, results) => {
      if (err) {
        return callback(err, null);
      }
      callback(null, results);
    });
  }

  // Get user by ID
  static getById(id, callback) {
    const query = "SELECT * FROM users WHERE id = ?";
    db.query(query, [id], (err, results) => {
      if (err) {
        return callback(err, null);
      }
      if (results.length === 0) {
        return callback(new Error("User not found"), null);
      }
      callback(null, results[0]);
    });
  }

  // Create new user
  static create(data, callback) {
    const query = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(query, [data.name, data.email, data.password], (err, results) => {
      if (err) {
        return callback(err, null);
      }
      callback(null, { id: results.insertId, ...data });
    });
  }

  // Update user
  static update(id, data, callback) {
    const query = "UPDATE users SET name = ?, email = ? WHERE id = ?";
    db.query(query, [data.name, data.email, id], (err, results) => {
      if (err) {
        return callback(err, null);
      }
      if (results.affectedRows === 0) {
        return callback(new Error("User not found"), null);
      }
      callback(null, { id, ...data });
    });
  }

  // Delete user
  static delete(id, callback) {
    const query = "DELETE FROM users WHERE id = ?";
    db.query(query, [id], (err, results) => {
      if (err) {
        return callback(err, null);
      }
      if (results.affectedRows === 0) {
        return callback(new Error("User not found"), null);
      }
      callback(null, { message: "User deleted successfully" });
    });
  }

  // Get user by Email (untuk login)
  static findByEmail(email, callback) {
    const query = "SELECT * FROM users WHERE email = ?";
    db.query(query, [email], (err, results) => {
      if (err) {
        return callback(err, null);
      }
      callback(null, results);
    });
  }
}

export default User;