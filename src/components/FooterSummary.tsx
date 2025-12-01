import React from "react";
import { observer } from "mobx-react";
import { StoresContext } from "../context/StoresProvider";

@observer
export default class FooterSummary extends React.Component {
    static contextType = StoresContext;
    context!: React.ContextType<typeof StoresContext>;

    render() {
        const cart = this.context.cartStore;

        return (
            <footer
                style={{
                    position: "fixed",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 60,
                    backgroundColor: "#111",
                    color: "#fff",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 30,
                    fontSize: 16,
                }}
            >
                <div>Items in cart: {cart.totalItems}</div>
                <div>Total value: ₹{cart.totalValue.toFixed(2)}</div>
            </footer>
        );
    }
}
