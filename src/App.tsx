import { Reducer, useReducer, useState } from "react";
import "./App.css";
import Orders, { FoodItem } from "./components/Orders/Orders";
import { Color, Food, Shape } from "./assets/constants";

function myReducer(state: Food, action: Partial<Food>) {
    Object.assign(state, action)
    return new Food(false, state)
}

function App() {
    const [orders, setOrders] = useState<Food[]>([]);
    const [hands, dispatch] = useReducer<Reducer<Food, Partial<Food>>>(
        myReducer,
        new Food(true)
    );

    function completeOrder() {
        if (orders.length > 0 && hands.equals(orders[0])) {
            return setOrders((prevOrders) => {
                return [...prevOrders.slice(1)];
            });
        }
    }

    return (
        <>
            <button onClick={() => dispatch({ shape: Shape.CIRCLE })}>
                ⚪
            </button>
            <button onClick={() => dispatch({ shape: Shape.SQUARE })}>
                ⬜
            </button>
            <button onClick={() => dispatch({ color: Color.RED })}>
                RED
            </button>
            <button onClick={() => dispatch({ color: Color.BLUE })}>
                BLUE
            </button>
            Hands: <FoodItem order={hands} />
            <button onClick={completeOrder}> SEND ORDER </button>
            <Orders orders={orders} setOrders={setOrders} />
        </>
    );
}

export default App;
