import * as Haptics from 'expo-haptics';
import { Pressable, Text } from 'react-native';

interface PlantlyButtonProps {
    title: string;
    onPress: () => void;
}

const PlantlyButton = ({ title, onPress }: PlantlyButtonProps) => {
    
    const handlePress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
    }

  

  return (
    <Pressable onPress={handlePress} style={
      {
            paddingHorizontal: 18,
            paddingVertical: 12,
            borderRadius: 6,
            backgroundColor: '#29b365',
        }
      }>
        <Text className='text-white text-lg font-bold text-center'>{title}</Text>
      </Pressable>
    
  )
}

export default PlantlyButton;