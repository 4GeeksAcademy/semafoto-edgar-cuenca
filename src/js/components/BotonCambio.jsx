import React from "react";

const BotonCambio = (props) => {
    return (
        <div className="mt-4">
            <button 
                className="btn btn-info text-white" 
                onClick={props.alHacerClic}
            >
                Cambiar color 
            </button>
        </div>
    );
};

export default BotonCambio;