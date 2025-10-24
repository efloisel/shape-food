import { Dispatch, SetStateAction } from "react";
import { ALL_SHAPES, Food } from "../../assets/constants";

export function FoodItem({ order }: { order: Food }) {
    const { shape, color } = order;
    return <div className="food-item">{ALL_SHAPES[shape][color]}</div>;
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
        <section className="orders">
            <button onClick={createOrder}>CREATE ORDER</button>
            {orders.map((order, index) => (
                <FoodItem key={index} order={order} />
            ))}
        </section>
    );
}

export default Orders;
