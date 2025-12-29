import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { navigate, reset } from '../../navigation/navigationService';

const SplashScreen = () => {

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const token = await AsyncStorage.getItem('token');

            setTimeout(() => {
                if (token) {
                    reset('home');
                } else {
                    reset('welcome');
                }
            }, 1500); // thoda smooth feel ke liye
        } catch (err) {
            reset('welcome');
        }
    };

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ fontSize: 22, fontWeight: '600' }}>FastResponse</Text>
            <ActivityIndicator size="large" style={{ marginTop: 20 }} />
        </View>
    );
};

export default SplashScreen;

