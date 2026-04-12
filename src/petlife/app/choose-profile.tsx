import GoBackButton from "@/components/go-back-button";
import ProfileCard from "@/components/profile-card";
import { ThemedText } from "@/components/themed-text";
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";

const ChooseProfileScreen = () => {

    const router = useRouter();

    return (
        <View style={styles.chooseProfile}>
            <GoBackButton/>
            <ThemedText style={styles.chooseProfileTitle} type="title">Qual é o seu perfil?</ThemedText>
            <ThemedText style={styles.chooseProfileSubtitle} type="default">Selecione como você vai usar o Pet Life</ThemedText>
            <ProfileCard type="tutor" handlePress={() => router.push('/onboarding/tutor/complete-profile' as any)}/>
            <ProfileCard type="vet" handlePress={() => router.push('/onboarding/vet/complete-profile' as any)}/>
        </View>
    )
}

const styles = StyleSheet.create({
chooseProfile: {
height: '100%',
alignItems: 'center',
justifyContent: 'center'
},
chooseProfileTitle: {
 marginBottom: 13
},
chooseProfileSubtitle: {
    marginBottom: 35
}
})

export default ChooseProfileScreen
