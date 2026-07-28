import React, { useEffect, useState } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Tipos from './Tipos';

const Drawer = createDrawerNavigator();

export default function TiposDrawer() {
  const [tipos, setTipos] = useState([]);

  const nomesTipos = {
    1: 'Normal',
    2: 'Fighting',
    3: 'Flying',
    4: 'Poison',
    5: 'Ground',
    6: 'Rock',
    7: 'Bug',
    8: 'Ghost',
    9: 'Steel',
    10: 'Fire',
    11: 'Water',
    12: 'Grass',
    13: 'Electric',
    14: 'Psychic',
    15: 'Ice',
    16: 'Dragon',
    17: 'Dark',
    18: 'Fairy'
  };

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/type')
      .then(resposta => resposta.json())
      .then(dadosTipos => {
        const tiposFiltrados = dadosTipos.results.filter(tipo => {
          const partes = tipo.url.split('/');
          const id = partes[partes.length - 2];
          return nomesTipos[id] !== undefined;
        });

        setTipos(tiposFiltrados);
      })
      .catch(erro => console.log(erro));
  }, []);

  if (tipos.length === 0) {
    return null;
  }

  return (
    <Drawer.Navigator screenOptions={drawerStyles}>
      {tipos.map((tipo) => {
        const partes = tipo.url.split('/');
        const id = partes[partes.length - 2];

        return (
          <Drawer.Screen
            key={id}
            name={nomesTipos[id]}
            component={Tipos}
            initialParams={{ tipo: id }}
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