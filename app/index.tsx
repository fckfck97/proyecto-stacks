import { Redirect } from 'expo-router';
import { View } from 'react-native';



export default function Index() {


  // Si no hay billetera, ir a onboarding
  return (
    <View>
      <Redirect href="/home" />
    </View>
  );
}
