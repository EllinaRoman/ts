import Unique from './Unique';

export default class Phone implements Unique {
    constructor(
        readonly id: number,
        readonly price: number,
        readonly name: string,
        readonly model: string,
        readonly year: number,
        readonly unique: boolean
    ) {}
}