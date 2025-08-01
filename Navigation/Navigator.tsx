import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import AllNews from '../Screens/AllNews'
import NewsList from '@/Screens/NewsList';
import LatestNews from '@/Screens/LatestNews';
import { AppScreens, AppScreenStack } from '@/utils/constants';

const Drawer = createDrawerNavigator();
const Stack = createStackNavigator();




const AllNewsStack =()=>{
    return (
        <Stack.Navigator >
            <Stack.Screen options={{ headerShown: false }} name={AppScreenStack.AllNewsStack} component={AllNews}/>
            <Stack.Screen options={{ headerShown: true }} name={AppScreens.NewsList} component={NewsList}/>
        </Stack.Navigator>
    )
};

const LatestNewsStack =()=>{
    return (
        <Stack.Navigator >
            <Stack.Screen options={{ headerShown: false }} name={AppScreenStack.LatestNewsStack} component={LatestNews}/>
            <Stack.Screen options={{ headerShown: true }} name={AppScreens.NewsList} component={NewsList}/>
        </Stack.Navigator>
    )
}



const Navigator = () => {
  return (
    <Drawer.Navigator>
        <Drawer.Screen name={AppScreens.AllNews} component={AllNewsStack} />
        <Drawer.Screen name={AppScreens.LatestNews} component={LatestNewsStack} />
    </Drawer.Navigator>
  )
}

export default Navigator

const styles = StyleSheet.create({})