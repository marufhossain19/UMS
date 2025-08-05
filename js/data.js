// Sample data for the University Management System

// Users data
const users = {
    students: [
        {
            id: 'STU001',
            username: 'john.doe',
            password: 'password123',
            name: 'John Doe',
            email: 'john.doe@university.edu',
            department: 'Computer Science',
            year: 3,
            section: 'A',
            currentGPA: 3.75,
            enrolledCourses: ['CS101', 'CS201', 'MATH301'],
            semesterGPAs: [
                { semester: 'Fall 2023', gpa: 3.6, credits: 15 },
                { semester: 'Spring 2024', gpa: 3.8, credits: 16 },
                { semester: 'Fall 2024', gpa: 3.9, credits: 15 },
                { semester: 'Spring 2025', gpa: 3.75, credits: 10 }
            ],
            grades: [
                {
                    course: 'CS101',
                    credits: 3,
                    finalGrade: 'A',
                    gpa: 4.0,
                    components: {
                        quiz: { score: 85, maxScore: 100, weight: 20 },
                        assignment: { score: 92, maxScore: 100, weight: 25 },
                        presentation: { score: 88, maxScore: 100, weight: 15 },
                        midterm: { score: 87, maxScore: 100, weight: 20 },
                        final: { score: 90, maxScore: 100, weight: 20 }
                    }
                },
                {
                    course: 'CS201',
                    credits: 4,
                    finalGrade: 'B+',
                    gpa: 3.5,
                    components: {
                        quiz: { score: 78, maxScore: 100, weight: 20 },
                        assignment: { score: 85, maxScore: 100, weight: 25 },
                        presentation: { score: 82, maxScore: 100, weight: 15 },
                        midterm: { score: 80, maxScore: 100, weight: 20 },
                        final: { score: 83, maxScore: 100, weight: 20 }
                    }
                },
                {
                    course: 'MATH301',
                    credits: 3,
                    finalGrade: 'A-',
                    gpa: 3.7,
                    components: {
                        quiz: { score: 88, maxScore: 100, weight: 20 },
                        assignment: { score: 90, maxScore: 100, weight: 25 },
                        presentation: { score: 85, maxScore: 100, weight: 15 },
                        midterm: { score: 89, maxScore: 100, weight: 20 },
                        final: { score: 87, maxScore: 100, weight: 20 }
                    }
                }
            ]
        },
        {
            id: 'STU002',
            username: 'jane.smith',
            password: 'password123',
            name: 'Jane Smith',
            email: 'jane.smith@university.edu',
            department: 'Business Administration',
            year: 2,
            section: 'B',
            currentGPA: 3.85,
            enrolledCourses: ['BUS101', 'ECON201'],
            semesterGPAs: [
                { semester: 'Fall 2023', gpa: 3.7, credits: 12 },
                { semester: 'Spring 2024', gpa: 3.9, credits: 15 },
                { semester: 'Fall 2024', gpa: 3.95, credits: 14 },
                { semester: 'Spring 2025', gpa: 3.85, credits: 6 }
            ],
            grades: [
                {
                    course: 'BUS101',
                    credits: 3,
                    finalGrade: 'A',
                    gpa: 4.0,
                    components: {
                        quiz: { score: 95, maxScore: 100, weight: 20 },
                        assignment: { score: 88, maxScore: 100, weight: 25 },
                        presentation: { score: 92, maxScore: 100, weight: 15 },
                        midterm: { score: 90, maxScore: 100, weight: 20 },
                        final: { score: 93, maxScore: 100, weight: 20 }
                    }
                },
                {
                    course: 'ECON201',
                    credits: 3,
                    finalGrade: 'A-',
                    gpa: 3.7,
                    components: {
                        quiz: { score: 82, maxScore: 100, weight: 20 },
                        assignment: { score: 87, maxScore: 100, weight: 25 },
                        presentation: { score: 85, maxScore: 100, weight: 15 },
                        midterm: { score: 88, maxScore: 100, weight: 20 },
                        final: { score: 86, maxScore: 100, weight: 20 }
                    }
                }
            ]
        },
        {
            id: 'STU003',
            username: 'mike.johnson',
            password: 'password123',
            name: 'Mike Johnson',
            email: 'mike.johnson@university.edu',
            department: 'Computer Science',
            year: 2,
            section: 'B',
            currentGPA: 3.45,
            enrolledCourses: ['CS301'],
            semesterGPAs: [
                { semester: 'Fall 2023', gpa: 3.2, credits: 14 },
                { semester: 'Spring 2024', gpa: 3.5, credits: 16 },
                { semester: 'Fall 2024', gpa: 3.6, credits: 15 },
                { semester: 'Spring 2025', gpa: 3.45, credits: 3 }
            ],
            grades: []
        },
        {
            id: 'STU004',
            username: 'sarah.davis',
            password: 'password123',
            name: 'Sarah Davis',
            email: 'sarah.davis@university.edu',
            department: 'Mathematics',
            year: 3,
            section: 'A',
            currentGPA: 3.92,
            enrolledCourses: ['MATH401'],
            semesterGPAs: [
                { semester: 'Fall 2023', gpa: 3.8, credits: 15 },
                { semester: 'Spring 2024', gpa: 3.95, credits: 16 },
                { semester: 'Fall 2024', gpa: 4.0, credits: 15 },
                { semester: 'Spring 2025', gpa: 3.92, credits: 4 }
            ],
            grades: []
        }
    ],
    faculty: [
        {
            id: 'FAC001',
            username: 'prof.wilson',
            password: 'faculty123',
            name: 'Dr. Sarah Wilson',
            email: 'sarah.wilson@university.edu',
            department: 'Computer Science',
            courses: ['CS101', 'CS201', 'CS301'],
            title: 'Professor',
            canEnrollStudents: true
        },
        {
            id: 'FAC002',
            username: 'prof.johnson',
            password: 'faculty123',
            name: 'Dr. Michael Johnson',
            email: 'michael.johnson@university.edu',
            department: 'Mathematics',
            courses: ['MATH301', 'MATH401'],
            title: 'Associate Professor',
            canEnrollStudents: true
        },
        {
            id: 'FAC003',
            username: 'prof.brown',
            password: 'faculty123',
            name: 'Prof. Lisa Brown',
            email: 'lisa.brown@university.edu',
            department: 'Business Administration',
            courses: ['BUS101'],
            title: 'Assistant Professor',
            canEnrollStudents: true
        },
        {
            id: 'FAC004',
            username: 'prof.davis',
            password: 'faculty123',
            name: 'Dr. Robert Davis',
            email: 'robert.davis@university.edu',
            department: 'Economics',
            courses: ['ECON201'],
            title: 'Professor',
            canEnrollStudents: true
        }
    ],
    admin: [
        {
            id: 'ADM001',
            username: 'admin',
            password: 'admin123',
            name: 'System Administrator',
            email: 'admin@university.edu',
            role: 'Super Admin'
        }
    ]
};

