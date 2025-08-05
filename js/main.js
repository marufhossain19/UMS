// Main JavaScript file for University Management System

// Global variables
let currentUser = null;
let currentUserType = null;
let currentTheme = localStorage.getItem('theme') || 'light';

// Initialize the application
document.addEventListener('DOMContentLoaded', function () {
    console.log('DOM loaded, initializing application...');
    initializeTheme();
    initializeNavigation();
    initializeEventListeners();
    loadSampleData();
    showPage('home');
});

// Theme Management
function initializeTheme() {
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const themeIcon = document.querySelector('#themeToggle i');
    if (themeIcon) {
        themeIcon.className = currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Navigation Management
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetPage = this.getAttribute('href').substring(1);
            showPage(targetPage);
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });

    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        targetPage.style.display = 'block';
    }
}// Event 
Listeners
function initializeEventListeners() {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    const loginBtn = document.getElementById('loginBtn');
    if (loginBtn) {
        loginBtn.addEventListener('click', showLogin);
    }

    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('click', function (e) {
            e.preventDefault();
            const tabId = this.getAttribute('data-tab');
            showTab(tabId);
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Tab Management
function showTab(tabId) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    const targetTab = document.getElementById(tabId);
    if (targetTab) {
        targetTab.classList.add('active');
    }
}

// Modal Management
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}

function showLogin() {
    showModal('loginModal');
}

// Authentication
function handleLogin() {
    const userType = document.getElementById('userType').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (!username || !password) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    const userArray = users[userType + 's'] || users[userType];
    const user = userArray.find(u => u.username === username && u.password === password);

    if (user) {
        currentUser = user;
        currentUserType = userType;
        closeModal('loginModal');
        showNotification(`Welcome, ${user.name}!`, 'success');

        if (userType === 'student') {
            showPage('student');
            loadStudentData();
        } else if (userType === 'faculty') {
            showPage('faculty');
            loadFacultyData();
        } else if (userType === 'admin') {
            showPage('admin');
            loadAdminData();
        }

        const loginBtn = document.getElementById('loginBtn');
        loginBtn.textContent = 'Logout';
        loginBtn.onclick = handleLogout;
    } else {
        showNotification('Invalid credentials', 'error');
    }
}

function handleLogout() {
    currentUser = null;
    currentUserType = null;
    showPage('home');
    const loginBtn = document.getElementById('loginBtn');
    loginBtn.textContent = 'Login';
    loginBtn.onclick = showLogin;
    showNotification('Logged out successfully', 'info');
}//Load Sample Data
function loadSampleData() {
    loadStudentData();
    loadLibraryBooks();
    loadFinanceData();
}

// Student Dashboard Functions
function loadStudentData() {
    const student = currentUser || users.students[0];
    const studentNameEl = document.getElementById('studentName');
    const profileNameEl = document.getElementById('profileName');
    const studentIdEl = document.getElementById('studentId');
    const profileEmailEl = document.getElementById('profileEmail');
    const departmentEl = document.getElementById('department');

    if (studentNameEl) studentNameEl.textContent = `Welcome, ${student.name}`;
    if (profileNameEl) profileNameEl.value = student.name;
    if (studentIdEl) studentIdEl.value = student.id;
    if (profileEmailEl) profileEmailEl.value = student.email;
    if (departmentEl) departmentEl.value = student.department;

    loadCourses();
    loadGrades();
    loadSchedule();
    loadNotifications();
}

function loadCourses() {
    const coursesGrid = document.getElementById('coursesGrid');
    if (!coursesGrid) return;

    const student = currentUser || users.students[0];
    coursesGrid.innerHTML = '';

    courses.forEach(course => {
        const isEnrolled = course.enrolledStudents.includes(student.id);
        const enrolledCount = course.enrolledStudents.length;
        const availableSpots = course.capacity - enrolledCount;

        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';

        courseCard.innerHTML = `
            <h4>${course.name}</h4>
            <p><strong>Code:</strong> ${course.id}</p>
            <p><strong>Instructor:</strong> ${course.instructor}</p>
            <p><strong>Credits:</strong> ${course.credits}</p>
            <p><strong>Schedule:</strong> ${course.schedule}</p>
            <p><strong>Section:</strong> ${course.section}</p>
            <p><strong>Enrolled:</strong> ${enrolledCount}/${course.capacity} (${availableSpots} spots available)</p>
            <p>${course.description}</p>
            <div style="margin-top: 1rem;">
                <span class="course-status ${isEnrolled ? 'enrolled' : 'available'}">
                    ${isEnrolled ? 'Enrolled' : availableSpots > 0 ? 'Available' : 'Full'}
                </span>
                ${!isEnrolled && availableSpots > 0 ? `<button class="btn btn-primary" style="margin-left: 1rem; padding: 0.5rem 1rem;" onclick="enrollCourse('${course.id}')">Enroll</button>` : ''}
                ${isEnrolled ? `<button class="btn btn-secondary" style="margin-left: 1rem; padding: 0.5rem 1rem;" onclick="dropCourse('${course.id}')">Drop</button>` : ''}
            </div>
        `;

        coursesGrid.appendChild(courseCard);
    });
}

function loadGrades() {
    const gradesTableBody = document.getElementById('gradesTableBody');
    if (!gradesTableBody) return;

    const student = currentUser || users.students[0];
    gradesTableBody.innerHTML = '';

    student.grades.forEach(grade => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${grade.course}</td>
            <td>${grade.credits}</td>
            <td>${grade.finalGrade || grade.grade}</td>
            <td>${grade.gpa.toFixed(2)}</td>
        `;
        gradesTableBody.appendChild(row);
    });
} function loadSchedule() {
    const scheduleGrid = document.getElementById('scheduleGrid');
    if (!scheduleGrid) return;

    scheduleGrid.innerHTML = '';

    schedule.forEach(day => {
        const dayElement = document.createElement('div');
        dayElement.className = 'schedule-day';

        dayElement.innerHTML = `
            <h4>${day.day}</h4>
            ${day.events.map(event => `
                <div class="schedule-event">
                    <div>${event.time}</div>
                    <div>${event.course}</div>
                    <div>${event.room}</div>
                </div>
            `).join('')}
        `;

        scheduleGrid.appendChild(dayElement);
    });
}

function loadNotifications() {
    const notificationsList = document.getElementById('notificationsList');
    if (!notificationsList) return;

    notificationsList.innerHTML = '';

    notifications.forEach(notification => {
        const notificationElement = document.createElement('div');
        notificationElement.className = `notification ${notification.type}`;

        notificationElement.innerHTML = `
            <h4>${notification.title}</h4>
            <p>${notification.message}</p>
            <small>Date: ${notification.date}</small>
            <div style="margin-top: 0.5rem;">
                <span class="course-status ${notification.read ? 'enrolled' : 'available'}">
                    ${notification.read ? 'Read' : 'Unread'}
                </span>
                ${!notification.read ? `<button class="btn btn-primary" style="margin-left: 1rem; padding: 0.25rem 0.75rem; font-size: 0.875rem;" onclick="markAsRead(${notification.id})">Mark as Read</button>` : ''}
            </div>
        `;

        notificationsList.appendChild(notificationElement);
    });
}

// Faculty Dashboard Functions
function loadFacultyData() {
    const faculty = currentUser || users.faculty[0];
    const facultyNameEl = document.getElementById('facultyName');
    if (facultyNameEl) {
        facultyNameEl.textContent = `Welcome, ${faculty.name}`;
    }
    loadFacultyCourses(faculty);
    populateFacultyDropdowns();
}

function loadFacultyCourses(faculty) {
    const facultyCoursesGrid = document.getElementById('facultyCoursesGrid');
    if (!facultyCoursesGrid) return;

    facultyCoursesGrid.innerHTML = '';

    const facultyCourses = courses.filter(course => faculty.courses.includes(course.id));

    facultyCourses.forEach(course => {
        const enrolledCount = course.enrolledStudents.length;
        const availableSpots = course.capacity - enrolledCount;

        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';

        courseCard.innerHTML = `
            <h4>${course.name}</h4>
            <p><strong>Code:</strong> ${course.id}</p>
            <p><strong>Section:</strong> ${course.section}</p>
            <p><strong>Credits:</strong> ${course.credits}</p>
            <p><strong>Schedule:</strong> ${course.schedule}</p>
            <p><strong>Enrolled:</strong> ${enrolledCount}/${course.capacity} (${availableSpots} spots available)</p>
            <p>${course.description}</p>
            <div style="margin-top: 1rem;">
                <button class="btn btn-primary" style="padding: 0.5rem 1rem; margin-right: 0.5rem;" onclick="showStudentEnrollmentModal('${course.id}')">Enroll Students</button>
                <button class="btn btn-secondary" style="padding: 0.5rem 1rem;" onclick="viewCourseRoster('${course.id}')">View Roster</button>
            </div>
        `;

        facultyCoursesGrid.appendChild(courseCard);
    });
} function populateFacultyDropdowns() {
    const faculty = currentUser || users.faculty[0];
    const facultyCourses = courses.filter(course => faculty.courses.includes(course.id));

    const dropdowns = ['rosterCourseSelect', 'materialCourse', 'attendanceCourseSelect', 'gradesCourseSelect'];
    dropdowns.forEach(dropdownId => {
        const dropdown = document.getElementById(dropdownId);
        if (dropdown) {
            dropdown.innerHTML = '<option value="">Select a course</option>';
            facultyCourses.forEach(course => {
                dropdown.innerHTML += `<option value="${course.id}">${course.name} (${course.section})</option>`;
            });

            if (dropdownId === 'rosterCourseSelect') {
                dropdown.addEventListener('change', loadClassRoster);
            } else if (dropdownId === 'attendanceCourseSelect') {
                dropdown.addEventListener('change', loadAttendanceList);
            } else if (dropdownId === 'gradesCourseSelect') {
                dropdown.addEventListener('change', loadGradesSubmission);
            }
        }
    });
}

function loadClassRoster() {
    const courseId = document.getElementById('rosterCourseSelect').value;
    const rosterTableBody = document.getElementById('rosterTableBody');

    if (!courseId || !rosterTableBody) {
        if (rosterTableBody) rosterTableBody.innerHTML = '';
        return;
    }

    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const enrolledStudents = course.enrolledStudents.map(studentId => {
        return users.students.find(s => s.id === studentId);
    }).filter(student => student !== undefined);

    rosterTableBody.innerHTML = '';
    enrolledStudents.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.department}</td>
            <td><span class="section-badge">${student.section}</span></td>
        `;
        rosterTableBody.appendChild(row);
    });

    if (enrolledStudents.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="5" style="text-align: center; color: var(--text-secondary);">No students enrolled in this course</td>';
        rosterTableBody.appendChild(row);
    }
}

