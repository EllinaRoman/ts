import Cart from "../service/Cart";
import Movie from "../domain/Movie";
import Book from "../domain/Book";
import Phone from "../domain/Phone";

test("new card should be empty", () => {
  const cart = new Cart();

  expect(cart.items.length).toBe(0);
});

test("кино должно добавляться в корзину", () => {
  const movie = new Movie(
    1009,
    "Мстители",
    500,
    2012,
    "США",
    "Величайшие герои Земли",
    "фантастика",
    137,
  );
  const cart = new Cart();
  cart.add(movie);
  expect(cart.items.length).toBe(1);
});

test("сумма корзины", () => {
  const movie = new Movie(
    1009,
    "Мстители",
    500,
    2012,
    "США",
    "Величайшие герои Земли",
    "фантастика",
    137,
  );
  const book = new Book(1001, "War and Piece", "Leo Tolstoy", 2000, 1225);
  const cart = new Cart();
  cart.add(movie);
  cart.add(book);
  expect(cart.sum()).toBe(2500);
});

test("сумма со скидкой", () => {
  const movie = new Movie(
    1009,
    "Мстители",
    500,
    2012,
    "США",
    "Величайшие герои Земли",
    "фантастика",
    137,
  );
  const phone = new Phone(1010, 500, "iPhone 15", "Pro Max", 2023, true);
  const book = new Book(1001, "War and Piece", "Leo Tolstoy", 2000, 1225);
  const cart = new Cart();
  cart.add(movie);
  cart.add(book);
  cart.add(phone);
  expect(cart.sumSale(10)).toBe(2700);
});

test("удаление", () => {
  const movie = new Movie(
    1009,
    "Мстители",
    500,
    2012,
    "США",
    "Величайшие герои Земли",
    "фантастика",
    137,
  );
  const cart = new Cart();
  cart.add(movie);
  cart.delete(1009);
  expect(cart.items.length).toBe(0);
});

test("добавление неуникальных товаров", () => {
  const phone = new Phone(1010, 500, "iPhone 15", "Pro Max", 2023, true);
  const cart = new Cart();
  cart.add(phone);
  cart.add(phone);
  expect(cart.items.length).toBe(1);
  expect(cart.sum()).toBe(1000);
});

test("удаление неуникальных товаров", () => {
  const phone = new Phone(1010, 500, "iPhone 15", "Pro Max", 2023, true);
  const cart = new Cart();
  cart.add(phone);
  cart.add(phone);
  cart.decrease(1010);
  expect(cart.items.length).toBe(1);
  expect(cart.sum()).toBe(500);
});

test("полное удаление неуникальных товаров", () => {
  const phone = new Phone(1010, 500, "iPhone 15", "Pro Max", 2023, true);
  const cart = new Cart();
  cart.add(phone);
  cart.add(phone);
  cart.decrease(1010);
  cart.decrease(1010);
  expect(cart.items.length).toBe(0);
  expect(cart.sum()).toBe(0);
});

test("обычный товар не добавляется повторно", () => {
  const book = new Book(1001, "War and Piece", "Leo Tolstoy", 2000, 1225);
  const cart = new Cart();
  cart.add(book);
  cart.add(book);
  expect(cart.items.length).toBe(1);
  expect(cart.sum()).toBe(2000);
});

test("уменьшение отсутствующего товара не ломает корзину", () => {
  const phone = new Phone(1010, 500, "iPhone 15", "Pro Max", 2023, true);
  const cart = new Cart();
  cart.decrease(1010);
  expect(cart.items.length).toBe(0);
});