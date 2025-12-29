import { ResizeMode, Video } from "expo-av";
import { Image, ScrollView, Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1">
      
      {/* Background */}
      {/* <ImageBackground
        source={require("@/assets/images/home_bg1.jpg")}
        className="absolute inset-0 opacity-85"
      /> */}

      {/* 🔥 Video Background */}
      <Video
        source={require("@/assets/media/home2.mp4")}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
        }}
        resizeMode={ResizeMode.COVER}
        shouldPlay
        isLooping
        isMuted
      />

      {/* Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
          alignItems: "center",
          paddingTop: 32,
        }}
      >
        {/* Hero */}
        <View className="items-center justify-center mb-10 top-10 h-{50%} my-5">
          <Image
            source={require("@/assets/icons_logos/logo.png")}
            className="w-96 h-60"
          />
          <Text className="text-xl font-semibold mt-2">
            Carnival of Culture
          </Text>
          <Text className="text-3xl font-semibold text-center mt-1">
            Where Cultures Come Alive
          </Text>
        </View>

        {/* Button */}
        <View className="my-10">
          <Text className="p-3 text-2xl font-semibold w-44 bg-red-400 text-center border rounded-2xl">
            Login
          </Text>
        </View>

        {/* About Section */}
        <View className="w-screen h-screen rounded-t-3xl bg-teal-500 opacity-85 p-8 items-center border">
          <Text className="text-2xl font-semibold mb-4">
            About Us
          </Text>

          <View className="w-96 bg-red-50 p-5 rounded-xl">
            <Text className="text-center font-medium text-lg">
              KLS GIT is known for hosting vibrant cultural fiestas that bring the campus alive with energy, creativity, and celebration. These events have become an essential part of student life, offering opportunities to explore talent, culture, and collaboration beyond academics.
              {"\n\n"}
              With its well-recognized fests and enthusiastic participation, KLS GIT continues to create memorable experiences that inspire students and strengthen the spirit of togetherness.
            </Text>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}
