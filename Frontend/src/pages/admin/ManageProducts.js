 import { useEffect, useState } from "react";
import axios from "axios";

function ManageProducts() {
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/food");
    setProducts(res.data);
  };

  useEffect(() => {
    getProducts();
  }, []);

  const deleteProduct = async (id) => {
    await axios.delete(`http://localhost:5000/api/food/${id}`, {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    });

    alert("Deleted");
    getProducts();
  };

  return (
    <div className="container mt-4">
      <h2>Manage Products</h2>

      {products.map(p => (
        <div key={p._id} className="card p-3 my-2">
          <h5>{p.name}</h5>
          <p>₹{p.price}</p>

          <button
            className="btn btn-danger"
            onClick={() => deleteProduct(p._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ManageProducts;
