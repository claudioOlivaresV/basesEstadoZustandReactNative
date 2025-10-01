import {Pressable, Text, View} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {styles} from '../../../config';
import {useCounterStore} from '../../store/counter-store';
import {useEffect} from 'react';
import React from 'react';
export const SettingsScreen = () => {
  const count = useCounterStore(state => state.count);
  const incrementBy = useCounterStore(state => state.incrementBy);
  const navigation = useNavigation();
  useEffect(() => {
    navigation.setOptions({
      title: `Contador ${count}`,
    });
  }, [count]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Counter valor: {count}</Text>
      <Pressable
        style={styles.primaryButton}
        onPress={() => {
          incrementBy(1);
        }}>
        <Text>+1</Text>
      </Pressable>
      <Pressable
        style={styles.primaryButton}
        onPress={() => {
          incrementBy(-1);
        }}>
        <Text>-1</Text>
      </Pressable>
    </View>
  );
};
