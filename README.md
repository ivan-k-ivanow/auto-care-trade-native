# Auto Care Trade

A mobile shop for car parts, built with React Native and Expo for the SoftUni React Native course.

## 📦 Download APK

 [Download the Android APK](https://expo.dev/accounts/ivankivanow/projects/auto-care-trade-native/builds/e35641ec-e41d-46bd-a3ca-9a4cc09bc8ed)

> **Installing:** the APK is not from Google Play, so Android may show a Play Protect warning. Choose **"Install anyway"** (or **More details → Install anyway**). If installation is blocked, turn off Play Protect temporarily in the Play Store app → Profile → Play Protect → Settings.

### Test account

You can register a new account, or sign in with:

- **Email:** `test@test.com`
- **Password:** `test123`

---

## Functional Guide

### Purpose

Auto Care Trade lets drivers browse car parts by category, see promotions, and order a part with delivery by courier. After ordering, users can track their orders, change the delivery details, or cancel an order. Each user has a profile with a photo taken with the phone's camera or chosen from the gallery.

### User flow

1. **Sign in or register.** The app opens on the Login screen. New users register with email and password. The session is saved, so the user stays signed in after the app is closed and opened again.
2. **Browse the shop.** The Home screen shows current promotions and a grid of categories (Brakes, Filters, Suspension, Lighting, Oils, Batteries).
3. **Open a category.** The Category screen lists all parts in that category with image, brand, compatible car and price. Pull down to refresh the list.
4. **See part details.** Tapping a part opens its Details screen with a large photo, price (and old price for promotions), compatibility and description.
5. **Order a part.** "Order" opens the Checkout form: name, phone, courier (Econt / Speedy), delivery to an office or to an address, and the office or address itself. The form is validated before the order is sent.
6. **Track orders.** Profile → My orders lists the user's orders, newest first. Pull down to refresh.
7. **Edit or cancel an order.** Tapping an order opens it for editing. The user can change the delivery details and save, or cancel the order after confirming.
8. **Profile photo.** On the Profile screen, the camera button lets the user take a photo or pick one from the gallery. The photo is kept after restarting the app.
9. **Log out.** "Log out" on the Profile screen ends the session and returns to the Login screen.

### Screens

| Screen | Navigator | What it does |
|---|---|---|
| Login | Auth Stack | Sign in with email and password |
| Register | Auth Stack | Create an account (validated form) |
| Home | Shop Stack (tab) | Promotions and categories |
| Category | Shop Stack (tab) | Parts in a category, pull-to-refresh *(dynamic: `categoryId`)* |
| Details | Root Stack | One part *(dynamic: `partId`)* |
| Checkout | Root Stack | Order form for the selected part *(dynamic: `part`)* |
| Profile | Profile Stack (tab) | Photo, email, My orders, Log out |
| My orders | Profile Stack (tab) | The user's orders, pull-to-refresh |
| Edit order | Profile Stack (tab) | Edit or cancel an order *(dynamic: `order`)* |

### How the requirements are covered

| Requirement | Implementation |
|---|---|
| Navigation | Root Stack → Bottom Tabs (Shop, Profile) → nested Stacks; Auth Stack for signed-out users |
| Master–detail | Category → Details, the part id is passed through route params |
| Authentication | Supabase Auth: register, login, logout; protected screens; session restored on start from a refresh token in `expo-secure-store` |
| Data | Supabase REST API (categories, parts, orders), no hardcoded data |
| CRUD | **GET** parts and orders · **POST** new order · **PATCH** edit order · **DELETE** cancel order |
| Loading / errors | Loading indicators and error messages with "Try again" on every data screen |
| Forms & validation | Register: email (required + format), password (required + min 6 characters + at least one digit), confirm password (must match). Checkout / edit order: name, phone (10 digits), address |
| Input types | `Switch` (delivery to office) and a picker (courier: Econt / Speedy) |
| Keyboard & safe area | `KeyboardAvoidingView` + `ScrollView` on all forms, safe-area insets, status bar style per screen |
| Native feature | `expo-image-picker`: profile photo from the camera or the gallery |

---

## Tech stack

- React Native + Expo
- React Navigation (Stack, Bottom Tabs)
- Supabase (PostgreSQL, Auth, REST API, Row Level Security)
- Axios
- expo-secure-store, expo-image-picker

## Install and run

### Requirements

- Node.js 18 or newer
- The **Expo Go** app on an Android or iOS phone (or an emulator)

### Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/ivan-k-ivanow/auto-care-trade-native.git
   cd auto-care-trade-native
   ```
2. Install the packages:
   ```bash
   npm install
   ```
3. Start the app:
   ```bash
   npx expo start
   ```
4. Scan the QR code with Expo Go (Android) or the Camera app (iOS).

The Supabase URL and public key are in the `.env` file, so no extra setup is needed. The key is the public (publishable) key; access to the data is protected with Row Level Security.

### Build the APK

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

## Project structure

```
src/
├── api/          # Axios instance and requests (auth, categories, parts, orders)
├── components/   # Reusable UI (cards, buttons, order form)
├── context/      # AuthContext: user, token, login, register, logout
├── navigation/   # Root, Auth, Tab, Shop and Profile navigators
├── screens/      # App screens
├── utils/        # Helpers (price formatting)
├── theme.js      # Colors and fonts
└── App.js
```

## Image credits

Product photos are from [Unsplash](https://unsplash.com) and used under the Unsplash License.