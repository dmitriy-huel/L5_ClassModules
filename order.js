export class Order {
    constructor(customerName = "", totalAmount = 0, isCompleted = false) {
        this._id = Order._generateId();
        this._customerName = customerName;
        this._totalAmount = totalAmount;
        this._isCompleted = isCompleted;
    }

    get id() {
        return this._id;
    }

    get customerName() {
        return this._customerName;
    }

    get totalAmount() {
        return this._totalAmount;
    }

    get isCompleted() {
        return this._isCompleted;
    }

    set customerName(name) {
        if (typeof name === 'string' && name.length > 0) {
            this._customerName = name;
        } else {
            console.error("Имя клиента должно быть непустой строкой");
        }
    }

    set totalAmount(amount) {
        if (typeof amount === 'number' && amount >= 0) {
            this._totalAmount = amount;
        } else {
            console.error("Сумма должна быть неотрицательным числом");
        }
    }

    set isCompleted(completed) {
        if (typeof completed === 'boolean') {
            this._isCompleted = completed;
        } else {
            console.error("Статус завершения должен быть boolean");
        }
    }

    show() {
        console.log("=== Информация о заказе ===");
        console.log(`ID: ${this._id}`);
        console.log(`Имя клиента: ${this._customerName}`);
        console.log(`Сумма заказа: ${this._totalAmount}`);
        console.log(`Завершен: ${this._isCompleted}`);
    }

    delete() {
        this._customerName = "УДАЛЕНО";
        this._totalAmount = 0;
        this._isCompleted = false;
        
        this.show = function() {
            console.error("Этот заказ был удален");
        };
        
        console.log(`Заказ #${this._id} был удален`);
    }

    copy() {
        return this;
    }

    _applyDiscount() {
        if (this._totalAmount > 1000) {
            const discount = this._totalAmount * 0.1;
            this._totalAmount = this._totalAmount - discount;
            console.log(`Применена скидка 10%: -${discount} руб.`);
            return true;
        }
        return false;
    }

    processLargeOrder() {
        return this._applyDiscount();
    }

    static clone(existingOrder) {
        if (!(existingOrder instanceof Order)) {
            throw new Error("Можно клонировать только объекты класса Order");
        }
        
        const clone = new Order(
            existingOrder.customerName,
            existingOrder.totalAmount,
            existingOrder.isCompleted
        );
        
        return clone;
    }

    static _generateId() {
        if (!this._lastId) {
            this._lastId = 0;
        }
        return ++this._lastId;
    }
}