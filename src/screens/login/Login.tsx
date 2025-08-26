import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import WelcomeScreen from "../welcomeScreen/WelcomeScreen";

const Login = (): React.JSX.Element => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const handleSubmitPress = () => {
    if (username === '' || password === '') {
      setMessage('Please provide all values');
    } else {
      if (username === 'codeb@gmail.com' && password === 'Password@1234') {
        setMessage('SUCCESS');
      } else {
        setMessage('INCORRECT CREDENTIAL');
      }
    }
  };

 
  return (
    <View style={styles.view}>
      <TextInput
        placeholder="Enter username"
        autoCapitalize="none"
        id="username"
        keyboardType="email-address"
        onChangeText={setUsername}
        style={styles.inputText}
      />
      <TextInput
        id="password"
        placeholder="Enter Password"
        autoCapitalize="none"
        keyboardType="default"
        onChangeText={setPassword}
        style={[styles.inputText,styles.marginInput]}
      />
      <TouchableOpacity activeOpacity={0.5} onPress={handleSubmitPress}>
        <Text>LOGIN</Text>
      </TouchableOpacity>
      {message === 'SUCCESS' ? (
        <Text>
          <WelcomeScreen />{' '}
        </Text>
      ) : (
        <View>
          <Text style={styles.errorText}>{message}</Text>
        </View>
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  view: {
    flex: 1,
    width: 'auto',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 28,
  },
  marginInput:{
    marginVertical:20,
  },
  inputText:{
    width:'80%',
    borderColor:'grey',
    paddingVertical:14,
    paddingHorizontal:10,
    borderWidth:2,
    borderRadius:10
  },
  textContainer:{color: 'rgb(171, 91, 85)', textDecorationLine: 'underline'},
  errorText:{color:'red', marginTop:20}
});
export default Login;