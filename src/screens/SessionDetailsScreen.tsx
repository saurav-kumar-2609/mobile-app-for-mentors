import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { useTheme } from '../context/ThemeContext';
import * as SecureStore from 'expo-secure-store';

type Props = NativeStackScreenProps<RootStackParamList, 'SessionDetails'>;

type Session = {
  id?: string | number;
  sessionId?: string | number;
  mentorImage?: string;
  mentorName?: string;
  sessionTitle?: string;
  duration?: string;
  sessionDate?: string;
  price?: string;
  bookingDate?: string;
  status?: 'confirmed' | 'completed' | 'cancelled' | string;
  [key: string]: any;
};

export const SessionDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { sessionId, sessionData } = route.params as { sessionId: string | number; sessionData: Session };
  const { isDark } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [currentSessionData, setCurrentSessionData] = useState<Session>(sessionData || {});

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'confirmed':
        return '#10B981';
      case 'completed':
        return '#6B7280';
      case 'cancelled':
        return '#EF4444';
      default:
        return '#6B7280';
    }
  };

  const getStatusIcon = (status?: string) => {
    switch (status) {
      case 'confirmed':
        return 'checkmark-circle';
      case 'completed':
        return 'checkmark-done-circle';
      case 'cancelled':
        return 'close-circle';
      default:
        return 'time';
    }
  };

  const findBookingIndex = (bookings: any[], idToMatch: string | number) => {
    if (!Array.isArray(bookings)) return -1;
    const idStr = String(idToMatch ?? '');
    return bookings.findIndex((b: any, idx: number) => {
      if (!b) return false;
      // try common id shapes
      if (b.id !== undefined && String(b.id) === idStr) return true;
      if (b.sessionId !== undefined && String(b.sessionId) === idStr) return true;
      // some lists used numeric index naming like session-0 etc.
      if (`session-${idx}` === idStr || String(idx) === idStr) return true;
      return false;
    });
  };

  const handleCancelSession = () => {
    const status = currentSessionData.status;
    if (status === 'cancelled') {
      Alert.alert('Session Already Cancelled', 'This session has already been cancelled.');
      return;
    }
    if (status === 'completed') {
      Alert.alert('Cannot Cancel', 'Cannot cancel a completed session.');
      return;
    }

    Alert.alert(
      'Cancel Session',
      'Are you sure you want to cancel this session? This action cannot be undone.',
      [
        { text: 'Keep Session', style: 'cancel' },
        {
          text: 'Cancel Session',
          style: 'destructive',
          onPress: async () => {
            setIsLoading(true);
            try {
              const bookingsData = await SecureStore.getItemAsync('bookings');
              if (!bookingsData) {
                Alert.alert('Error', 'No bookings found.');
                setIsLoading(false);
                return;
              }

              const bookings = JSON.parse(bookingsData);
              const idx = findBookingIndex(bookings, sessionId);

              if (idx >= 0 && bookings[idx]) {
                bookings[idx] = { ...bookings[idx], status: 'cancelled', cancelledDate: new Date().toISOString() };
                await SecureStore.setItemAsync('bookings', JSON.stringify(bookings));

                setCurrentSessionData(prev => ({ ...prev, status: 'cancelled', cancelledDate: new Date().toISOString() }));

                Alert.alert(
                  'Session Cancelled',
                  'Your session has been successfully cancelled. You will receive a confirmation email shortly.',
                  [{ text: 'OK', onPress: () => navigation.goBack() }]
                );
              } else {
                Alert.alert('Error', 'Could not find session to cancel.');
              }
            } catch (error) {
              console.error('Error cancelling session:', error);
              Alert.alert('Error', 'Failed to cancel session. Please try again.');
            } finally {
              setIsLoading(false);
            }
          },
        },
      ]
    );
  };

  const handleEditBooking = () => {
    const status = currentSessionData.status;
    if (status === 'completed') {
      Alert.alert('Cannot Edit', 'Cannot edit a completed session.');
      return;
    }
    if (status === 'cancelled') {
      Alert.alert('Cannot Edit', 'Cannot edit a cancelled session.');
      return;
    }

    // Placeholder: navigate to edit screen or show form
    Alert.alert(
      'Edit Booking',
      'Edit functionality will be available soon.',
      [{ text: 'OK' }]
    );
  };

  const canModifySession = currentSessionData.status === 'confirmed';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#111827' : '#F9FAFB' }]}>
      <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} backgroundColor={isDark ? '#111827' : '#F9FAFB'} />

      <View style={[styles.header, { backgroundColor: isDark ? '#111827' : '#FFFFFF', borderBottomColor: isDark ? '#374151' : '#E5E7EB' }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={[styles.backButton, { backgroundColor: isDark ? '#374151' : '#F3F4F6' }]}>
          <Ionicons name="arrow-back" size={20} color={isDark ? '#FFFFFF' : '#111827'} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: isDark ? '#FFFFFF' : '#111827' }]}>Session Details</Text>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={
            currentSessionData.status === 'confirmed'
              ? (isDark ? ['#064E3B', '#047857'] : ['#ECFDF5', '#D1FAE5'])
              : currentSessionData.status === 'completed'
              ? (isDark ? ['#374151', '#4B5563'] : ['#F9FAFB', '#F3F4F6'])
              : (isDark ? ['#7F1D1D', '#991B1B'] : ['#FEF2F2', '#FECACA'])
          }
          style={styles.statusSection}
        >
          <View style={styles.statusIconContainer}>
            <Ionicons name={getStatusIcon(currentSessionData.status)} size={60} color={getStatusColor(currentSessionData.status)} />
          </View>
          <Text style={[styles.statusTitle, { color: isDark ? '#FFFFFF' : (currentSessionData.status === 'cancelled' ? '#991B1B' : '#065F46') }]}>
            Session {String(currentSessionData.status ?? '').charAt(0).toUpperCase() + String(currentSessionData.status ?? '').slice(1)}
          </Text>
          <Text style={[styles.statusMessage, { color: isDark ? '#D1D5DB' : '#6B7280' }]}>
            {currentSessionData.status === 'confirmed' && 'Your session is confirmed and ready'}
            {currentSessionData.status === 'completed' && 'This session has been completed'}
            {currentSessionData.status === 'cancelled' && 'This session has been cancelled'}
          </Text>
        </LinearGradient>

        <View style={[styles.mentorCard, { backgroundColor: isDark ? '#374151' : '#FFFFFF', borderColor: isDark ? '#4B5563' : '#E5E7EB' }]}>
          <Text style={[styles.cardTitle, { color: isDark ? '#FFFFFF' : '#111827' }]}>👨‍🏫 Your Mentor</Text>
          <View style={styles.mentorHeader}>
            <Image source={{ uri: currentSessionData.mentorImage || 'https://via.placeholder.com/150' }} style={styles.mentorImage} />
            <View style={styles.mentorInfo}>
              <Text style={[styles.mentorName, { color: isDark ? '#FFFFFF' : '#111827' }]}>{currentSessionData.mentorName ?? 'Mentor'}</Text>
              <View style={styles.mentorRating}>
                <Ionicons name="star" size={16} color="#F59E0B" />
                <Text style={[styles.ratingText, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>4.8 • Expert Mentor</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={[styles.detailsCard, { backgroundColor: isDark ? '#374151' : '#FFFFFF', borderColor: isDark ? '#4B5563' : '#E5E7EB' }]}>
          <Text style={[styles.cardTitle, { color: isDark ? '#FFFFFF' : '#111827' }]}>📅 Session Information</Text>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}><Ionicons name="calendar" size={20} color="#3B82F6" /></View>
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>Session Type</Text>
              <Text style={[styles.detailValue, { color: isDark ? '#FFFFFF' : '#111827' }]}>{currentSessionData.sessionTitle ?? '-'}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}><Ionicons name="time" size={20} color="#10B981" /></View>
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>Duration</Text>
              <Text style={[styles.detailValue, { color: isDark ? '#FFFFFF' : '#111827' }]}>{currentSessionData.duration ?? '-'}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}><Ionicons name="calendar-outline" size={20} color="#8B5CF6" /></View>
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>Scheduled Date</Text>
              <Text style={[styles.detailValue, { color: isDark ? '#FFFFFF' : '#111827' }]}>{currentSessionData.sessionDate ?? '-'}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}><Ionicons name="card" size={20} color="#F59E0B" /></View>
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>Amount Paid</Text>
              <Text style={[styles.detailValue, { color: isDark ? '#FFFFFF' : '#111827' }]}>{currentSessionData.price ?? '-'}</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <View style={styles.detailIcon}><Ionicons name="bookmark" size={20} color="#EC4899" /></View>
            <View style={styles.detailContent}>
              <Text style={[styles.detailLabel, { color: isDark ? '#9CA3AF' : '#6B7280' }]}>Booked On</Text>
              <Text style={[styles.detailValue, { color: isDark ? '#FFFFFF' : '#111827' }]}>{currentSessionData.bookingDate ?? '-'}</Text>
            </View>
          </View>
        </View>

        {currentSessionData.status === 'confirmed' && (
          <View style={[styles.contactCard, { backgroundColor: isDark ? '#1E3A8A' : '#EBF4FF', borderColor: isDark ? '#3730A3' : '#DBEAFE' }]}>
            <Text style={[styles.cardTitle, { color: isDark ? '#DBEAFE' : '#1E40AF' }]}>📞 Meeting Details</Text>
            <Text style={[styles.contactText, { color: isDark ? '#DBEAFE' : '#1E40AF' }]}>
              You will receive meeting details (Zoom/Google Meet link) via email 24 hours before your session.
            </Text>
            <View style={styles.contactActions}>
              <Ionicons name="mail" size={16} color={isDark ? '#DBEAFE' : '#1E40AF'} />
              <Text style={[styles.contactActionText, { color: isDark ? '#DBEAFE' : '#1E40AF' }]}>Check your email for updates</Text>
            </View>
          </View>
        )}

        <View style={styles.actionButtons}>
          {canModifySession && (
            <>
              <TouchableOpacity
                onPress={handleEditBooking}
                style={[styles.editButton, { backgroundColor: isDark ? '#374151' : '#FFFFFF', borderColor: isDark ? '#4B5563' : '#D1D5DB' }]}
              >
                <Ionicons name="create-outline" size={20} color="#3B82F6" style={{ marginRight: 8 }} />
                <Text style={styles.editButtonText}>Edit Booking Details</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleCancelSession} style={styles.cancelButton} disabled={isLoading}>
                <Ionicons name="close-circle-outline" size={20} color="#FFFFFF" style={{ marginRight: 8 }} />
                <Text style={styles.cancelButtonText}>{isLoading ? 'Cancelling...' : 'Cancel Session'}</Text>
              </TouchableOpacity>
            </>
          )}

          <TouchableOpacity
            onPress={() => navigation.navigate('MentorList')}
            style={[styles.browseButton, { backgroundColor: isDark ? '#374151' : '#F3F4F6', borderColor: isDark ? '#4B5563' : '#D1D5DB' }]}
          >
            <Ionicons name="search" size={20} color={isDark ? '#FFFFFF' : '#111827'} style={{ marginRight: 8 }} />
            <Text style={[styles.browseButtonText, { color: isDark ? '#FFFFFF' : '#111827' }]}>Browse More Mentors</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingTop: Platform.OS === 'android' ? 50 : 20,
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
  headerTitle: { fontSize: 20, fontWeight: '700', letterSpacing: 0.5 },
  scrollView: { flex: 1 },
  statusSection: {
    margin: 20,
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
  },
  statusIconContainer: { marginBottom: 16 },
  statusTitle: { fontSize: 24, fontWeight: '800', textAlign: 'center', marginBottom: 8, letterSpacing: 0.5 },
  statusMessage: { fontSize: 16, textAlign: 'center', fontWeight: '500' },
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
  cardTitle: { fontSize: 18, fontWeight: '700', marginBottom: 16, letterSpacing: 0.5 },
  mentorHeader: { flexDirection: 'row', alignItems: 'center' },
  mentorImage: { width: 60, height: 60, borderRadius: 30, marginRight: 16, borderWidth: 2, borderColor: '#3B82F6' },
  mentorInfo: { flex: 1 },
  mentorName: { fontSize: 20, fontWeight: '700', marginBottom: 4, letterSpacing: 0.3 },
  mentorRating: { flexDirection: 'row', alignItems: 'center' },
  ratingText: { fontSize: 14, fontWeight: '600', marginLeft: 4 },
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
  detailRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 16 },
  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  detailContent: { flex: 1 },
  detailLabel: { fontSize: 14, fontWeight: '600', marginBottom: 4 },
  detailValue: { fontSize: 16, fontWeight: '500', lineHeight: 22 },
  contactCard: {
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
  contactText: { fontSize: 15, lineHeight: 22, marginBottom: 12, fontWeight: '500' },
  contactActions: { flexDirection: 'row', alignItems: 'center' },
  contactActionText: { fontSize: 14, fontWeight: '600', marginLeft: 6 },
  actionButtons: { padding: 20 },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 12,
  },
  editButtonText: { fontSize: 16, fontWeight: '600', color: '#3B82F6', letterSpacing: 0.3 },
  cancelButton: {
    backgroundColor: '#EF4444',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    elevation: 4,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    marginBottom: 12,
  },
  cancelButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', letterSpacing: 0.5 },
  browseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderWidth: 1,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  browseButtonText: { fontSize: 16, fontWeight: '600', letterSpacing: 0.3 },
});
