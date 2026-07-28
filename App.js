import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Pesquisar from './Telas/Pesquisar';
import TiposDrawer from './Telas/TiposDrawer';
import TemporadasDrawer from './Telas/TemporadasDrawer';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen
          name="Pesquisar"
          component={Pesquisar}
        />
        <Tab.Screen
          name="Tipos"
          component={TiposDrawer}
        />
        <Tab.Screen
          name="Temporadas"
          component={TemporadasDrawer}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}