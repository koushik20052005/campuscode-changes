import { useEffect, useState } from 'react';
import { ArrowDownToLine, ArrowUpRight, Award, Bell, Check, ChevronRight, Clock3, Copy, ExternalLink, FileText, Medal, Send, Sparkles, UsersRound } from 'lucide-react';
import campuscodeLogoMark from '../assets/campuscode-logo-mark.png';
import { rounds as rebuildRounds, openverseRounds, openverseTeam } from '../data/myEvents.js';

// Demo variant: /events/openverse-26 shows the OpenVerse '26 workspace with
// fake team/round data for the student briefing; ReBuild '26 stays default.
const isOpenVerse = /\/events\/openverse-26\/?$/.test(window.location.pathname);
const rounds = isOpenVerse ? openverseRounds : rebuildRounds;
const EVENT_NAME = isOpenVerse ? 'OpenVerse \u201926' : 'ReBuild \u201926';
const TEAM_NAME = isOpenVerse ? 'Pixel Forge' : 'Not assigned';

const tabs = isOpenVerse ? ['Overview', 'Rounds', 'My Team', 'Results', 'Leaderboard', 'Certificates', 'Announcements', 'Adaption Tracking'] : ['Overview', 'Rounds', 'My Team', 'Results', 'Leaderboard', 'Certificates', 'Announcements'];
const ADAPTION_REFERRAL_URL = 'https://adaptionlabs.ai/app/auth/referral?ref=open-verse-26';
const ADAPTION_STORAGE_KEY = 'cc-openverse-adaption-submissions-preview';
const leaderboard = [
  { rank: '01', team: 'Pixel Forge', members: 'Team of 3', score: '94.8', change: '↑ 2' },
  { rank: '02', team: 'Build Theory', members: 'Team of 4', score: '92.4', change: '↑ 1' },
  { rank: '03', team: 'Northstar', members: 'Team of 2', score: '90.1', change: '—' },
  { rank: '04', team: 'Interface Club', members: 'Team of 3', score: '88.6', change: '↑ 3' },
  { rank: '05', team: 'Sunday Stack', members: 'Team of 2', score: '86.9', change: '↓ 1' },
];

function Eyebrow({ children }) { return <p className="event-eyebrow">{children}</p>; }
function SectionHeading({ label, title, detail }) { return <div className="event-tab-heading"><Eyebrow>{label}</Eyebrow><h2>{title}</h2>{detail && <p>{detail}</p>}</div>; }
function Panel({ children, className = '' }) { return <section className={`event-panel ${className}`}>{children}</section>; }

