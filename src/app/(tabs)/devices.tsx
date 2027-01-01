import Incomming_request from "@/components/custom/Incomming_request";
import { StyleSheet } from "react-native";

export default function DevicesScreen() {
  return <Incomming_request />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 20,
  },
});
