import { Order } from './order.js';

export class OnlineOrder extends Order {
    constructor(customerName = "", totalAmount = 0, isCompleted = false, deliveryAddress = "") {
        super(customerName, totalAmount, isCompleted);
        this._deliveryAddress = deliveryAddress;
    }

    get deliveryAddress() {
        return this._deliveryAddress;
    }

    set deliveryAddress(address) {
        if (typeof address === 'string' && address.length > 0) {
            this._deliveryAddress = address;
        } else {
            console.error("Адрес доставки должен быть непустой строкой");
        }
    }

    show() {
        console.log(`ID: ${this._id}`);
        console.log(`Имя клиента: ${this._customerName}`);
        console.log(`Сумма заказа: ${this._totalAmount}`);
        console.log(`Завершен: ${this._isCompleted}`);
        console.log(`Адрес доставки: ${this._deliveryAddress}`);
    }

    delete() {
        this._customerName = "УДАЛЕНО";
        this._totalAmount = 0;
        this._isCompleted = false;
        this._deliveryAddress = "НЕДОСТУПНО";
        
        this.show = function() {
            console.error("Этот онлайн-заказ был удален");
        };
        
        console.log(`Онлайн-заказ #${this._id} был удален`);
    }

    copy() {
        const copy = new OnlineOrder(
            this._customerName,
            this._totalAmount,
            this._isCompleted,
            this._deliveryAddress
        );
        return copy;
    }

    static clone(existingOrder) {
        if (!(existingOrder instanceof OnlineOrder)) {
            throw new Error("Можно клонировать только объекты класса OnlineOrder");
        }
        
        const clone = new OnlineOrder(
            existingOrder.customerName,
            existingOrder.totalAmount,
            existingOrder.isCompleted,
            existingOrder.deliveryAddress
        );
        
        return clone;
    }
}