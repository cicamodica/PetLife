import { Stack } from 'expo-router';

export default function TutorStackLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="add-pet" />
      <Stack.Screen name="pet/[id]" />
      <Stack.Screen name="pet-diary" />
      <Stack.Screen name="tutor-pets" />
    </Stack>
  );
}
