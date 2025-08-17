const generarContraseña = (configuracion) => {
    const caracteres = {
        simbolos: '! ¡ @ # $ % ^ ( ) { } _ - + = [ ] ; : < > , . ? ¿ / *',
        numeros: '0 1 2 3 4 5 6 7 8 9',
        minusculas: 'a b c d e f g h i j k l m n o p q r s t u v w x y z',
        mayusculas: 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z',
    }    

    let caracteresSeleccionados = '';
    let contraseña = '';

    // asignamos el parametro propiedad para tomar cada uno de las propiedades que tiene configuracion (booleanos) y a partir de 
    // ellos ver si suma esa propiedad, ej: si tiene los simbolos en true, seleccionará todos los caracteres del objeto de esa propiedad
    for (let propiedad in configuracion) {
        if (configuracion[propiedad] === true) {
            caracteresSeleccionados += caracteres[propiedad] + ' ';
        }
    }

    // Guardamos en seleccionados las minusculas (van simepre)
    caracteresSeleccionados += caracteres.minusculas;
    // Con trim eliminamos espacios innecesarios
    caracteresSeleccionados = caracteresSeleccionados.trim();
    // Lo convertimos la cadena de texto en un arreglo con espacios ' '
    caracteresSeleccionados = caracteresSeleccionados.split(' ');

    // De los caracteres seleccionados vamos a tomar solo la cantidad numeroDeCaracteres, por cada uno va a realizar
    // una operacion para tomar un elemento random de ese arreglo, y lo va sumando por cada iteracion del for a contraseña
    for (let i = 0; i < configuracion.numeroDeCaracteres; i++) {
        contraseña += caracteresSeleccionados[Math.floor(Math.random() * caracteresSeleccionados.length)]
    }

    return contraseña;
}

export default generarContraseña;