# University Management System

A comprehensive web-based University Management System built with HTML, CSS, JavaScript, and Node.js. This system provides separate dashboards for students, faculty, and administrators with modern UI/UX design and full responsiveness.

## 🌟 Features

### 🎯 Core Modules
- **Home Page** - Welcome section with university mission and values
- **Student Dashboard** - Profile management, course enrollment, grades, schedule, notifications
- **Faculty Dashboard** - Class roster, material uploads, attendance tracking, grade submission
- **Admin Panel** - User management, course management, reports, faculty assignments
- **Library Management** - Book search, borrow/return system, inventory tracking
- **Finance Management** - Tuition payments, transaction history, scholarship applications
- **Contact Page** - Contact form with university information

### 🎨 Design Features
- **Dark/Light Mode Toggle** - Persistent theme switching with localStorage
- **Responsive Design** - Optimized for mobile, tablet, and desktop
- **Modern UI** - Professional design with cards, shadows, hover effects
- **Smooth Animations** - CSS transitions and fade-in effects
- **Accessibility** - WCAG compliant with proper focus states and screen reader support

### ⚙️ Technical Features
- **Pure Vanilla JavaScript** - No frameworks, lightweight and fast
- **Local Data Storage** - Sample data stored in JavaScript objects
- **Interactive Components** - Modals, tabs, dynamic content updates
- **Form Validation** - Client-side validation with user feedback
- **Notification System** - Toast notifications for user actions

## 🚀 Getting Started

### Prerequisites
- Node.js (version 12 or higher)
- A modern web browser

### Installation & Setup

1. **Clone or download the project files**
   ```bash
   # If using git
   git clone <repository-url>
   cd university-management-system
   ```

2. **Start the server**
   ```bash
   node server.js
   ```

3. **Open your browser**
   Navigate to `http://localhost:3000`

### Alternative Setup (Static Files)
You can also run this application without Node.js by opening `index.html` directly in your browser, but using the server is recommended for the best experience.

## 🔐 Demo Login Credentials

### Student Account
- **Username:** `john.doe`
- **Password:** `password123`
- **Features:** View profile, enroll in courses, check grades, view schedule

### Faculty Account
- **Username:** `prof.wilson`
- **Password:** `faculty123`
- **Features:** Manage classes, upload materials, take attendance, submit grades

### Admin Account
- **Username:** `admin`
- **Password:** `admin123`
- **Features:** Manage users, courses, view reports, assign faculty

## 📱 Usage Guide

### Navigation
- Use the top navigation bar to switch between different modules
- Click the moon/sun icon to toggle between dark and light themes
- Click "Login" to access role-specific dashboards

### Student Dashboard
1. **Profile Tab** - Update personal information
2. **Courses Tab** - View and enroll in available courses
3. **Grades Tab** - Check academic transcript and GPA
4. **Schedule Tab** - View weekly class schedule
5. **Notifications Tab** - Read important announcements

### Faculty Dashboard
1. **My Courses** - View assigned courses
2. **Class Roster** - See enrolled students by course
3. **Materials** - Upload course materials and resources
4. **Attendance** - Take daily attendance for classes
5. **Submit Grades** - Enter and submit student grades

### Admin Panel
1. **User Management** - Add, edit, delete users (students/faculty/admin)
2. **Course Management** - Manage course catalog
3. **Reports** - View system statistics and analytics
4. **Faculty Assignments** - Assign courses to faculty members

### Library Management
- **Search Books** - Find books by title, author, or ISBN
- **Filter by Category** - Browse books by subject area
- **Borrow/Return** - Process book transactions

### Finance Management
- **Payment Processing** - Make tuition payments online
- **Transaction History** - View payment records
- **Scholarship Applications** - Apply for financial aid

## 🏗️ Project Structure

```
university-management-system/
├── index.html              # Main HTML file
├── server.js              # Node.js server
├── README.md              # Project documentation
├── styles/
│   └── main.css          # All CSS styles and themes
└── js/
    ├── data.js           # Sample data (users, courses, books, etc.)
    └── main.js           # Main JavaScript functionality
```

## 🎨 Customization

### Themes
The application supports custom themes through CSS variables. You can modify the color scheme by updating the `:root` variables in `styles/main.css`:

```css
:root {
    --primary-color: #2563eb;    /* Main brand color */
    --secondary-color: #0ea5e9;  /* Secondary accent */
    --success-color: #10b981;    /* Success states */
    --warning-color: #f59e0b;    /* Warning states */
    --error-color: #ef4444;      /* Error states */
}
```

### Adding New Features
1. **Data Structure** - Add new data objects in `js/data.js`
2. **HTML Structure** - Add new sections in `index.html`
3. **Styling** - Add corresponding CSS in `styles/main.css`
4. **Functionality** - Implement JavaScript functions in `js/main.js`

## 📱 Browser Compatibility

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Development

### File Organization
- **HTML** - Semantic structure with accessibility in mind
- **CSS** - Organized with CSS custom properties for theming
- **JavaScript** - Modular functions with clear separation of concerns
- **Data** - Centralized sample data for easy modification

### Best Practices Implemented
- Responsive design with mobile-first approach
- Semantic HTML for accessibility
- Progressive enhancement
- Clean, maintainable code structure
- Cross-browser compatibility
- Performance optimization

## 🚀 Deployment

### Local Development
```bash
node server.js
```

### Production Deployment
1. Upload all files to your web server
2. Ensure Node.js is installed on the server
3. Run `node server.js` or use a process manager like PM2
4. Configure reverse proxy (nginx/Apache) if needed

### Static Hosting
For static hosting (GitHub Pages, Netlify, etc.), you can serve the files directly without the Node.js server.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Support

If you encounter any issues or have questions:
1. Check the browser console for error messages
2. Ensure you're using a supported browser
3. Verify Node.js is properly installed
4. Check that all files are in the correct directory structure

## 🎯 Future Enhancements

- Real database integration
- User authentication with JWT
- File upload functionality
- Email notifications
- Advanced reporting and analytics
- Mobile app version
- Multi-language support
- Integration with external APIs

---

**Built with ❤️ using vanilla HTML, CSS, and JavaScript**