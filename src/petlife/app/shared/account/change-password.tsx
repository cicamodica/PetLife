import { FormInput } from "@/components/form-input";
import GradientButton from "@/components/gradient-button";
import { UserContext } from "@/contexts/userContext";
import { ChangePassword } from "@/lib/changePasswordApi";
import { useRouter } from "expo-router";
import { Dispatch, SetStateAction, useContext, useState } from "react";
import { Text, View } from "react-native";

const MIN_PASSWORD_LEN = 5;

const ChangePasswordScreen = () => {
  const [loading, setLoading] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setnewPassword] = useState("");
  const [newPasswordConfirmation, setnewPasswordConfirmation] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const { user, setUser } = useContext(UserContext);
  const router = useRouter();

  const navigateUrl =
    user?.perfil === "tutor" ? "/tutor/profile" : "/vet/profile";

  const updateUserContext = (password: string) => {
    setUser((prevUser) => prevUser && { ...prevUser, password });
    setDone(true);
    setLoading(false);
  };

  const handleSubmit = () => {
    setLoading(true);
    setError(null);
    if (user?.password !== currentPassword) {
      setError("Senha atual incorreta");
      setLoading(false);
      return;
    }
    if (newPassword.length < MIN_PASSWORD_LEN) {
      setError(
        `A nova senha deve ter pelo menos ${MIN_PASSWORD_LEN} caracteres.`,
      );
      setLoading(false);
      return;
    }
    if (newPassword !== newPasswordConfirmation) {
      setError("Nova senha não confirma");
      setLoading(false);
      return;
    }
    if (newPassword === user?.password) {
      setError("A nova senha não pode ser igual a senha antiga");
      setLoading(false);
      return;
    }
    ChangePassword(user?.id, newPassword, updateUserContext);
  };

  if (loading) return <Text>...</Text>;

  if (done === true) {
    return (
      <View>
        <Text>Senha redefinida com sucesso!</Text>
        <GradientButton
          text="Retornar para o perfil"
          handlePress={() => router.navigate(navigateUrl)}
        />
      </View>
    );
  }

  return (
    <View>
      <Text>Redefinição de senha</Text>
      <Text>Preencha os campos abaixo com sua nova senha</Text>
      {error && <Text>{error}</Text>}
      <ChangePasswordForm
        requireCurrent
        currentPassword={currentPassword}
        newPassword={newPassword}
        newPasswordConfirmation={newPasswordConfirmation}
        setCurrentPassword={setCurrentPassword}
        setnewPassword={setnewPassword}
        setnewPasswordConfirmation={setnewPasswordConfirmation}
        handleSubmit={handleSubmit}
      />
    </View>
  );
};

export default ChangePasswordScreen;

interface ChangePasswordForm {
  requireCurrent: boolean;
  currentPassword?: string;
  newPassword: string;
  newPasswordConfirmation: string;
  setCurrentPassword?: Dispatch<SetStateAction<string>>;
  setnewPassword: Dispatch<SetStateAction<string>>;
  setnewPasswordConfirmation: Dispatch<SetStateAction<string>>;
  handleSubmit: () => void;
}

const ChangePasswordForm = ({
  requireCurrent,
  currentPassword,
  newPassword,
  newPasswordConfirmation,
  setCurrentPassword,
  setnewPassword,
  setnewPasswordConfirmation,
  handleSubmit,
}: ChangePasswordForm) => {
  return (
    <View>
      {requireCurrent && (
        <FormInput
          placeholder=""
          label="Senha atual"
          value={currentPassword}
          onChangeText={setCurrentPassword}
        />
      )}
      <FormInput
        placeholder=""
        label="Nova senha"
        value={newPassword}
        onChangeText={setnewPassword}
      />
      <FormInput
        placeholder=""
        label="Confirmar nova senha"
        value={newPasswordConfirmation}
        onChangeText={setnewPasswordConfirmation}
      />
      <GradientButton text="Redefinir" handlePress={handleSubmit} />
    </View>
  );
};
