# Jolly Joeys Mobile App

Welcome to the **Jolly Joeys** mobile application!  
This app is designed for students, teachers, and admins to manage daily school activities, attendance, reports, notifications, and more.

---

## 🌟 Features

- **Role-based Home Screens** (Student, Teacher, Admin)
- **Attendance Management** (Check-in, status, history)
- **Daily Reports** (Joeys Daily Report, Child Observations)
- **Media Uploads** (Audio "Song of the Day", YouTube video "Story of the Day")
- **Notifications** (Work updates, general alerts)
- **Profile Management** (Edit, view, upload medical details)
- **Feedback & Contact** (Feedback form, contact us)
- **Crew & Sibling Management** (Add/view crew members, sibling details)
- **Secure Authentication** (Login, forgot password, OTP verification, password reset)
- **Settings & Privacy** (Change password, privacy policy)

---

## 📱 Download

**Get the Jolly Joeys app on Google Play:**  
[https://play.google.com/store/apps/details?id=com.suguna.app.joyes&pcampaignid=web_share](https://play.google.com/store/apps/details?id=com.suguna.app.joyes&pcampaignid=web_share)

---

## 🗂️ Project Structure

```
final_joeys/
│
├── app/
│   └── index.js                # Main App entry point, navigation setup
│
├── components/
│   ├── ApiClient.js            # Axios instance, base URL (ngrok HTTPS)
│   ├── ApiService.js           # All API calls (attendance, reports, media, etc.)
│   ├── AppData.js              # In-memory user/session data
│   ├── audioplayer.js          # Audio player component
│   ├── HomeScreen.js           # Main dashboard (role-based)
│   ├── LoginScreen.js          # Login UI & logic
│   ├── ForgotScreen.js         # Forgot password (OTP request)
│   ├── OtpVerificationScreen.js# OTP input & verification
│   ├── ResetPasswordScreen.js  # Password reset UI
│   ├── ProfileScreen.js        # User profile (edit/view)
│   ├── NotificationScreen.js   # Notifications & work updates
│   ├── CheckedInScreen.js      # Attendance for teachers/admins
│   ├── StudentCheckedInScreen.js # Attendance for students
│   ├── JoeysDailyReportScreen.js # Daily report (teacher/admin)
│   ├── StudentJoeysDailyReportScreen.js # Daily report (student)
│   ├── ChildObservationScreen.js # Child observations (teacher/admin)
│   ├── StudentObsScreen.js     # Child observations (student)
│   ├── TeacherWorkUpdatesScreen.js # Work updates (teacher)
│   ├── AdminWorkUpdatesScreen.js   # Work updates (admin)
│   ├── CrewMembersScreen.js    # Crew members management
│   ├── SiblingsScreen.js       # Sibling details
│   ├── FeedbackScreen.js       # Feedback form
│   ├── ContactUsScreen.js      # Contact info
│   ├── MenuScreen.js           # Side menu
│   ├── SettingsScreen.js       # Settings
│   ├── ChangePasswordScreen.js # Change password
│   ├── PasswordRequirement.js  # Password rules
│   ├── MediaScreen.js          # Media gallery
│   ├── WelcomeScreen.js        # Welcome splash
│   └── EntryAnimatedScreen.js  # Entry animation
│
├── assets/                     # Images, icons, logo, etc.
│
└── README.md                   # This file
```

---

## 🚀 Getting Started

### 1. **Clone the Repository**

```bash
git clone https://github.com/yourusername/jolly-joeys-app.git
cd jolly-joeys-app/final_joeys
```

### 2. **Install Dependencies**

```bash
npm install
# or
yarn install
```

### 3. **Configure Backend (ngrok)**

- The app connects to a backend server via **ngrok** for HTTPS support.
- Update the `BASE_URL` in `components/ApiClient.js` if your ngrok URL changes:

```js
const BASE_URL = 'https://your-ngrok-url.ngrok-free.app/';
```

### 4. **Run the App**

```bash
npx expo start
```

- Scan the QR code with Expo Go or run on an emulator.

---

## 🔒 Authentication Flow

- **Login:** Email & password, with persistent login via AsyncStorage.
- **Forgot Password:** Request OTP, verify OTP, reset password.
- **Role-based Navigation:** Student, Teacher, Admin see different screens and actions.

---

## 📡 API & Data Flow

- All API calls are centralized in `ApiService.js`.
- Uses Axios (`ApiClient.js`) with ngrok HTTPS endpoint.
- Handles attendance, reports, notifications, uploads, and more.

---

## 🖼️ Media & File Uploads

- **Audio:** Upload and play "Song of the Day" (admin/teacher only).
- **Video:** Post YouTube links for "Story of the Day".
- **Profile Photo & Medical Details:** Upload and view (PDF supported).

---

## 📝 Customization

- **Colors, icons, and branding** can be changed in the `assets/` folder and style files.
- **Navigation** is handled in `app/index.js` using React Navigation.

---

## 🛠️ Developer Notes

- **React Native** with Expo for rapid development.
- **AsyncStorage** for persistent login/session.
- **Role-based UI**: All screens check user role for access.
- **Error handling** and user feedback via alerts and loading indicators.

---

## 🤝 Contributing

Pull requests are welcome!  
Please open an issue first to discuss any major changes.

---

## 📞 Support

For questions or support, contact:  
**ruban984301@gmail.com** (previous developer)  
or open an issue.

---

**Enjoy using Jolly Joeys!**
