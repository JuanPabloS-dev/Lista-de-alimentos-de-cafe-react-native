import { FlatList } from "react-native";
import FoodCard from "./FoodCard";

export default function FoodList({ data }: any) {
  return (
    <FlatList
      data={data}
      keyExtractor={(item: any) => item.id.toString()}
      renderItem={({ item }) => <FoodCard item={item} />}
    />
  );
}
