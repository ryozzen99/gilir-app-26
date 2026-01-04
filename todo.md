You are an expert Frontend Engineer. I need you to build a **Responsive PWA (Progressive Web App)** using **React, Vite, Tailwind CSS, and Lucide React**.

The application is a "WhatsApp Report Generator". It allows users to fill out specific report forms and generates a text preview formatted exactly like a WhatsApp chat bubble.

### Core Features

1.  **Template Selection:** Users choose between "End Of Shift Report" and "Hourly Report".
2.  **Dynamic Form:** Based on the selection, show the relevant inputs.
    - Allow adding/removing items for list-based fields (e.g., "Top Sub Topics").
3.  **WhatsApp Preview:** A distinct section that looks like a WhatsApp mobile chat interface (Green bubble, timestamp, checkmarks).
4.  **Persistence:**
    - Use `localStorage` to save form data instantly on change.
    - **Important:** Implement a TTL (Time To Live) mechanism. The `localStorage` data for the forms must automatically clear/expire if it is older than **30 minutes**.
5.  **Actions:**
    - "Copy to Clipboard" button (copies the raw text format).
    - "Share" button (uses `navigator.share` if available).

### Technical Constraints

- **Framework:** React + Vite.
- **Styling:** Tailwind CSS. Use a mobile-first approach.
- **State Management:** React Hook Form (recommended) or simple useState.
- **PWA:** Add a simple `vite-plugin-pwa` configuration or ensure the manifest structure is ready.
- **Date Handling:** Use `date-fns` or native `Intl` for formatting dates/times automatically (default to current time).

### Data Templates & Structure

**1. Template: End Of Shift Report**

- **Header:** "Report End Of Shift [Shift_Name]"
- **Time:** "Time Checked: [DD-MM-YYYY]"
- **Ticket Summary:**
  - Total All Chat/User (Number)
  - Total New Chat/User (Number)
  - Returning Chat/User (Number)
  - Total Chat Served Agent (Number)
  - Total Solved BOT (Number)
  - Total Chat Resolved (Number)
  - Total Tiket New (Number)
  - Total Tiket Open (Number)
  - Total Tiket Onprogress (Number)
  - Total Tiket Solved (Number)
- **Ticket Summary (Email):**
  - Total Email Ticket (Number)
  - Breakdown: New, Open, On Progress, Pending, Solved.
- **Top Sub Topics Chat:** (Dynamic List - allow adding/removing rows)
- **Top Sub Topics Email:** (Dynamic List - allow adding/removing rows)
- **WO Stats:**
  - Total pembuatan WO Pra Imp (Number)
  - Pengecekan tiket pengembalian Wo pra implementasi (Number)
  - Pengambalian wo pra implementasi (Number)
  - Close WO pra Imp (Number)
  - Total pembuatan WO Imp (Number)
  - Pengecekan tiket pengembalian Wo implementasi (Number)
  - Close WO Imp (Number)
- **Agent Info:**
  - Total Agent On Duty (Text/Number input)
  - Agent Extend/Push Productivity (Text input)
- **Notes:** Catatan & Kendala (Textarea)

**2. Template: Hourly Report**

- **Header:** "Hourly Report"
- **Date/Time:** Tanggal [DD-MM-YYYY], Jam Laporan [Start] – [End]
- **Reporter:** Report By [Name]
- **Shift:** Shift [Name]
- **Rekap Tiket Masuk (Per Channel):**
  - WhatsApp (Number)
  - Live Chat/Web chat (Number)
  - Total (Calculated automatically if possible, or manual)
- **Status Tiket:**
  - New Conversation, New Ticket, Open Ticket, On Progress, Pending, Solved, Closed.
  - Total (Calculated or manual).
- **Distribusi Agent:**
  - Shift Pagi (Text input, e.g., "10 (1 L1, 9 L0)")
- **Notes:** Catatan & Kendala (Textarea)

### Deliverables

1.  Create the project structure.
2.  Implement the `useLocalStorageWithExpiry` hook.
3.  Create the `ReportForm` component that handles both templates dynamically.
4.  Create the `WhatsAppPreview` component (Styled carefully to look authentic).
5.  Implement the logic to generate the final string for copying.

Please write the code for the main components and the logic.