// Faculty Student Enrollment Functions
function showStudentEnrollmentModal(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const availableStudents = users.students.filter(student =>
        !course.enrolledStudents.includes(student.id)
    );

    if (availableStudents.length === 0) {
        showNotification('All students are already enrolled in this course', 'info');
        return;
    }

    const modalContent = `
        <div class="modal" id="enrollmentModal" style="display: block;">
            <div class="modal-content">
                <span class="close" onclick="closeEnrollmentModal()">&times;</span>
                <h2>Enroll Students in ${course.name}</h2>
                <div class="form-group">
                    <label>Select Students to Enroll:</label>
                    <div id="studentCheckboxes" style="max-height: 300px; overflow-y: auto; border: 1px solid var(--border-color); padding: 1rem; border-radius: var(--border-radius);">
                        ${availableStudents.map(student => `
                            <label style="display: block; margin-bottom: 0.5rem; cursor: pointer;">
                                <input type="checkbox" value="${student.id}" style="margin-right: 0.5rem;">
                                ${student.name} (${student.id}) - ${student.department}
                            </label>
                        `).join('')}
                    </div>
                </div>
                <div style="margin-top: 1rem;">
                    <button class="btn btn-primary" onclick="enrollSelectedStudents('${courseId}')">Enroll Selected</button>
                    <button class="btn btn-secondary" onclick="closeEnrollmentModal()" style="margin-left: 1rem;">Cancel</button>
                </div>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalContent);
}

function closeEnrollmentModal() {
    const modal = document.getElementById('enrollmentModal');
    if (modal) {
        modal.remove();
    }
}

function enrollSelectedStudents(courseId) {
    const checkboxes = document.querySelectorAll('#studentCheckboxes input[type="checkbox"]:checked');
    const selectedStudentIds = Array.from(checkboxes).map(cb => cb.value);

    if (selectedStudentIds.length === 0) {
        showNotification('Please select at least one student', 'warning');
        return;
    }

    const course = courses.find(c => c.id === courseId);
    const availableSpots = course.capacity - course.enrolledStudents.length;

    if (selectedStudentIds.length > availableSpots) {
        showNotification(`Only ${availableSpots} spots available in this course`, 'error');
        return;
    }

    selectedStudentIds.forEach(studentId => {
        if (!course.enrolledStudents.includes(studentId)) {
            course.enrolledStudents.push(studentId);

            const student = users.students.find(s => s.id === studentId);
            if (student && !student.enrolledCourses.includes(courseId)) {
                student.enrolledCourses.push(courseId);
            }
        }
    });

    showNotification(`Successfully enrolled ${selectedStudentIds.length} students`, 'success');
    closeEnrollmentModal();

    const faculty = currentUser || users.faculty[0];
    loadFacultyCourses(faculty);
}// Admin Panel Functions
function loadAdminData() {
    const admin = currentUser || users.admin[0];
    const adminNameEl = document.getElementById('adminName');
    if (adminNameEl) {
        adminNameEl.textContent = `Welcome, ${admin.name}`;
    }
    loadUsersTable();
    loadAdminCourses();
    loadReports();
    loadFacultyAssignments();
}

function loadUsersTable() {
    const usersTableBody = document.getElementById('usersTableBody');
    if (!usersTableBody) return;

    usersTableBody.innerHTML = '';

    const allUsers = [
        ...users.students.map(u => ({ ...u, type: 'Student' })),
        ...users.faculty.map(u => ({ ...u, type: 'Faculty' })),
        ...users.admin.map(u => ({ ...u, type: 'Admin' }))
    ];

    allUsers.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.type}</td>
            <td>
                <button class="btn btn-secondary" style="padding: 0.25rem 0.5rem; margin-right: 0.5rem;" onclick="editUser('${user.id}')">Edit</button>
                <button class="btn" style="padding: 0.25rem 0.5rem; background: var(--error-color); color: white;" onclick="deleteUser('${user.id}')">Delete</button>
            </td>
        `;
        usersTableBody.appendChild(row);
    });
}

