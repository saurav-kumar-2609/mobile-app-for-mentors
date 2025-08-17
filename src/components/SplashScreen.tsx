import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export const SplashScreen: React.FC = () => {
  const { isDark } = useTheme();

  const LogoComponent = () => (
    <View style={styles.logoContainer}>
      <View style={styles.logoBackground}>
        <Ionicons
          name="school"
          size={40}
          color="#FFFFFF"
        />
      </View>
      <View style={styles.logoAccent}>
        <Ionicons
          name="people"
          size={24}
          color="#3B82F6"
        />
      </View>
    </View>
  );

  return (
    <LinearGradient
      colors={isDark ? ['#111827', '#1F2937', '#374151'] : ['#EBF8FF', '#DBEAFE', '#BFDBFE']}
      style={styles.container}
    >
      <View style={styles.content}>
        <LogoComponent />
        
        <Text style={[styles.title, {
          color: isDark ? '#FFFFFF' : '#1E40AF'
        }]}>
          MentorConnect
        </Text>
        
        <Text style={[styles.subtitle, {
          color: isDark ? '#9CA3AF' : '#6B7280'
        }]}>
          Connect • Learn • Grow
        </Text>
        
        <View style={styles.taglineContainer}>
          <Text style={[styles.tagline, {
            color: isDark ? '#6B7280' : '#9CA3AF'
          }]}>
            Find your perfect mentor and accelerate your career
          </Text>
        </View>
        
        <ActivityIndicator 
          size="large" 
          color="#3B82F6"
          style={styles.loader}
        />
        
        <Text style={[styles.version, {
          color: isDark ? '#4B5563' : '#9CA3AF'
        }]}>
          Version 1.0
        </Text>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  logoContainer: {
    position: 'relative',
    marginBottom: 40,
  },
  logoBackground: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  logoAccent: {
    position: 'absolute',
    bottom: -5,
    right: -5,
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    borderWidth: 3,
    borderColor: '#EBF8FF',
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    marginBottom: 12,
    letterSpacing: 1,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 16,
    textAlign: 'center',
    fontWeight: '600',
    letterSpacing: 2,
  },
  taglineContainer: {
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  tagline: {
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '400',
    lineHeight: 24,
  },
  loader: {
    marginBottom: 20,
  },
  version: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});
