import { makeAutoObservable, runInAction } from "mobx";
import { Product } from "../types/Product";


export class ProductStore {
products: Product[] = [];
categories: string[] = [];
loading: boolean = false;


constructor() {
makeAutoObservable(this);
}


async fetchCategories(): Promise<void> {
this.loading = true;
try {
const res = await fetch("https://fakestoreapi.com/products/categories");
const json = await res.json();
runInAction(() => {
this.categories = json;
this.loading = false;
});
} catch (err) {
runInAction(() => (this.loading = false));
console.error(err);
}
}


async fetchProducts(category?: string): Promise<void> {
this.loading = true;
try {
const url = category
? `https://fakestoreapi.com/products/category/${encodeURIComponent(category)}`
: `https://fakestoreapi.com/products`;
const res = await fetch(url);
const json = await res.json();
runInAction(() => {
this.products = json;
this.loading = false;
});
} catch (err) {
runInAction(() => (this.loading = false));
console.error(err);
}
}


getProductById(id: number): Product | undefined {
return this.products.find((p) => p.id === id);
}
}


const productStore = new ProductStore();
export default productStore;