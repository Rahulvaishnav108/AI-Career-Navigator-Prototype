// ── STATE ──
const tags = { skills: [], interests: [] };
let chatHistory = [];
let profile = {};

// ── NAVIGATION ──
function showSection(id, btn) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (btn) btn.classList.add('active');
}

// ── TAGS ──
function addTag(e, list, inputId) {
  if (e.key === 'Enter' || e.key === ',') {
    e.preventDefault();
    const val = e.target.value.trim().replace(/,$/, '');
    if (val && !tags[list].includes(val)) {
      tags[list].push(val);
      renderTags(list);
    }
    e.target.value = '';
    updateProgress();
  }
}
function quickTag(val, list, inputId) {
  if (!tags[list].includes(val)) {
    tags[list].push(val);
    renderTags(list);
    updateProgress();
  }
}
function removeTag(list, idx) {
  tags[list].splice(idx, 1);
  renderTags(list);
  updateProgress();
}
function renderTags(list) {
  const wrap = document.getElementById(list === 'skills' ? 'skillsWrap' : 'interestsWrap');
  const inp = document.getElementById(list === 'skills' ? 'skillInput' : 'intInput');
  const old = wrap.querySelectorAll('.tag');
  old.forEach(t => t.remove());
  tags[list].forEach((t, i) => {
    const el = document.createElement('span');
    el.className = 'tag';
    el.innerHTML = `${t} <span class="tag-remove" onclick="removeTag('${list}',${i})">×</span>`;
    wrap.insertBefore(el, inp);
  });
}

// ── PROGRESS ──
function updateProgress() {
  const fields = ['p_name','p_edu','p_field','p_exp','p_goal','p_bio'];
  const filled = fields.filter(f => document.getElementById(f).value.trim()).length;
  const pct = Math.round((filled / fields.length) * 100);
  document.getElementById('profileProgress').style.width = pct + '%';
}

// ── SAVE PROFILE ──
function saveProfile() {
  profile = {
    name: document.getElementById('p_name').value,
    edu: document.getElementById('p_edu').value,
    field: document.getElementById('p_field').value,
    exp: document.getElementById('p_exp').value,
    goal: document.getElementById('p_goal').value,
    bio: document.getElementById('p_bio').value,
    skills: [...tags.skills],
    interests: [...tags.interests],
    timeline: document.getElementById('p_timeline').value
  };
  alert('✅ Profile saved! Now explore Roadmap, Skill Gap, or Job Match.');
}

// ── AUTO-FILL ──
function fillFromProfile(section) {
  if (!profile.name) { alert('Please save your profile first!'); return; }
  if (section === 'roadmap') {
    document.getElementById('r_current').value = `${profile.edu} - ${profile.field}`;
    document.getElementById('r_target').value = profile.goal;
    document.getElementById('r_skills').value = profile.skills.join(', ');
  } else if (section === 'skills') {
    document.getElementById('sg_have').value = profile.skills.join(', ');
    document.getElementById('sg_target').value = profile.goal;
  } else if (section === 'jobs') {
    document.getElementById('j_skills').value = profile.skills.join(', ');
    document.getElementById('j_target').value = profile.goal;
  }
}

// ── CHIP SELECT ──
function selChip(el, groupId) {
  document.querySelectorAll(`#${groupId} .chip`).forEach(c => c.classList.remove('sel'));
  el.classList.add('sel');
}

// ── API CALL ──
async function callClaude(systemPrompt, userPrompt, onChunk) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1500,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }]
    })
  });
  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  const text = data.content.map(b => b.text || '').join('');
  return text;
}

// ── RENDER MARKDOWN-LITE ──
function renderMarkdown(text) {
  return text
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^---$/gm, '<hr>')
    .replace(/\n/g, '<br>');
}

// ── ROADMAP ──
async function generateRoadmap() {
  const current = document.getElementById('r_current').value.trim();
  const target = document.getElementById('r_target').value.trim();
  const skills = document.getElementById('r_skills').value.trim();
  if (!current || !target) { alert('Please fill in your current status and target role.'); return; }

  const btn = document.getElementById('roadmapBtn');
  btn.disabled = true; btn.textContent = 'Generating...';
  const box = document.getElementById('roadmapResult');
  const content = document.getElementById('roadmapContent');
  box.style.display = 'block';
  content.innerHTML = '<div class="loading"><div class="spinner"></div> Building your personalised roadmap…</div>';

  try {
    const sys = `You are an expert career counsellor with deep knowledge of the tech job market. Generate detailed, actionable, personalised career roadmaps. Use markdown headings (##, ###), bold, and bullet points. Be specific and practical.`;
    const prompt = `Create a detailed career roadmap for:
- Current status: ${current}
- Target role: ${target}
- Current skills: ${skills || 'Not specified'}
- Timeline from profile: ${profile.timeline || '1 year'}

Include:
## Phase 1 – Foundation (Month 1-2)
## Phase 2 – Building (Month 3-5)  
## Phase 3 – Advanced (Month 6+)
## Key Milestones
## Resources & Courses (with specific free/paid recommendations)
## Portfolio Projects to Build
## Job Search Strategy

Be specific, actionable, and motivating.`;

    const text = await callClaude(sys, prompt);
    content.innerHTML = renderMarkdown(text);
  } catch (e) {
    content.innerHTML = `<span style="color:var(--danger)">Error: ${e.message}</span>`;
  }
  btn.disabled = false; btn.textContent = 'Generate Roadmap →';
}

