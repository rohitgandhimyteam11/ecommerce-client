import React from "react";
import productStore from "../stores/productStore";
import cartStore from "../stores/cartStore";

// Context
export const StoresContext = React.createContext({ productStore, cartStore });

// Component props type
type StoresProviderProps = React.PropsWithChildren<{}>;

export default class StoresProvider extends React.Component<StoresProviderProps> {
    render() {
        return (
            <StoresContext.Provider value={{ productStore, cartStore }}>
                {this.props.children}
            </StoresContext.Provider>
        );
    }
}
