# K-Trend Dashboard

A modern, responsive dashboard application built with Next.js 15, React 19, and ShadCN UI components. This project showcases a comprehensive admin dashboard with data visualization, user management, payment tracking, and product management capabilities.

## 🚀 Features

### 📊 Dashboard Overview

- **Interactive Charts**: Multiple chart types including bar charts, area charts, line charts, and pie charts
- **Real-time Data Visualization**: Built with Recharts for dynamic data representation
- **Responsive Grid Layout**: Adaptive layout that works on all screen sizes
- **Dark/Light Theme**: Complete theme switching with system preference detection

### 👥 User Management

- **User Profile Pages**: Detailed user profiles with avatar, badges, and activity tracking
- **User Badges System**: Verified, Admin, Awarded, and Popular user badges with hover tooltips
- **Profile Completion Tracking**: Progress indicators for user profile completion
- **User Activity Charts**: Line charts showing user engagement over time

### 💳 Payment Management

- **Data Table**: Advanced table with sorting, filtering, and pagination
- **Payment Status Tracking**: Visual status indicators (pending, success, failed)
- **Bulk Actions**: Select multiple payments for batch operations
- **Export Functionality**: Copy payment IDs and view detailed information

### 🎨 UI Components

- **ShadCN UI Integration**: Modern, accessible component library
- **Custom Sidebar**: Collapsible navigation with nested menu items
- **Breadcrumb Navigation**: Clear navigation hierarchy
- **Modal Dialogs**: Sheet components for editing and forms
- **Hover Cards**: Interactive tooltips and information displays

### 📱 Responsive Design

- **Mobile-First Approach**: Optimized for all device sizes
- **Sidebar State Persistence**: Remembers sidebar open/closed state
- **Touch-Friendly Interface**: Optimized for mobile interactions

## 🛠️ Tech Stack

### Core Technologies

- **Next.js 15.5.3**: React framework with App Router
- **React 19.1.0**: Latest React with concurrent features
- **TypeScript 5**: Type-safe development
- **Tailwind CSS 4**: Utility-first CSS framework

### UI & Styling

- **ShadCN UI**: Modern component library
- **Radix UI**: Accessible component primitives
- **Lucide React**: Beautiful icon library
- **Next Themes**: Theme management
- **Class Variance Authority**: Component variant management

### Data & Forms

- **TanStack Table**: Advanced table functionality
- **React Hook Form**: Form management
- **Zod**: Schema validation
- **Recharts**: Data visualization
- **Date-fns**: Date manipulation

### Development Tools

- **ESLint**: Code linting
- **Turbopack**: Fast bundling (Next.js 15)
- **PostCSS**: CSS processing

## 📁 Project Structure

```
dashboard/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Dashboard home page
│   ├── globals.css              # Global styles
│   ├── users/                   # User management pages
│   │   ├── page.tsx            # Users listing
│   │   └── [username]/         # Dynamic user profile pages
│   │       └── page.tsx        # Individual user profile
│   └── payments/                # Payment management
│       ├── page.tsx            # Payments listing
│       ├── columns.tsx         # Table column definitions
│       └── data-table.tsx      # Data table component
├── components/                   # Reusable components
│   ├── ui/                     # ShadCN UI components
│   ├── AppSidebar.tsx          # Main navigation sidebar
│   ├── Navbar.tsx              # Top navigation bar
│   ├── AppBarChart.tsx         # Bar chart component
│   ├── AppAreaChart.tsx        # Area chart component
│   ├── AppLineChart.tsx        # Line chart component
│   ├── AppPieChart.tsx         # Pie chart component
│   ├── CardList.tsx            # Card list component
│   ├── TodoList.tsx            # Todo list with calendar
│   ├── EditUser.tsx            # User editing modal
│   └── providers/              # Context providers
│       └── ThemeProvider.tsx   # Theme context
├── hooks/                       # Custom React hooks
│   └── use-mobile.ts           # Mobile detection hook
├── lib/                         # Utility functions
│   └── utils.ts                # Common utilities
├── public/                      # Static assets
└── components.json              # ShadCN UI configuration
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd dashboard
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Theme Configuration

The project uses CSS variables for theming. Customize colors in `app/globals.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  /* ... other variables */
}
```

### Adding New Components

Use ShadCN CLI to add new components:

```bash
npx shadcn@latest add <component-name>
```

### Chart Customization

Modify chart components in the `components/` directory:

- `AppBarChart.tsx` - Bar chart configuration
- `AppAreaChart.tsx` - Area chart configuration
- `AppLineChart.tsx` - Line chart configuration
- `AppPieChart.tsx` - Pie chart configuration

## 📊 Data Management

### Mock Data

The project currently uses mock data for demonstration:

- **Payments**: Located in `app/payments/page.tsx`
- **User Data**: Hardcoded in user profile pages
- **Chart Data**: Static data in chart components

### API Integration

To connect to real APIs:

1. Replace mock data functions with API calls
2. Add error handling and loading states
3. Implement data caching with React Query or SWR

## 🔧 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack
- `npm run start` - Start production server
- `npm run lint` - Run ESLint to check for code issues

## 🐛 Bug Fixes

This version includes fixes for:
- **TodoList Component**: Fixed duplicate ID issue where all checkboxes shared `id="todo1"`, now using unique IDs
- **Form Validation**: Corrected Zod email validation from `z.email()` to `z.string().email()`
- **Typo Fixes**: Fixed metadata description typo ("alaysis" → "analysis")
- **Error Messages**: Updated Zod error messages to use `message` property instead of `error`

## 🎯 Key Features Explained

### Sidebar Navigation

- **Collapsible**: Toggle sidebar visibility
- **State Persistence**: Remembers open/closed state via cookies
- **Nested Menus**: Support for sub-navigation items
- **Badge Notifications**: Show unread counts (e.g., Inbox: 24)

### Data Tables

- **Sorting**: Click column headers to sort
- **Selection**: Checkbox selection for bulk operations
- **Actions**: Dropdown menus for row-specific actions
- **Pagination**: Built-in pagination controls

### User Profiles

- **Badge System**: Visual indicators for user status
- **Progress Tracking**: Profile completion percentage
- **Activity Charts**: User engagement visualization
- **Edit Functionality**: Modal forms for user updates

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes and test them thoroughly
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Development Guidelines

- Follow the existing code style and patterns
- Test your changes before submitting
- Update documentation if needed
- Keep commits focused and descriptive

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Known Issues & Troubleshooting

### Font Loading Issues

If you encounter Google Fonts loading errors during build:
- This typically occurs in environments with restricted internet access
- Consider using local font files or fallback fonts for production builds
- The application will still function properly with system fonts

### Development Port

The default development port is 3000. If you need to use a different port:
```bash
npm run dev -- -p 3001
```

## 🙏 Acknowledgments

- [ShadCN UI](https://ui.shadcn.com/) for the beautiful component library
- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS
- [Recharts](https://recharts.org/) for the chart components
- [Lucide](https://lucide.dev/) for the icon library

---

**Built with ❤️ using Next.js, React, and ShadCN UI**
