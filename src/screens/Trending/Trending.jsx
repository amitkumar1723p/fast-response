// screens/Trending/TrendingScreen.js

import React from 'react';
import { View, FlatList, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Header from '../Home/Components/Header';

import TrendingRow from './Components/TrendingRow';
import TrendingBanner from './Components/TrendingBanner';
import RankedTrendingRow from './Components/RankedTrendingRow';
import AdditionalOfferCard from './Components/AdditionalOfferCard';
import MostDemandingWrapper from './Components/MostDemandingWrapper';
import ServicePromoBanner from './Components/ServicePromoBanner';
import TopHeroBanner from './Components/TopHeroBanner';
const SECTIONS = [
  
  { id: 'top-banner', component: <TopHeroBanner /> },
  { id: 'banner', component: <TrendingBanner /> },
  { id: 'offer', component: <AdditionalOfferCard /> },
  { id: 'mostDemanding', component: <MostDemandingWrapper /> },
  { id: 'promo', component: <ServicePromoBanner /> },
  { id: 'trendingCity', component: <RankedTrendingRow /> },
];

const TrendingScreen = () => {
  return (
    <>
      {/* 🔵 STATUS BAR */}
      <StatusBar barStyle="light-content" />

      {/* 🔵 TOP SAFE AREA (NOTCH / STATUS BAR BG) */}
      <SafeAreaView edges={["top"]} className="bg-[#2563EB]" />

      {/* 🟢 MAIN CONTENT */}
      <SafeAreaView
        edges={["left", "right", "bottom"] }
         className=' bg-[#F9FAFB]'
       
      >
     
        <FlatList
        
          data={SECTIONS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => item.component}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 40 }}
        />
      </SafeAreaView>
    </>
  );
};

export default TrendingScreen;
