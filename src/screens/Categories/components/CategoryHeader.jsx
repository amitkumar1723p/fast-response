import React from 'react';
import { View, Platform, TouchableOpacity, Alert, StatusBar } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';
import TopSearchBar from '../../Home/Components/TopSearchBar';
import { useNavigation } from '@react-navigation/native';

const HEADER_HEIGHT = 80; // 🔒 SAME AS HOME

const CategoryHeader = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  return (

    <>
    <StatusBar barStyle="light-content" className="bg-[#2563EB]" />
     <View
      style={{
        height: HEADER_HEIGHT +insets.top, // 🔥 SAME VISUAL HEIGHT EVERY PHONE
        backgroundColor: '#2563EB',
        paddingTop: insets.top + (Platform.OS === 'android' ? 6 : 0),
        paddingHorizontal: 16,
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
        }}
      >
        {/* 🔍 SEARCH */}
        <View style={{ flex: 1 }}>
          <TopSearchBar />
        </View>

        {/* 🔔 ACTIONS */}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity
            style={{ marginLeft: 14 }}
            onPress={() => Alert.alert('Notification')}
          >
            <Icon name="notifications-outline" size={22} color="white" />
          </TouchableOpacity>

          <TouchableOpacity
            style={{ marginLeft: 14 }}
            onPress={()=>{
               navigation.navigate("profile")
            }}
            // onPress={() => navigation.navigate('MainTabs', { screen: 'profile' })}
          >
            <Icon name="person-circle-outline" size={28} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
    </>
   
  );
};

export default CategoryHeader;
