import { PlantType } from '@/store/plantsStore';
import { Link } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import PlantlyImage from './PlantlyImage';

const PlantCard = ({plant}: {plant: PlantType}) => {
  return (
  <Link href={`plants/${plant.id}`} asChild>
    <Pressable className='flex-row shadow-black bg-white rounded-md p-[12px] mb-3 shadow-md'>
        <PlantlyImage size={100} image={plant.image} />
        <View className='p-[14px] justify-center'>
            <Text numberOfLines={1} className='text-lg font-semibold mb-1'>
                {plant.name}
            </Text>
            <Text className='text-sm text-gray-500'>
                Water every {plant.wateringFrequencyDays} days
            </Text>
        </View>
    </Pressable>
  </Link>
  )
}

export default PlantCard;