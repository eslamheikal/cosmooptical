# 👓 Cosmo Optical - Online Glasses & Contact Lenses Store

A complete e-commerce platform for selling glasses and contact lenses with insurance payment integration.

## 📋 Project Structure

### 🛍️ Shopping Flow Pages

#### 1. **products.html** - Products Page
- Product catalog with grid layout
- Product cards with images, names, prices, and descriptions
- Add to cart functionality
- Cart badge showing item count
- Hero section and featured products section
- Responsive design matching modern e-commerce standards

#### 2. **cart.html** - Shopping Cart
- Display all cart items with details
- Update quantity and remove items
- Calculate subtotal and total
- Cart badge synchronization
- Proceed to checkout button
- Empty cart state handling

#### 3. **checkout.html** - Checkout Page
- **Payment Methods:**
  - Online Payment (Credit Card)
  - Cash on Delivery
  - Insurance Payment (New)
- **Delivery Options:**
  - Pickup from Store (Free)
  - Home Delivery (+30 SAR)
- **Order Summary:**
  - Detailed product cards with images
  - Subtotal and item count
  - Shipping cost calculation
  - Total amount
- Form validation for all payment methods
- Dynamic form display based on selection
- Place Order button (disabled until all required fields are filled)

### 📦 Order Management Pages

#### 4. **order-confirmation.html** - Order Confirmation
- Success message with confirmation icon
- Order ID displayed in header
- Current order status information
- Order details grid (National ID, Insurance Company, Order Date, Total)
- Interactive timeline showing order stages:
  - Order Received ✓
  - Insurance Review (In Progress)
  - Payment & Shipping Confirmation (Next Step)
- Notification box with important information
- Action buttons (Track Order, Back to Store, FAQ)

#### 5. **order-tracking.html** - Order Tracking
- Progress bar showing completion percentage
- Interactive timeline with status updates
- Order details and insurance information
- Coverage summary and payment breakdown
- Real-time status updates
- Toast notifications on approval
- Links to support and FAQ

#### 6. **insurance-result.html** - Insurance Invoice
- Insurance coverage details
- Coverage percentage display
- Insurance amount covered
- Customer amount due
- Support for multiple scenarios:
  - Partial coverage (50%)
  - Full coverage (100%)
- Clear messages based on coverage type
- Payment or shipping confirmation buttons
- Print/Save PDF functionality

#### 7. **payment.html** - Payment Page
- Clear display of amount due
- Multiple payment options:
  - Credit Card
  - Mada
  - Apple Pay
- Secure card input form
- Auto-formatting for card number and expiry date
- Order summary with coverage details
- Toast notifications on successful payment

### 🆘 Support Pages

#### 8. **faq.html** - Frequently Asked Questions
- 8 common questions with detailed answers
- Interactive Accordion design
- Links to contact customer service
- Responsive and attractive design

#### 9. **support.html** - Help & Support
- Contact methods (WhatsApp, Phone, Email)
- Business hours
- Explanation of how to get help on different topics
- Links to useful resources

### ⚙️ Utility Pages

#### 10. **loading.html** - Loading Page
- Display during order processing
- Processing steps visualization
- Automatic redirect to confirmation page

## 🛠️ Technical Files

### **styles.css** - Shared Stylesheet
- Centralized CSS for all pages
- Consistent design system
- Responsive layouts
- Modern gradient backgrounds
- Card-based UI components
- Form styling
- Button styles and states
- Header and navigation styles
- Order confirmation page styles
- Timeline and progress bar styles

### **app.js** - Shared JavaScript
- Cart management functions:
  - `getCart()` - Get cart from localStorage
  - `saveCart()` - Save cart to localStorage
  - `addProductToCart()` - Add product to cart
  - `updateCartBadge()` - Update cart badge count
  - `calculateTotal()` - Calculate cart total
- Toast notification system:
  - `showToast()` - Display toast messages
- Reusable across all pages

### **toast.js** - Toast Notifications
- Beautiful and responsive toast notifications
- Different types (success, error, warning, info)
- Auto-close after specified duration
- Mobile-responsive design

## ✨ Features & Improvements