function Overview({ setTab }) {
  return <div className="event-tab-content event-overview-content">
    <section className="event-cover">
      <div className="event-cover-mark"><img src={campuscodeLogoMark} alt="CampusCode" /></div>
      <div className="event-cover-copy"><Eyebrow>CAMPUSCODE PRESENTS</Eyebrow><h2>{isOpenVerse ? <>OpenVerse <em>’26</em></> : <>ReBuild <em>’26</em></>}</h2><p>{isOpenVerse ? 'Open innovation hackathon · One Universe. Infinite Ideas.' : 'The dashboard recreation hackathon'}</p><div className="event-tags"><span><i /> {isOpenVerse ? 'Open innovation' : 'Student showcase'}</span><span><i /> {isOpenVerse ? 'Round 1 · Idea' : 'Round 2 in review'}</span><span><i /> Online</span></div></div>
      <div className="event-cover-index">01 <span>/ EVENT</span></div>
    </section>
    <div className="event-overview-stats"><Panel><span>PARTICIPATION</span><strong>Registered</strong><small>{isOpenVerse ? 'Team entry · Pixel Forge' : 'Individual entry'}</small></Panel><Panel><span>ROUND STATUS</span><strong><i className="event-status-dot" />{isOpenVerse ? 'Live' : 'In review'}</strong><small>{isOpenVerse ? 'Round 1 · Idea · 24–26 Dec' : 'Round 2 · New UI'}</small></Panel><Panel><span>TEAM</span><strong>{TEAM_NAME}</strong><small>{isOpenVerse ? '4 members · You are the leader' : 'Find collaborators with HackMate'}</small></Panel></div>
    <div className="event-overview-grid">
      <Panel className="event-round-preview"><div className="event-panel-top"><div><Eyebrow>YOUR EVENT PATH</Eyebrow><h3>Rounds at a glance</h3></div><button onClick={() => setTab('Rounds')}>View rounds <ArrowUpRight size={14} /></button></div>{rounds.map((round) => <div className="event-round-row" key={round.id}><span className={`event-round-number ${round.submitted ? 'is-done' : ''}`}>{round.submitted ? <Check size={13} /> : round.id}</span><div><strong>{round.name}</strong><small>{round.date}</small></div><span className={`event-round-status ${round.status === 'Completed' ? 'is-complete' : 'is-review'}`}>{round.status}</span></div>)}</Panel>
      <Panel className="event-team-prompt"><span className="event-team-icon"><UsersRound size={18} /></span><Eyebrow>TEAM WORKSPACE</Eyebrow><h3>Build better, together.</h3><p>{isOpenVerse ? 'You are leading Pixel Forge with 3 teammates. Manage your team and submissions together.' : 'You’re currently participating without an assigned team. Find collaborators or keep exploring solo.'}</p><button onClick={() => setTab('My Team')}>{isOpenVerse ? 'View your team' : 'Explore team options'} <ArrowUpRight size={14} /></button></Panel>
    </div>
    <Panel className="event-announcement-preview"><span className="event-announcement-icon"><Bell size={15} /></span><div><Eyebrow>{isOpenVerse ? 'ORGANISER UPDATE · 20 DEC' : 'ORGANISER UPDATE · 7 NOV'}</Eyebrow><strong>{isOpenVerse ? 'Round 1 starts 24 Dec — submit your idea by 26 Dec.' : 'Round 2 submissions are under review.'}</strong><p>{isOpenVerse ? 'Only selected teams advance to Round 2. Winners announced 2 Jan 2027.' : 'Keep an eye on Results for the next update from the organisers.'}</p></div><button onClick={() => setTab('Announcements')} aria-label="View announcements"><ChevronRight size={17} /></button></Panel>
  </div>;
}

