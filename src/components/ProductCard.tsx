import React from "react";
import { Link } from "react-router-dom";
import { Product } from "../types/Product";


type Props = { product: Product };

export default class ProductCard extends React.Component<Props> {
    render() {
        const { product } = this.props;
        return (
            <div
                style={{
                    border: "1px solid #ddd",
                    padding: 12,
                    borderRadius: 8,
                    display: "flex",
                    flexDirection: "column",
                    minHeight: 240,
                }}
            >
                <div style={{ textAlign: "center" }}>
                    <img src={product.image} alt={product.title} style={{ maxWidth: "100%", maxHeight: 120, objectFit: "contain" }} />
                </div>
                <h4 style={{ fontSize: 14, minHeight: 42 }}>{product.title}</h4>
                <div style={{ fontWeight: "bold", marginBottom: 8 }}>₹{product.price}</div>
                <Link to={`/product/${product.id}/details`} style={{ textDecoration: "none" }}>
                    <button style={{ padding: "8px 10px", borderRadius: 6, border: "none", cursor: "pointer" }}>View Details</button>
                </Link>
            </div>
        );
    }
}