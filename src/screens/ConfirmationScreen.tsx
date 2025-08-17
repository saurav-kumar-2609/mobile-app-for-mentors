import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Question } from '../types';
import { useTheme } from '../context/ThemeContext';
import * as SecureStore from 'expo-secure-store';

type Props = NativeStackScreenProps<RootStackParamList, 'Confirmation'>;

export const ConfirmationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { bookingData, session, mentor } = route.params;
  const { isDark } = useTheme();

  useEffect(() => {
    // Save booking data to secure storage
    saveBookingData();
  }, []);

  const saveBookingData = async () => {
    try {
      const existingBookings = await SecureStore.getItemAsync('bookings');
      const bookings = existingBookings ? JSON.parse(existingBookings) : [];
      // Enhanced booking data with mentor information
      const enhancedBookingData = {
        ...bookingData,
        mentor: {
          id: mentor.id,
          name: mentor.name,
          profileImage: mentor.profileImage,
          rating: mentor.rating
        },
        session: {
          id: session.id,
          title: session.title,
          duration: session.duration,
          price: session.price
        }
      };
      bookings.push(enhancedBookingData);
      await SecureStore.setItemAsync('bookings', JSON.stringify(bookings));
    } catch (error) {
      console.log('Error saving booking data:', error);
    }
  };

  const getQuestionById = (questionId: string): Question | undefined => {
    return session.questions.find(q => q.id === questionId);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const ResponseItem: React.FC<{ questionId: string; answer: string | null; file?: any }> = ({ 
    questionId, 
    answer, 
    file 
  }) => {
    const question = getQuestionById(questionId);
    if (!question || !answer) return null;

    return (
      <View style={[styles.responseItem, {
        backgroundColor: isDark ? '#374151' : '#FFFFFF'
      }]}>
        <Text style={[styles.responseLabel, {
          color: isDark ? '#9CA3AF' : '#6B7280'
        }]}>
          {question.label}
        </Text>
        <Text style={[styles.responseAnswer, {
          color: isDark ? '#FFFFFF' : '#111827'
        }]}>
          {answer}
        </Text>
        {file && (
          <View style={[styles.fileAttachment, {
            backgroundColor: isDark ? '#4B5563' : '#F3F4F6'
          }]}>
            <View style={styles.fileRow}>
              <Ionicons
                name="document-attach"
                size={16}
                color={isDark ? '#9CA3AF' : '#6B7280'}
              />
              <Text style={[styles.fileName, {
                color: isDark ? '#9CA3AF' : '#6B7280'
              }]}>
                File attached: {file.name}
              </Text>
            </View>
          </View>
        )}
      </View>
    );
  };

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
        backgroundColor: isDark ? '#111827' : '#FFFFFF',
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
          Booking Confirmation
        </Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Success Animation Section */}
        <LinearGradient
          colors={isDark ? ['#064E3B', '#047857'] : ['#ECFDF5', '#D1FAE5']}
          style={styles.successSection}
        >
          <View style={styles.successIconContainer}>
            <Ionicons
              name="checkmark-circle"
              size={80}
              color={isDark ? '#10B981' : '#059669'}
            />
          </View>
          <Text style={[styles.successTitle, {
            color: isDark ? '#FFFFFF' : '#065F46'
          }]}>
            🎉 Booking Confirmed!
          </Text>
          <Text style={[styles.successMessage, {
            color: isDark ? '#D1FAE5' : '#047857'
          }]}>
            Your session with {mentor.name} has been successfully booked.
            You'll receive a confirmation email shortly.
          </Text>
        </LinearGradient>
        
        {/* Mentor Info Card */}
        <View style={[styles.mentorCard, {
          backgroundColor: isDark ? '#374151' : '#FFFFFF',
          borderColor: isDark ? '#4B5563' : '#E5E7EB',
        }]}>
          <View style={styles.mentorHeader}>
            <Image
              source={{ uri: mentor.profileImage }}
              style={styles.mentorImage}
            />
            <View style={styles.mentorInfo}>
              <Text style={[styles.mentorName, {
                color: isDark ? '#FFFFFF' : '#111827'
              }]}>
                {mentor.name}
              </Text>
              <View style={styles.mentorRating}>
                <Ionicons name="star" size={16} color="#F59E0B" />
                <Text style={[styles.ratingText, {
                  color: isDark ? '#9CA3AF' : '#6B7280'
                }]}>
                  {mentor.rating} • Expert Mentor
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* Session Details */}
        <View style={[styles.detailsCard, {
          backgroundColor: isDark ? '#374151' : '#FFFFFF',
          borderColor: isDark ? '#4B5563' : '#E5E7EB',
        }]}>
          <Text style={[styles.cardTitle, {
            color: isDark ? '#FFFFFF' : '#111827'
          }]}>
            📅 Session Details
          </Text>
          
          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Ionicons name="calendar" size={20} color="#3B82F6" />
            </View>
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, {
                color: isDark ? '#9CA3AF' : '#6B7280'
              }]}>
                Session Type
              </Text>
              <Text style={[styles.detailValue, {
                color: isDark ? '#FFFFFF' : '#111827'
              }]}>
                {session.title}
              </Text>
            </View>
          </View>

          {session.duration && (
            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Ionicons name="time" size={20} color="#10B981" />
              </View>
              <View style={styles.detailContent}>
                <Text style={[styles.detailLabel, {
                  color: isDark ? '#9CA3AF' : '#6B7280'
                }]}>
                  Duration
                </Text>
                <Text style={[styles.detailValue, {
                  color: isDark ? '#FFFFFF' : '#111827'
                }]}>
                  {session.duration}
                </Text>
              </View>
            </View>
          )}

          {session.price && (
            <View style={styles.detailRow}>
              <View style={styles.detailIcon}>
                <Ionicons name="card" size={20} color="#F59E0B" />
              </View>
              <View style={styles.detailContent}>
                <Text style={[styles.detailLabel, {
                  color: isDark ? '#9CA3AF' : '#6B7280'
                }]}>
                  Price
                </Text>
                <Text style={[styles.detailValue, {
                  color: isDark ? '#FFFFFF' : '#111827'
                }]}>
                  {session.price}
                </Text>
              </View>
            </View>
          )}

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}>
              <Ionicons name="checkmark-circle" size={20} color="#8B5CF6" />
            </View>
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, {
                color: isDark ? '#9CA3AF' : '#6B7280'
              }]}>
                Booked On
              </Text>
              <Text style={[styles.detailValue, {
                color: isDark ? '#FFFFFF' : '#111827'
              }]}>
                {formatDate(bookingData.timestamp)}
              </Text>
            </View>
          </View>
        </View>

        {/* Submitted Responses */}
        <View style={styles.responsesSection}>
          <Text style={[styles.cardTitle, {
            color: isDark ? '#FFFFFF' : '#111827'
          }]}>
            📝 Your Responses
          </Text>
          {bookingData.responses.map((response) => (
            <ResponseItem
              key={response.questionId}
              questionId={response.questionId}
              answer={response.answer}
              file={response.file}
            />
          ))}
        </View>

        {/* Next Steps */}
        <LinearGradient
          colors={isDark ? ['#1E3A8A', '#3730A3'] : ['#EBF4FF', '#DBEAFE']}
          style={styles.nextStepsCard}
        >
          <Text style={[styles.cardTitle, {
            color: isDark ? '#DBEAFE' : '#1E40AF'
          }]}>
            🚀 What's Next?
          </Text>
          
          <View style={styles.stepsList}>
            <View style={styles.stepItem}>
              <View style={[styles.stepNumber, {
                backgroundColor: isDark ? '#3B82F6' : '#FFFFFF'
              }]}>
                <Text style={[styles.stepNumberText, {
                  color: isDark ? '#FFFFFF' : '#3B82F6'
                }]}>1</Text>
              </View>
              <Text style={[styles.stepText, {
                color: isDark ? '#DBEAFE' : '#1E40AF'
              }]}>
                You'll receive a confirmation email with session details and meeting link
              </Text>
            </View>
            
            <View style={styles.stepItem}>
              <View style={[styles.stepNumber, {
                backgroundColor: isDark ? '#3B82F6' : '#FFFFFF'
              }]}>
                <Text style={[styles.stepNumberText, {
                  color: isDark ? '#FFFFFF' : '#3B82F6'
                }]}>2</Text>
              </View>
              <Text style={[styles.stepText, {
                color: isDark ? '#DBEAFE' : '#1E40AF'
              }]}>
                The mentor will review your responses before the session
              </Text>
            </View>
            
            <View style={styles.stepItem}>
              <View style={[styles.stepNumber, {
                backgroundColor: isDark ? '#3B82F6' : '#FFFFFF'
              }]}>
                <Text style={[styles.stepNumberText, {
                  color: isDark ? '#FFFFFF' : '#3B82F6'
                }]}>3</Text>
              </View>
              <Text style={[styles.stepText, {
                color: isDark ? '#DBEAFE' : '#1E40AF'
              }]}>
                Join the session at the scheduled time using the provided link
              </Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.actionButtons}>
          <TouchableOpacity
            onPress={() => navigation.popToTop()}
            style={styles.primaryButton}
          >
            <Ionicons name="home" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
            <Text style={styles.primaryButtonText}>
              Back to Mentors
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => navigation.navigate('BookedSessions')}
            style={[styles.secondaryButton, {
              backgroundColor: isDark ? '#374151' : '#F3F4F6',
              borderColor: isDark ? '#4B5563' : '#D1D5DB',
            }]}
          >
            <Ionicons name="calendar" size={20} color={isDark ? '#FFFFFF' : '#111827'} style={{ marginRight: 8 }} />
            <Text style={[styles.secondaryButtonText, {
              color: isDark ? '#FFFFFF' : '#111827'
            }]}>
              View My Sessions
            </Text>
          </TouchableOpacity>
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
    paddingTop: 20,
    borderBottomWidth: 1,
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
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  scrollView: {
    flex: 1,
  },
  successSection: {
    margin: 20,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#10B981',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  successIconContainer: {
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  successMessage: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '500',
  },
  mentorCard: {
    margin: 20,
    marginTop: 0,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  mentorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  mentorImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 16,
    borderWidth: 2,
    borderColor: '#3B82F6',
  },
  mentorInfo: {
    flex: 1,
  },
  mentorName: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  mentorRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  detailsCard: {
    margin: 20,
    marginTop: 0,
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    letterSpacing: 0.5,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
  },
  responsesSection: {
    marginHorizontal: 20,
    marginBottom: 20,
  },
  responseItem: {
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  responseLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  responseAnswer: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '500',
  },
  fileAttachment: {
    marginTop: 8,
    padding: 8,
    borderRadius: 8,
  },
  fileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fileName: {
    marginLeft: 8,
    fontSize: 12,
    fontWeight: '500',
  },
  nextStepsCard: {
    margin: 20,
    borderRadius: 16,
    padding: 24,
    elevation: 6,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  stepsList: {
    marginTop: 16,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    elevation: 2,
  },
  stepNumberText: {
    fontSize: 14,
    fontWeight: '700',
  },
  stepText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
    paddingTop: 4,
  },
  actionButtons: {
    padding: 20,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  secondaryButton: {
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
});
