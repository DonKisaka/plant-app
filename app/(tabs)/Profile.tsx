import PlantlyButton from '@/components/PlantlyButton';
import { useUserStore } from '@/store/userStore';
import { useRouter } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

const Profile = () => {

  const toggleOnboarding = useUserStore(state => state.toggleOnboarding);

  const router = useRouter();

  const handlePress = () => {
    toggleOnboarding();
    router.replace("/onboarding");
  }

  return (
    <View className="flex-1 items-center justify-center bg-white">
      <PlantlyButton title="Back to onboarding" onPress={handlePress} />
    </View>
  )
}

export default Profile;