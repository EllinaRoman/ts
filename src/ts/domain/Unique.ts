import Buyable from './Buyable';

export default interface Unique extends Buyable {
    readonly unique: boolean
}