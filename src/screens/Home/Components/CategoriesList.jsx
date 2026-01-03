import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Image,
} from 'react-native';

const { width } = Dimensions.get('window');

const DATA = [
  {
    id: 1,
    title: 'Metal Fabrication',
    services: [
      { id: 1, name: 'Steel Work' },
      { id: 2, name: 'Welding' },
      { id: 3, name: 'Cutting' },
    ],
  },
  {
    id: 2,
    title: 'Roofing Structure',
    services: [
      { id: 1, name: 'Sheet Roofing' },
      { id: 2, name: 'Truss Work' },
      { id: 3, name: 'Water Proofing' },
    ],
  },
  {
    id: 3,
    title: 'Door System',
    services: [
      { id: 1, name: 'Sliding Door' },
      { id: 2, name: 'Glass Door' },
      { id: 3, name: 'Wooden Door' },
    ],
  },
  {
    id: 4,
    title: 'Interior Work',
    services: [
      { id: 1, name: 'False Ceiling' },
      { id: 2, name: 'Painting' },
      { id: 3, name: 'Wood Work' },
    ],
  },
];

const DEFAULT_COUNT = 2;

const CategoriesList = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleCategories = showAll
    ? DATA
    : DATA.slice(0, DEFAULT_COUNT);

  return (
    <ScrollView className="flex-1 bg-[#F5F6F8]" showsVerticalScrollIndicator={false}>
      

      <View className="m-4 rounded-2xl overflow-hidden m-[24px]">
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4' }}
          className="w-full h-36"
        />
        <View className="absolute top-3 left-3 bg-[#6C6FF5] px-4 py-1.5 rounded-full">
          <Text className="text-white font-semibold">Top Categories</Text>
        </View>
      </View>

      {/* Header with Toggle */}
      <View className="flex-row justify-between items-center px-[24px] mb-4">
        <Text className="text-lg font-bold">All Categories</Text>

        <TouchableOpacity onPress={() => setShowAll(!showAll)}>
          <Text className="text-blue-600 font-semibold">
            {showAll ? 'Show Less' : 'Show More'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Categories */}
      {visibleCategories.map(category => (
        <View key={category.id} className="mb-6 px-[24px]">
          
          <View className=" mb-3">
            <Text className="text-base font-bold">{category.title}</Text>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row">
              {category.services.map(service => (
                <ServiceCard key={service.id} title={service.name} />
              ))}
            </View>
          </ScrollView>

        </View>
      ))}

    </ScrollView>
  );
};

const ServiceCard = ({ title }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      className="mr-4 items-center"
      style={{ width: width * 0.28 }}
    >
      <View className="w-full h-[90px] bg-white rounded-2xl mb-2 shadow-lg shadow-black/10" />
      <Text className="text-center text-[13px] font-semibold">
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default CategoriesList;
