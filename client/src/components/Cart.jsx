import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../features/cart/cartSlice";
import { Button } from "@mui/material";

const Cart = () => {
const { cartItems } = useSelector((state) => state.cart);
const dispatch = useDispatch();

return ( <div> <h2>Cart</h2>


  {cartItems.length === 0 ? (
    <p>No items in cart</p>
  ) : (
    cartItems.map((item) => (
      <div key={item._id}>
        <p>{item.name} (x{item.qty})</p>
        <Button
          color="error"
          onClick={() => dispatch(removeFromCart(item._id))}
        >
          Remove
        </Button>
      </div>
    ))
  )}
</div>


);
};

export default Cart;
