// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// ==================== SIGN IN / LOGIN MODAL FUNCTIONS ====================

function openSignInModal() {
    document.getElementById('signInModal').style.display = 'flex';
    showLoginForm();
}

function closeSignInModal() {
    document.getElementById('signInModal').style.display = 'none';
}

function showLoginForm() {
    document.getElementById('modalTitle').innerText = 'Login';
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('signUpForm').style.display = 'none';
    
    document.querySelectorAll('.tab-btn')[0].classList.add('active');
    document.querySelectorAll('.tab-btn')[1].classList.remove('active');
}

function showSignUpForm() {
    document.getElementById('modalTitle').innerText = 'Sign Up';
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signUpForm').style.display = 'block';
    
    document.querySelectorAll('.tab-btn')[0].classList.remove('active');
    document.querySelectorAll('.tab-btn')[1].classList.add('active');
}

function handleLogin(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    alert('Login Successful! \n\nWelcome back, ' + email + '!');
    closeSignInModal();
}

function handleSignUp(event) {
    event.preventDefault();
    const name = event.target.querySelector('input[type="text"]').value;
    const email = event.target.querySelector('input[type="email"]').value;
    alert('Sign Up Successful! \n\nWelcome, ' + name + '!\nAccount created: ' + email);
    closeSignInModal();
}

// ==================== CLASS SCHEDULE MODAL FUNCTIONS ====================

const courseData = {
    'Mathematics': {
        day: 'Monday, Wednesday, Friday',
        time: '04:00 PM - 05:00 PM',
        tutor: 'Ms Saira '
    },
    'Science': {
        day: 'Tuesday, Thursday, Saturday',
        time: '05:00 PM - 06:00 PM',
        tutor: 'Ms. Saba'
    },
    'English': {
        day: 'Sunday, Tuesday, Thursday',
        time: '03:00 PM - 04:00 PM',
        tutor: 'Ms. Saba'
    },
    'Computer Basics': {
        day: 'Monday, Tuesday, Wednesday',
        time: '06:00 PM - 07:00 PM',
        tutor: 'Ms. Saira'
    },
    'Holy Quran': {
        day: 'Saturday, Sunday',
        time: '02:00 PM - 03:30 PM',
        tutor: 'Ms. Burshra'
    }
};

function showClassDetails(courseName) {
    const modal = document.getElementById('classModal');
    const title = document.getElementById('courseTitle');
    const day = document.getElementById('classDay');
    const time = document.getElementById('classTime');
    const tutor = document.getElementById('tutorName');

    title.innerText = courseName;
    day.innerText = courseData[courseName].day;
    time.innerText = courseData[courseName].time;
    tutor.innerText = courseData[courseName].tutor;

    modal.style.display = 'flex';
}

function closeClassModal() {
    document.getElementById('classModal').style.display = 'none';
}

function confirmEnrollment() {
    const courseName = document.getElementById('courseTitle').innerText;
    const day = document.getElementById('classDay').innerText;
    const time = document.getElementById('classTime').innerText;
    const tutor = document.getElementById('tutorName').innerText;

    alert('Enrollment Confirmed! \n\nCourse: ' + courseName + '\nDays: ' + day + '\nTime: ' + time + '\nTutor: ' + tutor + '\n\nThank you for joining Smart Tuition!');
    closeClassModal();
}

// ==================== CONTACT FORM FUNCTION ====================

function sendMessage(event) {
    event.preventDefault();
    const name = event.target.querySelector('input[type="text"]').value;
    const email = event.target.querySelector('input[type="email"]').value;
    
    alert('Message Sent Successfully! \n\nThank you, ' + name + '!\nWe will contact you at ' + email + ' soon.');
    event.target.reset();
}

// ==================== CLOSE MODAL ON OUTSIDE CLICK ====================

window.onclick = function(event) {
    const signInModal = document.getElementById('signInModal');
    const classModal = document.getElementById('classModal');
    
    if (event.target == signInModal) {
        signInModal.style.display = "none";
    }
    if (event.target == classModal) {
        classModal.style.display = "none";
    }
};