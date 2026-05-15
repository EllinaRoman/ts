import Buyable from "../domain/Buyable";

export default class Cart {
  private _items: { item: Buyable; count: number }[] = [];

  add(item: Buyable): void {
    const existing = this._items.find((el) => el.item.id === item.id);
    if ("unique" in item) {
      if (existing) {
        existing.count++;
      } else {
        this._items.push({ item, count: 1 });
      }
    } else {
      if (!existing) {
        this._items.push({ item, count: 1 });
      }
    }
  }

  decrease(id: number): void {
    const existing = this._items.find((el) => el.item.id === id);

    if (existing && "unique" in existing.item) {
      existing.count--;

      if (existing.count === 0) {
        this.delete(id);
      }
    }
  }

  get items(): Buyable[] {
    return [...this._items.map((el) => el.item)];
  }

  sum(): number {
    return this._items.reduce((ac, el) => ac + el.item.price * el.count, 0);
  }

  sumSale(sale: number): number {
    const sum = this.sum();
    return sum * (1 - sale / 100);
  }

  delete(id: number): void {
    this._items = this._items.filter((num) => num.item.id !== id);
  }
}
