import { Colors } from "@/constants/theme"
import { LinearGradient } from "expo-linear-gradient"
import { Pressable, StyleSheet } from "react-native"
import { ThemedText } from "./themed-text"

interface GradientButton {
    text: string
    handlePress: () => void
}

const GradientButton = ({text, handlePress}: GradientButton) => {
    return (
        <LinearGradient 
            style={styles.gradientButton}
            colors={[Colors.orangeMedium,Colors.pinkMedium]}
            start={{x: 0, y: 0}}
            end={{ x: 1.5, y: 2 }}
            locations={[0.01, 0.5]}>
            <Pressable onPress={handlePress}>
                <ThemedText lightColor='white'>{text}</ThemedText>
            </Pressable>
        </LinearGradient>
    )
}

const styles = StyleSheet.create({
    gradientButton: {
        height: 45,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white'
    },
})

export default GradientButton;