// ---- Utility Functions ----

function showPage(pageId) {
  document.querySelectorAll('.page').forEach(function (page) {
    page.classList.remove('active');
  });
  document.getElementById(pageId).classList.add('active');
  clearErrors();
}

function showToast(message, type) {
  var toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = 'toast ' + type + ' show';
  setTimeout(function () {
    toast.classList.remove('show');
  }, 3000);
}

function clearErrors() {
  document.querySelectorAll('.error-msg').forEach(function (el) {
    el.textContent = '';
  });
  document.querySelectorAll('.input-error').forEach(function (el) {
    el.classList.remove('input-error');
  });
}

function setError(inputId, errorId, message) {
  document.getElementById(errorId).textContent = message;
  document.getElementById(inputId).classList.add('input-error');
}

function togglePassword(inputId, btn) {
  var input = document.getElementById(inputId);
  if (input.type === 'password') {
    input.type = 'text';
    btn.textContent = 'Hide';
  } else {
    input.type = 'password';
    btn.textContent = 'Show';
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ---- Storage Helpers ----

function getStudents() {
  var data = localStorage.getItem('students');
  return data ? JSON.parse(data) : [];
}

function saveStudents(students) {
  localStorage.setItem('students', JSON.stringify(students));
}

function findStudentByEmail(email) {
  var students = getStudents();
  for (var i = 0; i < students.length; i++) {
    if (students[i].email.toLowerCase() === email.toLowerCase()) {
      return students[i];
    }
  }
  return null;
}

// ---- Registration ----

function handleRegister() {
  clearErrors();

  var name = document.getElementById('reg-name').value.trim();
  var studentId = document.getElementById('reg-student-id').value.trim();
  var email = document.getElementById('reg-email').value.trim();
  var password = document.getElementById('reg-password').value;
  var confirmPassword = document.getElementById('reg-confirm-password').value;

  var hasError = false;

  if (!name) {
    setError('reg-name', 'reg-name-error', 'Full name is required.');
    hasError = true;
  }

  if (!studentId) {
    setError('reg-student-id', 'reg-student-id-error', 'Student ID is required.');
    hasError = true;
  }

  if (!email) {
    setError('reg-email', 'reg-email-error', 'Email is required.');
    hasError = true;
  } else if (!isValidEmail(email)) {
    setError('reg-email', 'reg-email-error', 'Please enter a valid email.');
    hasError = true;
  }

  if (!password) {
    setError('reg-password', 'reg-password-error', 'Password is required.');
    hasError = true;
  } else if (password.length < 6) {
    setError('reg-password', 'reg-password-error', 'Password must be at least 6 characters.');
    hasError = true;
  }

  if (!confirmPassword) {
    setError('reg-confirm-password', 'reg-confirm-error', 'Please confirm your password.');
    hasError = true;
  } else if (password !== confirmPassword) {
    setError('reg-confirm-password', 'reg-confirm-error', 'Passwords do not match.');
    hasError = true;
  }

  if (hasError) return;

  // Check if email already registered
  if (findStudentByEmail(email)) {
    setError('reg-email', 'reg-email-error', 'This email is already registered.');
    return;
  }

  // Save the new student
  var students = getStudents();
  students.push({
    name: name,
    studentId: studentId,
    email: email,
    password: password,
    registeredAt: new Date().toLocaleDateString()
  });
  saveStudents(students);

  // Clear the form
  document.getElementById('register-form').reset();

  showToast('Account created successfully! Please sign in.', 'success');
  showPage('login-page');
}

// ---- Login ----

function handleLogin() {
  clearErrors();

  var email = document.getElementById('login-email').value.trim();
  var password = document.getElementById('login-password').value;

  var hasError = false;

  if (!email) {
    setError('login-email', 'login-email-error', 'Email is required.');
    hasError = true;
  } else if (!isValidEmail(email)) {
    setError('login-email', 'login-email-error', 'Please enter a valid email.');
    hasError = true;
  }

  if (!password) {
    setError('login-password', 'login-password-error', 'Password is required.');
    hasError = true;
  }

  if (hasError) return;

  var student = findStudentByEmail(email);

  if (!student) {
    setError('login-email', 'login-email-error', 'No account found with this email.');
    return;
  }

  if (student.password !== password) {
    setError('login-password', 'login-password-error', 'Incorrect password.');
    return;
  }

  // Login successful — show dashboard
  document.getElementById('dash-name').textContent = student.name;
  document.getElementById('dash-student-id').textContent = student.studentId;
  document.getElementById('dash-email').textContent = student.email;
  document.getElementById('dash-date').textContent = student.registeredAt;

  document.getElementById('login-form').reset();
  showToast('Welcome back, ' + student.name + '!', 'success');
  showPage('dashboard-page');
}

// ---- Logout ----

function handleLogout() {
  showToast('Signed out successfully.', 'success');
  showPage('login-page');
}
