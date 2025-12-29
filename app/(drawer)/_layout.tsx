import { router } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

/* ---------------------------------------------------
   SIGNPOST COMPONENT (UI ONLY)
--------------------------------------------------- */
const SignPost = ({
  label,
  onPress,
  isActive,
  colorClass,
  borderClass,
  direction = 'right',
}: any) => {
  return (
    <Pressable
      onPress={onPress}
      className={`relative my-3 flex-row items-center justify-center h-16 w-[90%] self-center
        ${isActive ? 'scale-105 z-10' : 'opacity-90'}
        ${direction === 'left' ? 'flex-row-reverse' : ''}`}
    >
      {/* Arrow Body */}
      <View className={`${colorClass} ${borderClass} border-4 flex-1 h-full items-center justify-center`}>
        <Text
          className={`text-xl font-black uppercase tracking-widest
            ${isActive ? 'text-white underline' : 'text-slate-800'}`}
        >
          {label}
        </Text>
      </View>

      {/* Arrow Tip */}
      <View
        className={`w-8 h-8 ${colorClass} ${borderClass} border-t-4 border-r-4 rotate-45 absolute
          ${direction === 'right' ? '-right-4' : '-left-4'}`}
      />
    </Pressable>
  );
};

/* ---------------------------------------------------
   CUSTOM DRAWER CONTENT
--------------------------------------------------- */
function CarnivalDrawer(props: any) {
  const { state, navigation } = props;
  const activeRouteName = state.routeNames[state.index];

  const goTo = (route: string) => {
    navigation.closeDrawer();       // close drawer safely
    router.replace(route as any);   // Expo Router navigation
  };

  return (
    <ScrollView className="bg-slate-900 pt-16">
      {/* Header */}
      <View className="mb-10 items-center">
        <View className="bg-red-600 border-4 border-yellow-400 p-4 rotate-[-2deg]">
          <Text className="text-white font-black text-2xl text-center uppercase">
            Welcome to the
          </Text>
          <Text className="text-yellow-300 font-black text-4xl text-center uppercase italic">
            App Carnival
          </Text>
        </View>
      </View>

      <SignPost
        label="Home"
        isActive={activeRouteName === 'index'}
        colorClass="bg-yellow-400"
        borderClass="border-red-600"
        direction="right"
        onPress={() => goTo('index')}
      />

      <SignPost
        label="Events"
        isActive={activeRouteName === 'events'}
        colorClass="bg-blue-500"
        borderClass="border-white"
        direction="left"
        onPress={() => goTo('events')}
      />

      <SignPost
        label="Profile"
        isActive={activeRouteName === 'profile'}
        colorClass="bg-red-500"
        borderClass="border-yellow-200"
        direction="right"
        onPress={() => goTo('profile')}
      />

      <SignPost
        label="Rulebook"
        isActive={activeRouteName === 'rulebook'}
        colorClass="bg-amber-600"
        borderClass="border-slate-800"
        direction="left"
        onPress={() => goTo('rulebook')}
      />
    </ScrollView>
  );
}

/* ---------------------------------------------------
   DRAWER LAYOUT
--------------------------------------------------- */
export default function Layout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        drawerContent={(props) => <CarnivalDrawer {...props} />}
        screenOptions={{
          headerShown: true,
          headerStyle: { backgroundColor: '#facc15' },
          headerTitleStyle: { fontWeight: '900' },
          drawerStyle: { width: '80%' },
        }}
      >
        <Drawer.Screen name="index" options={{ title: 'HOME' }} />
        <Drawer.Screen name="events" options={{ title: 'EVENTS' }} />
        <Drawer.Screen name="profile" options={{ title: 'PROFILE' }} />
        <Drawer.Screen name="rulebook" options={{ title: 'RULES' }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}