function loadAdminCourses() {
    const adminCoursesGrid = document.getElementById('adminCoursesGrid');
    if (!adminCoursesGrid) return;

    adminCoursesGrid.innerHTML = '';

    courses.forEach(course => {
        const enrolledCount = course.enrolledStudents.length;
        const availableSpots = course.capacity - enrolledCount;
        const enrolledStudentNames = course.enrolledStudents.map(studentId => {
            const student = users.students.find(s => s.id === studentId);
            return student ? student.name : studentId;
        }).join(', ') || 'No students enrolled';

        const courseCard = document.createElement('div');
        courseCard.className = 'course-card';

        courseCard.innerHTML = `
            <h4>${course.name}</h4>
            <p><strong>Code:</strong> ${course.id}</p>
            <p><strong>Department:</strong> ${course.department}</p>
            <p><strong>Instructor:</strong> ${course.instructor}</p>
            <p><strong>Section:</strong> ${course.section}</p>
            <p><strong>Credits:</strong> ${course.credits}</p>
            <p><strong>Schedule:</strong> ${course.schedule}</p>
            <p><strong>Capacity:</strong> ${course.capacity}</p>
            <p><strong>Enrolled:</strong> ${enrolledCount} (${availableSpots} spots available)</p>
            <p><strong>Status:</strong> <span class="course-status ${course.status === 'active' ? 'available' : 'enrolled'}">${course.status}</span></p>
            <details style="margin-top: 0.5rem;">
                <summary style="cursor: pointer; font-weight: 500;">Enrolled Students</summary>
                <p style="margin-top: 0.5rem; font-size: 0.875rem;">${enrolledStudentNames}</p>
            </details>
            <div style="margin-top: 1rem;">
                <button class="btn btn-secondary" style="padding: 0.5rem 1rem; margin-right: 0.5rem;" onclick="editCourse('${course.id}')">Edit</button>
                <button class="btn btn-primary" style="padding: 0.5rem 1rem; margin-right: 0.5rem;" onclick="manageCourseEnrollment('${course.id}')">Manage Enrollment</button>
                <button class="btn" style="padding: 0.5rem 1rem; background: var(--error-color); color: white;" onclick="deleteCourse('${course.id}')">Delete</button>
            </div>
        `;

        adminCoursesGrid.appendChild(courseCard);
    });
}