// Courses data
const courses = [
    {
        id: 'CS101',
        name: 'Introduction to Programming',
        department: 'Computer Science',
        credits: 3,
        instructor: 'Dr. Sarah Wilson',
        instructorId: 'FAC001',
        schedule: 'Mon, Wed, Fri 10:00-11:00',
        capacity: 30,
        enrolledStudents: ['STU001'], // Array of enrolled student IDs
        description: 'Basic programming concepts using Python',
        section: 'A',
        semester: 'Spring 2025',
        status: 'active'
    },
    {
        id: 'CS201',
        name: 'Data Structures',
        department: 'Computer Science',
        credits: 4,
        instructor: 'Dr. Sarah Wilson',
        instructorId: 'FAC001',
        schedule: 'Tue, Thu 14:00-16:00',
        capacity: 25,
        enrolledStudents: ['STU001'], // Array of enrolled student IDs
        description: 'Advanced data structures and algorithms',
        section: 'A',
        semester: 'Spring 2025',
        status: 'active'
    },
    {
        id: 'MATH301',
        name: 'Calculus III',
        department: 'Mathematics',
        credits: 3,
        instructor: 'Dr. Michael Johnson',
        instructorId: 'FAC002',
        schedule: 'Mon, Wed, Fri 09:00-10:00',
        capacity: 35,
        enrolledStudents: ['STU001', 'STU002'], // Array of enrolled student IDs
        description: 'Multivariable calculus and vector analysis',
        section: 'A',
        semester: 'Spring 2025',
        status: 'active'
    },
    {
        id: 'BUS101',
        name: 'Business Fundamentals',
        department: 'Business Administration',
        credits: 3,
        instructor: 'Prof. Lisa Brown',
        instructorId: 'FAC003',
        schedule: 'Tue, Thu 11:00-12:30',
        capacity: 40,
        enrolledStudents: ['STU002'], // Array of enrolled student IDs
        description: 'Introduction to business principles',
        section: 'A',
        semester: 'Spring 2025',
        status: 'active'
    },
    {
        id: 'ECON201',
        name: 'Microeconomics',
        department: 'Economics',
        credits: 3,
        instructor: 'Dr. Robert Davis',
        instructorId: 'FAC004',
        schedule: 'Mon, Wed 13:00-14:30',
        capacity: 30,
        enrolledStudents: ['STU002'], // Array of enrolled student IDs
        description: 'Principles of microeconomic theory',
        section: 'A',
        semester: 'Spring 2025',
        status: 'active'
    },
    {
        id: 'CS301',
        name: 'Database Systems',
        department: 'Computer Science',
        credits: 3,
        instructor: 'Dr. Sarah Wilson',
        instructorId: 'FAC001',
        schedule: 'Mon, Wed 15:00-16:30',
        capacity: 25,
        enrolledStudents: [], // Array of enrolled student IDs
        description: 'Database design and management systems',
        section: 'B',
        semester: 'Spring 2025',
        status: 'active'
    },
    {
        id: 'MATH401',
        name: 'Advanced Calculus',
        department: 'Mathematics',
        credits: 4,
        instructor: 'Dr. Michael Johnson',
        instructorId: 'FAC002',
        schedule: 'Tue, Thu 16:00-18:00',
        capacity: 20,
        enrolledStudents: [], // Array of enrolled student IDs
        description: 'Advanced topics in calculus and analysis',
        section: 'A',
        semester: 'Spring 2025',
        status: 'active'
    }
];

