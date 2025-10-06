import { useState } from "react";
import "./App.css";
import Orders from "./components/Orders/Orders";

function App() {
    const [orders, setOrders] = useState<string[]>([]);
    const [hands, setHands] = useState("");

    function completeOrder() {
        if (hands == orders[0]) {
            return setOrders((prevOrders) => {
                return [...prevOrders.slice(1)];
            });
        }
    }

    return (
        <>
            <button onClick={() => setHands("🔵")}>🔵</button>
            <button onClick={() => setHands("🟥")}>🟥</button>
            Hands: {hands}
            <button onClick={completeOrder}> SEND ORDER </button>
            <Orders orders={orders} setOrders={setOrders} />
        </>
    );
}

export default App;
