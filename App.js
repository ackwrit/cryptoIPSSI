import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Home } from './screens/home';
import { Loading } from './screens/loading';
import { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { Details } from './screens/Detail';
import { Dashboard } from './screens/dashboard';
import { Favoris } from './screens/favoris';


export default function App() {
  const Stack = createNativeStackNavigator();
  const navTheme = {
    ...DefaultTheme,
    colors : {
      ...DefaultTheme.colors,
      background :"transparent"
    }
  }



  
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator initialRouteName='dashboard' screenOptions={{headerShown:false, animation:'fade'}}>
        <Stack.Screen name='home' component={Home}/>
        <Stack.Screen name='detail' component={Details}/>
        <Stack.Screen name='dashboard' component={Dashboard}/>
        <Stack.Screen name ='favoris' component={Favoris}/>



      </Stack.Navigator>


    </NavigationContainer>
    
     

    
    
   
  );
}


