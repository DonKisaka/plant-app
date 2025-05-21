import { useUserStore } from '@/store/userStore';
import Entypo from '@expo/vector-icons/Entypo';
import Feather from '@expo/vector-icons/Feather';
import { Redirect, Tabs } from "expo-router";
 


const Layout = () => {
  const hasFinishedOnboarding = useUserStore((state) => state.hasFinishedOnboarding);   



  if (!hasFinishedOnboarding) {
    return <Redirect href="/onboarding" />
  }
  return (
    <Tabs screenOptions={{
      tabBarShowLabel: false,
      tabBarActiveTintColor: '#29b365',
      tabBarItemStyle: {
        width: 100,
        height: 100,
        justifyContent: 'center',
        alignItems: 'center',
      }
    }}>
      <Tabs.Screen name="(home)" options={{ 
        title: 'Home',
        headerShown: false,
        tabBarIcon: ({ size, color }) => (
          <Entypo name="leaf" size={size} color={color} />
        ),
        
      }} />
      <Tabs.Screen name="Profile" options={{ 
        title: 'Profile',
        headerShown: false,
        tabBarIcon: ({ size, color }) => (
          <Feather name="user" size={size} color={color} />
        )
       }} />
    </Tabs>
  );
}

export default Layout;