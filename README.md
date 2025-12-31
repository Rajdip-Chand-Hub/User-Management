# User Management System

A modern, responsive React application for managing users with full CRUD (Create, Read, Update, Delete) operations. Built with React, Vite, Tailwind CSS, and React Router.

## 🚀 Features

### Core Functionality
- User List Display: View all users in a clean table format
- Add New Users: Create new user entries with form validation
- Update Users: Edit existing user information through a modal form
- Delete Users: Remove users from the list with confirmation
- Search Functionality: Search users by name or email address
- User Profile Navigation: Click on user names to view detailed profiles
- Real-time Updates: UI updates immediately after CRUD operations

### User Interface
- Modern UI: Built with Tailwind CSS for a clean, professional appearance
- Modal Forms: User-friendly modal dialogs for adding/editing users
- Loading States: Visual feedback during data fetching and operations
- Error Handling: Clear error messages for failed operations
- Empty States: Helpful messages when no users are found

### Technical Features
- Component-Based Architecture: Reusable React components
- Service Layer: Separated API logic in UserService for reusability
- State Management: Efficient state handling with React Hooks
- API Integration: RESTful API calls to JSONPlaceholder mock API
- Form Validation: Required field validation for name and email

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 16.x or higher)
- npm (version 7.x or higher) or yarn

## 🛠️ Setup Instructions

### 1. Clone the Repository
```bash
git clone <repository-url>
cd User-Management
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

## 📁 Project Structure

```
User-Management/
├── src/
│   ├── Components/
│   │   ├── Form.jsx          # Reusable form component for add/update
│   │   └── UserList.jsx      # Reusable table component for user display
│   ├── pages/
│   │   ├── UserManagement.jsx # Main user management page
│   │   └── UserProfile.jsx   # User profile detail page
│   ├── Services/
│   │   └── UserService.js    # API service functions (CRUD operations)
│   ├── App.jsx               # Main app component with routing
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles
├── public/                   # Static assets
├── package.json              # Project dependencies and scripts
├── vite.config.js           # Vite configuration
└── README.md                # Project documentation
```

## 🛠️ Technologies Used

- React 19.2.0: UI library for building user interfaces
- Vite 7.2.4: Fast build tool and development server
- React Router DOM 7.11.0: Client-side routing
- Tailwind CSS 4.1.18: Utility-first CSS framework
- ESLint: Code linting and quality assurance


## 🎯 Challenges Faced & Solutions

### Challenge 1: Component Reusability
Problem: Initially, all UI code was in a single component, making it difficult to reuse and maintain.

Solution: 
- Extracted the form into a reusable `Form.jsx` component
- Created a separate `UserList.jsx` component for the user table
- Implemented proper prop passing for data and event handlers

### Challenge 2: Service Layer Separation
Problem: API calls were mixed with component logic, making the code hard to test and reuse.

Solution:
- Created a dedicated `UserService.js` file with all API operations
- Separated business logic (API calls) from presentation logic (components)
- Made functions reusable across different components

### Challenge 3: State Management for Form Data
Problem: Managing form state for both add and update operations was complex.

Solution:
- Used a single `formData` state object for all form fields
- Implemented `editingUserId` to distinguish between add and update modes
- Created helper functions to reset and populate form data

### Challenge 4: Error Handling
Problem: API errors weren't being properly caught and displayed to users.

Solution:
- Implemented try-catch blocks in all async operations
- Added error state management
- Displayed user-friendly error messages in the UI


### Challenge 5: Submit Button State Management
Problem: Submit button remained disabled after form submission due to missing `finally` block.

Solution:
- Restructured `handleSubmit` with proper try-catch-finally blocks
- Moved `setSubmitting(false)` to the `finally` block
- Ensured button state resets regardless of success or failure

### Challenge 6: Mock API Limitations
Problem: JSONPlaceholder is a mock API that doesn't persist changes.

Solution:
- Implemented local state management to reflect changes immediately
- Added proper error handling for API failures
- Maintained optimistic UI updates for better user experience


## 🌐 API Integration

This application uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) as a mock REST API:
- GET `/users` - Fetch all users
- POST `/users` - Create a new user
- PUT `/users/:id` - Update a user
- DELETE `/users/:id` - Delete a user

Note: JSONPlaceholder is a fake REST API for testing. Changes won't persist after page refresh, but the application handles this gracefully with local state management.

## 🎨 Styling

The application uses Tailwind CSS for styling, providing:
- Responsive design utilities
- Consistent color scheme
- Modern UI components
- Smooth transitions and hover effects

