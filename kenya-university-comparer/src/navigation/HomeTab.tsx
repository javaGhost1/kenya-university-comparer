import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen"
import Search from "../screens/Search"


const Stack = createNativeStackNavigator();

export default function HomeTab(){
    return (
       <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen}/>
        <Stack.Screen name="Search" component={Search}/>
        </Stack.Navigator>
    );
}