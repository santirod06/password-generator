import React, { useState } from "react";
import "./App.css";
import styled from "styled-components";
import { BotonDisminuir, BotonIncrementar, BotonChecking, BotonGenerar } from "./components/botones";
import generarContraseña from "./components/generarContraseña";

const App = () => {

  const [configuracion, cambiarConfiguracion] = useState( {
    numeroDeCaracteres: 7,
    simbolos: true,
    numeros: true,
    mayusculas: true,
  });

  // Al invocar la funcion con el boton, va a tomar el objeto configuracion, guardando como parametro la configuracionAnterior
  // para así copiarla en nuevaConfiguracion y sumarle uno  a la nuevaConfiguracion antes de devolverla en el return.
  const incrementarNumeroCaracteres = () => {
    cambiarConfiguracion((configuracionAnterior) => {
      const nuevaConfiguracion = {...configuracionAnterior};
      
        nuevaConfiguracion.numeroDeCaracteres += 1;

      return nuevaConfiguracion;
    });
  }
  
  const [contraseñaGenerada, cambiarContraseñaGenerada] = useState(' ');

  // Idem a incrementar pero para disminuir
  const disminuirNumeroCaracteres = () => {
    cambiarConfiguracion((configuracionAnterior) => {
      const nuevaConfiguracion = {...configuracionAnterior};
      
      if (nuevaConfiguracion.numeroDeCaracteres > 1) {
        nuevaConfiguracion.numeroDeCaracteres -= 1;
      }

      return nuevaConfiguracion;
    });
  }

  // Funciones para actualizar si activamos o desactivamos los simbolos, numeros y mayusculas 
  const toggleSimbolos = () => {
    cambiarConfiguracion((configuracionAnterior) => {
      const nuevaConfiguracion = {...configuracionAnterior};
      nuevaConfiguracion.simbolos = !nuevaConfiguracion.simbolos;
      return nuevaConfiguracion;
    });
  }

  const toggleNumeros = () => {
    cambiarConfiguracion((configuracionAnterior) => {
      const nuevaConfiguracion = {...configuracionAnterior};
      nuevaConfiguracion.numeros = !nuevaConfiguracion.numeros;
      return nuevaConfiguracion;
    });
  }

  const toggleMayusculas = () => {
    cambiarConfiguracion((configuracionAnterior) => {
      const nuevaConfiguracion = {...configuracionAnterior};
      nuevaConfiguracion.mayusculas = !nuevaConfiguracion.mayusculas;
      return nuevaConfiguracion;
    });
  }

  // Evitamos que recargue pagina al presionar cualquier boton del form, ademas
  // le pasamos el estado configuracion para usar la funcion de generar la contraseña, 
  // que va a retornar una nueva contraseña la cual la metemos en cambiarConfiguracion 
  // para que cambie el esado a configuracion
  const submit = (e) => {
    e.preventDefault();

    cambiarContraseñaGenerada(generarContraseña(configuracion));
  }

  return (
    <div className="contenedor">
        
      <h1>Generador de contraseña</h1>

      <form onSubmit={submit}>
        <Fila>
          <label> Nº de caracteres: </label>
          <Botones> 
            <BotonDisminuir click={disminuirNumeroCaracteres} />
            <span> {configuracion.numeroDeCaracteres} </span>
            <BotonIncrementar click={incrementarNumeroCaracteres}/>
          </Botones>
        </Fila>

        <Fila>
          <label> Símbolos: </label>
          <BotonChecking seleccionado={configuracion.simbolos} click={toggleSimbolos}/>
        </Fila>
        
        <Fila>
          <label> Números: </label>
          <BotonChecking seleccionado={configuracion.numeros} click={toggleNumeros}/>
        </Fila>
      
        <Fila>
          <label> Mayúsculas: </label>
          <BotonChecking seleccionado={configuracion.mayusculas} click={toggleMayusculas}/>
        </Fila>

        <BotonGenerar />
        <Input type='text' readOnly={true} value={contraseñaGenerada}/>
        
      </form>

    </div>
  );
};

export default App;





// Uso de los style components, para en lugar de trabajar con css sobre los botones, listas, elementos, etc, 
// usaremos esto para facilitar el estilo de estos ademas de poner en practica los style components

// Configuramos cada fila con sus botones/input y le ponemos texto descriptivo a la izquierda ej cantidad: menos <contador> sumar
const Fila = styled.div`
  margin-bottom: 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
`

// Creamos este estilo para los controles que tengan mas de un boton como el de sumar o restar caracteres
const Botones = styled.div`
  display: flex;
  justify-content: space-between;
  text-align: center;

  & > * {
    flex: 1;
  }

  span {
    font-weight: bold;
    padding-top: 5px;
    background:rgb(100, 100, 100);
  }
`

// Creamos un  estilo para el componente input
const Input = styled.input`
  width: 100%;
  background: none;
  border-radius: 15px;
  border: 1px solid rgba(255,255,255, .25);
  color: #fff;
  height: 40px;
  line-height: 40px;
  cursor: pointer;
  transition: all .3s ease;
  margin-top: 10px;

  &:hover {
    border: 3px solid rgb(170, 241, 255, 0.5);
  }
`
