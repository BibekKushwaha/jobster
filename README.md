📋 Overview
Jobster is a full-featured job tracking application built with React and Redux Toolkit. This application helps users manage their job applications, track application statuses, and visualize job search statistics.

✨ Features
🔐 Authentication
User registration and login

Protected routes with authentication

Demo mode with test credentials

📊 Dashboard
Interactive statistics dashboard

Visual charts for monthly applications

Job status tracking (pending, interview, declined)

💼 Job Management
Add new job applications

Edit existing job entries

Delete jobs from the list

View all jobs in a paginated list

🔍 Search & Filtering
Search jobs by position

Filter by job status and type

Sort jobs by various criteria

Debounced search for better performance

📱 Responsive Design
Mobile-friendly interface

Sidebar navigation

Clean, modern UI with styled components

🛠️ Tech Stack
Frontend
React - UI library

Redux Toolkit - State management

React Router v6 - Navigation

Styled Components - CSS-in-JS styling

React Icons - Icon library

Recharts - Data visualization

React Toastify - Notifications

Axios - HTTP client

Moment.js - Date formatting

Backend API
Custom REST API for job tracking

JWT authentication

MongoDB database

🚀 Getting Started
Prerequisites
Node.js (v14 or higher)

npm or yarn

Installation
Clone the repository:

bash
git clone <repository-url>
cd jobster
Install dependencies:

bash
npm install
Start the development server:

bash
npm start
Open your browser and visit:

text
http://localhost:3000
📁 Project Structure
text
jobster/
├── src/
│   ├── components/          # Reusable components
│   ├── features/           # Redux slices and thunks
│   │   ├── user/          # User authentication
│   │   ├── job/           # Single job operations
│   │   └── allJobs/       # All jobs operations
│   ├── pages/             # Page components
│   │   ├── dashboard/     # Dashboard pages
│   │   ├── Landing.js     # Landing page
│   │   ├── Register.js    # Registration page
│   │   └── Error.js       # Error page
│   ├── assets/            # Images and styles
│   │   ├── images/        # Image assets
│   │   └── wrappers/      # Styled component wrappers
│   ├── utils/             # Utility functions
│   ├── store.js           # Redux store configuration
│   └── App.js             # Main application component
🔐 Authentication
Demo Credentials
Email: testUser@test.com

Password: secret

Features
User registration with validation

Secure login with JWT tokens

Auto-login from localStorage

Protected routes

Logout functionality

💼 Job Features
Job Status
Jobs can have one of three statuses:

Pending - Application submitted

Interview - Interview scheduled

Declined - Application rejected

Job Types
Full-time

Part-time

Remote

Internship

📊 Statistics & Charts
Dashboard Stats
Total applications

Interviews scheduled

Jobs declined

Visualizations
Area chart for monthly applications

Bar chart for application trends

Responsive charts that adapt to screen size

🔍 Search & Filtering Capabilities
Search Options
Search by job position

Filter by job status

Filter by job type

Sort by date (latest/oldest)

Sort alphabetically (A-Z/Z-A)

Features
Debounced search input

Persistent filters

Clear all filters option

Paginated results

🎨 Styling
Design Principles
Clean, modern interface

Consistent color scheme

Responsive design

Accessible components

Styled Components
Component-specific styles

No CSS class conflicts

Dynamic styling based on props

Theme consistency

🚦 State Management
Redux Toolkit Setup
Centralized store

Slices for different features

Async thunks for API calls

Optimized re-renders

State Structure
User authentication state

Job creation/editing state

All jobs with filters

Statistics and charts data

🔧 API Integration
Endpoints Used
Authentication (register/login)

Job CRUD operations

Statistics retrieval

User profile updates

Error Handling
Network error handling

Authentication error handling

User-friendly error messages

Toast notifications

🧪 Testing Features
Demo Mode
Pre-filled test account

Sample job data

Read-only operations for demo

Validation
Form validation

Required field checks

Error boundary implementation

📱 Responsive Design
Breakpoints
Mobile-first approach

Tablet optimizations

Desktop enhancements

Components
Collapsible sidebar

Responsive tables

Adaptive charts

Mobile-friendly forms

🚀 Deployment
The application is deployed on Netlify and can be accessed at:
https://redux-toolkit-jobster.netlify.app/

📚 Learning Resources
This project is part of a comprehensive React course that covers:

React fundamentals

Redux Toolkit

Modern React patterns

API integration

Deployment strategies

🤝 Contributing
While this is a course project, contributions are welcome. Please ensure:

Code follows existing patterns

Tests are added for new features

Documentation is updated

📄 License
This project is created for educational purposes as part of a React course.

🙏 Acknowledgments
John Smilga for the comprehensive React course

React and Redux communities

All contributors to the open-source libraries used





