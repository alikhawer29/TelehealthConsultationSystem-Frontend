# Telehealth Consultation System - Frontend

A comprehensive telehealth platform frontend that enables remote medical consultations through integrated video meetings and chat services. The platform supports multiple user roles including Admin, Patients, and Healthcare Professionals (Doctors, Nurses, Physicians).

## 🚀 Features

### Real-Time Communication
- **WebEx Integration**: Professional video/audio consultations with secure meeting rooms
- **Meeting Management**: Automated meeting creation, scheduling, and joining capabilities
- **Guest Access**: Secure patient meeting access without requiring WebEx accounts
- **Session Recording**: Optional consultation recording for medical documentation

### Chat & Support
- **Zoho SalesIQ Integration**: Real-time customer support and live chat functionality
- **Department Routing**: Intelligent chat routing to appropriate medical departments
- **Operator Management**: Multiple support operators with role-based access controls
- **Conversation History**: Complete chat transcripts and analytics for quality assurance

### User Roles & Access Control
- **Admin**: System administration, user management, and oversight
- **Patient/User**: Appointment booking, consultation access, and medical history
- **Doctor**: Patient consultations, scheduling, and medical records
- **Nurse**: Patient support, care coordination, and assistance
- **Physician**: Specialized consultations and expert medical services

## 🛠️ Technology Stack

### Core Framework
- **React 18.2.0** - Modern frontend framework with hooks and concurrent features
- **Vite 4.3.2** - Fast development build tool and bundler
- **React Router DOM 6.11.2** - Client-side routing with nested routes

### State Management
- **Redux Toolkit 2.8.2** - Modern Redux for predictable state management
- **Redux Persist 6.0.0** - State persistence across sessions
- **React Redux 9.2.0** - React bindings for Redux

### Data Fetching & Caching
- **TanStack React Query 5.51.15** - Server state management and caching
- **Axios 1.6.2** - HTTP client for API requests

### UI Components & Styling
- **Ant Design 5.25.4** - Comprehensive UI component library
- **React Bootstrap 2.7.4** - Bootstrap components for React
- **Bootstrap 5.2.3** - CSS framework for responsive design
- **React Icons 5.2.1** - Icon library
- **Font Awesome 6.4.0** - Premium icon set
- **Slick Carousel 1.8.1** - Image/content slider
- **React Quill 2.0.0** - Rich text editor

### Real-Time Communication
- **Webex 3.8.0** - Video conferencing and meetings
- **Socket.IO 4.7.4** - Real-time bidirectional communication
- **Socket.IO Client 4.8.0** - Client-side WebSocket connections

### Data Visualization & Charts
- **React Chart.js 2 5.2.0** - Chart rendering library
- **CoreUI React ChartJS 2.1.3** - Chart components

### Maps & Location
- **React Leaflet 4.2.1** - Interactive maps
- **Leaflet 1.9.4** - Open-source JavaScript maps
- **React Google Maps API 2.19.3** - Google Maps integration

### Form Handling & Validation
- **Formik 2.4.5** - Form state management
- **Yup 1.3.3** - Schema validation
- **React Phone Number Input 3.4.12** - International phone input

### Date & Time
- **Moment 2.30.1** - Date manipulation and formatting
- **Moment Timezone 0.5.45** - Timezone support
- **Date-fns 4.1.0** - Modern date utilities
- **React Big Calendar 1.18.0** - Calendar component

### Utilities & Enhancements
- **Lodash 4.0.8** - Utility functions
- **Crypto-js 4.2.0** - Cryptographic functions
- **React Loading Skeleton 3.5.0** - Loading placeholders
- **React Lazyload 3.2.1** - Lazy loading for performance
- **React Paginate 8.3.0** - Pagination component
- **React Select 5.8.0** - Dropdown/select component
- **React Toastify 9.1.3** - Notification system
- **Lottie React 2.3.1** - Animation library

## 📁 Project Structure

```
src/
├── Assets/          # Static assets (images, CSS, fonts)
├── Components/      # Reusable UI components
├── Config/          # Configuration files
├── HOC/             # Higher-order components
├── Hooks/           # Custom React hooks
├── Pages/           # Page components by role
│   ├── Admin/       # Admin-specific pages
│   ├── Auth/        # Authentication pages
│   ├── Doctor/      # Doctor-specific pages
│   ├── Nurse/       # Nurse-specific pages
│   ├── Physician/   # Physician-specific pages
│   └── Unauthorized.jsx
├── Routers/         # Route definitions
├── Services/        # API services and external integrations
├── Store/           # Redux store configuration
├── Utils/           # Utility functions
├── types/           # TypeScript type definitions
├── App.jsx          # Main application component
└── main.jsx         # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TelehealthConsultationSystem-Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory and add:
```env
REACT_APP_BASE_NAME=/telehealth
# Add other environment variables as needed
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## 🔧 Configuration

### Environment Variables
- `REACT_APP_BASE_NAME`: Base path for the application (default: `/telehealth`)

### Build Configuration
The project uses Vite for building with the following optimizations:
- Code splitting for better performance
- Asset optimization and hashing
- React fast refresh in development

## 🔌 Integrations

### WebEx Integration
- Video conferencing capabilities
- Meeting room creation and management
- Guest access for patients

### Zoho SalesIQ Integration
- Live chat functionality
- Department-based routing
- Operator management

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile devices

## 🔒 Security Features

- Role-based access control
- Secure authentication flows
- Encrypted communication channels
- HIPAA compliance considerations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support and questions, please contact the development team or create an issue in the repository.

---

**Built with ❤️ for modern healthcare communication**
