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

        <View style={estilos.body}>

            <View style={estilos.container}>

                <Text style={estilos.titulo}>
                    Interactividad con React Native
                </Text>

                <Text style={estilos.descripcion}>
                    Haz clic en el botón para incrementar el
                    contador y registrar la hora exacta del
                    evento en la tabla.
                </Text>

                
                {/* Botón disparador de eventos */}

                <TouchableOpacity
                    style={estilos.btnClick}
                    onPress={incrementarContador}
                >
                    <Text style={estilos.btnText}>
                        ¡Haz Clic Aquí!
                    </Text>
                </TouchableOpacity>

                {/* Tabla de registros */}

                <View style={estilos.tableContainer}>

                    {/* Cabecera de la tabla */}

                    <View style={estilos.tableHeader}>

                        <Text style={[
                            estilos.th,
                            estilos.cellNumero
                        ]}>
                            N° Clic
                        </Text>

                        <Text style={[
                            estilos.th,
                            estilos.cellHora
                        ]}>
                            Hora
                        </Text>

                    </View>

                    {/* Cuerpo de la tabla con scroll */}

                    <ScrollView style={estilos.tableBody}>

                        {registros.map((item, index) => (

                            <View
                                key={item.id}
                                style={[
                                    estilos.tr,
                                    index % 2 === 0
                                        ? estilos.trEven
                                        : null
                                ]}
                            >

                                <Text style={[
                                    estilos.td,
                                    estilos.cellNumero
                                ]}>
                                    {item.numero}
                                </Text>

                                <Text style={[
                                    estilos.td,
                                    estilos.cellHora
                                ]}>
                                    {item.hora}
                                </Text>

                            </View>

                        ))}

                    </ScrollView>

                </View>

            </View>

        </View>

    );
}