function RoundTimer({ deadline, ended, onExpire }) {
  const getRemaining = () => {
    if (ended) return 0;
    return Math.max(0, new Date(deadline).getTime() - Date.now());
  };
  const [remaining, setRemaining] = useState(getRemaining);
  useEffect(() => {
    const timer = window.setInterval(() => {
      const next = getRemaining();
      setRemaining(next);
      if (next === 0 && !ended) onExpire(true);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [deadline, ended]);
  const totalSeconds = Math.floor(remaining / 1000);
  const units = [Math.floor(totalSeconds / 3600), Math.floor((totalSeconds % 3600) / 60), totalSeconds % 60];
  return <div className={`event-round-timer${remaining === 0 ? ' is-ended' : ''}`}><div><span>{ended || remaining === 0 ? 'ROUND ENDED' : 'TIME LEFT'}</span><strong>{ended || remaining === 0 ? 'TIME UP' : units.map((value) => String(value).padStart(2, '0')).join(':')}</strong><small>Deadline · {isOpenVerse ? '26 Dec 2026, 11:59 PM IST' : ended ? '6 Nov 2026, 10:00 PM' : '8 Nov 2026, 10:00 PM IST'}</small></div><Clock3 size={19} /></div>;
}

function Rounds() {
  const [selected, setSelected] = useState(isOpenVerse ? '01' : '02');
  const [submitted, setSubmitted] = useState(false);
  const [adaptionEmail, setAdaptionEmail] = useState('');
  const [adaptionProject, setAdaptionProject] = useState('');
  const [adaptionConfirmed, setAdaptionConfirmed] = useState(false);
  const [ideaTitle, setIdeaTitle] = useState('');
  const round = rounds.find((item) => item.id === selected);
  const needsAdaption = isOpenVerse && round.id === '01';
  const adaptionEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(adaptionEmail.trim());
  const adaptionReady = !needsAdaption || (adaptionEmailValid && adaptionConfirmed);
  const [deadlinePassed, setDeadlinePassed] = useState(Boolean(round.deadline && Date.now() >= new Date(round.deadline).getTime()));
  const roundClosed = round.ended || (!round.upcoming && deadlinePassed) || Boolean(!round.upcoming && round.deadline && Date.now() >= new Date(round.deadline).getTime());
  const handleSubmit = (event) => {
    event.preventDefault();
    if (!adaptionReady) return;
    if (needsAdaption) {
      try {
        const rows = JSON.parse(window.localStorage.getItem(ADAPTION_STORAGE_KEY) || '[]');
        rows.unshift({ team: TEAM_NAME, idea: ideaTitle || 'Round 1 idea', adaptionEmail: adaptionEmail.trim().toLowerCase(), adaptionProject: adaptionProject.trim(), referralConfirmed: adaptionConfirmed, submittedAt: new Date().toISOString() });
        window.localStorage.setItem(ADAPTION_STORAGE_KEY, JSON.stringify(rows.slice(0, 50)));
      } catch { /* preview storage unavailable */ }
    }
    setSubmitted(true);
  };
  return <div className="event-tab-content"><SectionHeading label="BUILD / ROUNDS" title="Your rounds." detail="Round briefs, submission progress and deadlines in one place." /><div className="event-round-tabs" role="tablist" aria-label="Hackathon rounds">{rounds.map((item) => <button key={item.id} role="tab" aria-selected={selected === item.id} className={selected === item.id ? 'is-active' : ''} onClick={() => { setSelected(item.id); setSubmitted(false); setDeadlinePassed(Boolean(item.deadline && Date.now() >= new Date(item.deadline).getTime())); }}><span>{item.id}</span><span><strong>{item.name}</strong><small>{item.status}</small></span><ChevronRight size={15} /></button>)}</div><Panel className="event-round-detail"><div className="event-detail-top"><Eyebrow>ROUND {round.id} DETAILS</Eyebrow><span className={`event-round-status ${round.status === 'Completed' ? 'is-complete' : 'is-live'}`}><i />{roundClosed ? 'Completed' : round.status}</span></div><h3>{round.name}</h3><div className="event-round-info"><span><Clock3 size={14} />{round.date}</span><span><FileText size={14} />{isOpenVerse ? round.deliverable : 'Frontend submission'}</span><span>{isOpenVerse ? 'Team participation' : 'Individual participation'}</span></div><div className="event-round-content-grid"><div className="event-round-brief"><span className="event-round-section-label">WHAT YOU NEED TO SUBMIT</span><p>{round.note}</p><div className="event-brief-meta"><span><b>DELIVERABLE</b>{isOpenVerse ? round.deliverable : 'Responsive web interface'}</span><span><b>AI USAGE</b>{isOpenVerse ? 'Allowed · declare your tools' : 'Not required'}</span><span><b>PARTICIPATION</b>{isOpenVerse ? 'Team of 4' : 'Individual'}</span></div></div><div className="event-round-workspace"><div className="event-round-workspace-head"><div><Eyebrow>HACKATHON WORKSPACE</Eyebrow><strong>{EVENT_NAME}</strong></div><span className={`event-round-status ${roundClosed ? 'is-complete' : 'is-live'}`}>{roundClosed ? 'Completed' : round.status}</span></div><div className="event-round-workspace-summary"><span>YOUR ENTRY</span><strong>{roundClosed ? 'Submission window closed' : submitted ? 'Submission received' : 'Ready to submit'}</strong><small>Round {round.id} · {round.name.split(' · ')[1]}</small></div><div className="event-round-workspace-line"><span>PARTICIPATION</span><strong>{isOpenVerse ? 'Team' : 'Individual'}</strong></div><div className="event-round-workspace-line"><span>TEAM</span><strong>{TEAM_NAME}</strong></div></div></div><RoundTimer deadline={round.deadline} ended={round.ended} onExpire={setDeadlinePassed} />{round.upcoming ? <div className="event-round-locked"><Clock3 size={15} /><div><strong>{round.name} opens soon</strong><span>{round.date} · Only selected teams from the previous round can submit here.</span></div><span className="event-round-status is-review">UPCOMING</span></div> : roundClosed ? <div className="event-round-locked"><Check size={15} /><div><strong>Round {round.id} is complete</strong><span>Submissions are closed. Your entry has been received.</span></div><span className="event-round-status is-complete">COMPLETED</span></div> : submitted ? <div className="event-round-locked is-submitted"><Check size={15} /><div><strong>Submission received</strong><span>{isOpenVerse ? `Your Round 1 idea is submitted for Pixel Forge with Adaption email ${adaptionEmail}. AI feedback: strong problem clarity — sharpen your solution scope before Round 2. (Demo feedback)` : 'This is a frontend preview. No data was sent to a server.'}</span></div><span className="event-round-status is-live">SUBMITTED</span></div> : <form className="event-submission-form" onSubmit={handleSubmit}><div className="event-submission-form-heading"><div><Eyebrow>ROUND {round.id} SUBMISSION</Eyebrow><h4>Share your work.</h4><p>{isOpenVerse ? 'Describe your idea for the organisers and AI review.' : 'Add your project links for the organisers to review.'}</p></div><span className="event-submission-send"><Send size={15} /></span></div>{isOpenVerse ? <><label>Idea title<input type="text" value={ideaTitle} onChange={(e) => setIdeaTitle(e.target.value)} placeholder="e.g. Smart Attendance with Face Recognition" required /></label><label>Problem statement<input type="text" placeholder="What problem are you solving, and for whom?" required /></label><label>Proposed solution<input type="text" placeholder="How does your idea solve it?" required /></label><div className="event-adaption-gate"><div className="event-adaption-gate-head"><div><Eyebrow>REQUIRED · ADAPTION LABS</Eyebrow><strong>Register on Adaption to submit Round 1</strong><p>Use this link so your 500 credits and sign-up are tracked. Your idea cannot be submitted until both fields below are complete.</p></div><a href={ADAPTION_REFERRAL_URL} target="_blank" rel="noreferrer">Open Adaption referral link <ExternalLink size={13} /></a></div><label>Adaption account email *<input type="email" value={adaptionEmail} onChange={(e) => setAdaptionEmail(e.target.value)} placeholder="Email you used on Adaption Labs" required /></label><label>Adaption project link (if created)<input type="url" value={adaptionProject} onChange={(e) => setAdaptionProject(e.target.value)} placeholder="https://adaptionlabs.ai/..." /></label><label className="event-adaption-check"><input type="checkbox" checked={adaptionConfirmed} onChange={(e) => setAdaptionConfirmed(e.target.checked)} required /><span>I registered on Adaption Labs through the OpenVerse referral link above. *</span></label>{!adaptionReady && <p className="event-adaption-missing">{!adaptionEmailValid ? 'Enter a valid Adaption account email' : 'Tick the referral confirmation'} to unlock submission.</p>}</div><div className="event-submission-form-bottom"><label className="event-submission-note">Tech stack<input type="text" placeholder="e.g. React, Node.js, MongoDB, Python" required /></label><button type="submit" disabled={!adaptionReady} className={!adaptionReady ? 'is-disabled' : ''}>Submit Round 1 idea <ArrowUpRight size={14} /></button></div></> : <><label>GitHub repository<input type="url" placeholder="https://github.com/you/project" required /></label><label>Live demo link<input type="url" placeholder="https://your-project.example" required /></label><div className="event-submission-form-bottom"><label className="event-submission-note">Note for organisers<input type="text" placeholder="Anything you'd like the reviewers to know?" /></label><button type="submit">Submit for review <ArrowUpRight size={14} /></button></div></>}<small className="event-demo-footnote">Demo interaction · submission is not sent to a backend.</small></form>}</Panel></div>;
}

function MyTeam() {
  const [copied, setCopied] = useState(false);
  const inviteCode = isOpenVerse ? 'OV26-PXFG' : 'RB26-PY7K';
  const copyCode = async () => { try { await navigator.clipboard.writeText(inviteCode); setCopied(true); window.setTimeout(() => setCopied(false), 1400); } catch { setCopied(false); } };
  return <div className="event-tab-content"><SectionHeading label="BUILD / COLLABORATION" title="Your team space." detail={isOpenVerse ? 'Pixel Forge · 4 members · You are the team leader.' : 'Your event entry is currently individual. Team up whenever you’re ready.'} /><div className="event-team-layout"><Panel className="event-team-main"><div className="event-team-state"><span className="event-team-icon"><UsersRound size={20} /></span><Eyebrow>{isOpenVerse ? 'OPENVERSE ’26 TEAM' : 'REBUILD ’26 PARTICIPANT'}</Eyebrow><h3>{isOpenVerse ? 'Pixel Forge' : 'Working solo for now.'}</h3><p>{isOpenVerse ? 'Your team of 4 is registered for OpenVerse ’26. The leader submits each round for the whole team.' : 'No team has been assigned to this entry. You can still manage your submissions and follow event updates here.'}</p></div><div className="event-team-meta"><div><span>PARTICIPATION TYPE</span><strong>{isOpenVerse ? 'Team' : 'Individual'}</strong></div><div><span>TEAM MEMBERS</span><strong>{isOpenVerse ? '4 members' : 'Just you'}</strong></div><div><span>PROJECT</span><strong>{isOpenVerse ? 'Round 1 · Idea' : 'Round 2 · New UI'}</strong></div></div>{isOpenVerse ? openverseTeam.map((member) => <div className="event-team-member" key={member.name}><span className="event-avatar">{member.initials}</span><div><strong>{member.name}</strong><small>{member.role}</small></div>{member.you && <span className="event-you-label">YOU</span>}</div>) : <div className="event-team-member"><span className="event-avatar">PP</span><div><strong>Piyush Pal</strong><small>Participant · You</small></div><span className="event-you-label">YOU</span></div>}</Panel><Panel className="event-invite-panel"><Eyebrow>INVITE A TEAMMATE</Eyebrow><h3>Have someone in mind?</h3><p>Share your event invite code with a collaborator.</p><div className="event-invite-code"><code>{inviteCode}</code><button onClick={copyCode} aria-label="Copy invite code">{copied ? <Check size={15} /> : <Copy size={15} />}</button></div><small className="event-demo-note">Demo invite code · team actions are preview-only</small><a className="event-outline-action" href="/hackmate">Find teammates <ArrowUpRight size={14} /></a></Panel></div></div>;
}

function Results() {
  return <div className="event-tab-content"><SectionHeading label="EVENT / RESULTS" title="Results & feedback." detail="Your progress and organiser feedback, gathered in one place." /><div className="event-result-banner"><span className="event-result-icon"><Sparkles size={18} /></span><div><Eyebrow>{isOpenVerse ? 'ROUND 1 · IDEA' : 'ROUND 2 · IN REVIEW'}</Eyebrow><h3>{isOpenVerse ? 'Submit your idea by 26 Dec.' : 'Your submission is being reviewed.'}</h3><p>{isOpenVerse ? 'Selected teams for Round 2 will be announced here. Winners on 2 Jan 2027.' : 'Results will appear here once the organisers publish them.'}</p></div><span className="event-result-state">Pending</span></div><div className="event-results-grid"><Panel><Eyebrow>ROUND 1 · RECREATE</Eyebrow><h3>Completed</h3><p>Your dashboard recreation entry has advanced to the next round.</p><div className="event-feedback-row"><span>ORGANISER FEEDBACK</span><strong>Proceed to Round 2</strong></div></Panel><Panel><Eyebrow>ROUND 2 · NEW UI</Eyebrow><h3>Awaiting review</h3><p>The review team is assessing the submitted interface and supporting materials.</p><div className="event-feedback-row"><span>RESULT STATUS</span><strong>Not published</strong></div></Panel></div><p className="event-demo-footnote">Event preview data · updates shown here are illustrative.</p></div>;
}

function Leaderboard() {
  return <div className="event-tab-content"><SectionHeading label="COMPETE / LEADERBOARD" title="The leaderboard." detail={isOpenVerse ? 'Standings appear after Round 1 results. Sample preview below.' : 'A sample standings preview for ReBuild ’26.'} /><Panel className="event-leaderboard"><div className="event-leaderboard-top"><div><Eyebrow>ROUND 2 · LIVE STANDINGS</Eyebrow><strong>Updated 8 Nov 2026</strong></div><span className="event-demo-chip">SAMPLE DATA</span></div><div className="event-leaderboard-head"><span>RANK</span><span>TEAM</span><span>SCORE</span><span>CHANGE</span></div>{leaderboard.map((item) => <div className={`event-leaderboard-row ${item.rank === '04' ? 'is-yours' : ''}`} key={item.rank}><span className="event-rank">{item.rank === '01' && <Medal size={15} />}{item.rank !== '01' && item.rank}</span><span className="event-team-name"><strong>{item.team}</strong><small>{item.members}</small></span><strong className="event-score">{item.score}</strong><span className="event-change">{item.change}</span></div>)}<p className="event-demo-footnote">Illustrative leaderboard values for interface preview only. Official standings are published by event organisers.</p></Panel></div>;
}

function Certificates() {
  return <div className="event-tab-content"><SectionHeading label="REWARDS / CERTIFICATES" title="Your recognition." detail="Certificates issued for this event, ready to keep or share." /><div className="event-cert-grid"><Panel className="event-certificate-card"><div className="event-certificate-mark"><img src={campuscodeLogoMark} alt="" /></div><Eyebrow>CAMPUSCODE · {EVENT_NAME.toUpperCase()}</Eyebrow><h3>{isOpenVerse ? 'Participation Certificate' : 'Finalist Certificate'}</h3><p>Presented to <strong>Piyush Pal</strong> for {isOpenVerse ? 'participating in OpenVerse ’26.' : 'reaching the final round of ReBuild ’26.'}</p><div className="event-certificate-foot"><span><Check size={13} />Verified preview</span><span>CC-RB26-0042</span></div><button className="event-outline-action" onClick={() => window.print()}><ArrowDownToLine size={14} /> Save certificate preview</button></Panel><Panel className="event-certificate-info"><span className="event-certificate-icon"><Award size={19} /></span><Eyebrow>YOUR ACHIEVEMENT</Eyebrow><strong>Finalist</strong><p>Round 1 complete · Round 2 in review</p><div className="event-certificate-progress"><span /></div><small>Certificate status · Sample data</small></Panel></div><p className="event-demo-footnote">Certificate details are sample content for this frontend preview.</p></div>;
}

function Announcements() {
  const items = isOpenVerse ? [
    { date: '20 DEC · 18:00', title: 'Student briefing session today', detail: 'Join the live briefing at 6 PM IST for the Round 1 process, portal walkthrough and Q&A.', type: 'EVENT UPDATE' },
    { date: '24 DEC · 09:00', title: 'Round 1 · Idea opens', detail: 'Submit your idea by 26 Dec, 11:59 PM IST. Only selected teams advance to Round 2.', type: 'ROUND UPDATE' },
    { date: '02 JAN · 18:00', title: 'Winners announced', detail: 'OpenVerse ’26 winners will be announced on 2 Jan 2027.', type: 'RESULTS' },
  ] : [
    { date: '08 NOV · 09:30', title: 'Round 2 review is underway', detail: 'The review team is currently assessing submissions. Results will be shared here when ready.', type: 'EVENT UPDATE' },
    { date: '07 NOV · 18:00', title: 'Round 2 submissions are closed', detail: 'Thank you to everyone who submitted their new dashboard experience.', type: 'ROUND UPDATE' },
    { date: '06 NOV · 20:15', title: 'Round 1 results are available', detail: 'Participants who advanced can now access the Round 2 brief.', type: 'RESULTS' },
  ];
  return <div className="event-tab-content"><SectionHeading label="COMMUNICATION / OFFICIAL" title="Event announcements." detail={isOpenVerse ? 'Important updates from the OpenVerse ’26 organisers.' : 'Important updates from the ReBuild ’26 organisers.'} /><div className="event-announcement-list">{items.map((item, index) => <Panel className="event-announcement-item" key={item.title}><div className="event-announcement-date"><span>{item.date.split(' · ')[0]}</span><small>{item.date.split(' · ')[1]}</small></div><div className="event-announcement-body"><div><Eyebrow>{item.type}</Eyebrow><h3>{item.title}</h3></div><p>{item.detail}</p></div><span className={`event-announcement-unread ${index === 0 ? 'is-new' : ''}`}>{index === 0 ? 'NEW' : 'POSTED'}</span></Panel>)}</div></div>;
}


const adaptionSampleRows = [
  { team: 'Build Theory', idea: 'Campus Lost & Found AI', adaptionEmail: 'leader@buildtheory.example', adaptionProject: '', referralConfirmed: true, submittedAt: '2026-12-24T10:12:00+05:30' },
  { team: 'Northstar', idea: 'Hostel Mess Feedback', adaptionEmail: 'northstar.team@example.com', adaptionProject: 'https://adaptionlabs.ai/project/northstar', referralConfirmed: true, submittedAt: '2026-12-24T11:03:00+05:30' },
  { team: 'Interface Club', idea: 'Sign Language Tutor', adaptionEmail: 'interface.club@example.com', adaptionProject: '', referralConfirmed: true, submittedAt: '2026-12-24T12:41:00+05:30' },
];

function AdaptionTracking() {
  const [localRows, setLocalRows] = useState([]);
  useEffect(() => {
    try { setLocalRows(JSON.parse(window.localStorage.getItem(ADAPTION_STORAGE_KEY) || '[]')); } catch { setLocalRows([]); }
  }, []);
  const rows = [...localRows, ...adaptionSampleRows];
  const exportCsv = () => {
    const header = ['Team', 'Idea title', 'Adaption account email', 'Adaption project link', 'Referral confirmed', 'Submitted at'];
    const esc = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;
    const csv = [header, ...rows.map((r) => [r.team, r.idea, r.adaptionEmail, r.adaptionProject, r.referralConfirmed ? 'Yes' : 'No', r.submittedAt])].map((line) => line.map(esc).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a'); a.href = url; a.download = 'openverse-adaption-tracking.csv'; a.click(); URL.revokeObjectURL(url);
  };
  return <div className="event-tab-content"><SectionHeading label="ORGANISER · PREVIEW" title="Adaption tracking." detail="Every Round 1 submission must carry an Adaption account email and referral confirmation. Organisers track and export the list here. Sample rows shown in preview." /><div className="event-adaption-stats"><Panel><span>ROUND 1 SUBMISSIONS</span><strong>{rows.length}</strong><small>With Adaption details</small></Panel><Panel><span>REFERRAL CONFIRMED</span><strong>{rows.filter((r) => r.referralConfirmed).length}</strong><small>Registered via OpenVerse link</small></Panel><Panel><span>PROJECT LINKS</span><strong>{rows.filter((r) => r.adaptionProject).length}</strong><small>Adaption project added</small></Panel></div><Panel className="event-adaption-table-panel"><div className="event-adaption-table-top"><div><Eyebrow>TEAM · ADAPTION EMAIL · STATUS</Eyebrow><strong>Submission list</strong></div><button onClick={exportCsv}><ArrowDownToLine size={14} /> Export CSV</button></div><div className="event-adaption-table" role="table" aria-label="Adaption submission tracking">{rows.map((r, i) => <div className="event-adaption-row" key={`${r.team}-${r.adaptionEmail}-${i}`}><div><strong>{r.team}</strong><small>{r.idea}</small></div><div><strong>{r.adaptionEmail}</strong><small>{r.adaptionProject || 'No project link yet'}</small></div><span className="event-round-status is-complete">{r.referralConfirmed ? 'CONFIRMED' : 'PENDING'}</span></div>)}</div><p className="event-demo-footnote">Preview only · your test submission from Rounds appears at the top. Live version stores this with each Round 1 submission in the database.</p></Panel></div>;
}

const tabContent = { Overview, Rounds, 'My Team': MyTeam, Results, Leaderboard, Certificates, Announcements, 'Adaption Tracking': AdaptionTracking };

export default function EventWorkspacePage() {
  const [activeTab, setActiveTab] = useState(() => {
    const requestedTab = new URLSearchParams(window.location.search).get('tab');
    return tabs.includes(requestedTab) ? requestedTab : 'Overview';
  });
  const changeTab = (tab) => {
    setActiveTab(tab);
    const url = new URL(window.location.href);
    if (tab === 'Overview') url.searchParams.delete('tab');
    else url.searchParams.set('tab', tab);
    window.history.pushState({}, '', url);
  };
  useEffect(() => {
    const syncTab = () => {
      const requestedTab = new URLSearchParams(window.location.search).get('tab');
      setActiveTab(tabs.includes(requestedTab) ? requestedTab : 'Overview');
    };
    window.addEventListener('popstate', syncTab);
    return () => window.removeEventListener('popstate', syncTab);
  }, []);
  const TabContent = tabContent[activeTab];
  return <main className="event-workspace-page">
    <div className="event-workspace-top"><div><Eyebrow>YOUR EVENT / LIVE WORKSPACE</Eyebrow><h1>{EVENT_NAME}<span>.</span></h1><p>Rounds, team, results and updates. All in one place.</p></div><a href="/dashboard#my-events"><ArrowUpRight size={14} /> My activity</a></div>
    <nav className="event-workspace-tabs" aria-label={`${EVENT_NAME} sections`}>{tabs.map((tab) => <button key={tab} className={activeTab === tab ? 'is-active' : ''} aria-current={activeTab === tab ? 'page' : undefined} onClick={() => changeTab(tab)}>{tab}</button>)}</nav>
    <div className="event-workspace-body" key={activeTab}><TabContent setTab={changeTab} /></div>
    <footer className="event-workspace-footer"><span>{EVENT_NAME.toUpperCase()} · CAMPUSCODE</span><span>Participant workspace preview</span></footer>
  </main>;
}
