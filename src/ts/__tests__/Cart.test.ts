import Cart from "../service/Cart";
import Movie from "../domain/Movie";
import Book from "../domain/Book";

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
  const book = new Book(1001, "War and Piece", "Leo Tolstoy", 2000, 1225);
  const cart = new Cart();
  cart.add(movie);
  cart.add(book);
  expect(cart.sumSale(10)).toBe(2250);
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