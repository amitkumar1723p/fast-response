import React, { useEffect, useState, useRef } from "react";
import { View, ScrollView, KeyboardAvoidingView, Platform, TouchableOpacity, Text, StatusBar } from "react-native";

import SearchBar from "./components/SearchBar";
import SubServiceChips from "./components/SubServiceChips";
import TrendingSearch from "./components/TrendingSearch";
import RecentSearches from "./components/RecentSearches";

import { SERVICES } from "../../data/services";
import mmkvStorage from "../../utils/mmkvstorage";
import { useLazyGetServicesWithFiltersQuery } from "../../redux/api/serviceApi";
import { useDispatch } from "react-redux";
import { searchFailed, searchStarted, searchSuccess } from "../../redux/slices/searchSlice";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { useKeyboardVisible } from "../../hooks/useKeyboard";


const RECENT_SEARCH_KEY = "recent_searches";


const TRENDING = [
  "Electrical",
  "Plumbing",
  "Carpentry",
  "Automobile",
  "Security",
  "HVAC",
  "Fabrication",
  "Interior",
  "Construction",
];

const SearchScreen = ({ navigation }) => {
  const dispatch = useDispatch();
  const [query, setQuery] = useState("");
  const [subServices, setSubServices] = useState([]);
  const [activeTitle, setActiveTitle] = useState("");
  const [recent, setRecent] = useState([]);
  const isKeyboardVisible = useKeyboardVisible()
  const debounceTimer = useRef(null);
  const insets = useSafeAreaInsets();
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

  const handleSearchBar = (text) => {
    setQuery(text);

    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(() => {
      performSearch(text);
    }, 500);
  };





  const [triggerSearch] = useLazyGetServicesWithFiltersQuery();

  const handleSearch = (text, specialization = null) => {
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
      params: {
        fromSearch: true,
      },
    });

    // 🔹 3. background API call (RTK cache)
    triggerSearch(params);
  };

  return (
    <>
      <StatusBar barStyle="light-content" className="bg-[#2563EB]" />
      <SafeAreaView edges={["top"]} className="bg-[#2563EB]" />
      <SafeAreaView
        className="flex-1 bg-white"
        edges={["left", "right", "bottom"]}
      >
        <KeyboardAvoidingView
       
          style={{ flex: 1 }}

          behavior={Platform.OS === "ios" ? "padding" : isKeyboardVisible ? "height" : ""}  >



          <SearchBar value={query} onChange={handleSearchBar} />
          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: isKeyboardVisible ? insets?.bottom + 5 : 5 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >

            <SubServiceChips title={activeTitle} data={subServices} onPress={handleSearch} />

            <RecentSearches
              query={query}
              data={recent}
              onPress={handleSearchBar}
              onClear={() => {
                setRecent([]);
                mmkvStorage.removeItem(RECENT_SEARCH_KEY);
              }}
            />
            
            
            <TrendingSearch data={TRENDING} onPress={handleSearch} />
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>

    </>

  );
};

export default SearchScreen;
