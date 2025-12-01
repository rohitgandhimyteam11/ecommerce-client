import { makeAutoObservable, runInAction } from "mobx";
import { Product } from "../types/Product";


type CartItem = { productId: number; title: string; price: number; quantity: number };


export class CartStore {
items: CartItem[] = [];


constructor() {
makeAutoObservable(this);
this.loadFromSession();
}


loadFromSession() {
try {
const raw = sessionStorage.getItem("cart");
if (raw) {
runInAction(() => {
this.items = JSON.parse(raw);
});
}
} catch (e) {
console.error(e);
}
}


saveToSession() {
sessionStorage.setItem("cart", JSON.stringify(this.items));
}


addToCart(product: Product) {
const found = this.items.find((i) => i.productId === product.id);
if (found) {
found.quantity += 1;
} else {
this.items.push({ productId: product.id, title: product.title, price: product.price, quantity: 1 });
}
this.saveToSession();
}


// per requirements: do NOT implement remove


get totalItems(): number {
return this.items.reduce((s, it) => s + it.quantity, 0);
}


get totalValue(): number {
return this.items.reduce((s, it) => s + it.price * it.quantity, 0);
}
}


const cartStore = new CartStore();
export default cartStore;