import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  TextInput,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Mentor } from '../types';
import { mockMentors } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'MentorList'>;

export const MentorListScreen: React.FC<Props> = ({ navigation }) => {
  const { isDark, toggleTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMentors = mockMentors.filter(mentor =>
    mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mentor.bio.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mentor.expertise?.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Ionicons
          key={i}
          name={i <= rating ? 'star' : 'star-outline'}
          size={14}
          color={isDark ? '#FBBF24' : '#F59E0B'}
        />
      );
    }
    return stars;
  };

  const MentorCard: React.FC<{ mentor: Mentor }> = ({ mentor }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('Profile', { mentorId: mentor.id })}
      style={[styles.mentorCard, {
        backgroundColor: isDark ? '#374151' : '#FFFFFF',
        borderColor: isDark ? '#4B5563' : '#E5E7EB',
      }]}
      activeOpacity={0.7}
    >
      <View style={styles.cardHeader}>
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
          <View style={styles.ratingContainer}>
            <View style={styles.starsContainer}>
              {renderStars(Math.floor(mentor.rating || 0))}
            </View>
            <Text style={[styles.ratingText, {
              color: isDark ? '#9CA3AF' : '#6B7280'
            }]}>
              {mentor.rating}
            </Text>
            <Text style={[styles.sessionCount, {
              color: isDark ? '#9CA3AF' : '#6B7280'
            }]}>
              • {mentor.sessions.length} sessions
            </Text>
          </View>
        </View>
        <View style={styles.priceRange}>
          <Text style={[styles.priceText, {
            color: isDark ? '#10B981' : '#059669'
          }]}>
            From ₹{Math.min(...mentor.sessions.map(s => parseInt(s.price?.replace(/[₹,]/g, '') || '0'))).toLocaleString('en-IN')}
          </Text>
        </View>
      </View>
      
      <Text style={[styles.mentorBio, {
        color: isDark ? '#D1D5DB' : '#6B7280'
      }]} numberOfLines={2}>
        {mentor.bio}
      </Text>
      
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
          {mentor.expertise.length > 3 && (
            <Text style={[styles.moreText, {
              color: isDark ? '#9CA3AF' : '#6B7280'
            }]}>
              +{mentor.expertise.length - 3} more
            </Text>
          )}
        </View>
      )}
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
        backgroundColor: isDark ? '#111827' : '#FFFFFF',
        borderBottomColor: isDark ? '#374151' : '#E5E7EB'
      }]}>
        <View style={styles.headerTop}>
          <View>
            <Text style={[styles.headerTitle, {
              color: isDark ? '#FFFFFF' : '#111827'
            }]}>
              MentorConnect
            </Text>
            <Text style={[styles.headerSubtitle, {
              color: isDark ? '#9CA3AF' : '#6B7280'
            }]}>
              Find your perfect mentor
            </Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => navigation.navigate('BookedSessions')}
              style={[styles.sessionsButton, {
                backgroundColor: isDark ? '#374151' : '#F3F4F6'
              }]}
            >
              <Ionicons
                name="calendar-outline"
                size={20}
                color={isDark ? '#FFFFFF' : '#111827'}
              />
            </TouchableOpacity>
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
        </View>
        
        {/* Search Bar */}
        <View style={[styles.searchContainer, {
          backgroundColor: isDark ? '#374151' : '#FFFFFF',
          borderColor: isDark ? '#4B5563' : '#E5E7EB',
        }]}>
          <Ionicons
            name="search"
            size={20}
            color={isDark ? '#9CA3AF' : '#6B7280'}
            style={styles.searchIcon}
          />
          <TextInput
            style={[styles.searchInput, {
              color: isDark ? '#FFFFFF' : '#111827'
            }]}
            placeholder="Search mentors, skills, or expertise..."
            placeholderTextColor={isDark ? '#9CA3AF' : '#6B7280'}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredMentors}
        renderItem={({ item }) => <MentorCard mentor={item} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, {
              color: isDark ? '#9CA3AF' : '#6B7280'
            }]}>
              No mentors found matching your search
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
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
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    fontWeight: '500',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  sessionsButton: {
    padding: 12,
    borderRadius: 25,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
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
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  mentorCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    borderWidth: 1,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  mentorImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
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
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starsContainer: {
    flexDirection: 'row',
    marginRight: 6,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 4,
  },
  sessionCount: {
    fontSize: 14,
    fontWeight: '500',
  },
  priceRange: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: 16,
    fontWeight: '700',
  },
  mentorBio: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  expertiseContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  expertiseTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 6,
    marginBottom: 6,
  },
  expertiseText: {
    fontSize: 12,
    fontWeight: '600',
  },
  moreText: {
    fontSize: 12,
    fontWeight: '500',
    fontStyle: 'italic',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
  },
});
