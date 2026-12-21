import { useSelector, useDispatch } from "react-redux";
import { ItemList } from "./RestaurantAccordion";
import { clearCart } from "../utils/cartSlice";

const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  console.log('cartItems:', cartItems);

  const dispatch = useDispatch();
  const handleClearCart = () => {
    // Dispatch an action to clear the cart
    // You can use the clearCart action from your cartSlice
    dispatch(clearCart());
    
  };
  return (
    <div className="text-center m-4 p-4">
      <h1 className="text-2xl font-bold">Cart</h1>
      <div className="w-6/12 m-auto">
      <button className="bg-black text-white p-2 rounded"
      onClick={() => {
        handleClearCart();
      }}
      >Clear Cart</button>
      <ItemList items={cartItems} />
      <div className="text-center text-xl font-bold mt-4">
         {cartItems.length === 0 && "Your cart is empty!! Add more items to it."}
      </div>
      </div>
    </div>
  );
};
export default Cart;
