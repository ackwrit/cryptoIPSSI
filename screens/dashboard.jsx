import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { ImageBackground, Text } from "react-native";
import backgroundImage from "../assets/background.jpg";
import { Home } from "./home";
import { styleApp } from "../styles/app.styles";
import { Navbar } from "../components/navbar";
import { Favoris } from "./favoris";



export function Dashboard(){
    const Tab = createBottomTabNavigator();
    return(
        <ImageBackground source={backgroundImage} style={styleApp.image} imageStyle={{opacity:0.4}}>
            <Tab.Navigator initialRouteName="home" 
            screenOptions={{headerShown:false,animation:"fade"}}
            tabBar={(props)=><Navbar {...props}/>}
            
            
            > 
                <Tab.Screen name="home" component={Home}></Tab.Screen>
                <Tab.Screen name="favoris" component={Favoris}></Tab.Screen>
                <Tab.Screen name="profil" component={Home}></Tab.Screen>
            </Tab.Navigator>

        </ImageBackground>

    );
}