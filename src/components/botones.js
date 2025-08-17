import React from "react";
import styled from "styled-components";

export const BotonDisminuir = ({click}) => {
    return (
        <Boton onClick={click}> 
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-caret-left-fill" viewBox="0 0 16 16"><path d="m3.86 8.753 5.482 4.796c.646.566 1.658.106 1.658-.753V3.204a1 1 0 0 0-1.659-.753l-5.48 4.796a1 1 0 0 0 0 1.506z"/></svg> 
        </Boton>
    );
}

export const BotonIncrementar = ({click}) => {
    return (
        <Boton onClick={click}> 
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-caret-right-fill" viewBox="0 0 16 16"><path d="m12.14 8.753-5.482 4.796c-.646.566-1.658.106-1.658-.753V3.204a1 1 0 0 1 1.659-.753l5.48 4.796a1 1 0 0 1 0 1.506z"/></svg> 
        </Boton>
    );
}

// Variamos que boton se aplica dependiendo si está o no seleccionado la opcion, (simbolos, numeros, mayusculas)
// mediante el parametro click le pasamos la funcion toggleSimbolos, que la invoca al hacer un click (onClick)
export const BotonChecking = ({seleccionado, click}) => {
    if (seleccionado) {
        return (
        <Boton onClick={click} > <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-toggle-on" viewBox="0 0 16 16"><path d="M5 3a5 5 0 0 0 0 10h6a5 5 0 0 0 0-10zm6 9a4 4 0 1 1 0-8 4 4 0 0 1 0 8"/></svg></Boton>
    );
    } else {
        return (
        <BotonDesactivado onClick={click} > <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-toggle-off" viewBox="0 0 16 16"> <path d="M11 4a4 4 0 0 1 0 8H8a5 5 0 0 0 2-4 5 5 0 0 0-2-4zm-6 8a4 4 0 1 1 0-8 4 4 0 0 1 0 8M0 8a5 5 0 0 0 5 5h6a5 5 0 0 0 0-10H5a5 5 0 0 0-5 5"/></svg></BotonDesactivado>
    );
    }
    
}

export const BotonGenerar = () => {
    return (
        <BotonGenerarStyle> 
            Generar Contraseña
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-magic" viewBox="0 0 16 16"><path d="M9.5 2.672a.5.5 0 1 0 1 0V.843a.5.5 0 0 0-1 0zm4.5.035A.5.5 0 0 0 13.293 2L12 3.293a.5.5 0 1 0 .707.707zM7.293 4A.5.5 0 1 0 8 3.293L6.707 2A.5.5 0 0 0 6 2.707zm-.621 2.5a.5.5 0 1 0 0-1H4.843a.5.5 0 1 0 0 1zm8.485 0a.5.5 0 1 0 0-1h-1.829a.5.5 0 0 0 0 1zM13.293 10A.5.5 0 1 0 14 9.293L12.707 8a.5.5 0 1 0-.707.707zM9.5 11.157a.5.5 0 0 0 1 0V9.328a.5.5 0 0 0-1 0zm1.854-5.097a.5.5 0 0 0 0-.706l-.708-.708a.5.5 0 0 0-.707 0L8.646 5.94a.5.5 0 0 0 0 .707l.708.708a.5.5 0 0 0 .707 0l1.293-1.293Zm-3 3a.5.5 0 0 0 0-.706l-.708-.708a.5.5 0 0 0-.707 0L.646 13.94a.5.5 0 0 0 0 .707l.708.708a.5.5 0 0 0 .707 0z"/></svg>
        </BotonGenerarStyle>
    );
}








const Boton = styled.button`
  width: 100%;
  background:rgb(220, 220, 220);
  color: black;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  vertical-align: top;
  font-size: 20px;
  text-align: center;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: all .3s ease;

  &:hover {
    background:rgb(170, 241, 255);
    box-shadow: 0 0 5px 3px rgba(170, 241, 255, .8);
  }

  svg {
    width: 27.5px;
    height: auto;
  }
`       

// Variante para el boton cuando se desactiva un booleano
const BotonDesactivado = styled(Boton)`
    background:rgb(91, 91, 91);
`

// Creamos una variable del estilo Boton solo para modificar el estilo del boton generar contraseña
const BotonGenerarStyle = styled(Boton) `
    svg {
     margin-left: 20px;
    }
`
