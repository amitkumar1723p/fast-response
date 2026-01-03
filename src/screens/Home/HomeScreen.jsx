import { View, FlatList } from 'react-native';
import TopSearchBar from '../Home/Components/TopSearchBar';
import CategorySection from '../Home/Components/CategorySection';
import BannerSection from '../Home/Components/BannerSection';
import MostBooked from '../Home/Components/MostBooked';
import NewLaunch from '../Home/Components/NewLaunch';
import CategoriesList from '../Home/Components/CategoriesList';
import NearbyTechnicains from '../Home/Components/NearbyTechnicains';
import MileSton from '../Home/Components/MilestoneSection';
import Header from '../Home/Components/Header';

const SECTIONS = [
  { id: 'category', component: <CategorySection /> },
  { id: 'banner', component: <BannerSection /> },
  { id: 'mostBooked', component: <MostBooked /> },
  { id: 'newLaunch', component: <NewLaunch /> },
  { id: 'categories', component: <CategoriesList /> },
  { id: 'nearby', component: <NearbyTechnicains /> },
  { id: 'milestone', component: <MileSton /> },
];

const HomeScreen = () => {
  return (
    <View className="bg-[#F9FAFB] flex-1">
      <Header />
      <TopSearchBar />

      <FlatList
        data={SECTIONS}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 8,
          paddingBottom: 40,
        }}
        renderItem={({ item }) => {
          if (item.id === 'mostBooked') {
            return (
              <View className="py-[10px] mr-[24px]">
                {item.component}
              </View>
            );
          }
          return item.component;
        }}
        initialNumToRender={2}
        windowSize={5}
        removeClippedSubviews
      />
    </View>
  );
};

export default HomeScreen;