function loadReports() {
    const totalStudentsEl = document.getElementById('totalStudents');
    const totalFacultyEl = document.getElementById('totalFaculty');
    const totalCoursesEl = document.getElementById('totalCourses');
    const totalEnrollmentsEl = document.getElementById('totalEnrollments');

    if (totalStudentsEl) totalStudentsEl.textContent = users.students.length;
    if (totalFacultyEl) totalFacultyEl.textContent = users.faculty.length;
    if (totalCoursesEl) totalCoursesEl.textContent = courses.length;

    const totalEnrollments = courses.reduce((total, course) =>
        total + course.enrolledStudents.length, 0
    );
    if (totalEnrollmentsEl) totalEnrollmentsEl.textContent = totalEnrollments;
}

function loadFacultyAssignments() {
    const assignmentsTableBody = document.getElementById('assignmentsTableBody');
    if (!assignmentsTableBody) return;

    assignmentsTableBody.innerHTML = '';

    users.faculty.forEach(faculty => {
        const row = document.createElement('tr');
        const assignedCourses = faculty.courses.map(courseId => {
            const course = courses.find(c => c.id === courseId);
            return course ? `${course.name} (${course.section})` : courseId;
        }).join(', ') || 'No courses assigned';

        row.innerHTML = `
            <td>${faculty.name}</td>
            <td>${faculty.department}</td>
            <td>${assignedCourses}</td>
            <td>
                <button class="btn btn-primary" style="padding: 0.25rem 0.5rem; margin-right: 0.5rem;" onclick="manageFacultyAssignment('${faculty.id}')">Manage Courses</button>
                <button class="btn btn-secondary" style="padding: 0.25rem 0.5rem;" onclick="toggleEnrollmentPermission('${faculty.id}')">${faculty.canEnrollStudents ? 'Disable' : 'Enable'} Enrollment</button>
            </td>
        `;
        assignmentsTableBody.appendChild(row);
    });
}// Library Functions
function loadLibraryBooks() {
    const booksGrid = document.getElementById('booksGrid');
    if (!booksGrid) return;

    booksGrid.innerHTML = '';

    books.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'course-card';

        bookCard.innerHTML = `
            <h4>${book.title}</h4>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>ISBN:</strong> ${book.isbn}</p>
            <p><strong>Category:</strong> ${book.category}</p>
            <p><strong>Location:</strong> ${book.location}</p>
            <div style="margin-top: 1rem;">
                <span class="course-status ${book.available ? 'available' : 'enrolled'}">
                    ${book.available ? 'Available' : 'Borrowed'}
                </span>
                ${!book.available ? `<p style="font-size: 0.875rem; margin-top: 0.5rem;">Due: ${book.dueDate}</p>` : ''}
            </div>
        `;

        booksGrid.appendChild(bookCard);
    });
}

function searchBooks() {
    const searchTerm = document.getElementById('bookSearch').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;

    let filteredBooks = books;

    if (searchTerm) {
        filteredBooks = filteredBooks.filter(book =>
            book.title.toLowerCase().includes(searchTerm) ||
            book.author.toLowerCase().includes(searchTerm) ||
            book.isbn.includes(searchTerm)
        );
    }

    if (category) {
        filteredBooks = filteredBooks.filter(book => book.category === category);
    }

    const booksGrid = document.getElementById('booksGrid');
    if (!booksGrid) return;

    booksGrid.innerHTML = '';

    filteredBooks.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.className = 'course-card';

        bookCard.innerHTML = `
            <h4>${book.title}</h4>
            <p><strong>Author:</strong> ${book.author}</p>
            <p><strong>ISBN:</strong> ${book.isbn}</p>
            <p><strong>Category:</strong> ${book.category}</p>
            <p><strong>Location:</strong> ${book.location}</p>
            <div style="margin-top: 1rem;">
                <span class="course-status ${book.available ? 'available' : 'enrolled'}">
                    ${book.available ? 'Available' : 'Borrowed'}
                </span>
                ${!book.available ? `<p style="font-size: 0.875rem; margin-top: 0.5rem;">Due: ${book.dueDate}</p>` : ''}
            </div>
        `;

        booksGrid.appendChild(bookCard);
    });
}

