// screens/Trending/TrendingScreen.js

import React from 'react';
import { View, FlatList } from 'react-native';

import Header from '../Home/Components/Header';
import TopSearchBar from '../Home/Components/TopSearchBar';

import TrendingRow from './Components/TrendingRow';
import TrendingBanner from './Components/TrendingBanner'
import RankedTrendingRow from './Components/RankedTrendingRow';
import AdditionalOfferCard from './Components/AdditionalOfferCard';
import MostDemandingWrapper from './Components/MostDemandingWrapper';
import ServicePromoBanner from './Components/ServicePromoBanner'
const SECTIONS = [
      { id: 'banner', component: <TrendingBanner /> },
  // {
  //   id: 'search',
  //   component: <TopSearchBar />,
  // },

   { id: 'offer', component: <AdditionalOfferCard /> },
  // {
  //   id: 'spotlight',
  //   component: (
  //     <TrendingRow
  //       title="In the Spotlight"
  //       params={{ spotlight: true }}
  //     />
  //   ),
  // },
  {
    id: 'mostDemanding',
    component: <MostDemandingWrapper />,
  },
  // {
  //   id: 'mostDemanding',
  //   component: (
  //     <MostBookedSection
  //       title="Most Demanding Services"
  //     />
  //   ),
  // },

  // 🔥 THIS ONE
  { id: 'promo', component: <ServicePromoBanner /> },
      {
    id: 'trendingCity',
    component: <RankedTrendingRow />,
  },
];

const TrendingScreen = () => {
  return (
    <View className="flex-1 bg-[#F9FAFB]">
     

      <FlatList
        data={SECTIONS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => item.component}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
};

export default TrendingScreen;
