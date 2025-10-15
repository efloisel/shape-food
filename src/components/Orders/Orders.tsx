import { Dispatch, SetStateAction } from "react";
import { ALL_SHAPES, Food } from "../../assets/constants";

export function FoodItem({ order }: { order: Food }) {
    const { shape, color } = order;
    return <>{ALL_SHAPES[shape][color]}</>;
}

function Orders({
    orders,
    setOrders,
}: {
    orders: Food[];
    setOrders: Dispatch<SetStateAction<Food[]>>;
}) {
    function createOrder() {
        setOrders((prevOrders) => {
            return [...prevOrders, new Food()];
        });
    }
    return (
        <>
            <button onClick={createOrder}>CREATE ORDER</button>
            {orders.map((order, index) => (
                <FoodItem key={index} order={order} />
            ))}
        </>
    );
}

export default Orders;
