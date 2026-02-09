import { useState, useContext } from "react";
import { Text,View, TextInput, Alert, TouchableOpacity } from "react-native";
import { ThemeContext } from "../theme/ThemeContext.js";
import createStyles from "../../styles.js";
import { carregarExercicios, salvarExercicios } from "../storage/exerciciosStorage.js";

export default function AddExercicioScreen({ route, navigation }) {
    
    const { theme,} = useContext(ThemeContext); 
    const styles = createStyles(theme);

    const [nome, setNome] = useState('');
    const [grupo, setGrupo] = useState('');
    const [tempo, setTempo] = useState('');

    async function salvar() {
        if (!nome || !grupo || !tempo) {
            Alert.alert('Erro', 'Por favor, preencha todos os campos.');
            return;
        }

        const novoExercicio = {
            id: Date.now(),
            nome,
            grupo,
            tempo: parseInt(tempo),
        };

        const exercicios = await carregarExercicios();
        await salvarExercicios([...exercicios, novoExercicio]);
        navigation.goBack();
    }
    return (
        <View style={styles.container}>
            <TextInput placeholder="Nome" placeholderTextColor={theme.summaryLabel} value={nome} onChangeText={setNome} style={styles.input} />
            <TextInput placeholder="Grupo Muscular" placeholderTextColor={theme.summaryLabel} value={grupo} onChangeText={setGrupo} style={styles.input} />
            <TextInput placeholder="Tempo (minutos)" placeholderTextColor={theme.summaryLabel} value={tempo} onChangeText={setTempo} keyboardType="numeric" style={styles.input} />

            <TouchableOpacity onPress={salvar} style={styles.primaryButton}>
                <Text style={styles.primaryButtonText}>Salvar Exercício</Text>
            </TouchableOpacity>
        </View>
    );
}