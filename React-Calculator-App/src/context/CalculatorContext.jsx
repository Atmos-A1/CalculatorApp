import { createContext, useState } from "react";

export const CalcContext = createContext();

export function CalcProvider({ children }) {
    const [calculator, setCalc] = useState({
        sign: "",
        num: 0,
        res: 0,
    });

    const providerValue = {
        calculator,
        setCalc,
    };

    return (
        <CalcContext.Provider value={providerValue}>
            {children}
        </CalcContext.Provider>
    );
}