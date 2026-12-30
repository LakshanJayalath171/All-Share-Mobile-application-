import { Camera } from "lucide-react-native";
import { Text, View } from "react-native";

const HomeScreen = () => {
  return (
    <View>
      <Text className="text-red-500">welcome to native wind</Text>
      <Camera color="red" size={32} />
    </View>
  );
};

export default HomeScreen;
