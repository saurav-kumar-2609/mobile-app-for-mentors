# MentorConnect - React Native Mentoring Platform

A comprehensive React Native mobile application built with Expo that provides a complete mentoring platform experience. Users can browse mentors, book sessions through dynamically generated forms, and manage their bookings with full session lifecycle support.

## 🚀 Features

### Core Features (Assignment Requirements + Extensions)

#### 1. **Mentor Discovery Screen**
- Browse through multiple mentors with their profiles
- Search functionality to find mentors by name, bio, or expertise
- Display mentor ratings, expertise tags, and session pricing
- Professional card-based layout with mentor images
- Navigate to individual mentor profiles

#### 2. **Individual Mentor Profile Screen**
- Detailed mentor profile with name, image, and comprehensive bio
- Display mentor's expertise areas and star ratings
- List of available mentoring sessions with pricing
- Professional UI with NativeWind styling
- Book session button for each service offered

#### 3. **Dynamic Booking Flow**
- Tap on any session to navigate to a dynamically generated form
- Forms are generated from schema-based question definitions
- Each session type has its unique set of questions
- Supports multiple question types: text, dropdown, date, and file upload
- Real-time form validation with comprehensive error handling

#### 4. **Comprehensive Session Types Available**
- **Career Consultation** (₹2,999 - 60 min) - Career guidance and professional development
- **Tech Interview Prep** (₹4,500 - 90 min) - Technical interview preparation
- **Portfolio Review** (₹2,199 - 45 min) - Portfolio and GitHub project feedback  
- **Code Review Session** (₹3,499 - 75 min) - One-on-one code review and best practices
- **ML Career Guidance** (₹5,999 - 75 min) - Machine learning career transitions
- **System Design Deep Dive** (₹7,999 - 120 min) - Advanced system design concepts
- **Product Strategy Session** (₹4,199 - 60 min) - Product management fundamentals
- **DevOps Mastery** (₹4,999 - 90 min) - DevOps and cloud infrastructure guidance

#### 5. **Advanced Form Generation**
- Schema-driven form rendering with multiple input types:
  - **Text Input**: Single and multi-line text fields
  - **Dropdown**: Selection from predefined options  
  - **Date Input**: Date picker for scheduling
  - **File Upload**: Document and image picker integration
- Real-time form validation with error messages
- Required field validation with clear feedback
- File handling with proper permissions

#### 6. **Booking Confirmation & Management**
- Comprehensive booking confirmation page
- Summary of submitted responses
- Session details and next steps
- Data persistence to secure local storage
- Professional confirmation with mentor information

#### 7. **Session Management Dashboard**
- **My Booked Sessions** - View all your bookings in one place
- Session status tracking (Confirmed, Completed, Cancelled)
- Detailed session information with mentor profiles
- Real-time status updates with color-coded badges
- Quick access to session details and actions

#### 8. **Session Lifecycle Management** 
- **View Session Details** - Comprehensive session information page
- **Cancel Sessions** - Cancel confirmed sessions with confirmation dialogs
- **Session Status Updates** - Real-time status changes with visual feedback
- **Meeting Information** - Contact details and next steps for confirmed sessions
- **Action Buttons** - Context-aware actions based on session status

#### 9. **Enhanced Mentor Experience**
- **Multiple Mentors** - Browse 4 different mentors with unique profiles:
  - **Priya Sharma** - Senior Software Engineer at Google (React, Node.js, System Design)
  - **Arjun Patel** - Tech Lead at Microsoft (Python, ML, AI, TensorFlow)
  - **Kavya Reddy** - Product Manager at Swiggy (Product Strategy, UX Design, Growth)
  - **Rohit Kumar** - Senior DevOps Engineer at Razorpay (AWS, Kubernetes, CI/CD)
- **Accurate Mentor Images** - Each session shows the correct mentor's profile picture
- **Mentor-Specific Sessions** - Each mentor offers different specialized sessions
- **Dynamic Pricing** - Sessions priced based on complexity and duration

