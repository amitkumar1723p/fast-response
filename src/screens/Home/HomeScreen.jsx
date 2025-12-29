import { View, ScrollView } from 'react-native';
import TopSearchBar from '../Home/Components/TopSearchBar';
import CategorySection from '../Home/Components/CategorySection';
import BannerSection from '../Home/Components/BannerSection';
import MostBooked from '../Home/Components/MostBooked';
import NewLaunch from '../Home/Components/NewLaunch';
import Categories from '../Categories/Categories';

const HomeScreen = () => {
  return (
    <View className="bg-white min-h-[100vh] ">
      <TopSearchBar />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: 8,
          paddingBottom: 40,
        }}
      >
        <CategorySection />

        <BannerSection />

        <View className="py-[10px] mr-[24px]">
          <MostBooked />
        </View>

        <NewLaunch />
        <Categories />
      </ScrollView>
      
    </View>
  );
};

export default HomeScreen;