function handleLibraryAction() {
    const studentId = document.getElementById('borrowStudentId').value;
    const bookId = document.getElementById('borrowBookId').value;
    const action = document.getElementById('libraryAction').value;

    if (!studentId || !bookId) {
        showNotification('Please fill in all fields', 'error');
        return;
    }

    const book = books.find(b => b.id === bookId);
    const student = users.students.find(s => s.id === studentId);

    if (!book) {
        showNotification('Book not found', 'error');
        return;
    }

    if (!student) {
        showNotification('Student not found', 'error');
        return;
    }

    if (action === 'borrow') {
        if (!book.available) {
            showNotification('Book is not available', 'error');
            return;
        }
        book.available = false;
        book.borrowedBy = studentId;
        book.dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        showNotification('Book borrowed successfully!', 'success');
    } else {
        if (book.available) {
            showNotification('Book is not currently borrowed', 'error');
            return;
        }
        book.available = true;
        delete book.borrowedBy;
        delete book.dueDate;
        showNotification('Book returned successfully!', 'success');
    }

    loadLibraryBooks();

    document.getElementById('borrowStudentId').value = '';
    document.getElementById('borrowBookId').value = '';
}

// Finance Functions
function loadFinanceData() {
    const transactionsTableBody = document.getElementById('transactionsTableBody');
    if (!transactionsTableBody) return;

    transactionsTableBody.innerHTML = '';

    financeData.transactions.forEach(transaction => {
        const row = document.createElement('tr');
        const amountColor = transaction.amount > 0 ? 'var(--success-color)' : 'var(--error-color)';

        row.innerHTML = `
            <td>${transaction.date}</td>
            <td>${transaction.description}</td>
            <td style="color: ${amountColor};">${transaction.amount > 0 ? '+' : ''}$${Math.abs(transaction.amount).toLocaleString()}</td>
            <td>${transaction.type}</td>
        `;
        transactionsTableBody.appendChild(row);
    });
}

function processPayment() {
    const amount = document.getElementById('paymentAmount').value;
    const method = document.getElementById('paymentMethod').value;
    const cardNumber = document.getElementById('cardNumber').value;
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;

    if (!amount || !cardNumber || !expiryDate || !cvv) {
        showNotification('Please fill in all payment details', 'error');
        return;
    }

    if (parseFloat(amount) > 5000) {
        showNotification('Payment amount exceeds maximum limit', 'error');
        return;
    }

    showNotification('Payment processed successfully!', 'success');

    document.getElementById('paymentAmount').value = '';
    document.getElementById('cardNumber').value = '';
    document.getElementById('expiryDate').value = '';
    document.getElementById('cvv').value = '';
}

function submitScholarshipApplication() {
    const type = document.getElementById('scholarshipType').value;
    const gpa = document.getElementById('applicantGPA').value;
    const essay = document.getElementById('scholarshipEssay').value;

    if (!gpa || !essay) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    if (parseFloat(gpa) < 0 || parseFloat(gpa) > 4) {
        showNotification('Please enter a valid GPA (0.0 - 4.0)', 'error');
        return;
    }

    showNotification('Scholarship application submitted successfully!', 'success');

    document.getElementById('applicantGPA').value = '';
    document.getElementById('scholarshipEssay').value = '';
}

// Contact Functions
function submitContactForm() {
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const subject = document.getElementById('contactSubject').value;
    const message = document.getElementById('contactMessage').value;

    if (!name || !email || !message) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    showNotification('Message sent successfully! We will get back to you soon.', 'success');

    document.getElementById('contactName').value = '';
    document.getElementById('contactEmail').value = '';
    document.getElementById('contactMessage').value = '';
}// Utility Functions
function enrollCourse(courseId) {
    const student = currentUser || users.students[0];
    const course = courses.find(c => c.id === courseId);

    if (!course) {
        showNotification('Course not found', 'error');
        return;
    }

    if (course.enrolledStudents.length >= course.capacity) {
        showNotification('Course is full', 'error');
        return;
    }

    if (!course.enrolledStudents.includes(student.id)) {
        course.enrolledStudents.push(student.id);

        if (!student.enrolledCourses.includes(courseId)) {
            student.enrolledCourses.push(courseId);
        }

        showNotification('Successfully enrolled in course!', 'success');
        loadCourses();
    }
}

function dropCourse(courseId) {
    if (!confirm('Are you sure you want to drop this course?')) {
        return;
    }

    const student = currentUser || users.students[0];
    const course = courses.find(c => c.id === courseId);

    if (course && student) {
        course.enrolledStudents = course.enrolledStudents.filter(id => id !== student.id);
        student.enrolledCourses = student.enrolledCourses.filter(id => id !== courseId);

        showNotification('Successfully dropped from course!', 'success');
        loadCourses();
    }
}

