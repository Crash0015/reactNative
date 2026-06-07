import { useEffect, useState } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

const LOGO = require('./assets/ecuador-logo.png');

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      SplashScreen.hide();
    }
  }, [loading]);

  if (loading) {
    return (
      <SafeAreaView style={styles.splash}>
        <Image source={LOGO} style={styles.splashLogo} />
        <Text style={styles.splashTitle}>Selección Ecuatoriana de Fútbol</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.home}>
      <ScrollView contentContainerStyle={styles.homeContent} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Selección Ecuatoriana de Fútbol</Text>
        <Image source={LOGO} style={styles.logo} />
        <View style={styles.descriptionBox}>
          <Text style={styles.description}>
            La selección representa al país en competencias internacionales y es uno de los equipos
            más reconocidos de Sudamérica.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: '#0B2B6B',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  splashLogo: {
    width: 180,
    height: 180,
    marginBottom: 24,
    resizeMode: 'contain',
  },
  splashTitle: {
    color: '#FFD54A',
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  home: {
    flex: 1,
    backgroundColor: '#F4F7FB',
  },
  homeContent: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 24,
    gap: 20,
  },
  title: {
    marginTop: 16,
    color: '#0B2B6B',
    fontSize: 28,
    fontWeight: '800',
    textAlign: 'center',
  },
  logo: {
    width: 210,
    height: 210,
    resizeMode: 'contain',
  },
  descriptionBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  description: {
    color: '#1E293B',
    fontSize: 16,
    lineHeight: 24,
  },
});
