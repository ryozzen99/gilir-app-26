# WhatsApp Report Generator PWA

A Progressive Web App (PWA) built with React, Vite, Tailwind CSS, and Lucide React for generating WhatsApp-formatted reports.

## Features

- 📱 **Responsive Design** - Mobile-first approach, works on all devices
- 🔄 **Two Report Templates**:
  - End Of Shift Report
  - Hourly Report
- 💾 **Auto-Save with TTL** - Form data automatically saved to localStorage with 30-minute expiration
- 📋 **Copy to Clipboard** - One-click copy of formatted report
- 🔗 **Native Share** - Share reports using device's native share functionality
- 🎨 **WhatsApp-Style Preview** - Authentic WhatsApp chat bubble preview
- ➕ **Dynamic Lists** - Add/remove items for topics and categories
- 📱 **PWA Ready** - Installable as a standalone app

## Tech Stack

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **date-fns** - Date formatting
- **vite-plugin-pwa** - PWA support

## Installation

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Preview production build:

```bash
npm run preview
```

## Usage

1. **Select Template**: Choose between "End Of Shift Report" or "Hourly Report"
2. **Fill Form**: Enter all required information
3. **Preview**: See real-time WhatsApp-style preview
4. **Copy/Share**: Use action buttons to copy or share the report

## Data Persistence

- Form data is automatically saved to localStorage
- Data expires after 30 minutes of inactivity
- Each template has separate storage

## Project Structure

```
src/
├── components/
│   ├── ReportForm.jsx       # Dynamic form component
│   └── WhatsAppPreview.jsx  # WhatsApp-style preview
├── hooks/
│   └── useLocalStorageWithExpiry.js  # Custom hook for TTL storage
├── utils/
│   └── reportTemplates.js   # Report generation logic
├── App.jsx                  # Main application
├── main.jsx                 # Entry point
└── index.css                # Global styles
```

## License

MIT