### Bonus Features Implemented

#### 🌙 **Dark/Light Mode Support**
- System-aware theme switching
- Manual theme toggle in header
- Persistent theme preference using SecureStore
- Consistent theming across all screens

#### 📱 **Splash Screen**
- Custom loading screen with app branding
- Smooth transition to main app
- Theme-aware splash screen design

#### 💾 **Data Persistence**
- Booking data saved to device using Expo SecureStore
- Theme preferences persisted across app sessions
- Secure storage for sensitive user information

## 🛠 Technical Implementation

### **Architecture & Design Patterns**

#### **Schema-Driven Form Generation**
```typescript
// Question schema definition
type Question = {
  id: string;
  label: string;
  type: 'text' | 'dropdown' | 'date' | 'file';
  options?: string[];
  required?: boolean;
};
```

The app uses a schema-driven approach where each session contains an array of questions. The form component dynamically renders appropriate input types based on the question schema, making it easy to add new question types or modify existing ones without changing the UI code.

#### **Component-Based Architecture**
- **Screens**: ProfileScreen, BookingFormScreen, ConfirmationScreen
- **Context**: ThemeContext for global state management
- **Components**: Reusable SplashScreen component
- **Types**: Comprehensive TypeScript definitions
- **Data**: Centralized mock data with realistic mentor information

#### **Navigation Structure**
- React Navigation v6 with TypeScript support
- Stack Navigator for smooth screen transitions
- Type-safe navigation with parameter passing
- Custom header handling with theme support

### **Form Validation System**
- Real-time validation with immediate feedback
- Required field validation
- Clear error states with descriptive messages
- Form submission only when all validations pass

### **File Handling**
- **Document Picker**: Support for various file types
- **Image Picker**: Camera roll and camera integration
- **Permission Handling**: Proper runtime permissions
- **File Storage**: Secure local file references

### **Theme System**
- Context-based theme management
- System color scheme detection
- Persistent user preferences
- Consistent color palette across components

## 📦 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: React Navigation v6
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **Storage**: Expo SecureStore
- **File Handling**: Expo DocumentPicker & ImagePicker
- **Icons**: Expo Vector Icons (Ionicons)
- **State Management**: React Context API

## 🔧 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI (`npm install -g @expo/cli`)
- For physical device testing: Expo Go app

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mobile-app-for-mentors
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```
   or
   ```bash
   expo start
   ```

4. **Run on device/simulator**
   - **iOS Simulator**: Press `i` in the terminal
   - **Android Emulator**: Press `a` in the terminal
   - **Physical Device**: Scan the QR code with Expo Go app

### Development Scripts

```bash
# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on Web
npm run web

# Clear cache and start
expo start --clear
```

## 📱 App Navigation Flow

```
Splash Screen (2s)
       ↓
Mentor List Screen (Browse Mentors)
       ↓ (tap mentor)
Mentor Profile Screen
       ↓ (book session)
Booking Form Screen (Dynamic Schema-Based)
       ↓ (submit form)
Confirmation Screen
       ↓ (view my sessions)
Booked Sessions Screen
       ↓ (view details)
Session Details Screen
       ↓ (cancel/edit)
