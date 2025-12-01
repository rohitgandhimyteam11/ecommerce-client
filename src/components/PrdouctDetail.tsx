import React from "react";
import { withRouter } from "../utils/withRouter";
import { StoresContext } from "../context/StoresProvider";
import { observer } from "mobx-react";

type Props = { router?: any };

@observer
class ProductDetailBase extends React.Component<Props> {
    static contextType = StoresContext;
    context!: React.ContextType<typeof StoresContext>;

    render() {
        const params = this.props.router?.params;
        const idStr = params?.id;
        const id = idStr ? Number(idStr) : NaN;

        // Get product from MobX store
        const product = this.context.productStore.getProductById(id);

        // Agar product memory me nahi hai
        if (!product) {
            return (
                <div style={{ padding: 16 }}>
                    <h3>Product not found.</h3>
                    <a href="/" style={{ color: "#06c" }}>Back to Home</a>
                </div>
            );
        }

        return (
            <div style={{ padding: 16, display: "flex", flexWrap: "wrap", gap: 20 }}>
                {/* Product Image */}
                <div style={{ flex: "1 1 300px", textAlign: "center" }}>
                    <img
                        src={product.image}
                        alt={product.title}
                        style={{ maxWidth: "100%", maxHeight: 400, objectFit: "contain" }}
                    />
                </div>

                {/* Product Info */}
                <div style={{ flex: "1 1 300px" }}>
                    <h2>{product.title}</h2>
                    <p>{product.description}</p>
                    <div style={{ fontWeight: "bold", fontSize: 18, marginTop: 8 }}>
                        ₹{product.price}
                    </div>

                    {/* Add to Cart Button */}
                    <button
                        onClick={() => this.context.cartStore.addToCart(product)}
                        style={{
                            padding: "10px 14px",
                            marginTop: 12,
                            borderRadius: 6,
                            border: "none",
                            cursor: "pointer",
                        }}
                    >
                        Add to MyCart
                    </button>

                    {/* Back Link */}
                    <div style={{ marginTop: 16 }}>
                        <a href="/" style={{ color: "#06c" }}>Back to Home</a>
                    </div>
                </div>
            </div>
        );
    }
}

export default withRouter(ProductDetailBase);
