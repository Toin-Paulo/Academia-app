import { View, Text, TouchableOpacity } from 'react-native';
import { useContext } from 'react';
import { ThemeContext } from '../theme/ThemeContext.js';
import createStyles  from '../../styles.js';

export default function ExercicioItem({ exercicio, onRemove }) {
    const { theme } = useContext(ThemeContext);
    const styles = createStyles(theme);
    
    return (
        <View style={styles.exerciseCard}>
            <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseTitle}>🏋️ {exercicio.nome}</Text>
                <Text style={styles.exerciseSub}>{exercicio.grupo} • {exercicio.tempo} min</Text>
            </View>
            <TouchableOpacity onPress={() => onRemove(exercicio.id)}>
                <Text style={styles.deleteIcon}>🗑️</Text>
            </TouchableOpacity>
        </View>
    );
}