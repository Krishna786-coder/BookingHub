# 📅 Booking Hub App

A technical assessment project built with **React Native (Expo)** and **TypeScript**. This app allows users to manage service bookings with local data persistence.

## 🚀 Project Overview

This app satisfies the requirements for the React Native Developer assessment[cite: 1]. It features a booking management system that allows for creating, viewing, and deleting service appointments using native mobile workflows.

---

## ✨ Required Features

* **Booking Form:** * Name input (Text).
    * Date picker for selection.
    * Service dropdown with 3 options.
* **Validation:** All fields are strictly required using **Yup/Zod** for schema validation and error messaging.
* **Data Persistence:** Bookings are saved to and loaded from `AsyncStorage`.
* **Bookings List:** * Rendered using a high-performance `FlatList`.
    * Displays name, formatted date, and service type.
    * Includes a delete functionality that updates both UI and storage.
***TypeScript:** Type-safe data structures, props, and state (no `any` types used).

---

## 🛠 Dependencies Used
* **Expo SDK** (Framework) 
* **TypeScript** (Language) 
* **Expo Router** (File-based Routing)
* **AsyncStorage** (Local Data Persistence) 
* **Zod / Yup** (Form Validation)
* **React Hook Form** (Form Management)



---
## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```



## Since this project may require native configuration, use Expo Prebuild to generate the ios and android directories:
 ```bash
   npx expo prebuild
   ```

## Run on Android:

 ```bash
   npx expo run:android
   ```

## Run on Ios:

 ```bash
   npx expo run:ios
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

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
