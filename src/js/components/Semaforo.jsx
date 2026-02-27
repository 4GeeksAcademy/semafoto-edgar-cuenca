import React, { useState } from "react";
import BotonCambio from "./BotonCambio"; 

const Semaforo = () => {
    const [color, setColor] = useState("rojo");

    const cambiarDeColor = () => {
        if (color === "rojo") setColor("amarillo");
        else if (color === "amarillo") setColor("verde");
        else setColor("rojo");
    };

    return (
        <div className="text-center mt-5">
            <div className="traffic-top mx-auto"></div>
            <div className="container-bg mx-auto">
                <div onClick={() => setColor("rojo")} className={"light rojo" + (color === "rojo" ? " glow" : "")}></div>
                <div onClick={() => setColor("amarillo")} className={"light amarillo" + (color === "amarillo" ? " glow" : "")}></div>
                <div onClick={() => setColor("verde")} className={"light verde" + (color === "verde" ? " glow" : "")}></div>
            </div>

            {/* se le pasa la funcion como un prop*/}
            <BotonCambio alHacerClic={cambiarDeColor} />
        </div>
    );
};

export default Semaforo;