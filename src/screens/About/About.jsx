import React from "react";
import { View, Text, ScrollView, Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";
import AboutHeader from './AboutHeader'

// ✅ SVG import (react-native-svg-transformer required)
import AboutSvg from "./image/about.svg";

const { width } = Dimensions.get("window");
const isTablet = width >= 768;

const MAX_WIDTH = isTablet ? 700 : "100%";

const AboutUsScreen = () => {
    return (

        <>  <AboutHeader title="About us" />


            <SafeAreaView className="flex-1 bg-white" edges={['bottom', 'left', 'right']}>

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        //  paddingBottom: 48,
                        //  paddingTop: 8,
                        paddingBottom: 32

                    }}
                >
                    {/* 🔹 Hero */}
                    <View className="items-center mt-8 mb-8 ">
                        <AboutSvg
                            width={isTablet ? 220 : 140}
                            height={isTablet ? 220 : 140}
                        />
                    </View>

                    {/* 🔹 Content Wrapper (tablet centered) */}
                    <View
                        className="self-center px-4"
                        style={{ maxWidth: MAX_WIDTH }}
                    >
                        {/* 🔹 About text */}
                        <View >
                            <Text className="font-heading text-xl mb-2">
                                About <Text className="text-blue-600">Fast Response</Text>
                            </Text>

                            <Text className="text-gray-600 leading-6">
                                A trusted one-stop solution for fabrication, installation,
                                maintenance, and repair services. We connect you with skilled
                                professionals, ensuring quality and reliability.
                            </Text>
                        </View>

                        {/* 🔹 Features */}
                        <View className="mt-6 space-y-8">
                            {/* Item 1 */}
                            <View className="flex-row gap-4 mb-6">
                                <View className="flex-1">
                                    <Text className="text-blue-600 text-sm mb-1">
                                        Handpicked experts
                                    </Text>
                                    <Text className="font-heading text-base mb-1">
                                        Vetted Professionals
                                    </Text>
                                    <Text className="text-gray-600 leading-5">
                                        We carefully select and vet our professionals to ensure they
                                        meet our high standards of quality and expertise.
                                    </Text>
                                </View>
                                <Ionicons
                                    name="person-outline"
                                    size={isTablet ? 30 : 26}
                                    color="#111827"
                                />
                            </View>

                            {/* Item 2 */}
                            <View className="flex-row gap-4 mb-6">
                                <View className="flex-1">
                                    <Text className="text-blue-600 text-sm mb-1">
                                        One platform
                                    </Text>
                                    <Text className="font-heading text-base mb-1">
                                        Seamless Experience
                                    </Text>
                                    <Text className="text-gray-600 leading-5">
                                        Our platform offers a seamless experience, from booking to
                                        payment, making it easy to manage all your service needs.
                                    </Text>
                                </View>
                                <Ionicons
                                    name="laptop-outline"
                                    size={isTablet ? 30 : 26}
                                    color="#111827"
                                />
                            </View>

                            {/* Item 3 */}
                            <View className="flex-row gap-4">
                                <View className="flex-1">
                                    <Text className="text-blue-600 text-sm mb-1">
                                        Fair pricing
                                    </Text>
                                    <Text className="font-heading text-base mb-1">
                                        Transparent Pricing
                                    </Text>
                                    <Text className="text-gray-600 leading-5">
                                        We believe in fair and transparent pricing. You'll know the
                                        cost upfront, with no hidden fees or surprises.
                                    </Text>
                                </View>
                                <Ionicons
                                    name="pricetag-outline"
                                    size={isTablet ? 30 : 26}
                                    color="#111827"
                                />
                            </View>
                        </View>

                        {/* 🔹 Who we are */}
                        <View className="mt-10">
                            <Text className="font-heading text-xl text-blue-600 mb-2">
                                Who we are!
                            </Text>
                            <Text className="text-gray-600 leading-6">
                                Skilled services delivering long-lasting, quality results.
                            </Text>
                        </View>

                        {/* 🔹 Cards */}
                        <View className="mt-6 space-y-4  flex flex-col gap-3">
                            {/* Card 1 */}
                            <View
                                className="bg-white rounded-2xl p-4"
                                style={{
                                    borderLeftWidth: 4,
                                    borderLeftColor: "#2563EB",
                                    borderWidth: 1,
                                    borderColor: "#E5E7EB",
                                }}
                            >
                                <Text className="font-heading mb-1">
                                    Expert solutions for every repair, installation, and upgrade.
                                </Text>
                                <Text className="text-gray-600 leading-5">
                                    From basic fixes to complex projects, we verified technicians
                                    ensure durable, high-quality craftsmanship.
                                </Text>
                            </View>

                            {/* Card 2 */}
                            <View
                                className="bg-white rounded-2xl p-4"
                                style={{
                                    borderLeftWidth: 4,
                                    borderLeftColor: "#16A34A",
                                    borderWidth: 1,
                                    borderColor: "#E5E7EB",
                                }}
                            >
                                <Text className="font-heading mb-1">
                                    Reliable professionals for home, commercial & industrial needs.
                                </Text>
                                <Text className="text-gray-600 leading-5">
                                    Whether it's routine maintenance or urgent repairs, we deliver
                                    fast, efficient solutions for homes and businesses alike.
                                </Text>
                            </View>

                            {/* Card 3 */}
                            <View
                                className="bg-white rounded-2xl p-4"
                                style={{
                                    borderLeftWidth: 4,
                                    borderLeftColor: "#F97316",
                                    borderWidth: 1,
                                    borderColor: "#E5E7EB",
                                }}
                            >
                                <Text className="font-heading mb-1">
                                    Fast, professional, and customer-focused service experience.
                                </Text>
                                <Text className="text-gray-600 leading-5">
                                    With transparent pricing, skilled technicians, and prompt
                                    delivery — we ensure service you can depend on every time.
                                </Text>
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </>

    );
};

export default AboutUsScreen;
