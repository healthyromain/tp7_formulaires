let a: string | boolean = "hello world";
a = false;
// a = false; //erreur de typage

function isEven(n: number): boolean {
    return n % 2 === 0;
}

function isOdd(n: number): boolean {
    return !isEven(n);
}

enum OrderStatus {
    Processing,
    Shipped,
    Delivered = "delivered",
}

type OrderStatusLiteral = "processing" | "shipped" | "delivered";

let statusEnum: OrderStatus = OrderStatus.Processing;
let deliveredEnum: OrderStatus = OrderStatus.Delivered;
let statusLitterl: OrderStatusLiteral = "processing";

let numbersArray: number[] = [1, 2, 3, 4];
let numbersOrStringsArray: (number | string)[] = [1, "deux", 3, "quatre"];
let userTupple: [string, string, number] = ["Romain", "Lucas", 39];