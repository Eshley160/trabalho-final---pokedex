import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';

export default function Tipos({ route }) {
  const { tipo } = route.params;
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/type/${tipo}`)
      .then(resposta => resposta.json())
      .then(dadosTipo => {
        setPokemon(dadosTipo.pokemon);
      })
      .catch(erro => console.log(erro));
  }, [tipo]);

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemon}
        keyExtractor={(item) => item.pokemon.name}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => {
          const partes = item.pokemon.url.split('/');
          const id = partes[partes.length - 2];
          const imagem = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

          return (
            <View style={styles.card}>
              <Image
                source={{ uri: imagem }}
                style={styles.imagem}
              />
              <Text style={styles.nome}>
                {item.pokemon.name}
              </Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#cccccc',
    padding: 10,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    margin: 8,
    padding: 15,
    borderRadius: 12,
  },
  imagem: {
    width: 90,
    height: 90,
    marginBottom: 5,
  },
  nome: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
});