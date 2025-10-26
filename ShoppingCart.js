export class ShoppingCart {
  #itemsCount;
  #totalPrice;
  #isActive;

  constructor(itemsCount = 0, totalPrice = 0, isActive = true) {
    this.#itemsCount = itemsCount;
    this.#totalPrice = totalPrice;
    this.#isActive = isActive;
  }

  get itemsCount() {
    return this.#itemsCount;
  }

  get totalPrice() {
    return this.#totalPrice;
  }

  get isActive() {
    return this.#isActive;
  }

  set itemsCount(value) {
    if (typeof value === 'number' && value >= 0) {
      this.#itemsCount = value;
    } else {
      console.error('Ошибка: itemsCount должен быть неотрицательным числом');
    }
  }

  set totalPrice(value) {
    if (typeof value === 'number' && value >= 0) {
      this.#totalPrice = value;
    } else {
      console.error('Ошибка: totalPrice должен быть неотрицательным числом');
    }
  }

  set isActive(value) {
    if (typeof value === 'boolean') {
      this.#isActive = value;
    } else {
      console.error('Ошибка: isActive должен быть логическим значением');
    }
  }

  show() {
    console.log('===== Информация о корзине =====');
    console.log(`Количество товаров: ${this.#itemsCount}`);
    console.log(`Общая стоимость: ${this.#totalPrice} руб.`);
    console.log(`Активна: ${this.#isActive ? 'Да' : 'Нет'}`);
    console.log('================================');
  }

  delete() {
    this.#itemsCount = 0;
    this.#totalPrice = 0;
    this.#isActive = false;
    console.log('Экземпляр корзины удален');
  }

  copy() {
    return this;
  }

  #applyCoupon(couponDiscount) {
    if (couponDiscount >= 0 && couponDiscount <= 100) {
      const discount = (this.#totalPrice * couponDiscount) / 100;
      this.#totalPrice = Math.round(this.#totalPrice - discount);
      console.log(`Применен промокод со скидкой ${couponDiscount}%`);
    }
  }

  useCoupon(couponDiscount) {
    this.#applyCoupon(couponDiscount);
  }

  static clone(cart) {
    return new ShoppingCart(cart.itemsCount, cart.totalPrice, cart.isActive);
  }
}
