// import React from 'react';
// import { registerRootComponent } from 'expo';
// import { NavigationContainer } from '@react-navigation/native';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import HomeScreen from './src/screens/HomeScreen';
// import UniversityDetailScreen from './src/screens/UniversityDetailScreen';
// import CompareScreen from './src/screens/CompareScreen';

// export type RootStackParamList = {
//   Home: undefined;
//   UniversityDetail: { universityId: string };
//   Compare: undefined;
// };

// const Stack = createNativeStackNavigator<RootStackParamList>();

// function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator initialRouteName="Home">
//         <Stack.Screen name="Home" component={HomeScreen} />
//         <Stack.Screen name="UniversityDetail" component={UniversityDetailScreen} />
//         <Stack.Screen name="Compare" component={CompareScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// export default registerRootComponent(App);

import React from "react";
import TestFirestore from "../../src/screens/TestFirestore"; // ✅ import the component

export default function Index() {
  return <TestFirestore />;
}


// import React from "react";
// import HomeScreen from "../../src/screens/HomeScreen";

// export default function Index() {
//   return <HomeScreen />;
// }