function markAsRead(notificationId) {
    const notification = notifications.find(n => n.id === notificationId);
    if (notification) {
        notification.read = true;
        showNotification('Notification marked as read', 'success');
        loadNotifications();
    }
}

function updateProfile() {
    const name = document.getElementById('profileName').value;
    const email = document.getElementById('profileEmail').value;

    if (currentUser) {
        currentUser.name = name;
        currentUser.email = email;
    }

    showNotification('Profile updated successfully!', 'success');
}

function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

function uploadMaterial() {
    const course = document.getElementById('materialCourse').value;
    const title = document.getElementById('materialTitle').value;
    const description = document.getElementById('materialDescription').value;

    if (!course || !title || !description) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    showNotification('Material uploaded successfully!', 'success');

    document.getElementById('materialTitle').value = '';
    document.getElementById('materialDescription').value = '';
    document.getElementById('materialFile').value = '';
}

function saveAttendance() {
    const courseId = document.getElementById('attendanceCourseSelect').value;
    const date = document.getElementById('attendanceDate').value;

    if (!courseId || !date) {
        showNotification('Please select course and date', 'error');
        return;
    }

    showNotification('Attendance saved successfully!', 'success');
}

function submitGrades() {
    const courseId = document.getElementById('gradesCourseSelect').value;

    if (!courseId) {
        showNotification('Please select a course', 'error');
        return;
    }

    showNotification('Grades submitted successfully!', 'success');
}

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.position = 'fixed';
    notification.style.top = '100px';
    notification.style.right = '20px';
    notification.style.zIndex = '3000';
    notification.style.minWidth = '300px';
    notification.style.boxShadow = 'var(--shadow-lg)';

    notification.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center;">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" style="background: none; border: none; color: var(--text-primary); cursor: pointer; font-size: 1.2rem;">&times;</button>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Placeholder functions for admin actions
function showAddUserModal() {
    showNotification('Add User modal would open here', 'info');
}

function showAddCourseModal() {
    showNotification('Add Course modal would open here', 'info');
}

function editUser(userId) {
    showNotification(`Edit user ${userId} functionality would be implemented here`, 'info');
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        showNotification(`User ${userId} deleted successfully`, 'success');
    }
}

function editCourse(courseId) {
    showNotification(`Edit course ${courseId} functionality would be implemented here`, 'info');
}

function deleteCourse(courseId) {
    if (confirm('Are you sure you want to delete this course?')) {
        showNotification(`Course ${courseId} deleted successfully`, 'success');
    }
}

function manageCourseEnrollment(courseId) {
    showNotification('Course enrollment management modal would open here', 'info');
}

function manageFacultyAssignment(facultyId) {
    showNotification('Faculty assignment management modal would open here', 'info');
}

function toggleEnrollmentPermission(facultyId) {
    const faculty = users.faculty.find(f => f.id === facultyId);
    if (faculty) {
        faculty.canEnrollStudents = !faculty.canEnrollStudents;
        showNotification(`Enrollment permission ${faculty.canEnrollStudents ? 'enabled' : 'disabled'} for ${faculty.name}`, 'success');
        loadFacultyAssignments();
    }
}

function filterUsers() {
    loadUsersTable();
}

function loadAttendanceList() {
    const courseId = document.getElementById('attendanceCourseSelect').value;
    const attendanceList = document.getElementById('attendanceList');

    if (!courseId || !attendanceList) {
        if (attendanceList) attendanceList.innerHTML = '';
        return;
    }

    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const enrolledStudents = course.enrolledStudents.map(studentId => {
        return users.students.find(s => s.id === studentId);
    }).filter(student => student !== undefined);

    attendanceList.innerHTML = '';
    enrolledStudents.forEach(student => {
        const attendanceItem = document.createElement('div');
        attendanceItem.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 0.5rem; border: 1px solid var(--border-color); border-radius: var(--border-radius); margin-bottom: 0.5rem;';

        attendanceItem.innerHTML = `
            <span>${student.name} (${student.id})</span>
            <div>
                <label style="margin-right: 1rem;">
                    <input type="radio" name="attendance_${student.id}" value="present" checked> Present
                </label>
                <label>
                    <input type="radio" name="attendance_${student.id}" value="absent"> Absent
                </label>
            </div>
        `;

        attendanceList.appendChild(attendanceItem);
    });

    if (enrolledStudents.length === 0) {
        attendanceList.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No students enrolled in this course</p>';
    }
}

