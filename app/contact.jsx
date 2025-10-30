import { Fontisto } from '@expo/vector-icons';
import {
  StyleSheet, SafeAreaView, View, Text, Appearance 
} from 'react-native';
import { Link } from 'expo-router';

import { Colors } from '@/constants/theme';

export default function ContactScreen() {
  const colorScheme = Appearance.getColorScheme();

  const theme = colorScheme === "dark" ? Colors.dark : Colors.light;

  const imgColor = colorScheme === "dark" ? 'papayawhip' : '#333';

  const styles = createStyles(theme, colorScheme);

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.imgContainer}>
        <Fontisto
          name="coffeescript"
          size={250}
          color={imgColor}
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>Coffee Shop</Text>

        <View style={styles.textView}>
          <Text style={styles.text}>
            <Text>71, New Market, Esplanade</Text>{'\n'}
            <Text>Kolkata, West Bengal - 700016 </Text>
          </Text>
        </View>

        <View style={styles.textView}>
          <Text style={styles.text}>
            Phone: {'\n'}
            <Link href="tel:+919876543210" style={styles.link}>
              +91 98765 43210
            </Link>{'\n'}
            or {' '}{'\n'}
            <Link href="sms:+911234567890" style={styles.link}>
              Click Here to Text!
            </Link>
          </Text>
        </View>

        <View style={styles.textView}>
          <Text style={styles.text}>
            Hours: {'\n'}
            <Text>Mon - Fri: 8am - 8pm{'\n'}</Text>
            <Text>Sat - Sun: 9am - 5pm</Text>
          </Text>
        </View>
            
      </View>
    </SafeAreaView>

  );
}

function createStyles(theme, colorScheme) {
  return StyleSheet.create({
    container: {
      backgroundColor: theme.background,
      paddingTop: 0,
      flexGrow: 1,
    },
    imgContainer: {
      backgroundColor: colorScheme === 'dark' ? '#353636' : '#D0D0D0',
      height: 250,
    },
    textContainer: {
      backgroundColor: theme.background,
      padding: 12,
    },
    title: {
      color: theme.text,
      fontSize: 24,
      fontWeight: 'bold',
      lineHeight: 32,
      marginBottom: 10,
    },
    textView: {
      marginBottom: 10,
    },
    text: {
      color: theme.text,
      fontSize: 16,
      lineHeight: 24,
    },
    link: {
      textDecorationLine: 'underline',
    }
  });
}
