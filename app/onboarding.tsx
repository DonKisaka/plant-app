import PlantlyButton from '@/components/PlantlyButton';
import PlantlyImage from '@/components/PlantlyImage';
import { useUserStore } from '@/store/userStore';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Text } from 'react-native';


const Onboarding = () => {

    const router = useRouter();

    const toggleOnboarding = useUserStore(state => state.toggleOnboarding);

    const handlePress = () => {
        toggleOnboarding();
        router.replace("/");
    }

  return (
    <LinearGradient
       colors={["#29b365", "#a0d36c", "#d0e57e"]} 
       start={{x: 0.5, y: 0}}
       end={{x: 1, y: 0.5}}
       style={{
         flex: 1,
         alignItems: 'center',
         justifyContent: 'center',
         backgroundColor: 'white'
       }}
    >
        <Text className='text-4xl font-bold text-center text-gray-800 mb-3'>Plantly</Text>
        <Text className='text-xl text-center text-gray-600 mb-10'>Keep your plants healthy and hydrated</Text>
        <PlantlyImage />
        <PlantlyButton title="Let me In!" onPress={handlePress}/>
    </LinearGradient>
  )
}

export default Onboarding;