import PlantlyButton from '@/components/PlantlyButton';
import PlantlyImage from '@/components/PlantlyImage';
import { usePlantStore } from '@/store/plantsStore';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Platform, Text, TextInput, TouchableOpacity } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';


const New = () => {
    const [image, setImage] = useState<string>();
    const [name, setName] = useState<string>();
    const [days, setDays] = useState<string>();

    const addPlant = usePlantStore(state => state.addPlant);
    const router = useRouter();

    const handleSubmit = () => {
        if (!name) {
            return Alert.alert('Validation Error', 'Give your plant a name');
        }
        if (!days) {
            return Alert.alert('Validation Error', `How often does ${name} need to be watered?`);
        }

        if (Number.isNaN(Number(days))) {
            return Alert.alert('Validation Error', 'Please enter a valid number');
        }

        addPlant(name, Number(days), image);
        router.navigate('/');

    }

    const handleChooseImage = async () => {
        if (Platform.OS === 'web') {
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: 'images',
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }

    }


  return (                              
    <KeyboardAwareScrollView className='flex-1 bg-white pt-6 px-6 pb-[100px]' keyboardShouldPersistTaps='handled' >
        <TouchableOpacity className='items-center mb-6' onPress={handleChooseImage}>
            <PlantlyImage image={image} />
        </TouchableOpacity>
        <Text className='text-lg mb-2'>Name</Text>
        <TextInput
           value={name}
           onChangeText={setName}
           className='border-2 border-colorLightGrey p-3 border-rounded-lg mb-6 text-lg'
           placeholder='Cactus'
           placeholderTextColor='#eee'
           autoCapitalize='words'
        />
        <Text className='text-lg mb-2'>Watering Frequency ( every x days )</Text>
        <TextInput 
           value={days}
           onChangeText={setDays}
           className='border-2 border-colorLightGrey p-3 border-rounded-lg mb-6 text-lg'
           placeholder='10'
           placeholderTextColor='#eee'
           keyboardType='number-pad'
        /> 
        <PlantlyButton title='Add Plant' onPress={handleSubmit}/>
    </KeyboardAwareScrollView>
  )
}

export default New;