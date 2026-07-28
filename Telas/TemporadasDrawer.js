import React, { useEffect, useState } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Temporada from './Temporada';

const Drawer = createDrawerNavigator();

export default function TemporadasDrawer() {
  const [geracoes, setGeracoes] = useState([]);

  const nomesGeracoes = {
    1: 'Kanto',
    2: 'Johto',
    3: 'Hoenn',
    4: 'Sinnoh',
    5: 'Unova',
    6: 'Kalos',
    7: 'Alola',
    8: 'Galar',
    9: 'Paldea'
  };

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/generation')
      .then(resposta => resposta.json())
      .then(dadosGeracoes => {
        setGeracoes(dadosGeracoes.results);
      })
      .catch(erro => console.log(erro));
  }, []);

  if (geracoes.length === 0) {
    return null;
  }

  return (
    <Drawer.Navigator screenOptions={drawerStyles}>
      {geracoes.map((geracao) => {
        const partes = geracao.url.split('/');
        const id = partes[partes.length - 2];

        return (
          <Drawer.Screen
            key={id}
            name={nomesGeracoes[id]}
            component={Temporada}
            initialParams={{ geracao: id }}
          />
        );
      })}
    </Drawer.Navigator>
  );
}

const drawerStyles = {
  drawerStyle: {
    backgroundColor: '#ffffff'
  },
  headerStyle: {
    backgroundColor: '#e3350D'
  },
  headerTintColor: '#ffffff',
  sceneContainerStyle: {
    backgroundColor: '#f5f5f5'
  }
};