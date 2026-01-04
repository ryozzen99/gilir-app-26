# Development Guide

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Development Server

The app will be available at `http://localhost:5173/`

## Key Features Implementation

### 1. LocalStorage with TTL (30 minutes)

Located in `src/hooks/useLocalStorageWithExpiry.js`

- Automatically saves form data on every change
- Data expires after 30 minutes
- Separate storage for each template

### 2. Report Templates

Located in `src/utils/reportTemplates.js`

Two templates available:

- **End Of Shift Report**: Comprehensive shift summary with ticket stats, WO stats, and agent info
- **Hourly Report**: Quick hourly snapshot with channel breakdown and status

### 3. WhatsApp Preview

Located in `src/components/WhatsAppPreview.jsx`

Features:

- Authentic WhatsApp chat bubble design
- Green background with pattern
- Timestamp and read receipts
- Responsive design

### 4. Dynamic Form

Located in `src/components/ReportForm.jsx`

Features:

- Template-specific fields
- Dynamic list management (add/remove items)
- Real-time data persistence
- Auto-calculation for totals

## PWA Configuration

The app is configured as a PWA using `vite-plugin-pwa`:

- Service Worker for offline support
- Web App Manifest for installation
- Auto-update on new versions

### Installing as PWA

1. Open the app in a browser
2. Look for "Install" or "Add to Home Screen" option
3. Follow browser prompts

## Customization

### Adding New Fields

1. Update the form in `src/components/ReportForm.jsx`
2. Update the template generator in `src/utils/reportTemplates.js`
3. Data will automatically persist

### Changing TTL Duration

Edit `TTL_MINUTES` constant in `src/hooks/useLocalStorageWithExpiry.js`

### Styling

- Tailwind CSS classes are used throughout
- Main colors: Green (#25D366 - WhatsApp green)
- Mobile-first responsive design

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- PWA features require HTTPS in production

## Troubleshooting

### LocalStorage not working

- Check browser privacy settings
- Ensure cookies/storage is enabled
- Try clearing browser cache

### Share button not working

- Share API requires HTTPS or localhost
- Not all browsers support Web Share API
- Fallback to copy-to-clipboard

### PWA not installing

- Requires HTTPS in production
- Check manifest.json is accessible
- Verify service worker registration

## Production Deployment

1. Build the app: `npm run build`
2. Deploy the `dist` folder to your hosting service
3. Ensure HTTPS is enabled
4. Test PWA installation

### Recommended Hosting

- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting

All support HTTPS by default and work well with PWAs.
