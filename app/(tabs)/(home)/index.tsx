import PlantCard from "@/components/PlantCard";
import PlantlyButton from "@/components/PlantlyButton";
import { usePlantStore } from "@/store/plantsStore";
import { useRouter } from "expo-router";
import { FlatList } from "react-native";


export default function Index() {
  const router = useRouter();
  const plants = usePlantStore(state => state.plants);

  return (
    <FlatList
      data={plants}
      renderItem={({ item }) => (
        <PlantCard plant={item} />
      )}
      keyExtractor={(item) => item.id}
      contentContainerStyle={{ 
        paddingHorizontal: 16,
        paddingTop: 16,
        flex: 1,
        backgroundColor: '#f0f0f0',
       }}
       ListEmptyComponent={
        <PlantlyButton title="Add your first Plant" onPress={() => router.push('/new')}/>
       }
    />
  );
}
