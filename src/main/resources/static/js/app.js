const API = '/api/v1/marks';
let records = [];
let currentView = 'All student records';
const $ = id => document.getElementById(id);

function notify(message) {
  const box = $('alertArea'); box.textContent = message; box.classList.add('show');
  setTimeout(() => box.classList.remove('show'), 3000);
}
async function request(url, options = {}) {
  const response = await fetch(url, {headers:{'Content-Type':'application/json'}, ...options});
  if (response.status === 204) return null;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(Object.values(data).join(', ') || `Request failed (${response.status})`);
  return data;
}
async function loadAll() {
  try { records = await request(API); currentView = 'All student records'; render(); }
  catch (e) { notify(e.message); $('marksTable').innerHTML = `<tr><td colspan="7" class="empty-row">${e.message}. Check that the Spring Boot server and database are running.</td></tr>`; }
}
function render() {
  const q = $('quickSearch').value.trim().toLowerCase();
  let rows = records.filter(r => `${r.studentName} ${r.subject}`.toLowerCase().includes(q));
  const sort = $('sortSelect').value;
  rows.sort((a,b) => sort==='high' ? b.marks-a.marks : sort==='low' ? a.marks-b.marks : sort==='name' ? a.studentName.localeCompare(b.studentName) : b.studentId-a.studentId);
  $('marksTable').innerHTML = rows.length ? rows.map(r => {
    const status = r.marks >= 75 ? ['Distinction','status-distinction'] : r.marks >= 35 ? ['Pass','status-pass'] : ['Fail','status-fail'];
    return `<tr><td>${r.studentId}</td><td class="fw-semibold">${escapeHtml(r.studentName)}</td><td>${escapeHtml(r.subject)}</td><td class="fw-semibold">${r.marks}/100</td><td>${r.examDate}</td><td><span class="status ${status[1]}">${status[0]}</span></td><td><button class="action-btn edit-btn" title="Edit" onclick="editRecord(${r.studentId})">✎</button><button class="action-btn delete-btn" title="Delete" onclick="deleteRecord(${r.studentId})">▣</button></td></tr>`;
  }).join('') : '<tr><td colspan="7" class="empty-row">No student records found.</td></tr>';
  $('recordCount').textContent = `Showing ${rows.length} of ${records.length} records`;
  $('tableSubtitle').textContent = currentView;
  updateStats();
}
function updateStats() {
  const count = records.length, total = records.reduce((s,r)=>s+r.marks,0);
  $('totalCount').textContent = count;
  $('averageMarks').textContent = count ? (total/count).toFixed(1) : '—';
  $('highestMarks').textContent = count ? `${Math.max(...records.map(r=>r.marks))}/100` : '—';
  $('passCount').textContent = records.filter(r=>r.marks>=35).length;
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function resetForm() { $('markForm').reset(); $('studentId').value=''; $('formTitle').textContent='Add Student Marks'; $('saveBtn').textContent='Save Record'; }
$('markForm').addEventListener('submit', async e => {
  e.preventDefault();
  const id = $('studentId').value;
  const payload = {studentName:$('studentName').value.trim(),subject:$('subject').value.trim(),marks:Number($('marks').value),examDate:$('examDate').value};
  // Accept letters and normal name separators; reject digits and other symbols.
  const studentNamePattern = /^[\p{L}]+(?:[ .'-][\p{L}]+)*$/u;
  if (!payload.studentName) return notify('Student name is required.');
  if (!studentNamePattern.test(payload.studentName)) {
    $('studentName').focus();
    return notify('Invalid student name. Use letters only; numbers are not allowed (example: Kavita Kirikiri).');
  }
  if (!payload.subject || !payload.examDate || !Number.isInteger(payload.marks) || payload.marks<0 || payload.marks>100) return notify('Enter valid details. Marks must be between 0 and 100.');
  try {
    await request(id ? `${API}/${id}` : API, {method:id?'PUT':'POST',body:JSON.stringify(payload)});
    notify(id?'Student record updated successfully.':'Student record added successfully.'); resetForm(); await loadAll();
  } catch(err) { notify(err.message); }
});
window.editRecord = async id => {
  try { const r = await request(`${API}/${id}`); $('studentId').value=r.studentId; $('studentName').value=r.studentName; $('subject').value=r.subject; $('marks').value=r.marks; $('examDate').value=r.examDate; $('formTitle').textContent='Update Student Marks'; $('saveBtn').textContent='Update Record'; $('formPanel').scrollIntoView({behavior:'smooth'}); }
  catch(e) { notify(e.message); }
};
window.deleteRecord = async id => {
  if (!confirm(`Delete student mark record #${id}? This action cannot be undone.`)) return;
  try { await request(`${API}/${id}`,{method:'DELETE'}); notify('Record deleted successfully.'); await loadAll(); }
  catch(e) { notify(e.message); }
};
$('resetBtn').addEventListener('click', resetForm);
$('newRecordBtn').addEventListener('click', () => { resetForm(); $('formPanel').scrollIntoView({behavior:'smooth'}); $('studentName').focus(); });
$('refreshBtn').addEventListener('click', loadAll);
$('showAllBtn').addEventListener('click', loadAll);
$('quickSearch').addEventListener('input', render);
$('sortSelect').addEventListener('change', render);
$('thresholdBtn').addEventListener('click', async () => {
  const value=$('minMarks').value; if(value==='' || Number(value)<0 || Number(value)>100) return notify('Enter minimum marks from 0 to 100.');
  try { records=await request(`${API}/reports/threshold?minMarks=${encodeURIComponent(value)}`); currentView=`Marks greater than or equal to ${value}`; render(); }
  catch(e) { notify(e.message); }
});
$('subjectBtn').addEventListener('click', async () => {
  const value=$('subjectFilter').value.trim(); if(!value) return notify('Enter a subject name.');
  try { records=await request(`${API}/reports/subject?subject=${encodeURIComponent(value)}`); currentView=`Subject report: ${value}`; render(); }
  catch(e) { notify(e.message); }
});
$('topBtn').addEventListener('click', async () => {
  const value=Number($('topLimit').value); if(!Number.isInteger(value)||value<1||value>100) return notify('Top scorer limit must be from 1 to 100.');
  try { records=await request(`${API}/reports/top?limit=${value}`); currentView=`Top ${value} scorers`; render(); }
  catch(e) { notify(e.message); }
});
loadAll();
