import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@exercicios';

export async function salvarExercicios(exercicio) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(exercicio));
  } catch (error) {
    console.log('Erro ao salvar exercício:', error);
  }
}

export async function carregarExercicios() {
  try {
    const dados = await AsyncStorage.getItem(KEY);
    return dados ? JSON.parse(dados) : [];
  } catch (error) {
    console.log('Erro ao carregar exercícios:', error);
    return [];
  }
}