import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';

export default function Pesquisar() {
  const [numero, setNumero] = useState('');
  const [nome, setNome] = useState('');
  const [pokemon, setPokemon] = useState(null);

  async function buscarPorNumero() {
    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${numero}`);

      if (!resposta.ok) {
        throw new Error('Pokémon não encontrado');
      }

      const pokemonEncontrado = await resposta.json();
      setPokemon(pokemonEncontrado);
    } catch (erro) {
      console.log('Erro ao buscar Pokémon pelo número:', erro);
      setPokemon({ erro: true });
    }
  }

  async function buscarPorNome() {
    try {
      const nomeTratado = nome.toLowerCase().trim();

      const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nomeTratado}`
      );

      if (!resposta.ok) {
        throw new Error('Pokémon não encontrado');
      }

      const pokemonEncontrado = await resposta.json();
      setPokemon(pokemonEncontrado);
    } catch (erro) {
      console.log('Erro ao buscar Pokémon pelo nome:', erro);
      setPokemon({ erro: true });
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Pokédex</Text>

      <View style={styles.cardBusca}>
        <Text style={styles.label}>Buscar por Número:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={numero}
          onChangeText={setNumero}
          placeholder="Ex: 25"
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.botao} onPress={buscarPorNumero}>
          <Text style={styles.textoBotao}>Buscar número</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.cardBusca}>
        <Text style={styles.label}>Buscar por Nome:</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Ex: pikachu"
          placeholderTextColor="#999"
        />
        <TouchableOpacity style={styles.botao} onPress={buscarPorNome}>
          <Text style={styles.textoBotao}>Buscar nome</Text>
        </TouchableOpacity>
      </View>

      {pokemon && pokemon.sprites && (
        <View style={styles.resultado}>
          <View style={styles.containerImagem}>
            <Image
              source={{ uri: pokemon.sprites.front_default }}
              style={styles.imagem}
            />
          </View>
          <Text style={styles.nomePokemon}>{pokemon.name}</Text>
        </View>
      )}

      {pokemon && pokemon.erro && (
        <View style={styles.resultadoErro}>
          <Text style={styles.textoErro}>
            Pokémon não encontrado! Tente outro nome ou número.
          </Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: '#f6f8fc',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#E3350D',
    marginBottom: 25,
  },
  cardBusca: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#4a5568',
  },
  input: {
    backgroundColor: '#f0ffff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#cccccc',
    marginBottom: 10,
  },
  botao: {
    backgroundColor: '#e3350d',
    padding: 12,
    width: 150,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  resultado: {
    alignItems: 'center',
    marginTop: 10,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: '#E3350D',
  },
  containerImagem: {
    borderRadius: 100,
    padding: 10,
    marginBottom: 10,
  },
  imagem: {
    width: 130,
    height: 130,
  },
  nomePokemon:{
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000000',
  },
  resultadoErro: {
    marginTop: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ff3333',
    backgroundColor: '#ffebeb',
    borderRadius: 12,
    padding: 15,
  },
  textoErro: {
    color: '#d8000c',
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 14,
  },
});