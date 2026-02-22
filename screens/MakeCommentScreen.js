import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import DUMMY_PROFILE from '../data/dummy_data';

const MakeCommentScreen = ({ navigation, route }) => {
  const [comment, setComment] = useState('');

  const handleSave = () => {
    navigation.navigate('Home', { comment });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter your comment:</Text>
      <TextInput
        style={styles.input}
        value={comment}
        onChangeText={setComment}
        placeholder="Type your comment here"
      />
      <View style={styles.buttonWrapper}>
        <Button title="Save Comment" onPress={handleSave} />
      </View>
      <View style={styles.buttonWrapper}>
        <Button
          title="Go to Jane's profile"
          onPress={() => navigation.navigate('Profile', { profile: DUMMY_PROFILE, comment: '' })}
        />
      </View>
      <View style={styles.buttonWrapper}>
        <Button
          title="Go Home"
          onPress={() => navigation.navigate('Home', { comment: '' })}
        />
      </View>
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
  title: {
    fontSize: 18,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    width: 200,
    margin: 5,
    padding: 5,
  },
  buttonWrapper: {
    width: 200,
    marginBottom: 10,
  },
});

export default MakeCommentScreen;