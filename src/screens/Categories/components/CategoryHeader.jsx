import React from 'react';
import { View, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import TopSearchBar from '../../Home/Components/TopSearchBar';
import { useNavigation } from '@react-navigation/native';

const CategoryHeader = () => {
  const navigation = useNavigation(); // ✅ FIXED

  return (
    <SafeAreaView
      style={{
        backgroundColor: '#2563EB',
        paddingHorizontal: 16,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 10,
        }}
        pointerEvents="box-none"
      >
        {/* 🔍 Search */}
        <View style={{ flex: 1 }} pointerEvents="box-none">
          <TopSearchBar />
        </View>

        {/* 🔔 Actions */}
        <View
          style={{ flexDirection: 'row', alignItems: 'center' }}
          pointerEvents="box-none"
        >
          <TouchableOpacity
            style={{ marginLeft: 14 }}
            onPress={() => Alert.alert('Notification')}
          >
            <Icon name="notifications-outline" size={22} color="white" />
          </TouchableOpacity>

          <TouchableOpacity
            style={{ marginLeft: 14 }}
            onPress={() => {
            
              navigation.navigate('MainTabs', { screen: 'profile' });
            }}
          >
            <Icon
              name="person-circle-outline"
              size={28}
              color="white"
            />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default CategoryHeader;
