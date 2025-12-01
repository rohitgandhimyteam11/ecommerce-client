import React from "react";
import { observer } from "mobx-react";
import { StoresContext } from "../context/StoresProvider";
import ProductCard from "./ProductCard";
import { Product } from "../types/Product";

type State = { selectedCategory: string; selectedSort: string };

@observer
export default class Home extends React.Component<{}, State> {
    static contextType = StoresContext;
    context!: React.ContextType<typeof StoresContext>;


    state: State = { selectedCategory: "", selectedSort: "" };


    componentDidMount() {
        this.context.productStore.fetchCategories();
        this.context.productStore.fetchProducts();
    }

    handleCategoryChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const cat = e.target.value;
        this.setState({ selectedCategory: cat });
        // Requirement: always call API for filters (no local filter)
        await this.context.productStore.fetchProducts(cat || undefined);
    };


    handleSortChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const val = e.target.value;
        this.setState({ selectedSort: val });
        // Re-fetch to satisfy "refetch using APIs" requirement (fakestore has no server-side sort)
        await this.context.productStore.fetchProducts(this.state.selectedCategory || undefined);
    };

    render() {
        const { products, categories, loading } = this.context.productStore;
        const { selectedSort } = this.state;


        let displayed: Product[] = [...products];
        if (selectedSort === "price-asc") displayed.sort((a, b) => a.price - b.price);
        if (selectedSort === "price-desc") displayed.sort((a, b) => b.price - a.price);


        return (
            <div style={{ padding: 16 }}>
                <h2>Products</h2>
                <div style={{ display: "flex", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
                    <select value={this.state.selectedCategory} onChange={this.handleCategoryChange} style={{ padding: 8 }}>
                        <option value="">All categories</option>
                        {categories.map((c) => (
                            <option key={c} value={c}>
                                {c}
                            </option>
                        ))}
                    </select>

                    <select value={this.state.selectedSort} onChange={this.handleSortChange} style={{ padding: 8 }}>
                        <option value="">Default</option>
                        <option value="price-asc">Price: low to high</option>
                        <option value="price-desc">Price: high to low</option>
                    </select>
                </div>


                {loading ? (
                    <div>Loading...</div>
                ) : (
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 16 }}>
                        {displayed.map((p) => (
                            <ProductCard key={p.id} product={p} />
                        ))}
                    </div>
                )}
            </div>

        );
    }
}