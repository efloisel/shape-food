import { Dispatch, SetStateAction } from "react";

type OrdersProps = {
    orders: string[];
    setOrders: Dispatch<SetStateAction<string[]>>;
};
function Orders({ orders, setOrders }: OrdersProps) {
    function createOrder() {
        const rand = Math.floor(Math.random() * 2);
        let order = "";

        if (rand % 2 == 0) {
            order = "🔵";
        } else {
            order = "🟥";
        }

        setOrders((prevOrders) => {
            return [...prevOrders, order];
        });
    }

    return (
        <>
            <button onClick={createOrder}>CREATE ORDER</button>
            {orders}
        </>
    );
}

export default Orders;
