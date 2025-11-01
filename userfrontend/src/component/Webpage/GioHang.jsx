import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../CSS/giohang.css";

function GioHang() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const cartData = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(cartData);
  }, []);

  const handleQuantityChange = (index, value) => {
    const newCart = [...cart];
    if (newCart[index].voucherApplied) return;
    newCart[index].quantity = Number(value);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const handleRemove = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h2 className="cart-title">Giỏ hàng của bạn</h2>
      {cart.length === 0 ? (
        <p className="empty-cart">Giỏ hàng trống</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Hình ảnh</th>
                <th>Tên sản phẩm</th>
                <th>Giá</th>
                <th>Số lượng</th>
                <th>Thành tiền</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, idx) => (
                <tr key={idx}>
                  <td>
                    <img
                      src={`http://localhost:5000/images/${item.image}`}
                      alt={item.name}
                      className="product-image"
                    />
                  </td>
                  <td>
                    {item.name}
                    {item.size && ` - Size: ${item.size}`}
                    {item.color && ` - Màu: ${item.color}`}
                  </td>
                  <td>{item.price.toLocaleString()} VNĐ</td>
                  <td>
                    <div className="quantity-control">
                      <button
                        onClick={() => handleQuantityChange(idx, item.quantity - 1)}
                        disabled={item.quantity <= 1 || item.voucherApplied}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(idx, item.quantity + 1)}
                        disabled={item.voucherApplied}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>{(item.price * item.quantity).toLocaleString()}VNĐ</td>
                  <td>
                    <button className="remove-btn" onClick={() => handleRemove(idx)}>
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="cart-total">
            <strong>Tổng tiền:</strong> {total.toLocaleString()} VNĐ
          </div>

          <Link to="/checkout">
            <button className="checkout-btn">Đặt Hàng</button>
          </Link>
        </>
      )}
    </div>
  );
}

export default GioHang;
