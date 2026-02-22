//App.js - Main entry point of the app that sets up navigation between Home, Profile, Edit Profile, and Make Comment screens.
import 'react-native-gesture-handler';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import EditProfileScreen from './screens/EditProfileScreen';
import MakeCommentScreen from './screens/MakeCommentScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Welcome' }}
        />
        <Stack.Screen
          name="Profile"
          component={ProfileScreen}
        />
        <Stack.Screen
          name="Edit Profile"
          component={EditProfileScreen}
        />
        <Stack.Screen
          name="Make Comment"
          component={MakeCommentScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}