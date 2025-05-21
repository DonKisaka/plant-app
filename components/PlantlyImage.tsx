import { images } from '@/constants/images';
import { Image, useWindowDimensions } from 'react-native';

interface PlantlyImageProps {
    size?: number;
    image?: string;
}

const PlantlyImage = ({size, image }: PlantlyImageProps) => {
  const { width } = useWindowDimensions();

  const imageSize = size ?? Math.min(width / 1.5, 400);

  return (
    <Image
      source={image ? { uri: image } : images.plantly}
      style={{ width: imageSize, height: imageSize, borderRadius: 6 }}
      
    />
  )
}

export default PlantlyImage