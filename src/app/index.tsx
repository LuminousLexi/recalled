import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Table from '../components/Table';


export default function Index() {
  const [text, setText] = useState('');
  return (
    <View style={{flex: 1, justifyContent: "center"}}> // This is contianer
      <TextInput
        placeholder="Some random food issue"
        onChangeText={newText => setText(newText)}
        defaultValue = {text}
        style = {{
          height: 40,
          padding: 5,
          marginHorizontal: 8,
          borderWidth: 1,
        }}
      />
      <Text style={{padding: 10, fontSize: 42}}/>
      <Table />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
