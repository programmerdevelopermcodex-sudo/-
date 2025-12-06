
/*
  Simple frontend logic:
  - call backend APIs for register/login
  - store JWT in localStorage
  - load lessons
*/

const API = (location.origin.replace(':4000','')) + '/api'; // adjust if server hosted elsewhere

async function apiFetch(path, method='GET', body=null, auth=true){
  const headers = { 'Content-Type':'application/json' };
  if (auth && localStorage.token) headers['Authorization'] = 'Bearer ' + localStorage.token;
  const res = await fetch(API + path, {
    method, headers, body: body ? JSON.stringify(body) : undefined
  });
  return res.json();
}

// login form
document.addEventListener('DOMContentLoaded', ()=> {
  const loginForm = document.getElementById('loginForm');
  if (loginForm){
    loginForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const res = await fetch('/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ email, password }) });
      const data = await res.json();
      if (data.token){
        localStorage.token = data.token;
        if (data.user.role === 'student') location.href = '/public/student-dashboard.html';
        else location.href = '/public/admin-dashboard.html';
      } else alert(data.message || 'خطأ في تسجيل الدخول');
    });
  }

  const signupForm = document.getElementById('signupForm');
  if (signupForm){
    signupForm.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('su_email').value;
      const password = document.getElementById('su_password').value;
      const role = document.getElementById('role').value;
      const invite = document.getElementById('invite').value;
      const res = await fetch('/api/auth/register', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ name, email, password, role, inviteCode: invite })
      });
      const data = await res.json();
      if (data.message) alert(data.message);
      location.reload();
    });
  }

  // admin new lesson
  const newLesson = document.getElementById('newLesson');
  if (newLesson){
    newLesson.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const title = document.getElementById('title').value;
      const desc = document.getElementById('desc').value;
      const url = document.getElementById('url').value;
      const res = await fetch('/api/admin/lessons', {
        method:'POST', headers:{
          'Content-Type':'application/json',
          'Authorization': 'Bearer ' + localStorage.token
        },
        body: JSON.stringify({ title, desc, url })
      });
      const data = await res.json();
      alert(data.message || 'تم');
      location.reload();
    });
  }

  // load lectures on student dashboard and index
  const loadLectures = async () => {
    const el = document.getElementById('lectures') || document.getElementById('allLectures') || document.getElementById('lecturesList');
    if (!el) return;
    const res = await fetch('/api/lessons');
    const list = await res.json();
    el.innerHTML = '';
    list.forEach(l => {
      const div = document.createElement('div'); div.className='list item';
      div.innerHTML = `<strong>${l.title}</strong><div>${l.desc||''}</div><a href="${l.url}" target="_blank">شاهد/حمل</a>`;
      el.appendChild(div);
    });
  };
  loadLectures();

  // logout buttons
  const logout = document.getElementById('logout');
  if (logout) logout.addEventListener('click', ()=> { localStorage.removeItem('token'); location.href='/public/login.html' });

});
