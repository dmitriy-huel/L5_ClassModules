import { OnlineOrder } from './online-order.js';

const orders = [
    new OnlineOrder("Иван Иванов", 2500, false, "ул. Ленина, д. 10, кв. 5"),
    new OnlineOrder("Мария Петрова", 800, true, "пр. Мира, д. 25, кв. 12")
];

orders[0].show();
orders[1].show();

orders[0].processLargeOrder();
orders[0].show();

orders[1].deliveryAddress = "ул. Новая, д. 15";
orders[1].customerName = "Мария Сидорova";
orders[1].show();

const clonedOrder = OnlineOrder.clone(orders[0]);
console.log("Оригинал === Клон:", orders[0] === clonedOrder);
clonedOrder.show();

const copiedOrder = orders[1].copy();
console.log("Оригинал === Копия:", orders[1] === copiedOrder);