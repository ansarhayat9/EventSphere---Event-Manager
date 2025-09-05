<img width="1358" height="630" alt="image" src="https://github.com/user-attachments/assets/3c10f609-3666-406b-82f3-b3da70a1e1a8" />
<img width="1365" height="389" alt="image" src="https://github.com/user-attachments/assets/011876fd-9de9-4a90-b5c2-7bcada49ed7f" />
<img width="814" height="502" alt="image" src="https://github.com/user-attachments/assets/74ab937a-8a98-439e-be67-f431c0cf7f03" />
<img width="478" height="538" alt="image" src="https://github.com/user-attachments/assets/965af189-8bf7-446c-b46c-4384a20b46dd" />
<img width="644" height="565" alt="image" src="https://github.com/user-attachments/assets/ff6e9ba1-da0a-4819-81c1-844002d379f5" />





# 🚀 EventSphere - Futuristic Events Platform

A modern, responsive events website built with cutting-edge design principles including glassmorphism, neumorphism accents, and neon gradients. Built with vanilla HTML, CSS, and JavaScript for optimal performance and maintainability.

## ✨ Features

### 🎨 **Design System**
- **Glassmorphism**: Sophisticated transparency layers with backdrop filters
- **Neumorphism**: Subtle 3D effects with light/dark shadows
- **Neon Gradients**: Dynamic color palette with glow effects
- **CSS Design Tokens**: Comprehensive variable system for consistency
- **Modern Typography**: Orbitron, Inter, and Audiowide fonts

### 🌟 **Visual Effects**
- **Animated Backgrounds**: Floating elements and geometric shapes
- **Parallax Scrolling**: Smooth depth effects on hero section
- **Smooth Transitions**: CSS animations with custom easing curves
- **Responsive Grid**: Adaptive layouts for all device sizes
- **Interactive Elements**: Hover effects and micro-interactions

### 🔧 **Functionality**
- **Event Management**: Dynamic event rendering and filtering
- **Search System**: Real-time search with visual feedback
- **Modal System**: Interactive event details with animations
- **Form Handling**: Contact forms with validation
- **Accessibility**: ARIA labels, keyboard navigation, focus management

## 📁 Project Structure

```
eventsphere/
├── index.html              # Main HTML file
├── css/                    # Stylesheets
│   ├── tokens.css         # Design tokens and variables
│   ├── base.css           # Base styles and reset
│   ├── components.css     # UI components (buttons, forms, cards)
│   └── layout.css         # Layout and responsive design
├── js/                    # JavaScript files
│   ├── data.js           # Events data and utility functions
│   └── main.js           # Main application logic
└── README.md              # Project documentation
```



### **Development**
- Edit CSS files in the `css/` directory
- Modify JavaScript logic in the `js/` directory
- Update event data in `js/data.js`
- Customize design tokens in `css/tokens.css`

## 🎨 **Customization**

### **Changing Colors**
Update the color variables in `css/tokens.css`:

```css
:root {
  --color-primary: #your-color;
  --color-secondary: #your-color;
  --color-accent: #your-color;
}
```

### **Adding New Events**
Add events to the `EVENTS` array in `js/data.js`:

```javascript
{
  id: 'unique-event-id',
  name: 'Event Name',
  date: '2025-12-25',
  time: '10:00 - 18:00',
  venue: 'Event Venue',
  category: 'Category',
  short: 'Short description',
  full: 'Full description',
  image: 'image-name',
  attendees: 1000,
  price: '$50',
  tags: ['Tag1', 'Tag2']
}
```

### **Modifying Animations**
Adjust animation timing in `css/tokens.css`:

```css
:root {
  --transition-fast: 150ms;
  --transition-normal: 250ms;
  --transition-slow: 350ms;
}
```

## 📱 **Responsive Design**

### **Breakpoints**
- **Mobile**: `< 640px`
- **Tablet**: `640px - 1024px`
- **Desktop**: `> 1024px`

### **Features**
- Mobile-first approach
- Flexible grid system
- Adaptive typography
- Touch-friendly interactions



### **Common Issues**

**CSS not loading?**
- Check file paths in `index.html`
- Ensure CSS files are in the `css/` directory

**JavaScript errors?**
- Check browser console for errors
- Verify all JS files are loaded in correct order

**Animations not working?**
- Check if `prefers-reduced-motion` is enabled
- Verify CSS custom properties are supported

**Responsive issues?**
- Test with browser dev tools
- Check viewport meta tag
- Verify CSS media queries

## 📚 **Learning Resources**

### **Technologies Used**
- [CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)
- [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [Flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)
- [Backdrop Filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter)
- [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

### **Design Principles**
- [Glassmorphism](https://www.interaction-design.org/literature/topics/glassmorphism)
- [Neumorphism](https://uxdesign.cc/neumorphism-in-user-interfaces-b47cef3bf3a6)
- [Design Tokens](https://www.designtokens.org/)


## 🙏 **Acknowledgments**

- **Fonts**: Google Fonts (Orbitron, Inter, Audiowide)
- **Icons**: Custom SVG icons
- **Inspiration**: Modern UI/UX design trends
- **Built for**: Internship Pakistan Week #04

---

**Built with ✨ by the Ansar Hayat**

*Experience the future of event discovery today!*
