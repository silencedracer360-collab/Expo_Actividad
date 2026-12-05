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

                {/* Contador dinámico - RETO 2 */}

                <Text
                    style={[
                        estilos.counterBox,
                        contador > 10
                            ? estilos.contadorSuperado
                            : null
                    ]}
                >
                    {contador}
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

// ESTILOS DE LA APLICACIÓN

const estilos = StyleSheet.create({

    body: {
        flex: 1,
        backgroundColor: "#f4f7f6",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },

    container: {
        backgroundColor: "#ffffff",
        width: "100%",
        maxWidth: 500,
        padding: 25,
        borderRadius: 12,
        elevation: 5,
        shadowColor: "#000000",
        shadowOffset: {
            width: 0,
            height: 4
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },

    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#2c3e50",
        textAlign: "center",
        marginBottom: 15,
    },

    descripcion: {
        fontSize: 14,
        color: "#666666",
        textAlign: "center",
        lineHeight: 21,
    },

    counterBox: {
        fontSize: 50,
        fontWeight: "bold",
        color: "#3498db",
        textAlign: "center",
        marginVertical: 25,
    },

    btnClick: {
        backgroundColor: "#2ecc71",
        paddingVertical: 14,
        paddingHorizontal: 25,
        borderRadius: 6,
        alignSelf: "center",
        elevation: 3,
    },

    btnText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "bold",
        textAlign: "center",
    },

    tableContainer: {
        marginTop: 30,
        borderWidth: 1,
        borderColor: "#e0e0e0",
        borderRadius: 5,
        overflow: "hidden",
    },

    tableHeader: {
        flexDirection: "row",
        backgroundColor: "#f8f9fa",
        borderBottomWidth: 1,
        borderBottomColor: "#e0e0e0",
    },

    tableBody: {
        maxHeight: 170,
    },

    tr: {
        flexDirection: "row",
        borderBottomWidth: 1,
        borderBottomColor: "#e0e0e0",
        backgroundColor: "#ffffff",
    },

    trEven: {
        backgroundColor: "#fafafa",
    },

    th: {
        color: "#7f8c8d",
        fontWeight: "600",
        fontSize: 14,
        padding: 10,
        textAlign: "center",
    },

    td: {
        color: "#333333",
        fontSize: 14,
        padding: 10,
        textAlign: "center",
    },

    cellNumero: {
        flex: 1,
    },

    cellHora: {
        flex: 1.5,
    },

    // RETO 2

    contadorSuperado: {
        color: "#e74c3c",
    },

});