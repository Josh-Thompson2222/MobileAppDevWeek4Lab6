import React from 'react';
import { Button, View, StyleSheet, Text } from 'react-native';
import DUMMY_PROFILE from '../data/dummy_data';

const HomeScreen = ({ navigation, route }) => {
  const comment = route?.params?.comment || '';
  const profile = route?.params?.profile || DUMMY_PROFILE;

  return (
    <View style={styles.container}>
      <View style={styles.buttonWrapper}>
        <Button
          title="Go to Jane's profile"
          onPress={() =>
            navigation.navigate('Profile', { profile, comment })
          }
        />
      </View>
      <View style={styles.buttonWrapper}>
        <Button
          title="Make a Comment"
          onPress={() => navigation.navigate('Make Comment', { comment, profile })}
        />
      </View>
      {comment ? <Text style={styles.comment}>Comment: {comment}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  buttonWrapper: {
    width: 200,
    marginBottom: 10,
  },
  comment: {
    marginTop: 20,
  },
});

export default HomeScreen;