Session Management
```

### **Complete User Journey**
1. **App Launch** → Splash screen with branding
2. **Mentor Discovery** → Browse mentors with search functionality
3. **Mentor Profile** → View detailed mentor information and available sessions
4. **Dynamic Booking** → Fill schema-generated forms for different session types
5. **Confirmation** → View booking summary and next steps
6. **Session Management** → Track, view, and manage all booked sessions
7. **Session Details** → Access detailed session information and actions
8. **Status Updates** → Real-time session status changes and cancellation

## 🎨 Design Principles

### **Professional UI/UX**
- Clean, modern interface with proper spacing
- Consistent typography and color scheme
- Subtle shadows and elevation for depth
- Responsive design that works on various screen sizes

### **Accessibility**
- Proper contrast ratios for text readability
- Touch targets meet minimum size requirements
- Semantic component structure
- Support for system accessibility settings

### **Performance**
- Optimized image loading and caching
- Efficient re-renders with proper state management
- Smooth animations and transitions
- Minimal bundle size with efficient imports

## 📂 Project Structure

```
mobile-app-for-mentors/
├── src/
│   ├── components/
│   │   └── SplashScreen.tsx           # Custom splash screen component
│   ├── context/
│   │   └── ThemeContext.tsx           # Global theme management
│   ├── data/
│   │   └── mockData.ts                # Mentor profiles and session data
│   ├── screens/
│   │   ├── MentorListScreen.tsx       # Browse mentors with search
│   │   ├── ProfileScreen.tsx          # Individual mentor profile
│   │   ├── BookingFormScreen.tsx      # Dynamic form generation
│   │   ├── ConfirmationScreen.tsx     # Booking confirmation
│   │   ├── BookedSessionsScreen.tsx   # Session management dashboard
│   │   └── SessionDetailsScreen.tsx   # Session details and actions
│   └── types/
│       └── index.ts                   # TypeScript definitions
├── assets/
│   ├── icon.png                       # App icon
│   ├── splash-icon.png               # Splash screen image
│   └── adaptive-icon.png             # Android adaptive icon
├── App.tsx                            # Main app component and navigation
├── global.css                         # NativeWind styles
├── tailwind.config.js                 # Tailwind CSS configuration
├── babel.config.js                    # Babel configuration
├── metro.config.js                    # Metro bundler configuration
└── package.json                       # Dependencies and scripts
```

## 🔍 Key Components Explained

### **ProfileScreen**
- Displays mentor information with professional layout
- Theme toggle in header
- Session cards with pricing and duration
- Star rating system
- Responsive expertise tags

### **BookingFormScreen**
- Dynamic form rendering based on session schema
- Multiple input types with proper validation
- File upload with permission handling
- Real-time error feedback
- Smooth keyboard handling

### **ConfirmationScreen**
- Booking success confirmation
- Complete response summary
- Session details recap
- Next steps information
- Data persistence to secure storage

### **ThemeContext**
- Global theme state management
- System color scheme detection
- Persistent preferences
- Smooth theme transitions

## 🚨 Error Handling

- **Form Validation**: Comprehensive client-side validation
- **File Upload**: Permission and error handling
- **Network**: Graceful handling of storage operations
- **Navigation**: Type-safe route parameters

## 🎯 Future Enhancements

- Calendar integration for session scheduling
- Push notifications for booking confirmations
- Payment integration
- Real-time chat with mentors
- Review and rating system
- Multi-language support

## 🏆 Assignment Evaluation Criteria Addressed

| Criteria | Implementation | Weight |
|----------|---------------|--------|
| **Dynamic form rendering from schema** | ✅ Complete schema-driven form system | 30% |
| **UI/UX and NativeWind usage** | ✅ Professional design with comprehensive NativeWind styling | 25% |
| **Code structure, reusability, and clarity** | ✅ Clean TypeScript code with reusable components | 20% |
| **Navigation and flow handling** | ✅ Smooth navigation with React Navigation v6 | 15% |
| **Explanation and thought process** | ✅ Comprehensive README with detailed explanations | 10% |

## 👨‍💻 Development Approach

### **Schema-First Design**
I started by designing the data schema for questions and sessions, ensuring flexibility for different question types while maintaining type safety with TypeScript.

### **Component-Driven Development**
Built reusable components that can handle different data shapes, making the codebase maintainable and scalable.

### **User Experience Focus**
Prioritized smooth interactions, clear feedback, and intuitive navigation to create a professional mentoring platform experience.

### **Performance Optimization**
Implemented efficient state management, optimized re-renders, and used proper React patterns for optimal performance.

---

**Built with ❤️ for React Native Intern Assessment**

*This project demonstrates modern React Native development practices with a focus on scalability, maintainability, and user experience.*