function loadGradesSubmission() {
    const courseId = document.getElementById('gradesCourseSelect').value;
    const gradesSubmissionBody = document.getElementById('gradesSubmissionBody');

    if (!courseId || !gradesSubmissionBody) {
        if (gradesSubmissionBody) gradesSubmissionBody.innerHTML = '';
        return;
    }

    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    const enrolledStudents = course.enrolledStudents.map(studentId => {
        return users.students.find(s => s.id === studentId);
    }).filter(student => student !== undefined);

    gradesSubmissionBody.innerHTML = '';
    enrolledStudents.forEach(student => {
        const currentGrade = student.grades.find(g => g.course === courseId);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.section}</td>
            <td>${currentGrade ? currentGrade.finalGrade || currentGrade.grade : 'N/A'}</td>
            <td>
                <select id="grade_${student.id}">
                    <option value="">Select Grade</option>
                    <option value="A">A</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B">B</option>
                    <option value="B-">B-</option>
                    <option value="C+">C+</option>
                    <option value="C">C</option>
                    <option value="C-">C-</option>
                    <option value="D">D</option>
                    <option value="F">F</option>
                </select>
            </td>
        `;
        gradesSubmissionBody.appendChild(row);
    });

    if (enrolledStudents.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="5" style="text-align: center; color: var(--text-secondary);">No students enrolled in this course</td>';
        gradesSubmissionBody.appendChild(row);
    }
}

// Close modals when clicking outside
window.addEventListener('click', function (event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// Handle form submissions
document.addEventListener('submit', function (e) {
    e.preventDefault();
});// Enhanced Grading System Functions
function loadGradesSubmission() {
    const courseId = document.getElementById('gradesCourseSelect').value;
    const sectionFilter = document.getElementById('sectionFilter').value;
    const gradesSubmissionBody = document.getElementById('gradesSubmissionBody');

    if (!courseId || !gradesSubmissionBody) {
        if (gradesSubmissionBody) gradesSubmissionBody.innerHTML = '';
        return;
    }

    const course = courses.find(c => c.id === courseId);
    if (!course) return;

    let enrolledStudents = course.enrolledStudents.map(studentId => {
        return users.students.find(s => s.id === studentId);
    }).filter(student => student !== undefined);

    // Filter by section if selected
    if (sectionFilter) {
        enrolledStudents = enrolledStudents.filter(student => student.section === sectionFilter);
    }

    gradesSubmissionBody.innerHTML = '';
    enrolledStudents.forEach(student => {
        const currentGrade = student.grades.find(g => g.course === courseId);
        const components = currentGrade ? currentGrade.components : {
            quiz: { score: '', maxScore: 100, weight: 20 },
            assignment: { score: '', maxScore: 100, weight: 25 },
            presentation: { score: '', maxScore: 100, weight: 15 },
            midterm: { score: '', maxScore: 100, weight: 20 },
            final: { score: '', maxScore: 100, weight: 20 }
        };

        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td><span class="section-badge">${student.section}</span></td>
            <td><input type="number" id="quiz_${student.id}" value="${components.quiz.score}" min="0" max="100" style="width: 60px;" onchange="calculateFinalGrade('${student.id}')"></td>
            <td><input type="number" id="assignment_${student.id}" value="${components.assignment.score}" min="0" max="100" style="width: 60px;" onchange="calculateFinalGrade('${student.id}')"></td>
            <td><input type="number" id="presentation_${student.id}" value="${components.presentation.score}" min="0" max="100" style="width: 60px;" onchange="calculateFinalGrade('${student.id}')"></td>
            <td><input type="number" id="midterm_${student.id}" value="${components.midterm.score}" min="0" max="100" style="width: 60px;" onchange="calculateFinalGrade('${student.id}')"></td>
            <td><input type="number" id="final_${student.id}" value="${components.final.score}" min="0" max="100" style="width: 60px;" onchange="calculateFinalGrade('${student.id}')"></td>
            <td>
                <span id="finalGrade_${student.id}" class="final-grade">${currentGrade ? currentGrade.finalGrade : 'N/A'}</span>
                <div style="font-size: 0.8em; color: var(--text-secondary);" id="percentage_${student.id}">
                    ${currentGrade ? calculatePercentage(currentGrade.components) + '%' : '0%'}
                </div>
            </td>
            <td>
                <button class="btn btn-primary" style="padding: 0.25rem 0.5rem;" onclick="saveIndividualGrade('${student.id}', '${courseId}')">Save</button>
            </td>
        `;
        gradesSubmissionBody.appendChild(row);
    });

    if (enrolledStudents.length === 0) {
        const row = document.createElement('tr');
        row.innerHTML = '<td colspan="10" style="text-align: center; color: var(--text-secondary);">No students found for the selected criteria</td>';
        gradesSubmissionBody.appendChild(row);
    }
}

function calculatePercentage(components) {
    let totalScore = 0;
    let totalWeight = 0;

    Object.values(components).forEach(component => {
        if (component.score !== '' && component.score !== null && !isNaN(component.score)) {
            totalScore += (component.score / component.maxScore) * component.weight;
            totalWeight += component.weight;
        }
    });

    return totalWeight > 0 ? Math.round(totalScore) : 0;
}

