import PlantlyButton from '@/components/PlantlyButton';
import PlantlyImage from '@/components/PlantlyImage';
import { usePlantStore } from '@/store/plantsStore';
import { differenceInCalendarDays, format } from 'date-fns';
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';

const fullDateFormat = "LLL d yyyy, h:mm aaa";



const PlantScreen = () => {
  const router = useRouter();
  const waterPlant = usePlantStore((store) => store.waterPlant);
  const removePlant = usePlantStore((store) => store.removePlant);
  const params = useLocalSearchParams();
  const plantId = params.plantId;
  const plant = usePlantStore((state) => state.plants.find((plant) => String(plant.id) === plantId));
  const navigation = useNavigation();

  useEffect(() => {
    navigation.setOptions({
      title: plant?.name,
    });
  }, [plant?.name, navigation])

  const handleWaterPlant = () => {
      if (typeof plantId === 'string') {
        waterPlant(plantId);
      }
  }

  const handleDeletePlant = () => {
    if (!plant?.id) {
      return;
    }

    Alert.alert(`Are you sure you want to delete ${plant?.name}?`,
      "It will be gone for good",
      [
        {
          text: "Yes",
          onPress: () => {
            removePlant(plant.id);
            router.navigate("/");
          },
          style: "destructive",
        },
        {
          text: "Cancel",
          style: "cancel",
        },
      ],
    );
  };

  if (!plant) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className='text-lg'>Plant with ID {plantId} not found</Text>
      </View>
    );
  }

  return (
    <View className='p-3 bg-white flex-1 justify-center'>
      <View className='items-center'>
        <PlantlyImage image={plant.image} />
        <View className='h-[18px]'/>
        <Text className='mr-2 text-base text-black text-center'>Water me every</Text>
        <Text className='text-lg font-bold text-primary mb-5 text-center'>{plant.wateringFrequencyDays} days</Text>
        <Text className='mr-2 text-base text-black text-center'>Last watered at</Text>
        <Text className='text-lg font-bold text-primary mb-5 text-center'>
          {plant.lastWateredAtTimestamp ? 
            format(new Date(plant.lastWateredAtTimestamp), fullDateFormat) 
            : "Never"}
        </Text>
        <Text className='mr-2 text-base text-black text-center'>Days since last watered</Text>
        <Text className='text-lg font-bold text-primary mb-5 text-center'>
          {plant.lastWateredAtTimestamp ? 
            differenceInCalendarDays(new Date(), new Date(plant.lastWateredAtTimestamp)) 
            : "N/A"}
        </Text>
      </View>
      <PlantlyButton title="Water me!" onPress={handleWaterPlant} />
      <Pressable className='p-3 justify-center items-center' onPress={handleDeletePlant}>
        <Text className='text-gray-500 font-bold'>Delete plant</Text>
      </Pressable>
    </View>

  )
  
}

export default PlantScreen;