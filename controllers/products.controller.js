import Product from "../models/products.model.js";

// Get all products
export const getAllProducts = (req, res) => {
  Product.getAll((err, results) => {
    if (err) {
      return res.status(500).json({ 
        message: "Error retrieving products", 
        error: err.message 
      });
    }
    res.json({
      message: "Success",
      data: results
    });
  });
};

// Get product by ID
export const getProductById = (req, res) => {
  const id = req.params.id;
  Product.getById(id, (err, result) => {
    if (err) {
      return res.status(404).json({ 
        message: "Product not found", 
        error: err.message 
      });
    }
    res.json({
      message: "Success",
      data: result
    });
  });
};

// Create new product
export const createProduct = (req, res) => {
  const { nama, deskripsi, harga, foto } = req.body;
  
  if (!nama || !harga) {
    return res.status(400).json({ 
      message: "Nama and harga are required" 
    });
  }

  const newProduct = { nama, deskripsi, harga, foto };
  
  Product.create(newProduct, (err, result) => {
    if (err) {
      return res.status(500).json({ 
        message: "Error creating product", 
        error: err.message 
      });
    }
    res.status(201).json({
      message: "Product created successfully",
      data: result
    });
  });
};

// Update product
export const updateProduct = (req, res) => {
  const id = req.params.id;
  const { nama, deskripsi, harga, foto } = req.body;

  if (!nama || !harga) {
    return res.status(400).json({ 
      message: "Nama and harga are required" 
    });
  }

  const updatedProduct = { nama, deskripsi, harga, foto };

  Product.update(id, updatedProduct, (err, result) => {
    if (err) {
      return res.status(404).json({ 
        message: "Product not found", 
        error: err.message 
      });
    }
    res.json({
      message: "Product updated successfully",
      data: result
    });
  });
};

// Delete product
export const deleteProduct = (req, res) => {
  const id = req.params.id;

  Product.delete(id, (err, result) => {
    if (err) {
      return res.status(404).json({ 
        message: "Product not found", 
        error: err.message 
      });
    }
    res.json({
      message: "Product deleted successfully",
      data: result
    });
  });
};