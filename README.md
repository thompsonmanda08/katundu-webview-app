# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
    npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

Expo has deprecated the expo build command in favor of EAS (Expo Application Services) Build. You should use eas build instead.

Steps to Build with EAS:
Ensure EAS CLI is installed

sh
Copy
Edit
npm install -g eas-cli
Log in to Expo

sh
Copy
Edit
eas login
Configure EAS for Your Project
If your project is not yet configured for EAS Build, run:

sh
Copy
Edit
eas build:configure
Run the Build Command

For Android:
sh
Copy
Edit
eas build --platform android
For iOS:
sh
Copy
Edit
eas build --platform ios
For both:
sh
Copy
Edit
eas build --platform all
Monitor the Build
After the build starts, you can check its status in the Expo dashboard:
https://expo.dev/accounts/YOUR_USERNAME/projects/YOUR_PROJECT
# katundu-webview-app
