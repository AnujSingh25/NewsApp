import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { JSX } from 'react';
import { RootStackParamList } from './screen';
import NewsScreen from '../pages/NewsScreen';
import NewsDetail from '../pages/NewsDetail';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator({ }): JSX.Element {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName={'NewsScreen'}
            >
                <Stack.Screen name={'NewsScreen'} component={NewsScreen} options={{ headerShown: false }} />
                <Stack.Screen name={'NewsDetail'} component={NewsDetail} options={{ headerShown: false }} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}