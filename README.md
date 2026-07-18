# Smart Field Survey & Inspection App

React Native (Expo) mini project — built with Expo Router, Bottom Tabs + Drawer navigation.

## Setup

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** (Android/iOS), or press `a` / `i` for an emulator.

> First run par agar Metro cache issue aaye: `npx expo start -c`

## Project Structure

```
app/
  _layout.js          -> Root Drawer navigation
  (tabs)/
    _layout.js         -> Bottom Tabs
    index.js           -> Module 1: Dashboard
    new-survey.js       -> Module 2: Create Survey
    history.js          -> Module 8: Survey History
    profile.js           -> Student profile
  camera.js             -> Module 3: Camera
  location.js           -> Module 4: Location
  contacts.js            -> Module 5: Contacts
  clipboard.js            -> Module 6: Clipboard
  preview.js               -> Module 7: Survey Preview
  settings.js               -> Drawer settings screen
components/               -> Reusable UI (Header, Cards, Badges, EmptyState, Avatar)
context/SurveyContext.js  -> Global survey state (add/edit/delete, draft, clipboard log)
constants/theme.js        -> Colors, spacing, shadows (single source for the whole UI)
```

## Modules covered

1. **Dashboard** – welcome screen, student details, today's count, quick actions, custom header, recent surveys
2. **Create Survey** – site/client/description/priority/date with required-field validation
3. **Camera** – permission flow, capture, preview, capture time, retake, delete with confirm alert, loading indicator
4. **Location** – permission flow, lat/long + accuracy, refresh, copy to clipboard with success alert
5. **Contacts** – permission flow, fetch device contacts, search, counter, pull-to-refresh, initials avatar, copy number, "No Number" fallback, empty state
6. **Clipboard** – copy survey ID / contact number / location, paste notes, clear clipboard
7. **Survey Preview** – full review, edit, submit
8. **Survey History** – FlatList, search, filter by priority, delete with confirmation

## Notes

- Camera/Location/Contacts screens request runtime permissions — test on a real device or emulator with Expo Go for full functionality (web preview won't support camera/contacts).
- All survey data is kept in-memory via React Context (`SurveyContext`) — restarting the app resets to two sample surveys. Swap in AsyncStorage or a backend if persistence is needed.
