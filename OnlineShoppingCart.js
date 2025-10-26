import { ShoppingCart } from './ShoppingCart.js';

export class OnlineShoppingCart extends ShoppingCart {
  #shippingAddress;

  constructor(itemsCount = 0, totalPrice = 0, isActive = true, shippingAddress = '') {
    super(itemsCount, totalPrice, isActive);
    this.#shippingAddress = shippingAddress;
  }

  get shippingAddress() {
    return this.#shippingAddress;
  }

  set shippingAddress(value) {
    if (typeof value === 'string') {
      this.#shippingAddress = value;
    } else {
      console.error('Ошибка: shippingAddress должен быть строкой');
    }
  }

  show() {
    console.log('===== Информация об онлайн корзине =====');
    console.log(`Количество товаров: ${this.itemsCount}`);
    console.log(`Общая стоимость: ${this.totalPrice} руб.`);
    console.log(`Активна: ${this.isActive ? 'Да' : 'Нет'}`);
    console.log(`Адрес доставки: ${this.#shippingAddress}`);
    console.log('========================================');
  }

  delete() {
    this.itemsCount = 0;
    this.totalPrice = 0;
    this.isActive = false;
    this.#shippingAddress = '';
    console.log('Экземпляр онлайн корзины удален');
  }

  copy() {
    return this;
  }

  static clone(cart) {
    return new OnlineShoppingCart(
      cart.itemsCount,
      cart.totalPrice,
      cart.isActive,
      cart.shippingAddress
    );
  }
}
