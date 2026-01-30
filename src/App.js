import './App.css';
import { useState } from 'react';
import axios from 'axios';

function App() {
  const [productName, setProductName] = useState("");
  const [productDesc, setProductDesc] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productCode, setProductCode] = useState("");
  const [products, setProducts] = useState([]);

  // Fetch products
  const fetchProducts = async () => {
    try {
      const response = await axios.get("http://localhost:5000/fetch-products");
      console.log("Response from backend:", response);
      setProducts(response.data.data);
    } catch (error) {
      console.error(error);
      alert("Failed to fetch products");
    }
  };

  // Add product
  const addProduct = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/add-product",
        {
          productName,
          productDesc,
          productPrice: Number(productPrice),
          productCode: Number(productCode),
        }
      );

      console.log("Response from server:", response);

      alert("Product added successfully!");

      // Clear form after success
      setProductName("");
      setProductDesc("");
      setProductPrice("");
      setProductCode("");

      // Optional: refresh products list automatically
      fetchProducts();

    } catch (error) {
      console.error(error);
      alert("Failed to add product");
    }
  };

  return (
    <div className="App">
      <h2>Add Product</h2>

      <form onSubmit={addProduct}>
        <label>Product Name</label><br />
        <input
          type="text"
          placeholder="Laptop"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          required
        />
        <br /><br />

        <label>Product Description</label><br />
        <input
          type="text"
          placeholder="e.g this is HP brand"
          value={productDesc}
          onChange={(e) => setProductDesc(e.target.value)}
          required
        />
        <br /><br />

        <label>Product Price</label><br />
        <input
          type="number"
          placeholder="100"
          value={productPrice}
          onChange={(e) => setProductPrice(e.target.value)}
          required
        />
        <br /><br />

        <label>Product Code</label><br />
        <input
          type="number"
          placeholder="74646"
          value={productCode}
          onChange={(e) => setProductCode(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Add Product</button>
      </form>

      <br />
      <button onClick={fetchProducts}>Fetch Products</button>

      <hr />

      <h2>Products</h2>
      {products.length === 0 ? (
        <p>No products found</p>
      ) : (
        products.map((product) => (
          <div key={product._id} style={{ marginBottom: "10px" }}>
            <strong>{product.productName}</strong><br />
            {product.productDesc}<br />
            Price: ${product.productPrice}<br />
            Code: {product.productCode}
          </div>
        ))
      )}
    </div>
  );
}

export default App;
