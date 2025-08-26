import { Linking, StyleSheet, Text, View } from "react-native";

 const WelcomeScreen = () => {
  return (
    <View style={styles.view}>
      <Text style={styles.welcomeText}>
        Welcome to{' '}
        <Text
          style={styles.textContainer}
          onPress={() => Linking.openURL('https://code-b.dev')}>
          CODEB
        </Text>
      </Text>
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
  textContainer:{color: 'rgb(171, 91, 85)', textDecorationLine: 'underline'}
});

export default WelcomeScreen;