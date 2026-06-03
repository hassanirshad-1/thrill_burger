# Trill Burgers Mobile App - Setup & Architecture Guide

## 🚀 Quick Start

```bash
cd mobile-app
npm install  # If needed
npx expo start
```

Then:
- Press `w` for web
- Press `i` for iOS simulator
- Press `a` for Android emulator

## 📁 Project Structure

```
mobile-app/
├── src/
│   ├── theme/              # Design system (colors, typography, spacing)
│   ├── components/         # Reusable UI components
│   ├── screens/            # Screen components organized by feature
│   │   ├── auth/
│   │   ├── home/
│   │   ├── menu/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── orders/
│   │   ├── rewards/
│   │   ├── account/
│   │   ├── locations/
│   │   ├── favorites/
│   │   └── brand/
│   ├── store/              # Zustand state management
│   ├── navigation/         # React Navigation setup
│   ├── api/                # API calls (ready for integration)
│   ├── utils/              # Utility functions
│   └── data/               # Mock data & constants
├── App.js                  # Root component
├── app.json               # Expo config
└── package.json           # Dependencies

```

## 🎨 Theme System

All design tokens are centralized in `src/theme/`:

```javascript
import { theme } from './src/theme';

// Colors
theme.colors.primary          // #FF3D00
theme.colors.background       // #FFFFFF

// Typography
theme.typography.styles.h1    // Headers
theme.typography.styles.bodyNormal  // Body text

// Spacing (4px base unit)
theme.spacing.base            // 16px
theme.spacing.md              // 12px

// Shadows & animations
theme.shadows.md
theme.animation.base          // 300ms
```

## 📦 State Management (Zustand)

All state is in `src/store/`:

```javascript
// Import and use
import { useAuthStore, useCartStore } from '../store';

// In components
const { user, login } = useAuthStore();
const { items, addToCart } = useCartStore();
```

**Available stores:**
- `useAuthStore` - User authentication & profile
- `useMenuStore` - Menu data & filtering
- `useCartStore` - Shopping cart
- `useOrdersStore` - Order management
- `useRewardsStore` - Loyalty program

## 🧩 Component Library

**Base Components:**
```javascript
import { 
  PrimaryButton, 
  SecondaryButton,
  CustomInput,
  Card,
  MenuItemCard,
  LocationCard
} from '../components';
```

All components use the theme system and are fully customizable.

## 🗺️ Navigation Flow

```
RootNavigator
├── AuthStack (if not logged in)
│   ├── LoginScreen
│   └── RegisterScreen
│
└── MainTabs (if logged in)
    ├── Home
    ├── Menu
    │   ├── MenuScreen
    │   ├── MenuDetailsScreen
    │   └── CartScreen
    │       └── CheckoutScreen
    ├── Locations
    ├── Orders
    │   ├── OrdersScreen
    │   └── OrderDetailsScreen
    └── Account
        ├── Profile
        ├── Rewards
        ├── Favorites
        ├── Brand Story
        ├── Gallery
        ├── Events
        ├── Support
        └── Merchandise
```

## 🔌 API Integration

Currently using mock data. To connect to real API:

1. **Create API client** in `src/api/`:
   ```javascript
   import axios from 'axios';
   
   const api = axios.create({
     baseURL: 'https://api.trillburgers.com',
   });
   ```

2. **Update stores** with actual API calls:
   ```javascript
   // In menuStore.js
   const response = await api.get('/menu');
   set({ items: response.data });
   ```

3. **Replace mock data** in store initialization

## 🎯 Key Features Implemented

✅ **Authentication System**
- Login & Registration
- Session management
- Profile updates

✅ **Menu Management**
- Category filtering
- Search functionality
- Item details with customization

✅ **Shopping Cart**
- Add/remove items
- Quantity management
- Promo codes
- Order calculations (subtotal, tax, delivery)

✅ **Orders**
- Order creation
- Real-time tracking
- Order history
- Status management

✅ **Loyalty Program**
- Points tracking
- Tier system (bronze, silver, gold)
- Reward redemption
- Available rewards display

✅ **Brand Experience**
- Founder story (Bun B)
- Gallery/social media integration points
- Events & festivals promotion
- Support chat UI
- Merchandise store link

## 🔒 Security Considerations

- [ ] Implement JWT authentication
- [ ] Secure payment processing
- [ ] Input validation
- [ ] XSS prevention
- [ ] CSRF protection
- [ ] Rate limiting
- [ ] Encrypted storage for credentials

## 📱 Device Support

- ✅ iOS 13+
- ✅ Android 8+
- ✅ Web (via Expo Web)

## 🎬 Next Steps for CLI Agent

1. **Enhance HomeScreen**
   - Make hero banner interactive
   - Add loading states
   - Implement swipe animations

2. **LocationsScreen**
   - Integrate react-native-maps
   - Show all 3 locations
   - Add map navigation

3. **BrandStoryScreen**
   - Add founder bios with images
   - Add achievements/awards
   - Add team information

4. **GalleryScreen**
   - Instagram feed widget
   - User-generated content
   - Event photos

5. **Polish & Testing**
   - Loading skeletons
   - Error boundaries
   - Offline support
   - Performance optimization

## 📊 Performance Targets

- App start time: <2s
- Screen transitions: 60fps
- Image load: <500ms
- API calls: <1s

## 🐛 Debugging

Use React Native Debugger:
```bash
npx react-native-debugger
```

Or enable in Expo:
- Press `d` in Expo CLI
- Choose "Open Debugger"

## 📚 Documentation

- [React Navigation Docs](https://reactnavigation.org/)
- [Zustand Docs](https://github.com/pmndrs/zustand)
- [React Native Docs](https://reactnative.dev/)
- [Expo Docs](https://docs.expo.dev/)

## 👥 Team Roles

**Claude Haiku (Backend/Logic)**
- State management
- Core logic
- API integration
- Complex calculations

**CLI Agent (Frontend/UI)**
- Screen design polish
- Visual refinements
- Animations
- User experience

## ✨ Code Quality

- ESLint ready (configure as needed)
- PropTypes or TypeScript ready
- Consistent code style
- Well-commented functions
- Modular architecture

---

**Built with ❤️ for Trill Burgers**
Keep it Trill! 🍔
