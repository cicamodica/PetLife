import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { ArrowLeftButton } from "./icons";

const GoBackButton = () => {

  const router = useRouter();

  const handlePress = () => {
    router.back();
  }

  return (
    <View style={styles.goBackButton}>
      <ArrowLeftButton onPress={handlePress} color='black'/>
    </View>
  )

}

const styles = StyleSheet.create({
  goBackButton: {
    position: 'absolute',
    top: '4%',
    left: '3%'
  }
})

export default GoBackButton;
