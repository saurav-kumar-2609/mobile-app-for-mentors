import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  StyleSheet,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Session, Mentor } from '../types';
import { mockMentors } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

export const ProfileScreen: React.FC<Props> = ({ navigation, route }) => {
  const { isDark, toggleTheme } = useTheme();
  const { mentorId } = route.params;
  const mentor = mockMentors.find(m => m.id === mentorId) || mockMentors[0];

  const handleSessionPress = (session: Session) => {
    navigation.navigate('BookingForm', { session, mentor });
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i <= rating ? 'star' : 'star-outline'}
          size={16}
          color={isDark ? '#FBBF24' : '#F59E0B'}
        />
      );
    }
    return stars;
  };

  const SessionCard: React.FC<{ session: Session }> = ({ session }) => (
    <TouchableOpacity
      onPress={() => handleSessionPress(session)}
      style={[styles.sessionCard, {
        backgroundColor: isDark ? '#374151' : '#FFFFFF',
        borderColor: isDark ? '#4B5563' : '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: isDark ? 0.3 : 0.1,
        shadowRadius: 4,
        elevation: 3,
      }]}
    >
      <View style={styles.sessionHeader}>
        <Text style={[styles.sessionTitle, { color: isDark ? '#FFFFFF' : '#111827' }]}>
          {session.title}
        </Text>
        <View style={styles.sessionMeta}>
          {session.duration && (
            <View style={[styles.durationBadge, {
              backgroundColor: isDark ? '#4B5563' : '#F3F4F6'
            }]}>
              <Text style={[styles.durationText, {
                color: isDark ? '#D1D5DB' : '#6B7280'
              }]}>
                {session.duration}
              </Text>
            </View>
          )}
          {session.price && (
            <View style={styles.priceBadge}>
              <Text style={styles.priceText}>
                {session.price}
              </Text>
            </View>
          )}
        </View>
      </View>
      <Text style={[styles.sessionDescription, {
        color: isDark ? '#D1D5DB' : '#6B7280'
      }]}>
        {session.description}
      </Text>
      <View style={styles.sessionFooter}>
        <Text style={[styles.questionCount, {
          color: isDark ? '#9CA3AF' : '#6B7280'
        }]}>
          {session.questions.length} questions
        </Text>
        <View style={styles.bookingAction}>
          <Text style={styles.bookingText}>
            Book Session
          </Text>
          <Ionicons 
            name="arrow-forward" 
            size={16} 
            color="#FFFFFF" 
          />
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.container, {
      backgroundColor: isDark ? '#111827' : '#F9FAFB'
    }]}>
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={isDark ? '#111827' : '#F9FAFB'}
      />
      
      {/* Header */}
      <View style={[styles.header, {
        borderBottomColor: isDark ? '#374151' : '#E5E7EB'
      }]}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={[styles.backButton, {
            backgroundColor: isDark ? '#374151' : '#F3F4F6'
          }]}
        >
          <Ionicons
            name="arrow-back"
            size={20}
            color={isDark ? '#FFFFFF' : '#111827'}
          />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, {
          color: isDark ? '#FFFFFF' : '#111827'
        }]}>
          Mentor Profile
        </Text>
        <TouchableOpacity
          onPress={toggleTheme}
          style={[styles.themeToggle, {
            backgroundColor: isDark ? '#374151' : '#F3F4F6'
          }]}
        >
          <Ionicons
            name={isDark ? 'sunny' : 'moon'}
            size={20}
            color={isDark ? '#FBBF24' : '#6B7280'}
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Profile Header */}
        <View style={[styles.profileSection, {
          backgroundColor: isDark ? '#111827' : '#FFFFFF',
          borderBottomColor: isDark ? '#374151' : '#E5E7EB'
        }]}>
          <View style={styles.profileHeader}>
            <Image
              source={{ uri: mentor.profileImage }}
              style={styles.profileImage}
            />
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, {
                color: isDark ? '#FFFFFF' : '#111827'
              }]}>
                {mentor.name}
              </Text>
              <View style={styles.ratingContainer}>
                <View style={styles.starsContainer}>
                  {renderStars(Math.floor(mentor.rating || 0))}
                </View>
                <Text style={[styles.ratingText, {
                  color: isDark ? '#9CA3AF' : '#6B7280'
                }]}>
                  {mentor.rating} rating
                </Text>
              </View>
              {mentor.expertise && (
                <View style={styles.expertiseContainer}>
                  {mentor.expertise.slice(0, 3).map((skill, index) => (
                    <View
                      key={index}
                      style={[styles.expertiseTag, {
                        backgroundColor: isDark ? '#4B5563' : '#F3F4F6'
                      }]}
                    >
                      <Text style={[styles.expertiseText, {
                        color: isDark ? '#D1D5DB' : '#6B7280'
                      }]}>
                        {skill}
                      </Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </View>
          <Text style={[styles.bio, {
            color: isDark ? '#D1D5DB' : '#6B7280'
          }]}>
            {mentor.bio}
          </Text>
        </View>

        {/* Sessions Section */}
        <View style={styles.sessionsSection}>
          <Text style={[styles.sectionTitle, {
            color: isDark ? '#FFFFFF' : '#111827'
          }]}>
            Available Sessions
          </Text>
          {mentor.sessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: Platform.OS === 'android' ? 50 : 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 12,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  themeToggle: {
    padding: 12,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    padding: 24,
    margin: 16,
    borderRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  profileImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginRight: 20,
    borderWidth: 3,
    borderColor: '#3B82F6',
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  starsContainer: {
    flexDirection: 'row',
    marginRight: 8,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3B82F6',
  },
  expertiseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 8,
  },
  expertiseTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  expertiseText: {
    fontSize: 13,
    fontWeight: '600',
  },
  bio: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'justify',
  },
  sessionsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    marginLeft: 4,
    letterSpacing: 0.5,
  },
  sessionCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#3B82F6',
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  sessionTitle: {
    fontSize: 20,
    fontWeight: '700',
    flex: 1,
    marginRight: 12,
    letterSpacing: 0.3,
  },
  sessionMeta: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  durationBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginBottom: 8,
    elevation: 2,
  },
  durationText: {
    fontSize: 12,
    fontWeight: '600',
  },
  priceBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#10B981',
    borderRadius: 20,
    elevation: 3,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  priceText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  sessionDescription: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 16,
    textAlign: 'justify',
  },
  sessionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  questionCount: {
    fontSize: 14,
    fontWeight: '500',
  },
  bookingAction: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3B82F6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  bookingText: {
    fontSize: 14,
    color: '#FFFFFF',
    fontWeight: '600',
    marginRight: 8,
  },
});
