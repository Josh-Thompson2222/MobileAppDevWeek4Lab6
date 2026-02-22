import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

const ProfileScreen = ({ navigation, route }) => {
  const profile = route.params.profile;
  const comment = route.params.comment || '';

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Name: {profile.firstName} {profile.lastName}</Text>
      <Text style={styles.text}>Email: {profile.email} </Text>
      <View style={styles.buttonWrapper}>
        <Button
          title="Edit Jane's profile"
          onPress={() =>
            navigation.navigate('Edit Profile', { profile })
          }
        />
      </View>
      <View style={styles.buttonWrapper}>
        <Button
          title="Make a Comment"
          onPress={() => navigation.navigate('Make Comment', { comment, profile })}
        />
      </View>
      <View style={styles.buttonWrapper}>
        <Button
          title="Go Home"
          onPress={() => navigation.navigate('Home', { profile })}
        />
      </View>
      {comment ? <Text style={styles.comment}>Comment: {comment}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    marginBottom: 8,
  },
  buttonWrapper: {
    width: 200,
    marginBottom: 10,
  },
  comment: {
    marginTop: 20,
  },
});

export default ProfileScreen;