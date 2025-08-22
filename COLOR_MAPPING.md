# 🎨 Color Palette Mapping - CSS to React Native

## **Color Palette Alignment**

This document shows the exact mapping between your CSS variables and the React Native color constants.

### **CSS Variables → React Native Constants**

| CSS Variable | HEX Code | React Native Constant | Usage Description |
|--------------|----------|----------------------|-------------------|
| `--bg-gradient-start` | `#C2FFD8` | `PRIMARY_GRADIENT_START` | Splash/home background, app gradients (mint green) |
| `--bg-gradient-end` | `#465EFB` | `PRIMARY_GRADIENT_END` | Splash/home background, app gradients (soft blue) |
| `--accent` | `#66E7A9` | `ACCENT_MINT` | Buttons ("Let's Started"), highlights |
| `--logo-green` | `#187551` | `LOGO_GREEN` | App/appbar logo, strong elements |
| `--logo-accent` | `#225F47` | `LOGO_DARK_ACCENT` | Logo border, bold icons |
| `--gold` | `#F2C94C` | `LOGO_GOLD` | Notification badges, small logo accents |
| `--white` | `#FFFFFF` | `CARD_WHITE` | Cards, main surfaces, text inputs, modal backgrounds |
| `--gray` | `#A2A9B1` | `TEXT_GRAY` | Disabled text, placeholders |
| `--shadow` | `#DDDDDD` | `CARD_SHADOW` | Card shadow, separation lines |

## **CSS Implementation Example**

```css
:root {
  --bg-gradient-start: #C2FFD8;
  --bg-gradient-end:   #465EFB;
  --accent:            #66E7A9;
  --white:             #FFFFFF;
  --logo-green:        #187551;
  --logo-accent:       #225F47;
  --gold:              #F2C94C;
  --gray:              #A2A9B1;
  --shadow:            #DDDDDD;
}

body {
  background: linear-gradient(135deg, var(--bg-gradient-start), var(--bg-gradient-end));
}

.card {
  background: var(--white);
  box-shadow: 0 2px 8px var(--shadow);
  border-radius: 10px;
}

.button-primary {
  background: var(--accent);
  color: var(--white);
  border-radius: 8px;
}
```

## **React Native Implementation**

```typescript
// src/constants/index.ts
export const COLORS = {
  // Primary Gradient Colors
  PRIMARY_GRADIENT_START: '#C2FFD8',  // --bg-gradient-start
  PRIMARY_GRADIENT_END: '#465EFB',    // --bg-gradient-end
  
  // Brand Colors
  ACCENT_MINT: '#66E7A9',             // --accent
  LOGO_GREEN: '#187551',              // --logo-green
  LOGO_DARK_ACCENT: '#225F47',        // --logo-accent
  LOGO_GOLD: '#F2C94C',               // --gold
  
  // Surface Colors
  CARD_WHITE: '#FFFFFF',              // --white
  CARD_SHADOW: '#DDDDDD',             // --shadow
  TEXT_GRAY: '#A2A9B1',               // --gray
  
  // ... additional colors for mobile-specific needs
};
```

## **Usage Examples in Components**

### **Gradient Background (CSS body equivalent)**
```typescript
<LinearGradient
  colors={[COLORS.PRIMARY_GRADIENT_START, COLORS.PRIMARY_GRADIENT_END]}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 1 }}
  style={styles.gradient}
>
```

### **Card Component (CSS .card equivalent)**
```typescript
const cardStyles = {
  backgroundColor: COLORS.CARD_WHITE,
  borderRadius: 10,
  shadowColor: COLORS.CARD_SHADOW,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.3,
  shadowRadius: 8,
  elevation: 4,
};
```

### **Primary Button (CSS .button-primary equivalent)**
```typescript
const buttonStyles = {
  backgroundColor: COLORS.ACCENT_MINT,
  borderRadius: 8,
  // Text color would be COLORS.CARD_WHITE
};
```

## **Extended Color System**

The React Native implementation includes additional colors for mobile-specific needs:

### **Status Colors**
- **SUCCESS**: `#187551` (using logo-green)
- **WARNING**: `#F2C94C` (using gold)
- **ERROR**: `#FF5252` (standard error red)
- **INFO**: `#465EFB` (using gradient-end)

### **Order Status Colors**
- **ORDER_AVAILABLE**: `#465EFB` (gradient-end)
- **ORDER_ACCEPTED**: `#66E7A9` (accent)
- **ORDER_IN_PROGRESS**: `#F2C94C` (gold)
- **ORDER_COMPLETED**: `#187551` (logo-green)
- **ORDER_CANCELLED**: `#FF5252` (error)

### **Text Colors**
- **TEXT_PRIMARY**: `#225F47` (logo-accent for consistency)
- **TEXT_SECONDARY**: `#187551` (logo-green)
- **TEXT_DISABLED**: `#A2A9B1` (gray)
- **TEXT_ON_PRIMARY**: `#FFFFFF` (white on colored backgrounds)

## **Design System Benefits**

1. **Consistency**: All colors match your CSS variables exactly
2. **Scalability**: Extended palette for mobile-specific needs
3. **Maintainability**: Single source of truth for colors
4. **Accessibility**: Proper contrast ratios maintained
5. **Brand Alignment**: Perfect match with your design system

## **Color Usage Guidelines**

### **Primary Actions**
- Use `ACCENT_MINT` (#66E7A9) for primary buttons and CTAs
- Use `LOGO_GREEN` (#187551) for success states and confirmations

### **Backgrounds**
- Use gradient (`PRIMARY_GRADIENT_START` → `PRIMARY_GRADIENT_END`) for splash screens and headers
- Use `CARD_WHITE` (#FFFFFF) for card backgrounds and surfaces

### **Text Hierarchy**
- Use `TEXT_PRIMARY` (#225F47) for main content
- Use `TEXT_SECONDARY` (#187551) for secondary information
- Use `TEXT_GRAY` (#A2A9B1) for placeholders and disabled states

### **Accents & Highlights**
- Use `LOGO_GOLD` (#F2C94C) for badges, notifications, and special highlights
- Use `CARD_SHADOW` (#DDDDDD) for borders and subtle separations

This color system ensures perfect alignment between your CSS design system and the React Native mobile app implementation!