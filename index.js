import { OnlineShoppingCart } from './OnlineShoppingCart.js';


const carts = [
  new OnlineShoppingCart(5, 2500, true, 'Минск, ул. Ленина, д. 10'),
  new OnlineShoppingCart(12, 8900, true, 'Ростов-на-Дону, Невский проспект, д. 45')
];

console.log('Первый корзина:');
carts[0].show();

console.log('\nВторая корзина:');
carts[1].show();

console.log('\n=== Демонстрация геттеров ===');
console.log(`Количество товаров в первой корзине: ${carts[0].itemsCount}`);
console.log(`Общая стоимость второй корзины: ${carts[1].totalPrice} руб.`);
console.log(`Адрес доставки первой корзины: ${carts[0].shippingAddress}`);

console.log('\n=== Демонстрация сеттеров ===');
carts[0].itemsCount = 8;
carts[0].totalPrice = 3500;
carts[0].shippingAddress = 'Казань, ул. Баумана, д. 20';
console.log('Обновленная первая корзина:');
carts[0].show();

console.log('\n=== Демонстрация метода copy() ===');
const copyCart = carts[0].copy();
console.log('Сравнение через ===:', carts[0] === copyCart);

console.log('\n=== Демонстрация статического метода clone() ===');
const clonedCart = OnlineShoppingCart.clone(carts[1]);
clonedCart.itemsCount = 15;
clonedCart.shippingAddress = 'Екатеринбург, ул. Мира, д. 5';
console.log('Клонированная корзина:');
clonedCart.show();
console.log('Сравнение оригинала и клона через ===:', carts[1] === clonedCart);

console.log('\n=== Демонстрация метода delete() ===');
carts[1].delete();
carts[1].show();
