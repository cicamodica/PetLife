import ProfileCard from "@/components/profile-card"
import { ThemedText } from "@/components/themed-text"
import { StyleSheet, View } from "react-native"

const ChooseProfileScreen = () => {
    return (
        <View style={styles.chooseProfile}>
            <ThemedText style={styles.chooseProfileTitle} type="title">Qual é o seu perfil?</ThemedText>
            <ThemedText style={styles.chooseProfileSubtitle} type="default">Selecione como você vai usar o Pet Life</ThemedText>
            <ProfileCard type="tutor"/>
            <ProfileCard type="vet"/>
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
