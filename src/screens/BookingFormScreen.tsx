import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  Platform,
  StyleSheet,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, FormResponse, Question } from '../types';
import { useTheme } from '../context/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'BookingForm'>;

export const BookingFormScreen: React.FC<Props> = ({ navigation, route }) => {
  const { session, mentor } = route.params;
  const { isDark } = useTheme();
  const [responses, setResponses] = useState<FormResponse[]>(
    session.questions.map(q => ({ questionId: q.id, answer: null }))
  );
  const [errors, setErrors] = useState<{[key: string]: string}>({});
  const [showDatePicker, setShowDatePicker] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const updateResponse = (questionId: string, answer: string | null, file?: any) => {
    setResponses(prev => 
      prev.map(r => 
        r.questionId === questionId 
          ? { ...r, answer, file }
          : r
      )
    );
    // Clear error when user starts typing
    if (errors[questionId]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[questionId];
        return newErrors;
      });
    }
  };

  const handleFilePicker = async (questionId: string) => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });
      
      if (!result.canceled && result.assets[0]) {
        const file = result.assets[0];
        updateResponse(questionId, file.name, {
          uri: file.uri,
          name: file.name,
          type: file.mimeType || 'application/octet-stream',
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const handleImagePicker = async (questionId: string) => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (!permissionResult.granted) {
      Alert.alert('Permission Required', 'Permission to access camera roll is required!');
      return;
    }

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.All,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        const asset = result.assets[0];
        updateResponse(questionId, `Image: ${asset.fileName || 'image.jpg'}`, {
          uri: asset.uri,
          name: asset.fileName || 'image.jpg',
          type: 'image/jpeg',
        });
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image');
    }
  };

  const showFilePicker = (questionId: string) => {
    Alert.alert(
      'Select File Type',
      'What would you like to upload?',
      [
        { text: 'Document', onPress: () => handleFilePicker(questionId) },
        { text: 'Image', onPress: () => handleImagePicker(questionId) },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};
    
    session.questions.forEach(question => {
      if (question.required) {
        const response = responses.find(r => r.questionId === question.id);
        if (!response?.answer || response.answer.trim() === '') {
          newErrors[question.id] = `${question.label} is required`;
        } else if (question.type === 'text' && question.label.toLowerCase().includes('email')) {
          // Email validation
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(response.answer.trim())) {
            newErrors[question.id] = 'Please enter a valid email address';
          }
        }
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(null);
    if (selectedDate && showDatePicker) {
      const formattedDate = selectedDate.toISOString().split('T')[0];
      updateResponse(showDatePicker, formattedDate);
    }
  };

  const showDatePickerModal = (questionId: string) => {
    const response = responses.find(r => r.questionId === questionId);
    if (response?.answer) {
      setSelectedDate(new Date(response.answer));
    } else {
      setSelectedDate(new Date());
    }
    setShowDatePicker(questionId);
  };

  const handleSubmit = () => {
    if (validateForm()) {
      const bookingData = {
        sessionId: session.id,
        responses,
        timestamp: new Date().toISOString(),
      };
      navigation.navigate('Confirmation', { bookingData, session, mentor });
    }
  };

  const renderQuestion = (question: Question) => {
    const response = responses.find(r => r.questionId === question.id);
    const hasError = errors[question.id];
    const isMultiline = question.label.toLowerCase().includes('goal') || 
                       question.label.toLowerCase().includes('description') ||
                       question.label.toLowerCase().includes('areas');

    switch (question.type) {
      case 'text':
        return (
          <View key={question.id} style={styles.questionContainer}>
            <Text style={[styles.questionLabel, {
              color: isDark ? '#D1D5DB' : '#374151'
            }]}>
              {question.label}
              {question.required && <Text style={styles.requiredStar}> *</Text>}
            </Text>
            <TextInput
              style={[styles.textInput, {
                backgroundColor: isDark ? '#374151' : '#FFFFFF',
                borderColor: hasError ? '#EF4444' : (isDark ? '#6B7280' : '#D1D5DB'),
                color: isDark ? '#FFFFFF' : '#111827',
                height: isMultiline ? 80 : 50,
                textAlignVertical: isMultiline ? 'top' : 'center',
              }]}
              value={response?.answer || ''}
              onChangeText={(text) => updateResponse(question.id, text)}
              placeholder={`Enter ${question.label.toLowerCase()}`}
              placeholderTextColor={isDark ? '#9CA3AF' : '#6B7280'}
              multiline={isMultiline}
              numberOfLines={isMultiline ? 4 : 1}
            />
            {hasError && (
              <Text style={styles.errorText}>{hasError}</Text>
            )}
          </View>
        );

      case 'dropdown':
        return (
          <View key={question.id} style={styles.questionContainer}>
            <Text style={[styles.questionLabel, {
              color: isDark ? '#D1D5DB' : '#374151'
            }]}>
              {question.label}
              {question.required && <Text style={styles.requiredStar}> *</Text>}
            </Text>
            <View style={[styles.pickerContainer, {
              backgroundColor: isDark ? '#374151' : '#FFFFFF',
              borderColor: hasError ? '#EF4444' : (isDark ? '#6B7280' : '#D1D5DB'),
            }]}>
              <Picker
                selectedValue={response?.answer || ''}
                onValueChange={(value) => updateResponse(question.id, value)}
                style={[styles.picker, {
                  color: isDark ? '#FFFFFF' : '#111827',
                }]}
                dropdownIconColor={isDark ? '#FFFFFF' : '#111827'}
                mode="dropdown"
                itemStyle={{
                  fontSize: 16,
                  height: Platform.OS === 'ios' ? 120 : 50,
                  color: isDark ? '#FFFFFF' : '#111827',
                }}
              >
                <Picker.Item 
                  label={`Select ${question.label.toLowerCase()}`} 
                  value="" 
                  style={{
                    fontSize: 16,
                    color: isDark ? '#9CA3AF' : '#6B7280',
                  }}
                />
                {question.options?.map((option, index) => (
                  <Picker.Item 
                    key={index} 
                    label={option} 
                    value={option}
                    style={{
                      fontSize: 16,
                      color: isDark ? '#FFFFFF' : '#111827',
                    }}
                  />
                ))}
              </Picker>
            </View>
            {hasError && (
              <Text style={styles.errorText}>{hasError}</Text>
            )}
          </View>
        );

      case 'date':
        return (
          <View key={question.id} style={styles.questionContainer}>
            <Text style={[styles.questionLabel, {
              color: isDark ? '#D1D5DB' : '#374151'
            }]}>
              {question.label}
              {question.required && <Text style={styles.requiredStar}> *</Text>}
            </Text>
            <TouchableOpacity
              onPress={() => showDatePickerModal(question.id)}
              style={[styles.datePickerButton, {
                backgroundColor: isDark ? '#374151' : '#FFFFFF',
                borderColor: hasError ? '#EF4444' : (isDark ? '#6B7280' : '#D1D5DB'),
              }]}
            >
              <Text style={[styles.datePickerText, {
                color: response?.answer ? (isDark ? '#FFFFFF' : '#111827') : (isDark ? '#9CA3AF' : '#6B7280')
              }]}>
                {response?.answer || 'Select date'}
              </Text>
              <Ionicons
                name="calendar-outline"
                size={20}
                color={isDark ? '#9CA3AF' : '#6B7280'}
              />
            </TouchableOpacity>
            {hasError && (
              <Text style={styles.errorText}>{hasError}</Text>
            )}
          </View>
        );

      case 'file':
        return (
          <View key={question.id} style={styles.questionContainer}>
            <Text style={[styles.questionLabel, {
              color: isDark ? '#D1D5DB' : '#374151'
            }]}>
              {question.label}
              {question.required && <Text style={styles.requiredStar}> *</Text>}
            </Text>
            <TouchableOpacity
              onPress={() => showFilePicker(question.id)}
              style={[styles.fileUploadContainer, {
                backgroundColor: isDark ? '#374151' : '#F9FAFB',
                borderColor: hasError ? '#EF4444' : (isDark ? '#6B7280' : '#D1D5DB'),
              }]}
            >
              <View style={styles.fileUploadContent}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={28}
                  color={isDark ? '#9CA3AF' : '#6B7280'}
                  style={styles.uploadIcon}
                />
                <Text style={[styles.uploadText, {
                  color: isDark ? '#D1D5DB' : '#6B7280'
                }]}>
                  {response?.answer || 'Tap to upload file'}
                </Text>
              </View>
            </TouchableOpacity>
            {hasError && (
              <Text style={styles.errorText}>{hasError}</Text>
            )}
          </View>
        );

      default:
        return null;
    }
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
            size={22}
            color={isDark ? '#FFFFFF' : '#111827'}
          />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, {
          color: isDark ? '#FFFFFF' : '#111827'
        }]}>
          {session.title}
        </Text>
      </View>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.formContainer}>
          <Text style={[styles.description, {
            color: isDark ? '#D1D5DB' : '#6B7280'
          }]}>
            {session.description}
          </Text>

          {session.questions.map(question => renderQuestion(question))}

          <TouchableOpacity
            onPress={handleSubmit}
            style={styles.submitButton}
          >
            <Text style={styles.submitButtonText}>
              Confirm Booking
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      
      {/* Date Picker Modal */}
      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={handleDateChange}
          minimumDate={new Date()}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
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
    marginRight: 16,
    elevation: 2,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  scrollContainer: {
    flex: 1,
  },
  formContainer: {
    padding: 20,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 24,
    textAlign: 'justify',
    fontWeight: '400',
  },
  questionContainer: {
    marginBottom: 20,
  },
  questionLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 0.2,
  },
  requiredStar: {
    color: '#EF4444',
    fontSize: 16,
  },
  textInput: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  pickerContainer: {
    borderWidth: 1.5,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    minHeight: Platform.OS === 'android' ? 60 : 50,
  },
  picker: {
    height: Platform.OS === 'android' ? 60 : 50,
    width: '100%',
  },
  datePickerButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 15,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  datePickerText: {
    fontSize: 16,
    fontWeight: '500',
  },
  fileUploadContainer: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80,
  },
  fileUploadContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadIcon: {
    marginBottom: 8,
  },
  uploadText: {
    fontSize: 16,
    fontWeight: '500',
    textAlign: 'center',
  },
  errorText: {
    color: '#EF4444',
    fontSize: 14,
    marginTop: 6,
    fontWeight: '500',
  },
  submitButton: {
    backgroundColor: '#3B82F6',
    borderRadius: 12,
    paddingVertical: 16,
    marginTop: 24,
    marginBottom: 20,
    elevation: 6,
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  submitButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
});