// ── SKILL GAP ──
async function analyseSkillGap() {
  const have = document.getElementById('sg_have').value.trim();
  const target = document.getElementById('sg_target').value.trim();
  const industry = document.getElementById('sg_industry').value.trim();
  if (!have || !target) { alert('Please fill in your skills and target role.'); return; }

  const btn = document.getElementById('skillBtn');
  btn.disabled = true; btn.textContent = 'Analysing...';
  const box = document.getElementById('skillResult');
  const content = document.getElementById('skillContent');
  box.style.display = 'block';
  content.innerHTML = '<div class="loading"><div class="spinner"></div> Analysing your skill profile…</div>';

  try {
    const sys = `You are a technical recruiter and career coach expert in skill gap analysis. Provide detailed, actionable gap analysis with specific learning recommendations. Use markdown formatting.`;
    const prompt = `Perform a skill gap analysis:
- Current skills: ${have}
- Target role: ${target}
- Industry: ${industry || 'General Tech'}

Structure your response as:
## ✅ Skills You Already Have
## ❌ Critical Skill Gaps (Must-have)
## ⚠️ Nice-to-Have Skills
## 📚 Learning Recommendations
For each gap skill, recommend: free course, paid course, and estimated time to learn.
## 🏆 Readiness Score (X/10) with explanation
## 🎯 90-Day Action Plan`;

    const text = await callClaude(sys, prompt);
    content.innerHTML = renderMarkdown(text);
  } catch (e) {
    content.innerHTML = `<span style="color:var(--danger)">Error: ${e.message}</span>`;
  }
  btn.disabled = false; btn.textContent = 'Analyse Gaps →';
}

// ── JOB MATCH ──
async function matchJobs() {
  const skills = document.getElementById('j_skills').value.trim();
  const target = document.getElementById('j_target').value.trim();
  const location = document.getElementById('j_location').value.trim();
  const type = document.getElementById('j_type').value;
  const expLevel = document.querySelector('#expChips .chip.sel')?.textContent || 'Entry Level';
  if (!skills || !target) { alert('Please fill in your skills and target role.'); return; }

  const btn = document.getElementById('jobBtn');
  btn.disabled = true; btn.textContent = 'Searching...';
  const box = document.getElementById('jobResult');
  const content = document.getElementById('jobContent');
  box.style.display = 'block';
  content.innerHTML = '<div class="loading"><div class="spinner"></div> Finding your best matches…</div>';

  try {
    const sys = `You are a job matching expert and career coach. Generate detailed, realistic job recommendations based on a candidate's profile. Include specific companies, roles, and actionable application advice. Use markdown.`;
    const prompt = `Generate job and opportunity matches for:
- Skills: ${skills}
- Target Role: ${target}
- Location: ${location || 'Open/Remote'}
- Job Type: ${type}
- Experience Level: ${expLevel}

Provide:
## 🎯 Top 5 Matching Roles
For each, include: Role Title | Company Type | Required Skills | Match Score (%) | How to Apply
## 💡 Alternative Roles to Consider
## 🔍 Where to Search (specific job boards, communities for this role)
## 📬 Application Tips for ${target}
## 🚀 Portfolio/Projects That Will Get You Hired
Keep it practical and specific.`;

    const text = await callClaude(sys, prompt);
    content.innerHTML = renderMarkdown(text);
  } catch (e) {
    content.innerHTML = `<span style="color:var(--danger)">Error: ${e.message}</span>`;
  }
  btn.disabled = false; btn.textContent = 'Find Matches →';
}

// ── CHAT ──
function setChat(msg) {
  document.getElementById('chatInput').value = msg;
  showSection('chat', document.querySelectorAll('nav button')[5]);
  document.getElementById('chatInput').focus();
}

function appendMsg(text, role) {
  const wrap = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `chat-msg chat-${role}`;
  div.innerHTML = role === 'ai' ? renderMarkdown(text) : text;
  wrap.appendChild(div);
  wrap.scrollTop = wrap.scrollHeight;
  return div;
}

async function sendChat() {
  const input = document.getElementById('chatInput');
  const msg = input.value.trim();
  if (!msg) return;
  input.value = '';

  appendMsg(msg, 'user');
  chatHistory.push({ role: 'user', content: msg });

  const btn = document.getElementById('chatSendBtn');
  btn.disabled = true; btn.textContent = '...';

  const thinkingDiv = appendMsg('<div class="loading"><div class="spinner"></div> Thinking…</div>', 'ai');

  try {
    const profileCtx = profile.name
      ? `User profile: Name: ${profile.name}, Education: ${profile.edu} in ${profile.field}, Experience: ${profile.exp}, Target role: ${profile.goal}, Skills: ${profile.skills?.join(', ')}, Interests: ${profile.interests?.join(', ')}.`
      : '';

    const sys = `You are an expert AI Career Advisor — a combination of career counsellor, technical recruiter, and life coach. You give highly personalised, actionable, and encouraging career advice. You know about tech, non-tech, and hybrid careers. ${profileCtx} Keep responses concise but complete. Use markdown formatting.`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: sys,
        messages: chatHistory
      })
    });
    const data = await response.json();
    if (data.error) throw new Error(data.error.message);
    const reply = data.content.map(b => b.text || '').join('');
    chatHistory.push({ role: 'assistant', content: reply });

    thinkingDiv.innerHTML = renderMarkdown(reply);
  } catch (e) {
    thinkingDiv.innerHTML = `<span style="color:var(--danger)">Error: ${e.message}</span>`;
  }

  btn.disabled = false; btn.textContent = 'Send';
  document.getElementById('chatMessages').scrollTop = 99999;
}
