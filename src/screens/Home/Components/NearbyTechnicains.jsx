import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useSelector } from 'react-redux';
import TechnicianIcon from '../assets/Icon/TechnicianIcon.svg';

const { width } = Dimensions.get('window');

const NearbyTechnicians = () => {
  const technicians = useSelector(state => state.technicians.list);

  return (
    <View className="items-center py-12 shadow-[0px_8px_16px_2px_#779AF133] ">
      <View className="w-[90%] bg-white rounded-[26px] px-5 pt-5 pb-6">
        <Text className="text-[22px] font-extrabold text-gray-900 mb-4">
          <Text className="text-blue-600">{technicians.length}+</Text>{' '}
          Technicians near you
        </Text>

        <View className="rounded-2xl overflow-hidden h-[150px]">
          <MapView
            style={{ width: '100%', height: '100%' }}
            initialRegion={{
              latitude: technicians[0]?.lat || 28.6139,
              longitude: technicians[0]?.lng || 77.209,
              latitudeDelta: 0.02,
              longitudeDelta: 0.02,
            }}
            provider="google"
            scrollEnabled={false}
            zoomEnabled={false}
            rotateEnabled={false}
            pitchEnabled={false}
          >
            {technicians.map(tech => (
              <Marker
                key={tech.id}
                coordinate={{
                  latitude: tech.lat,
                  longitude: tech.lng,
                }}
              >
                <TechnicianPin />
              </Marker>
            ))}
          </MapView>
        </View>
      </View>
    </View>
  );
};

const TechnicianPin = () => {
  return (
    <View
      className="w-8 h-8 rounded-full bg-white items-center justify-center"
      style={{
        shadowColor: '#000',
        shadowOpacity: 0.2,
        shadowRadius: 6,
        shadowOffset: { width: 0, height: 4 },
        elevation: 6,
      }}
    >
      <View className="w-6 h-6 rounded-full bg-yellow-400 flex justify-center items-center">
        <TechnicianIcon />
      </View>
    </View>
  );
};

export default NearbyTechnicians;
