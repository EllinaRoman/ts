import Buyable from '../domain/Buyable';

export default class Cart {
    private _items: Buyable[] = [];

    add(item: Buyable): void {
        this._items.push(item);
    }

    get items(): Buyable[] {
        return [...this._items]; 
    }

    sum(): number {
        return this._items.reduce((ac, item) => ac + item.price, 0);
    }

    sumSale(sale: number): number {
        const sum = this.sum();
        return sum * (1 - sale / 100);
    }

    delete(id: number): void {
        this._items = this._items.filter(num => num.id !== id);
    }
}