// Library books data
const books = [
    {
        id: 'BK001',
        title: 'Introduction to Algorithms',
        author: 'Thomas H. Cormen',
        isbn: '978-0262033848',
        category: 'Computer Science',
        available: true,
        location: 'CS Section - Shelf A1'
    },
    {
        id: 'BK002',
        title: 'Clean Code',
        author: 'Robert C. Martin',
        isbn: '978-0132350884',
        category: 'Computer Science',
        available: false,
        location: 'CS Section - Shelf A2',
        borrowedBy: 'STU001',
        dueDate: '2025-01-15'
    },
    {
        id: 'BK003',
        title: 'Principles of Economics',
        author: 'N. Gregory Mankiw',
        isbn: '978-1305585126',
        category: 'Economics',
        available: true,
        location: 'ECON Section - Shelf B1'
    },
    {
        id: 'BK004',
        title: 'Calculus: Early Transcendentals',
        author: 'James Stewart',
        isbn: '978-1285741550',
        category: 'Mathematics',
        available: true,
        location: 'MATH Section - Shelf C1'
    }
];

// Notifications data
const notifications = [
    {
        id: 1,
        type: 'info',
        title: 'Course Registration Open',
        message: 'Registration for Spring 2025 semester is now open.',
        date: '2025-01-05',
        read: false
    },
    {
        id: 2,
        type: 'warning',
        title: 'Library Book Due',
        message: 'Your borrowed book "Clean Code" is due on January 15, 2025.',
        date: '2025-01-03',
        read: false
    },
    {
        id: 3,
        type: 'success',
        title: 'Grade Posted',
        message: 'Your grade for CS201 has been posted.',
        date: '2025-01-02',
        read: true
    },
    {
        id: 4,
        type: 'info',
        title: 'Campus Event',
        message: 'Annual Tech Symposium on January 20, 2025.',
        date: '2025-01-01',
        read: true
    }
];

// Schedule data
const schedule = [
    {
        day: 'Monday',
        events: [
            { time: '09:00-10:00', course: 'MATH301', room: 'Room 101' },
            { time: '10:00-11:00', course: 'CS101', room: 'Lab 201' },
            { time: '13:00-14:30', course: 'ECON201', room: 'Room 305' }
        ]
    },
    {
        day: 'Tuesday',
        events: [
            { time: '11:00-12:30', course: 'BUS101', room: 'Room 205' },
            { time: '14:00-16:00', course: 'CS201', room: 'Lab 301' }
        ]
    },
    {
        day: 'Wednesday',
        events: [
            { time: '09:00-10:00', course: 'MATH301', room: 'Room 101' },
            { time: '10:00-11:00', course: 'CS101', room: 'Lab 201' },
            { time: '13:00-14:30', course: 'ECON201', room: 'Room 305' }
        ]
    },
    {
        day: 'Thursday',
        events: [
            { time: '11:00-12:30', course: 'BUS101', room: 'Room 205' },
            { time: '14:00-16:00', course: 'CS201', room: 'Lab 301' }
        ]
    },
    {
        day: 'Friday',
        events: [
            { time: '09:00-10:00', course: 'MATH301', room: 'Room 101' },
            { time: '10:00-11:00', course: 'CS101', room: 'Lab 201' }
        ]
    },
    {
        day: 'Saturday',
        events: []
    },
    {
        day: 'Sunday',
        events: []
    }
];

// Finance data
const financeData = {
    tuition: {
        total: 15000,
        paid: 10000,
        due: 5000,
        dueDate: '2025-02-15'
    },
    transactions: [
        {
            id: 'TXN001',
            date: '2024-12-15',
            description: 'Tuition Payment - Fall 2024',
            amount: -5000,
            type: 'payment'
        },
        {
            id: 'TXN002',
            date: '2024-11-01',
            description: 'Merit Scholarship',
            amount: 2000,
            type: 'credit'
        },
        {
            id: 'TXN003',
            date: '2024-08-15',
            description: 'Tuition Payment - Fall 2024',
            amount: -5000,
            type: 'payment'
        }
    ],
    scholarships: [
        {
            id: 'SCH001',
            name: 'Academic Excellence Scholarship',
            amount: 2000,
            status: 'awarded',
            semester: 'Fall 2024'
        },
        {
            id: 'SCH002',
            name: 'STEM Leadership Grant',
            amount: 1500,
            status: 'pending',
            semester: 'Spring 2025'
        }
    ]
};

// Export data for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        users,
        courses,
        books,
        notifications,
        schedule,
        financeData
    };
}