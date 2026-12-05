import { useContext } from "react";
import { CalcContext } from "../context/CalculatorContext.jsx";

export default function Screen() {
    const { calculator } = useContext(CalcContext);

    return (
        <div className="screen">
            {calculator.num ? calculator.num : calculator.res}
        </div>
    );
}