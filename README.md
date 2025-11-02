# PerformanceTracker - Full-Stack Application

## Project Overview

The **PerformanceTracker** application is a comprehensive tool designed for tracking and managing user performance metrics.

---

## Architecture

The application follows a multi-page architecture with distinct functional areas:

```mermaid
flowchart LR
    LoginPage["Login Page: Authenticate users securely - API validates credentials"]
    Homepage["Homepage: Shows performance metrics - Countdown timer active - Dynamic charts shown"]
    PerformancePage["Performance Page: Log performance data - Interactive calendar input - Data stored securely"]
    AdminPanel["Admin Panel: Intermediary admin gateway"]
    AdminPage["Admin Page: Manage user accounts - Forms create entries - Secure POST used"]

    LoginPage -->|User Access| Homepage
    Homepage -->|Navigation| PerformancePage
    LoginPage -->|Admin Access| AdminPanel
    AdminPanel -->|Admin Access| AdminPage
```

### Component Flow
- **Login Page**: Serves as the secure entry point, validating user credentials through API requests
- **Homepage**: Central hub displaying user-specific performance metrics
- **Performance Page**: Interactive data entry interface with calendar-based date selection
- **Admin Panel**: Administrative gateway for user management
- **Admin Page**: Complete administrative interface for creating and managing user accounts

---

## Technical Implementation

### Development Environment

**Virtualization**
- Utilized VirtualBox to create isolated Virtual Machine environments
- Configured with bridged adapter to enable local network hosting during development
- Ensures consistent development and testing environments

**Version Control**
- Managed codebase across multiple branches using GitHub
- Implemented efficient collaboration and tracking workflows
- Maintained clear separation between development and production code

**Deployment Environments**
- **Windows Implementation**: Maintained on the main branch with Windows-specific optimizations
- **Linux Implementation**: Deployed on Ubuntu Server, maintained on the Linux-server branch
- Cross-platform compatibility ensures flexibility in deployment options

**Database Management**
- Integrated backend database environments supporting multiple database systems:
  - Microsoft SQL Server
  - MySQL Server
- Robust data storage and retrieval mechanisms

**Automation**
- **Windows**: BAT scripting for automatic table updates and maintenance tasks
- **Linux**: Bash scripting for automated database management
- Scheduled tasks ensure data consistency and system health

---

## Application Features

### 1. Login Page

![Login Page](/img/LoginPage.png)

**Functionality**
- Secure user authentication system
- API-based credential validation
- Automatic redirection upon successful login
- Real-time error messaging for failed login attempts

**Key Features**
- Clean, intuitive interface
- Username and password input fields
- Secure password handling
- Session management for authenticated users

---

### 2. Homepage

![Homepage](/img/HomepageTracker.jpeg)

**Functionality**
- Dynamic presentation of user-specific performance metrics
- Real-time data retrieval from backend servers
- Responsive navigation bar with locally stored username
- Quick access to performance tracking features

**Performance Metrics Displayed**
- **Daily Mileage**: Current day's performance data
- **Monthly Mileage**: Aggregated monthly statistics
- **Total Mileage**: Lifetime cumulative performance

**User Experience**
- Personalized dashboard with username display
- Seamless navigation to performance tracking
- Visual performance indicators and charts
- Responsive design for various screen sizes

---

### 3. Performance Page

![Performance Page](/img/TrackerPage.jpeg)

**Functionality**
- Interactive calendar-based date picker
- Custom CSS-powered day selection interface
- Direct performance data entry for specific dates
- Secure data transmission to backend database

**Technical Features**
- React DayPicker component integration
- Custom CSS styling for calendar interface
- Date validation and formatting
- API integration for data persistence

**Data Entry**
- Date-specific performance logging
- Visual feedback for selected dates
- User-friendly input forms
- Real-time validation

---

### 4. Admin Page

![Admin Page](/img/AdminPage.jpeg)

**Functionality**
- Comprehensive user account management
- New user creation interface
- Secure POST request handling
- Real-time success/error messaging

**Administrative Capabilities**
- Username creation
- Password management
- User account validation
- Bulk user operations support

**Security Features**
- Admin-only access control
- Secure API endpoints
- Input validation and sanitization
- Error handling and logging

---

## Technology Stack

### Frontend
- **React.js**: Modern, component-based UI framework
- **React Router**: Client-side routing and navigation
- **Custom CSS**: Styled components and responsive design
- **React DayPicker**: Interactive calendar component

### Backend
- **RESTful API**: Standardized API endpoints for data operations
- **Authentication System**: Secure login and session management
- **Database Integration**: MySQL

### Development Tools
- **VirtualBox**: Virtualization platform for development environments
- **GitHub**: Version control and collaboration platform
- **BAT/Bash Scripting**: Automated maintenance and deployment scripts

### Operating Systems
**Linux (Ubuntu Server)**

## Future Extensibility

The PerformanceTracker application is designed with extensibility in mind:

### Planned Features
- **Team Modes**: Collaborative performance tracking for groups and teams
- **Special Event Management**: Custom event creation and tracking capabilities

### Architecture Benefits
- Organized section directory structure
- Modular component design
- Scalable database architecture
- Clean API design for easy feature integration

---

## License

This project is part of Etienne Feyrer's portfolio. All rights reserved.

## Contact

For questions or collaboration opportunities, please reach out through the portfolio website.
