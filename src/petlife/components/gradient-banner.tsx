import { Colors } from "@/constants/theme";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { StyleSheet, View } from "react-native";
import GradientHeart from "./gradient-heart";
import { ThemedText } from "./themed-text";

interface GradientBanner {
    title: string,
    subtitle: string
}

const GradientBanner = ({title, subtitle}: GradientBanner) => {
    return (
        <View style={styles.titleContainer}>
            <GradientHeart/>
                <MaskedView style={styles.gradientText} maskElement={<ThemedText type='title'>{title}</ThemedText>}>
                    <LinearGradient
                        colors={[Colors.orangeTransparent, Colors.blueTransparent, Colors.pinkTransparent]}
                        start={{x: 0, y: 0.6}}
                        end={{ x: 1, y: 0.6 }}
                        locations={[0.1, 0.2, 1]}
                        style={styles.gradientTextBackground}
                        />
                </MaskedView>
                <ThemedText type="default">{subtitle}</ThemedText>
            </View>
    )
}

const styles = StyleSheet.create({
    titleContainer: {
    flex: 0,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '40%',
    marginBottom: 30
    },
    gradientText: {
        height: 35,
        color: 'black',
        marginBottom: 10,
        textAlign: 'center',
    },
    gradientTextBackground: {
        height: 150,
        width: 160,
    },
})

export default GradientBanner;