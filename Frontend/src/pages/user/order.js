 import { useEffect, useState } from "react";
import axios from "axios";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/orders/my", {
      headers: {
        Authorization: localStorage.getItem("token")
      }
    }).then(res => setOrders(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <h2>My Orders</h2>

      {orders.map(order => (
        <div key={order._id} className="card p-3 my-2">
          <p>Total: ₹{order.totalAmount}</p>
          <p>Status: {order.status}</p>
        </div>
      ))}
    </div>
  );
}

export default Orders;
