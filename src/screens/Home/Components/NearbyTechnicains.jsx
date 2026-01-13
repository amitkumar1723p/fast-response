import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { useSelector } from 'react-redux';
import TechnicianIcon from '../assets/Icon/TechnicianIcon.svg';

const NearbyTechnicians = () => {
  const technicians = useSelector(state => state.technicians.list || []);

  const region = useMemo(() => {
    if (technicians.length > 0 && technicians[0]?.lat && technicians[0]?.lng) {
      return {
        latitude: technicians[0].lat,
        longitude: technicians[0].lng,
        latitudeDelta: 0.02,
        longitudeDelta: 0.02,
      };
    }
    return {
      latitude: 28.6139,
      longitude: 77.209,
      latitudeDelta: 0.02,
      longitudeDelta: 0.02,
    };
  }, [technicians]);

  return (
    <View className="items-center py-12 shadow-[0px_8px_16px_2px_#779AF133] ">
      <View className="w-[90%] bg-white rounded-[26px] px-5 pt-5 pb-6">
        <Text className="text-[22px] font-extrabold text-gray-900 mb-4">
          <Text className="text-blue-600">{technicians.length}+</Text>{' '}
          Technicians near you
        </Text>

        <View className="rounded-2xl overflow-hidden h-[150px]">
    {/*  IF latitude is exit and then render mapview component */}
           {
            region?.latitude&& <MapView
            // key="nearby-map"              
            style={{ width: '100%', height: '100%' }}
            provider={PROVIDER_GOOGLE}
            initialRegion={region}
            liteMode={true  }                
            scrollEnabled={false}
            zoomEnabled={false}
            rotateEnabled={false}
            pitchEnabled={false}
          >
            {technicians.map(tech =>
              tech?.lat && tech?.lng ? (
                <Marker
                  key={tech.id}
                  coordinate={{
                     latitude: Number(tech.lat),
    longitude: Number(tech.lng),
                  }}
                >
                  <TechnicianPin />
                </Marker>
              ) : null
            )}
          </MapView>
           }
          
        </View>
      </View>
    </View>
  );
};

const TechnicianPin = () => (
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
      <TechnicianIcon width={14} height={14} />
    </View>
  </View>
);

export default NearbyTechnicians;