function calculateFinalGrade(studentId) {
    const quiz = parseFloat(document.getElementById(`quiz_${studentId}`).value) || 0;
    const assignment = parseFloat(document.getElementById(`assignment_${studentId}`).value) || 0;
    const presentation = parseFloat(document.getElementById(`presentation_${studentId}`).value) || 0;
    const midterm = parseFloat(document.getElementById(`midterm_${studentId}`).value) || 0;
    const final = parseFloat(document.getElementById(`final_${studentId}`).value) || 0;

    const components = {
        quiz: { score: quiz, maxScore: 100, weight: 20 },
        assignment: { score: assignment, maxScore: 100, weight: 25 },
        presentation: { score: presentation, maxScore: 100, weight: 15 },
        midterm: { score: midterm, maxScore: 100, weight: 20 },
        final: { score: final, maxScore: 100, weight: 20 }
    };

    const percentage = calculatePercentage(components);
    const letterGrade = getLetterGrade(percentage);

    document.getElementById(`finalGrade_${studentId}`).textContent = letterGrade;
    document.getElementById(`percentage_${studentId}`).textContent = percentage + '%';
}

function getLetterGrade(percentage) {
    if (percentage >= 97) return 'A+';
    if (percentage >= 93) return 'A';
    if (percentage >= 90) return 'A-';
    if (percentage >= 87) return 'B+';
    if (percentage >= 83) return 'B';
    if (percentage >= 80) return 'B-';
    if (percentage >= 77) return 'C+';
    if (percentage >= 73) return 'C';
    if (percentage >= 70) return 'C-';
    if (percentage >= 67) return 'D+';
    if (percentage >= 65) return 'D';
    return 'F';
}

function getGPA(letterGrade) {
    const gradeMap = {
        'A+': 4.0, 'A': 4.0, 'A-': 3.7,
        'B+': 3.3, 'B': 3.0, 'B-': 2.7,
        'C+': 2.3, 'C': 2.0, 'C-': 1.7,
        'D+': 1.3, 'D': 1.0, 'F': 0.0
    };
    return gradeMap[letterGrade] || 0.0;
}

function saveIndividualGrade(studentId, courseId) {
    const student = users.students.find(s => s.id === studentId);
    const course = courses.find(c => c.id === courseId);

    if (!student || !course) return;

    const quiz = parseFloat(document.getElementById(`quiz_${studentId}`).value) || 0;
    const assignment = parseFloat(document.getElementById(`assignment_${studentId}`).value) || 0;
    const presentation = parseFloat(document.getElementById(`presentation_${studentId}`).value) || 0;
    const midterm = parseFloat(document.getElementById(`midterm_${studentId}`).value) || 0;
    const final = parseFloat(document.getElementById(`final_${studentId}`).value) || 0;

    const components = {
        quiz: { score: quiz, maxScore: 100, weight: 20 },
        assignment: { score: assignment, maxScore: 100, weight: 25 },
        presentation: { score: presentation, maxScore: 100, weight: 15 },
        midterm: { score: midterm, maxScore: 100, weight: 20 },
        final: { score: final, maxScore: 100, weight: 20 }
    };

    const percentage = calculatePercentage(components);
    const letterGrade = getLetterGrade(percentage);
    const gpa = getGPA(letterGrade);

    // Find existing grade or create new one
    let gradeIndex = student.grades.findIndex(g => g.course === courseId);
    const gradeData = {
        course: courseId,
        credits: course.credits,
        finalGrade: letterGrade,
        gpa: gpa,
        components: components
    };

    if (gradeIndex >= 0) {
        student.grades[gradeIndex] = gradeData;
    } else {
        student.grades.push(gradeData);
    }

    showNotification(`Grade saved for ${student.name}: ${letterGrade} (${percentage}%)`, 'success');
}

function submitAllGrades() {
    const courseId = document.getElementById('gradesCourseSelect').value;
    if (!courseId) {
        showNotification('Please select a course', 'error');
        return;
    }

    const course = courses.find(c => c.id === courseId);
    const sectionFilter = document.getElementById('sectionFilter').value;

    let enrolledStudents = course.enrolledStudents.map(studentId => {
        return users.students.find(s => s.id === studentId);
    }).filter(student => student !== undefined);

    if (sectionFilter) {
        enrolledStudents = enrolledStudents.filter(student => student.section === sectionFilter);
    }

    let savedCount = 0;
    enrolledStudents.forEach(student => {
        saveIndividualGrade(student.id, courseId);
        savedCount++;
    });

    showNotification(`Successfully saved grades for ${savedCount} students`, 'success');
}

// Add CSS for enhanced grading system
const gradingCSS = `
.section-badge {
    background: var(--primary-color);
    color: white;
    padding: 0.2rem 0.5rem;
    border-radius: 12px;
    font-size: 0.75rem;
    font-weight: 500;
}

.final-grade {
    font-weight: bold;
    color: var(--primary-color);
    font-size: 1.1em;
}

.grades-table input[type="number"] {
    border: 1px solid var(--border-color);
    border-radius: 4px;
    padding: 0.25rem;
    text-align: center;
    background: var(--bg-primary);
    color: var(--text-primary);
}

.grades-table input[type="number"]:focus {
    outline: none;
    border-color: var(--primary-color);
    box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.1);
}

@media (max-width: 768px) {
    .grades-table {
        overflow-x: auto;
    }
    
    .grades-table table {
        min-width: 800px;
        font-size: 0.8rem;
    }
    
    .grades-table input[type="number"] {
        width: 50px !important;
    }
}
`;

// Inject the CSS
if (!document.getElementById('grading-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'grading-styles';
    styleSheet.textContent = gradingCSS;
    document.head.appendChild(styleSheet);
}