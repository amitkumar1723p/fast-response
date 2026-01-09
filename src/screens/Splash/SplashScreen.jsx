import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator,
    Image
} from 'react-native';

const SplashScreen = () => {
    return (
        <View style={styles.container}>

            {/* Logo (optional) */}
            {/*
      <Image
        source={require('../../assets/logo.png')}
        style={styles.logo}
      />
      */}

            <Text style={styles.title}>Fast Response</Text>

            <ActivityIndicator size="large" color="#2563EB" />

            <Text style={styles.subtitle}>Loading...</Text>

        </View>
    );
};

export default SplashScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    logo: {
        width: 120,
        height: 120,
        resizeMode: 'contain',
        marginBottom: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: '700',
        color: '#111827',
        marginBottom: 20,
    },
    subtitle: {
        marginTop: 15,
        fontSize: 14,
        color: '#6B7280',
    },
});
