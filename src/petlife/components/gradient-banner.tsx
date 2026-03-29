import { Colors } from "@/constants/theme";
import MaskedView from "@react-native-masked-view/masked-view";
import { LinearGradient } from "expo-linear-gradient";
import { HeartIcon } from "lucide-react-native";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "./themed-text";

interface GradientBanner {
    title: string,
    subtitle: string
}

const GradientBanner = ({title, subtitle}: GradientBanner) => {
    return (
        <View style={styles.titleContainer}>
            <View style={styles.heartIconContainer}>
                <LinearGradient
                    colors={[Colors.orangeTransparent,Colors.pinkTransparent, Colors.blueTransparent]}
                    start={{x: 0, y: 0}}
                    end={{ x: 1, y: 2 }}
                    locations={[0.01, 0.5, 1]}
                    style={styles.background}
                    />
                <HeartIcon size={60} fill='white' color='white'/>
                </View>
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
    heartIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 90,
    marginBottom: 30
    },
    background: {
    // elevation: 1, // box shadow bugado
    padding: 40,
    borderRadius: 20,
    position: 'absolute',
    left: 0,
    right: 0,
    top: -9,
    height: '100%',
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