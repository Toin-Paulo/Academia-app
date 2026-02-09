import { useEffect, useState, useContext, useCallback } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { View, Text, FlatList, TouchableOpacity, Alert } from "react-native";
import ExercicioItem from "../components/ExercicioItem.js";
import { carregarExercicios, salvarExercicios} from "../storage/exerciciosStorage.js";
import { ThemeContext } from "../theme/ThemeContext.js";
import createStyles from "../../styles.js";

export default function HomeScreen({ route, navigation }) {
    const { theme, mode, toggleTheme } = useContext(ThemeContext);
    const styles = createStyles(theme);
    const [exercicios, setExercicios] = useState([]);
    const [filtro, setFiltro] = useState('Todos');

    const exerciciosFiltrados = filtro === 'Todos' 
    ? exercicios 
    : exercicios.filter(ex => ex.grupo.toLowerCase() === filtro.toLowerCase());

    useFocusEffect(
        useCallback(() => {
            carregarExercicios().then(setExercicios);
        }, [])
    );

    useEffect(() => {
        if (route?.params?.novoExercicio) {
            setExercicios(prev => [...prev, route.params.novoExercicio]);
        }
    }, [route?.params?.novoExercicio]);

    async function removerExercicio(id) {
        Alert.alert(
            "Remover Exercício", 
            "Tem certeza que deseja excluir este exercício?", 
            [
                {text: "Cancelar", style: "cancel"},
                {text: "Excluir", style: "destructive", onPress: async () => {
                        const novaLista = exercicios.filter(ex => ex.id !== id);
                        setExercicios(novaLista);
                        await salvarExercicios(novaLista);}}
            ]
        );
    }

    async function limparTudo() {
        Alert.alert(
            "Limpar Exercícios",
            "Tem certeza que deseja remover todos os exercícios?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Remover",
                    style: "destructive",
                    onPress: async () => {
                        setExercicios([]);
                        await salvarExercicios([]);
                    },
                },
            ]
        );
    }

    const tempoTotal = exercicios.reduce((total, exercicio) => total + exercicio.tempo, 0);
    const media = exercicios.length > 0 ? (tempoTotal / exercicios.length).toFixed(2) : 0;

    return (
        <View style={styles.container}>
            <Text style={styles.summaryIcon}>Controle de Exercícios</Text>

            <TouchableOpacity onPress={toggleTheme}>
                <Text style={styles.themeToggle}>
                    {mode === 'light' ? '🌙' : '☀️'}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={limparTudo} style={styles.clearButton}>
                <Text style={styles.clearButtonText}>🗑️ Limpar Tudo</Text>
            </TouchableOpacity>

            <View style={styles.summaryContainer}>
                <View style={styles.summaryCard}>
                    <Text style={styles.summaryIcon}>⏱️</Text>
                    <Text style={styles.summaryValue}>{tempoTotal} min</Text>
                    <Text style={styles.summaryLabel}>Tempo total</Text>
                </View>

                <View style={styles.summaryCard}>
                    <Text style={styles.summaryIcon}>📊</Text>
                    <Text style={styles.summaryValue}>{media} min</Text>
                    <Text style={styles.summaryLabel}>Média</Text>
                </View>
            </View>

            <View style={styles.filterContainer}>
                <FlatList 
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    data={['Todos', 'Peito', 'Costas', 'Pernas', 'Braços']}
                    keyExtractor={item => item}
                    renderItem={({item}) => (
                        <TouchableOpacity onPress={() => setFiltro(item)}
                            style={[ styles.chip,
                            filtro === item && { backgroundColor: theme.primary } ]}>
                            <Text style={[ styles.chipText,
                            filtro === item && { color: '#fff' } ]}>
                                {item}
                        </Text>
                    </TouchableOpacity>
                    )}
                />
            </View>

            <FlatList
                data={exerciciosFiltrados}
                keyExtractor={item => item.id.toString()}
                renderItem={({item }) => (<ExercicioItem exercicio={item} onRemove={removerExercicio}/>)}
                ListEmptyComponent={<Text style={styles.summaryLabel}>Nenhum exercício cadastrado.</Text>}
            />

            <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('AddExercicio')}>
                <Text style={styles.fabIcon}>+</Text>
            </TouchableOpacity>            
        </View>
    );
}