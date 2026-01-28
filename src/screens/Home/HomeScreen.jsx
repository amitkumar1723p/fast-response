import { View, FlatList, TouchableOpacity ,NativeModules, Button } from 'react-native';
import TopSearchBar from '../Home/Components/TopSearchBar';
import CategorySection from '../Home/Components/CategorySection';
import BannerSection from '../Home/Components/BannerSection';
import MostBooked from '../Home/Components/MostBooked';
import NewLaunch from '../Home/Components/NewLaunch';
import CategoriesList from '../Home/Components/CategoriesList';
//  import NearbyTechnicains from '../Home/Components/NearbyTechnicains';
import MileSton from '../Home/Components/MilestoneSection';
import Header from '../Home/Components/Header';


import { requestNotificationPermission } from '../../services/notificationPermission';
import { useEffect } from 'react';
const SECTIONS = [
  { id: 'category', component: <CategorySection /> }, 
  { id: 'banner', component: <BannerSection /> },
  { id: 'mostBooked', component: <MostBooked /> },
    { id: 'newLaunch', component: <NewLaunch /> },  
  { id: 'categories', component: <CategoriesList /> },
  //  { id: 'nearby', component: <NearbyTechnicains /> },
    { id: 'milestone', component: <MileSton /> }
];
  








const HomeScreen = () => {

   ///  open notification permission    -- start

useEffect(() => {
  const timer = setTimeout(() => {
    requestNotificationPermission().then(res =>
      console.log('Notification allowed:', res),
    );
  }, 500);

  return () => clearTimeout(timer);
}, []);
   
 

  

  return (
    <View className="bg-[#F9FAFB] flex-1">
      <Header /> 



      
   <TouchableOpacity title ="Test Notification" />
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
        removeClippedSubviews={false}
      />
       
    </View>
  );
};

export default HomeScreen;
