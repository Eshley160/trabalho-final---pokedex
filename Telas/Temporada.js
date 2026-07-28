import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';

export default function Temporada({ route }) {
  const { geracao } = route.params;
  const [listaPokemon, setListaPokemon] = useState([]);

  function pegarIdPokemon(url) {
    const partes = url.split('/');
    return partes[partes.length - 2];
  }

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/generation/${geracao}`)
      .then(resposta => resposta.json())
      .then(dadosGeracao => {
        setListaPokemon(dadosGeracao.pokemon_species);
      })
      .catch(erro => {
        console.log('Erro ao carregar geração:', erro);
      });
  }, [geracao]);

  return (
    <View style={styles.container}>
      <FlatList
        data={listaPokemon}
        keyExtractor={(item) => item.name}
        numColumns={2}
        columnWrapperStyle={styles.row}
        renderItem={({ item }) => {
          const id = pegarIdPokemon(item.url);
          const imagem = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;

          return (
            <View style={styles.card}>
              <Image
                source={{ uri: imagem }}
                style={styles.imagem}
              />
              <Text style={styles.nome}>
                {item.name}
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