### 🎨 UX/UI Enhancements
- ✅ Fully responsive design for all devices
- ✅ English LTR interface
- ✅ Smooth page transitions
- ✅ Clear and reassuring messages
- ✅ Interactive timeline
- ✅ Visual progress bar
- ✅ Toast notifications for important alerts
- ✅ Modern gradient backgrounds
- ✅ Consistent header design across all pages
- ✅ Card-based layout system

### 🛒 Shopping Features
- ✅ Complete shopping cart system
- ✅ Add/remove/update items
- ✅ Real-time cart badge updates
- ✅ Order summary with detailed product cards
- ✅ Multiple payment methods
- ✅ Delivery options (pickup/delivery)
- ✅ Shipping cost calculation

### 🔄 Integration & Data Flow
- ✅ Data persistence in localStorage (cart)
- ✅ Data persistence in sessionStorage (order data)
- ✅ Automatic page transitions
- ✅ Real-time status updates
- ✅ Quick links between related pages
- ✅ Order ID tracking

### 📱 User Experience
- ✅ Loading page during processing
- ✅ Clear messages at each stage
- ✅ FAQ for inquiries
- ✅ Complete support page
- ✅ Print/Save PDF functionality
- ✅ Form validation
- ✅ Dynamic form display

### 🎯 Multiple Scenarios
- ✅ Support for partial coverage (50%)
- ✅ Support for full coverage (100%)
- ✅ Smooth handling of different cases
- ✅ Multiple payment methods
- ✅ Multiple delivery options

## 🚀 How to Use

### Shopping Flow:
1. Start from `products.html`
2. Browse products and add items to cart
3. Go to `cart.html` to review your cart
4. Proceed to `checkout.html`
5. Choose payment method:
   - **Online Payment:** Enter card details
   - **Cash on Delivery:** Enter personal information
   - **Insurance Payment:** Enter insurance details (National ID, DOB, Insurance Company)
6. Choose delivery method (Pickup or Delivery)
7. Click "Place Order"

### Insurance Payment Flow:
1. After placing order with insurance payment, you'll see `order-confirmation.html`
2. Order ID is displayed in the header
3. Track your order from `order-tracking.html`
4. When insurance review is complete, view results in `insurance-result.html`
5. If payment is required, proceed to `payment.html`
6. Complete payment and confirm shipping

## 📞 Support & Help

- **FAQ:** `faq.html`
- **Help & Support:** `support.html`
- **Track Order:** `order-tracking.html`

## 🎨 Design

- Modern and cohesive color scheme
- Clear icons and emojis
- Beautiful typography
- Shadows and visual effects
- Material Design inspired
- Gradient backgrounds
- Card-based UI components
- Design inspired by cosmooptical.com

## 💰 Currency

- All prices displayed in **SAR** (Saudi Riyal)
- Format: `1,234.56 SAR`

## 📝 Technical Notes

- Cart data is stored in **localStorage** (persists across sessions)
- Order data is stored in **sessionStorage** (cleared on browser close)
- In production, pages should be connected to a Backend API
- Colors and design can be customized as needed
- All pages are ready for immediate use
- Shared stylesheet (`styles.css`) for consistency
- Shared JavaScript (`app.js`) for cart management

## 📁 File Structure

```
Optical/
├── products.html          # Products catalog
├── cart.html             # Shopping cart
├── checkout.html         # Checkout with payment methods
├── order-confirmation.html # Order confirmation page
├── order-tracking.html   # Order tracking page
├── insurance-result.html # Insurance invoice/result
├── payment.html          # Payment page
├── loading.html          # Loading page
├── faq.html             # FAQ page
├── support.html         # Support page
├── styles.css           # Shared stylesheet
├── app.js              # Shared JavaScript (cart management)
├── toast.js            # Toast notifications
└── README.md           # This file
```

## 🔧 Development

### Adding New Products
Edit the products array in `products.html` JavaScript section.

### Customizing Styles
All styles are centralized in `styles.css`. Modify classes there to update the design across all pages.

### Cart Management
Cart functions are in `app.js`. Use `addProductToCart()`, `getCart()`, `saveCart()`, etc.

---

**Developed by:** Cosmo Optical Team  
**Version:** 2.0.0  
**Language:** English  
**Currency:** SAR (Saudi Riyal)
