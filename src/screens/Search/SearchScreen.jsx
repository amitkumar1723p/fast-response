    import React, { useEffect, useState, useRef } from "react";
    import { View, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Text } from "react-native";

    import SearchBar from "./components/SearchBar";
    import SubServiceChips from "./components/SubServiceChips";
    import TrendingSearch from "./components/TrendingSearch";
    import RecentSearches from "./components/RecentSearches";

    import { SERVICES } from "../../data/services";
    import mmkvStorage from "../../utils/mmkvstorage";
import { useLazyGetServicesWithFiltersQuery } from "../../redux/api/serviceApi";
import { useDispatch } from "react-redux";
import { searchFailed, searchStarted, searchSuccess } from "../../redux/slices/searchSlice";

    
    const RECENT_SEARCH_KEY = "recent_searches";

    const TRENDING = [
    "Electrician",
    "Plumber",
    "AC Service",
    "Bathroom Cleaning",
    "Sofa Cleaning",
    ];

    const SearchScreen = ({ navigation }) => {
        const dispatch = useDispatch();
    const [query, setQuery] = useState("");
    const [subServices, setSubServices] = useState([]);
    const [activeTitle, setActiveTitle] = useState("");
    const [recent, setRecent] = useState([]);

    const debounceTimer = useRef(null);

    useEffect(() => {
        const stored = mmkvStorage.getItem(RECENT_SEARCH_KEY) || [];
        setRecent(stored);
    }, []);

    const saveRecentSearch = (text) => {
        let updated = recent.filter((i) => i !== text);
        updated.unshift(text);
        updated = updated.slice(0, 8);

        setRecent(updated);
        mmkvStorage.setItem(RECENT_SEARCH_KEY, updated);
    };

    const performSearch = (text) => {
        if (!text) {
        setSubServices([]);
        setActiveTitle("");
        return;
        }

        saveRecentSearch(text);

        const lower = text.toLowerCase();
        const matchedService = SERVICES.find((service) =>
        service.keywords.some((k) => lower.includes(k))
        );

        if (matchedService) {
        setSubServices(matchedService.subServices);
        setActiveTitle(matchedService.title);
        } else {
        setSubServices([]);
        setActiveTitle("");
        }
    };

    const handleSearch = (text) => {
        setQuery(text);

        if (debounceTimer.current) clearTimeout(debounceTimer.current);

        debounceTimer.current = setTimeout(() => {
        performSearch(text);
        }, 500);
    };


 

 
 

// const handleSearchs = (text, specialization = null) => {
//   if (!text) return;

//   saveRecentSearch(text);

//   const params = {
//     category: text,
//     ...(specialization && { specialization }),
//   };

//   // 🔹 1. tell redux "search started"
//   dispatch(
//     searchStarted({
//       category: text,
//       specialization,
//       query: text,
//     })
//   );

//   // 🔹 2. navigate immediately (NO WAIT)
//   // navigation.navigate("Categories");

// navigation.navigate('MainTabs', {
//   screen: 'Categories',
// });

//   // 🔹 3. background API call
//   triggerSearch(params)
//     .unwrap()
//     .then((res) => {
//       dispatch(searchSuccess(res));
//     })
//     .catch(() => {
//       dispatch(searchFailed());
//     });
// };

    
const [triggerSearch] = useLazyGetServicesWithFiltersQuery();

const handleSearchs = (text, specialization = null) => {
  if (!text) return;

  const params = {
    category: text,
    ...(specialization && { specialization }),
  };

  // 🔹 1. save search params only
  dispatch(
    searchStarted({
      category: text,
      specialization,
      query: text,
    })
  );

  // 🔹 2. navigate immediately (UX fast)
  navigation.navigate("MainTabs", {
    screen: "Categories",
  });

  // 🔹 3. background API call (RTK cache)
  triggerSearch(params);
};

    return (
        <KeyboardAvoidingView
        className="flex-1 bg-white"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
        <ScrollView
            contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        > 

{/* ------SearchButton----- start */}


  <TouchableOpacity
      activeOpacity={0.7}
      onPress={()=>{
        handleSearchs("Electrical")
      }}
       
      className={`
        mt-4
        h-[52px]
        rounded-2xl
        items-center
        justify-center
        bg-blue-600
      `}
    >
      <Text
        className={`
          text-base
          font-heading
          text-white
        `}
      >
        Search
      </Text>
    </TouchableOpacity>
{/* ------SearchButton----- end */}

           
            <SearchBar value={query} onChange={handleSearch} />

            <SubServiceChips title={activeTitle} data={subServices} />

            <RecentSearches
            query={query}
            data={recent}
            onPress={handleSearch}
            onClear={() => {
                setRecent([]);
                mmkvStorage.removeItem(RECENT_SEARCH_KEY);
            }}
            />

            <TrendingSearch data={TRENDING} onPress={handleSearch} />
        </ScrollView>
        </KeyboardAvoidingView>
    );
    };

    export default SearchScreen;
