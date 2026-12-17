// Sample team data. Edit this array to add or update dashboard members.
const teamMembers = [
  {name:'Aarav Sharma',email:'aarav@example.com',department:'Development',role:'Frontend Developer',status:'Active',score:92},
  {name:'Priya Patel',email:'priya@example.com',department:'Design',role:'UI/UX Designer',status:'Active',score:88},
  {name:'Rohan Deshmukh',email:'rohan@example.com',department:'Analytics',role:'Data Analyst',status:'On Leave',score:76},
  {name:'Sneha Joshi',email:'sneha@example.com',department:'Marketing',role:'Marketing Executive',status:'Active',score:95},
  {name:'Kabir Khan',email:'kabir@example.com',department:'Development',role:'Backend Developer',status:'Active',score:84},
  {name:'Ananya Rao',email:'ananya@example.com',department:'Design',role:'Graphic Designer',status:'On Leave',score:71},
  {name:'Vikram Singh',email:'vikram@example.com',department:'Analytics',role:'Business Analyst',status:'Active',score:90},
  {name:'Meera Kulkarni',email:'meera@example.com',department:'Marketing',role:'Content Strategist',status:'Active',score:82},
  {name:'Ishaan Gupta',email:'ishaan@example.com',department:'Development',role:'JavaScript Developer',status:'Active',score:79}
];

const rows = document.getElementById('memberRows');
const searchInput = document.getElementById('searchInput');
const departmentFilter = document.getElementById('departmentFilter');
const statusFilter = document.getElementById('statusFilter');
const sortFilter = document.getElementById('sortFilter');

function renderDashboard() {
  const query = searchInput.value.trim().toLowerCase();
  const department = departmentFilter.value;
  const status = statusFilter.value;

  let filtered = teamMembers.filter(member => {
    const matchesSearch = `${member.name} ${member.role} ${member.email}`.toLowerCase().includes(query);
    const matchesDepartment = department === 'all' || member.department === department;
    const matchesStatus = status === 'all' || member.status === status;
    return matchesSearch && matchesDepartment && matchesStatus;
  });

  if (sortFilter.value === 'score-high') filtered.sort((a,b) => b.score-a.score);
  else if (sortFilter.value === 'score-low') filtered.sort((a,b) => a.score-b.score);
  else filtered.sort((a,b) => a.name.localeCompare(b.name));

  rows.innerHTML = filtered.map(member => `
    <tr>
      <td><div class="person"><span class="avatar">${member.name.split(' ').map(part=>part[0]).slice(0,2).join('')}</span><span><strong>${member.name}</strong><small>${member.email}</small></span></div></td>
      <td>${member.department}</td>
      <td>${member.role}</td>
      <td><span class="pill ${member.status==='On Leave'?'leave':''}">${member.status}</span></td>
      <td><div class="progress"><div class="track"><span style="width:${member.score}%"></span></div><b>${member.score}%</b></div></td>
    </tr>`).join('');

  document.getElementById('emptyState').hidden = filtered.length !== 0;
  document.getElementById('resultCount').textContent = `Showing ${filtered.length} of ${teamMembers.length} members`;
  document.getElementById('totalCount').textContent = teamMembers.length;
  document.getElementById('activeCount').textContent = teamMembers.filter(m => m.status === 'Active').length;
  const average = Math.round(teamMembers.reduce((sum,m)=>sum+m.score,0)/teamMembers.length);
  document.getElementById('averageScore').textContent = `${average}%`;
}

[searchInput, departmentFilter, statusFilter, sortFilter].forEach(control => {
  control.addEventListener(control === searchInput ? 'input' : 'change', renderDashboard);
});

document.getElementById('resetBtn').addEventListener('click', () => {
  searchInput.value = '';
  departmentFilter.value = 'all';
  statusFilter.value = 'all';
  sortFilter.value = 'name';
  renderDashboard();
});

renderDashboard();