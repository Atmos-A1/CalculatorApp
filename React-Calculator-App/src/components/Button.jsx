import { useContext } from "react";
import { CalcContext } from "../context/CalculatorContext.jsx";

function getStyleName(btn) {
    const className = {
        "=": "equals",
        x: "opt",
        "-": "opt",
        "+": "opt",
        "/": "opt",
    };
    return `${className[btn] || ""} button`.trim();
}

function math(a, b, sign) {
    const operations = {
        "+": (x, y) => x + y,
        "-": (x, y) => x - y,
        x: (x, y) => x * y,
        "/": (x, y) => x / y,
    };
    return operations[sign] ? operations[sign](a, b) : b;
}

export default function Button({ value }) {
    const { calculator, setCalc } = useContext(CalcContext);

    function commaClick() {
        const numStr = calculator.num.toString();
        setCalc({
            ...calculator,
            num: !numStr.includes(".") ? calculator.num + "." : calculator.num,
        });
    }

    function resetClick() {
        setCalc({
            sign: "",
            num: 0,
            res: 0,
        });
    }

    function handleClickButton() {
        const numberString = value.toString();
        let numberValue;

        if (numberString === "0" && calculator.num === 0) {
            numberValue = 0;
        } else if (calculator.num.toString().includes(".") && !numberString.includes(".")) {
            numberValue = calculator.num + numberString;
        } else {
            numberValue = Number(calculator.num + numberString);
        }

        setCalc({
            ...calculator,
            num: numberValue,
        });
    }

    function signClick() {
        setCalc({
            sign: value,
            res: !calculator.res && calculator.num ? calculator.num : calculator.res,
            num: 0,
        });
    }

    function equalsClick() {
        if (calculator.res && calculator.num) {
            setCalc({
                res: math(Number(calculator.res), Number(calculator.num), calculator.sign),
                sign: "",
                num: 0,
            });
        }
    }

    function percentClick() {
        setCalc({
            num: calculator.num ? calculator.num / 100 : 0,
            res: calculator.res ? calculator.res / 100 : 0,
            sign: "",
        });
    }

    function invertClick() {
        setCalc({
            num: calculator.num ? calculator.num * -1 : 0,
            res: calculator.res ? calculator.res * -1 : 0,
            sign: "",
        });
    }

    function handleBtnClick() {
        const results = {
            ".": commaClick,
            C: resetClick,
            "/": signClick,
            x: signClick,
            "-": signClick,
            "+": signClick,
            "=": equalsClick,
            "%": percentClick,
            "+-": invertClick,
        };

        if (results[value]) {
            return results[value]();
        }
        return handleClickButton();
    }

    return (
        <button onClick={handleBtnClick} className={getStyleName(value)}>
            {value}
        </button>
    );
}