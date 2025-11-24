import User from "../models/user.model.js";

// Get all users
export const getAllUsers = (req, res) => {
  User.getAll((err, results) => {
    if (err) {
      return res.status(500).json({ 
        message: "Error retrieving users", 
        error: err.message 
      });
    }
    res.json({
      message: "Success",
      data: results
    });
  });
};

// Get user by ID
export const getUserById = (req, res) => {
  const id = req.params.id;
  User.getById(id, (err, result) => {
    if (err) {
      return res.status(404).json({ 
        message: "User not found", 
        error: err.message 
      });
    }
    res.json({
      message: "Success",
      data: result
    });
  });
};

// Create new user
export const createUser = (req, res) => {
  const { name, email, password } = req.body;
  
  if (!name || !email) {
    return res.status(400).json({ 
      message: "Name and email are required" 
    });
  }

  const newUser = { name, email, password };
  
  User.create(newUser, (err, result) => {
    if (err) {
      return res.status(500).json({ 
        message: "Error creating user", 
        error: err.message 
      });
    }
    res.status(201).json({
      message: "User created successfully",
      data: result
    });
  });
};

// Update user
export const updateUser = (req, res) => {
  const id = req.params.id;
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ 
      message: "Name and email are required" 
    });
  }

  const updatedUser = { name, email };

  User.update(id, updatedUser, (err, result) => {
    if (err) {
      return res.status(404).json({ 
        message: "User not found", 
        error: err.message 
      });
    }
    res.json({
      message: "User updated successfully",
      data: result
    });
  });
};

// Delete user
export const deleteUser = (req, res) => {
  const id = req.params.id;

  User.delete(id, (err, result) => {
    if (err) {
      return res.status(404).json({ 
        message: "User not found", 
        error: err.message 
      });
    }
    res.json({
      message: "User deleted successfully",
      data: result
    });
  });
};