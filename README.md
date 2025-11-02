# React Native Todo App with Convex

A modern, full-featured todo application built with React Native (Expo) and Convex backend. Features a beautiful UI with gradient themes, real-time data synchronization, and comprehensive todo management capabilities.

## ✨ Features

- ✅ **Todo Management**: Add, edit, delete, and toggle todos
- 🎨 **Beautiful UI**: Gradient-based design with theme support
- 📊 **Progress Tracking**: View completion statistics
- ⚙️ **Settings**: Customize preferences and app behavior
- 🔄 **Real-time Sync**: Powered by Convex for instant updates
- 💾 **Persistent Storage**: Cloud-based database

## 🛠️ Tech Stack

- **Frontend**: React Native (Expo) with TypeScript
- **Backend**: Convex (real-time database)
- **Routing**: Expo Router (file-based)
- **UI**: React Native components with Expo Linear Gradient
- **Storage**: AsyncStorage for local data persistence
- **State Management**: Convex React hooks

## 📦 Installation

### Option 1: Using Existing Project

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd reacte-native-convex
   ```

2. Install dependencies
   ```bash
   npm install
   ```

3. Set up Convex
   ```bash
   npx convex dev
   ```
   Follow the prompts to create a Convex account and configure your deployment.

4. Start the development server
   ```bash
   npm start
   ```

### Option 2: Setup from Scratch

1. Create and initialize Expo project
   ```bash
   mkdir reacte-native-convex
   cd reacte-native-convex
   npx create-expo-app@latest .
   npm run reset-project
   # Press 'y' when prompted
   ```

2. Install required dependencies
   ```bash
   npm install convex
   npm install @react-native-async-storage/async-storage
   npx expo install expo-linear-gradient
   ```

3. Set up Convex backend
   ```bash
   npx convex dev
   ```
   This will guide you through creating a Convex account and setting up your deployment.

4. Start development servers
   ```bash
   # Terminal 1: Start Convex dev server (if not already running)
   npx convex dev

   # Terminal 2: Start Expo dev server
   npm start
   # Press 'a' for Android simulator or scan QR code for device
   ```

## 🚀 Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android emulator/device
- `npm run ios` - Run on iOS simulator/device
- `npm run web` - Run in web browser
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
reacte-native-convex/
├── app/                    # Expo Router pages
│   └── (tabs)/            # Tab-based navigation
│       ├── index.tsx      # Home/Todo list page
│       └── settings.tsx    # Settings page
├── components/            # Reusable components
│   ├── TodoInput.tsx
│   ├── Header.tsx
│   ├── ProgressStats.tsx
│   └── ...
├── convex/               # Convex backend
│   ├── schema.ts        # Database schema
│   └── todos.ts         # Todo mutations & queries
├── assets/              # Images, styles
└── hooks/               # Custom React hooks
```

## 📱 Usage

1. **Add Todos**: Use the input field on the home screen to create new todos
2. **Toggle Completion**: Tap the checkbox to mark todos as complete/incomplete
3. **Edit Todos**: Tap the edit icon to modify todo text
4. **Delete Todos**: Tap the delete icon to remove todos
5. **View Stats**: Navigate to Settings to see completion statistics
6. **Clear All**: Use the Danger Zone in Settings to delete all todos

## 🔗 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [Convex Documentation](https://docs.convex.dev/)
- [React Native Documentation](https://reactnative.dev/)

## 📄 License

This project is private.
