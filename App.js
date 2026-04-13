import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';

export default function App() {
  const [material, setMaterial] = useState('');
  const [tempoProducao, setTempoProducao] = useState('');
  const [tempoDigital, setTempoDigital] = useState('');
  const [valorHora, setValorHora] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = () => {
    const mat = parseFloat(material) || 0;
    const tProd = parseFloat(tempoProducao) || 0;
    const tDig = parseFloat(tempoDigital) || 0;
    const vHora = parseFloat(valorHora) || 0;

    const precoFinal = mat + ((tProd + tDig) * vHora);
    setResultado(precoFinal.toFixed(2));
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.background}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <Text style={styles.emoji}>🐥</Text>
          <Text style={styles.titulo}>Calculadora Artesã</Text>
          <Text style={styles.subtitulo}>Precifique seu trabalho com carinho</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Custo do Material (R$)</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: 50.00"
              keyboardType="numeric" 
              onChangeText={setMaterial} 
              value={material} 
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Horas de Produção</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: 5"
              keyboardType="numeric" 
              onChangeText={setTempoProducao} 
              value={tempoProducao} 
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Horas de Redes Sociais</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: 1"
              keyboardType="numeric" 
              onChangeText={setTempoDigital} 
              value={tempoDigital} 
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Valor da sua Hora (R$)</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Ex: 25.00"
              keyboardType="numeric" 
              onChangeText={setValorHora} 
              value={valorHora} 
            />
          </View>

          <TouchableOpacity style={styles.botao} onPress={calcular} activeOpacity={0.8}>
            <Text style={styles.textoBotao}>Calcular Preço Final</Text>
          </TouchableOpacity>

          {resultado && (
            <View style={styles.resultadoContainer}>
              <Text style={styles.resultadoLabel}>Sugestão de Preço:</Text>
              <Text style={styles.resultadoValor}>R$ {resultado}</Text>
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#E0F2F7', // Azul clarinho igual ao fundo do patinho
  },
  scrollContainer: {
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#FFF',
    borderRadius: 20,
    padding: 25,
    width: '100%',
    maxWidth: 400,
    // Sombra para o card (Android e iOS)
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  emoji: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2C3E50',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 14,
    color: '#7F8C8D',
    textAlign: 'center',
    marginBottom: 25,
  },
  inputGroup: {
    width: '100%',
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#34495E',
    marginBottom: 5,
    marginLeft: 5,
  },
  input: {
    backgroundColor: '#F9F9F9',
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#ECECEC',
    fontSize: 16,
  },
  botao: {
    backgroundColor: '#FFB800', // Amarelo/Laranja para destacar
    height: 55,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    elevation: 3,
  },
  textoBotao: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resultadoContainer: {
    marginTop: 25,
    padding: 20,
    backgroundColor: '#F0FFF4',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#C6F6D5',
    alignItems: 'center',
    width: '100%',
  },
  resultadoLabel: {
    fontSize: 14,
    color: '#276749',
    marginBottom: 5,
  },
  resultadoValor: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2F855A',
  },
});