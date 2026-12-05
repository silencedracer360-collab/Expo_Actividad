import React, { useState } from "react";

import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    StyleSheet
} from "react-native";

// Estructura de cada registro

interface Registro {
    id: number;
    numero: number;
    hora: string;
}

export default function App() {

    // Estados de la aplicación

    const [contador, setContador] = useState(0);

    const [registros, setRegistros] = useState<Registro[]>([]);

    // Función para incrementar el contador

    const incrementarContador = () => {

        const nuevoContador = contador + 1;

        const hora = new Date().toLocaleTimeString("es-CO", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false
        });

        const nuevoRegistro = {
            id: nuevoContador,
            numero: nuevoContador,
            hora: hora
        };

        setContador(nuevoContador);

        setRegistros(anteriores => [
            nuevoRegistro,
            ...anteriores
        ]);
    };

    return (

        

    );
}

