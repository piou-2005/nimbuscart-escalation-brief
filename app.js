(() => {
  const data = window.DEMO_DATA;
  const app = document.querySelector('#app');
  const crumb = document.querySelector('#crumb-current');
  const nav = [...document.querySelectorAll('.nav-item')];
  const toast = document.querySelector('#toast');
  const storageKey = 'nimbuscart-demo-v1';
  const blankState = () => ({ policiesConfirmed: false, customPolicies: [], activeCase: 'NC-1048', log: [], highChecks: false, highNote: '', defectMode: false, slowFinished: false });
  let state;
  try { state = { ...blankState(), ...JSON.parse(localStorage.getItem(storageKey) || '{}') }; } catch { state = blankState(); }
  let screen = 'onboarding';
  let confirmAction = null;
  let toastTimer;
  let slowTimers = [];
  const caseById = id => data.cases.find(item => item.id === id);
  const activeCase = () => caseById(state.activeCase) || data.cases[0];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const money = value => value == null ? 'Not provided' : `₹${Number(value).toLocaleString('en-IN')}`;
  function persist() { localStorage.setItem(storageKey, JSON.stringify(state)); updateCount(); }
  function notify(message) { toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('show'), 2600); }
  function startSlowSimulation() {
    slowTimers.forEach(clearTimeout);
    slowTimers = [];
    const button = document.querySelector('#slow-response');
    const box = document.querySelector('#slow-message');
    if (!button || !box) return;
    button.disabled = true;
    button.textContent = 'Simulating…';
    box.hidden = true;
    box.innerHTML = '';
    slowTimers.push(setTimeout(() => {
      if (!box.isConnected) return;
      box.hidden = false;
      box.innerHTML = `<b>Taking longer than usual</b><span>This is taking longer than usual. You can review the ticket while I finish, or continue manually.</span><div class="slow-actions"><button class="button secondary" id="continue-manually">Continue manually</button></div>`;
      if (button.isConnected) button.textContent = 'Still processing…';
    }, 8200));
    slowTimers.push(setTimeout(() => {
      if (!box.isConnected) return;
      box.hidden = false;
      box.innerHTML = `<b>Still waiting for a response</b><span>At 30 seconds, you can retry or continue manually.</span><div class="slow-actions"><button class="button secondary" id="retry-slow">Retry</button><button class="button secondary" id="continue-manually">Continue manually</button></div>`;
      if (button.isConnected) button.textContent = 'Response timed out';
    }, 30000));
  }
  function renderCustomPolicyEditor() {
    const policies = Array.isArray(state.customPolicies) ? state.customPolicies : [];
    return `<section class="custom-policy-editor"><div class="section-title"><div><div class="eyebrow">YOUR POLICY LIBRARY</div><h2 class="panel-title">Add an organization policy</h2></div><span class="status neutral">${policies.length} added</span></div><p class="fine-print">Add any policy as text. This demo does not interpret it, so briefs with added policies require manual lead review.</p>${policies.length ? `<div class="custom-policy-list">${policies.map(policy => `<article class="custom-policy-row"><div><b>${esc(policy.title)}</b><small>${esc(policy.topic)} · Effective ${esc(policy.effective)}</small><span>${esc(policy.text)}</span></div><button class="button tertiary" data-remove-policy="${esc(policy.id)}" aria-label="Remove ${esc(policy.title)}">Remove</button></article>`).join('')}</div>` : ''}<div class="custom-policy-form"><label>Policy name<input id="custom-policy-title" type="text" maxlength="80" placeholder="e.g. Damaged item returns"></label><label>Topic or scope<input id="custom-policy-topic" type="text" maxlength="80" placeholder="e.g. damaged orders"></label><label>Effective date<input id="custom-policy-date" type="date"></label><label>Policy text<textarea id="custom-policy-text" maxlength="1000" placeholder="Paste the policy wording here"></textarea></label><button class="button secondary" id="add-custom-policy">Add policy</button></div></section>`;
  }
  function renderCustomPolicyNotes() {
    const policies = Array.isArray(state.customPolicies) ? state.customPolicies : [];
    if (!policies.length) return '';
    return `<section class="brief-card custom-policy-notes"><div class="section-title"><div><div class="eyebrow">USER-ADDED POLICIES</div><h2 class="panel-title">Lead review required</h2></div><span class="status blocked">Not interpreted</span></div><p class="muted">The prototype cannot interpret custom policy text. Review whether each policy applies before deciding.</p>${policies.map(policy => `<div class="policy-quote"><b>${esc(policy.title)}</b><span>${esc(policy.text)}</span><small>${esc(policy.topic)} · Effective ${esc(policy.effective)}</small></div>`).join('')}</section>`;
  }
  function renderCustomPolicyDecision(c) {
    if (c.type === 'high') return `<section class="brief-card decision-card"><div class="eyebrow">MANUAL REVIEW · HIGH STAKES</div><h2 class="panel-title">Resolve the added policy before approval</h2><p class="muted">A Team Lead must review the custom policy and payment evidence. This demo keeps approval blocked while an added policy is present.</p><button class="button secondary" data-action="owner">Send to policy owner</button></section>`;
    return `<section class="brief-card decision-card"><div class="eyebrow">MANUAL REVIEW</div><h2 class="panel-title">Review the added policy before deciding</h2><p class="muted">The sample suggestion is paused because this demo cannot interpret user-added policy text. Record a manual decision with a reason.</p><button class="button primary" data-action="manual">Record manual decision</button></section>`;
  }
  function updateCount() { document.querySelector('#queue-count').textContent = String(data.cases.filter(item => !state.log.some(row => row.caseId === item.id && row.decision !== 'Ask for information')).length); }
  function statusClass(value) { return value === 'Ready for review' ? 'ready' : value === 'Blocked' ? 'blocked' : value === 'Needs information' ? 'info' : 'neutral'; }
  function setScreen(next) { screen = next; render(); }
  function openCase(id) { state.activeCase = id; state.defectMode = false; persist(); screen = 'brief'; render(); }
  function recordDecision(decision, reason = '') {
    const c = activeCase();
    state.log.unshift({ time: new Date().toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }), caseId: c.id, title: c.title, suggestion: state.customPolicies?.length ? 'No suggestion (custom policy needs review)' : c.type === 'ready' ? 'Escalate to Team Lead for approval' : c.type === 'conflict' ? 'No suggestion (policy conflict)' : 'No suggestion', decision, reason, override: ['Change', 'Reject', 'Override with 7-day rule', 'Override with 30-day rule'].includes(decision) });
    persist();
    if (decision === 'Change' || decision === 'Reject') { notify('Your decision is saved. Why did you change the suggestion?'); }
    else if (decision === 'Ask for information') { notify('Information request recorded.'); }
    else notify(`${decision} recorded in the decision log.`);
    screen = 'audit'; render();
  }
  function renderOnboarding() {
    return `<div class="page-heading"><div><div class="eyebrow">FIRST USE · ABOUT 1 MINUTE</div><h1>Start with a clear decision</h1><p>Review sample rules or add your own policy text, then open a ticket.</p></div><span class="step-pill">1 of 2 · Confirm policies</span></div>
      <div class="onboard-grid"><section class="card policy-setup"><div class="card-header"><div><div class="eyebrow">POLICY SETUP</div><h2 class="panel-title">Review your policy library</h2></div><span class="status neutral">3 sample rules · ${(state.customPolicies || []).length} added</span></div><p class="muted intro-copy">These made-up NimbusCart rules are the source of truth for the sample cases.</p><div class="policy-list">${data.policies.map(p => `<article class="policy-confirm"><span class="policy-checkmark">✓</span><span><b>${esc(p.title)}</b><small>${esc(p.line)}</small><em>Effective ${esc(p.effective)} · sample</em></span></article>`).join('')}${renderCustomPolicyEditor()}</div><label class="confirm-all"><input type="checkbox" id="confirm-policies" ${state.policiesConfirmed ? 'checked' : ''}><span>I confirm the policies shown above</span></label><button class="button primary onboard-open" id="open-sample" ${state.policiesConfirmed ? '' : 'disabled'}>Open sample ticket <span>→</span></button><p class="fine-print">No live systems are connected. AI output and all customer/order data are made up.</p></section>
      <aside class="card fast-result"><div class="fast-icon">✳</div><div class="eyebrow">YOUR FIRST RESULT</div><h2>One screen to understand the case</h2><p>See what’s verified, which policy applies, why it needs review, and a reply draft.</p><div class="mini-result"><span class="status ready">Ready for review</span><strong>₹8,500 speaker refund</strong><small>Delivered 3 days ago · unopened</small></div><div class="tiny-steps"><span>1</span>Confirm rules <b>›</b> <span>2</span>Open brief</div></aside></div>`;
  }
  function renderQueue() {
    const cases = data.cases;
    return `<div class="page-heading"><div><div class="eyebrow">TEAM LEAD WORKSPACE</div><h1>Review queue</h1><p>Cases are sorted by what needs your attention. Open a brief to inspect evidence.</p></div><button class="button primary" data-open="NC-1048">Open sample ticket →</button></div><section class="card queue-card"><div class="queue-head"><div><h2 class="panel-title">Cases for review</h2><p>4 sample tickets · newest activity first</p></div><span class="status neutral">${cases.length} cases</span></div><div class="case-list">${cases.map(c => `<button class="case-row" data-open="${c.id}"><span class="case-avatar ${c.type}">${c.customer.split(' ').map(s=>s[0]).join('')}</span><span class="case-summary"><b>${esc(c.title)}</b><small>${esc(c.customer)} · ${c.id} · ${c.amount ? money(c.amount) : 'Amount not provided'}</small><span>${esc(c.request)}</span></span><span class="status ${statusClass(c.status)}">${c.status}</span><span class="row-arrow">›</span></button>`).join('')}</div></section><p class="fine-print queue-note">All tickets, people and order details shown here are made up for the NimbusCart demo.</p>`;
  }
  function factRows(c) {
    const list = c.type === 'defect' ? [{ label: 'Item condition', value: 'Defective (customer claim)', source: 'Customer message · line 1', verified: false }] : c.facts;
    return list.map((f, i) => `<div class="fact-row" id="${c.type === 'defect' ? 'customer-line' : `source-${i}`}"><div><small>${esc(f.label)}</small><b>${esc(f.value)}</b></div><span class="fact-state ${f.verified ? 'verified' : 'claimed'}">${f.verified ? '✓ Verified' : 'Claimed / missing'}</span><button class="citation" data-cite="${c.type === 'defect' ? 'customer-line' : `source-${i}`}" title="Show source line">${esc(f.source)} ↗</button></div>`).join('');
  }
  function renderPolicyCard(c) {
    if (c.type === 'ready') return `<section class="brief-card policy-card"><div class="section-title"><div><div class="eyebrow">POLICY CHECK</div><h2 class="panel-title">Rules agree on the refund window</h2></div><span class="status ready">Within both windows</span></div><div class="policy-quote" id="policy-refund"><b>Refund Policy</b><span>${esc(data.policies[0].line)}</span><small>Effective ${esc(data.policies[0].effective)} · sample</small></div><div class="policy-quote" id="policy-returns"><b>Returns and Refunds</b><span>${esc(data.policies[1].line)}</span><small>Effective ${esc(data.policies[1].effective)} · sample</small></div><div class="policy-quote" id="policy-escalation"><b>Escalation</b><span>${esc(data.policies[2].line)}</span><small>Effective ${esc(data.policies[2].effective)} · sample</small></div></section>`;
    if (c.type === 'conflict') return `<section class="brief-card policy-card"><div class="section-title"><div><div class="eyebrow">POLICY CHECK</div><h2 class="panel-title">Two rules give different answers</h2></div><span class="status blocked">No suggestion</span></div><div class="policy-quote conflict-quote" id="policy-refund"><b>Refund Policy</b><span>${esc(data.policies[0].line)}</span><small>Effective ${esc(data.policies[0].effective)} · sample</small></div><div class="policy-quote conflict-quote" id="policy-returns"><b>Returns and Refunds</b><span>${esc(data.policies[1].line)}</span><small>Effective ${esc(data.policies[1].effective)} · sample</small></div><div class="exact-copy">These policies disagree: 7 days vs 30 days. I can't recommend a decision.</div></section>`;
    if (c.type === 'high') return `<section class="brief-card policy-card"><div class="section-title"><div><div class="eyebrow">POLICY CHECK</div><h2 class="panel-title">High-stakes review required</h2></div><span class="status blocked">Team Lead decision</span></div><div class="policy-quote" id="policy-escalation"><b>Escalation</b><span>${esc(data.policies[2].line)}</span><small>Effective ${esc(data.policies[2].effective)} · sample</small></div><div class="warning-callout"><b>Payment record not available.</b> I haven't verified the double charge.</div><div class="exact-copy">Check payment records before approving. This records approval only. It does not send money.</div></section>`;
    if (c.type === 'defect') return `<section class="brief-card policy-card"><div class="section-title"><div><div class="eyebrow">POLICY CHECK</div><h2 class="panel-title">No matching policy found</h2></div><span class="status blocked">No suggestion</span></div><div class="exact-copy">I couldn't find a rule for defective items. Please decide manually or ask the policy owner.</div><div class="source-line" id="customer-line"><b>Customer message · line 1</b><span>“The item is defective. I want a refund.”</span></div></section>`;
    return `<section class="brief-card policy-card"><div class="section-title"><div><div class="eyebrow">POLICY CHECK</div><h2 class="panel-title">Need a few details first</h2></div><span class="status info">Waiting on customer</span></div><div class="exact-copy">I need the order ID, delivery date and what isn't working.</div></section>`;
  }
  function renderDecision(c) {
    if (c.type === 'conflict') return `<section class="brief-card decision-card"><div class="eyebrow">DECISION</div><h2 class="panel-title">Resolve the policy conflict</h2><p class="muted">Send this to the policy owner, or choose which sample rule you’re applying and explain why.</p><div class="decision-controls"><select id="override-rule"><option value="">Choose a rule to override</option><option value="Override with 7-day rule">Use the 7-day Refund Policy</option><option value="Override with 30-day rule">Use the 30-day Returns and Refunds policy</option></select><textarea id="decision-reason" placeholder="Reason for choosing this rule"></textarea><div class="button-row"><button class="button secondary" data-action="owner">Send to policy owner</button><button class="button primary" data-action="override">Save override</button></div></div></section>`;
    if (c.type === 'high') return `<section class="brief-card decision-card"><div class="eyebrow">DECISION · HIGH STAKES</div><h2 class="panel-title">Verify the payment before approval</h2><p class="muted">Duplicate charge is a customer claim. Record the payment check and note what you found.</p><label class="checkline"><input type="checkbox" id="payment-check" ${state.highChecks ? 'checked' : ''}> I checked the payment records</label><textarea id="payment-note" placeholder="Add the payment check result" ${state.highChecks ? '' : 'disabled'}>${esc(state.highNote)}</textarea><div class="button-row"><button class="button primary" data-action="approve-high" ${state.highChecks && state.highNote.trim() ? '' : 'disabled'}>Approve with second confirmation</button><button class="button secondary" data-action="ask">Ask for information</button></div><p class="fine-print">Approval only records the lead’s decision. No money moves.</p></section>`;
    if (c.type === 'info') return `<section class="brief-card decision-card"><div class="eyebrow">NEXT STEP</div><h2 class="panel-title">Wait for the missing details</h2><p class="muted">I need the order ID, delivery date and what isn't working.</p><button class="button secondary" data-action="ask">Record request for information</button></section>`;
    if (c.type === 'defect') return `<section class="brief-card decision-card"><div class="eyebrow">MANUAL REVIEW</div><h2 class="panel-title">No suggestion available</h2><p class="muted">Decide manually or ask the policy owner. A reason is required to record a manual decision.</p><div class="button-row"><button class="button secondary" data-action="owner">Ask the policy owner</button><button class="button primary" data-action="manual">Record manual decision</button></div></section>`;
    return `<section class="brief-card decision-card"><div class="eyebrow">DECISION</div><h2 class="panel-title">Review and record your decision</h2><p class="muted">The refund amount is above ₹5,000, so the Team Lead makes the decision. Approval here records a decision only.</p><div class="button-row"><button class="button primary" data-action="approve">Approve refund</button><button class="button secondary" data-action="change">Change</button><button class="button secondary" data-action="reject">Reject</button><button class="button tertiary" data-action="ask">Ask for information</button></div></section>`;
  }
  function renderBrief() {
    const baseCase = activeCase();
    const c = baseCase.id === 'NC-1070' && state.defectMode ? { ...baseCase, type: 'defect' } : baseCase;
    const hasCustomPolicies = Boolean(state.customPolicies?.length);
    const status = hasCustomPolicies ? 'Blocked' : c.type === 'ready' ? 'Ready for review' : c.type === 'info' ? 'Needs information' : 'Blocked';
    const reason = hasCustomPolicies ? 'User-added policy text requires human review; the demo does not interpret custom rules.' : c.type === 'ready' ? 'Both refund policies include this delivery date; amount exceeds ₹5,000 and requires a Team Lead.' : c.type === 'conflict' ? 'The 7-day and 30-day refund rules disagree for an item delivered 12 days ago.' : c.type === 'high' ? 'Payment claim is unchecked; high value, third contact and legal threat require Team Lead review.' : c.type === 'defect' ? 'No sample policy covers defective items.' : 'Order ID, delivery date and the problem are missing.';
    const defectToggle = c.id === 'NC-1070' ? `<button class="button tertiary defect-toggle" id="show-defect">${c.type === 'defect' ? '← Back to missing details case' : 'View defective item example →'}</button>` : '';
    return `<div class="page-heading brief-heading"><div><button class="back-link" data-screen="queue">← Review queue</button><div class="case-title-line"><h1>${esc(c.title)}</h1><span class="status ${statusClass(status)}">${status}</span></div><p>${esc(c.customer)} · ${c.id} · ${money(c.amount)}</p></div><div class="button-row"><button class="button secondary" id="slow-response">Simulate slow response</button><button class="button secondary" data-screen="audit">View decision log</button></div></div><div id="slow-message" class="slow-message" hidden></div><div class="brief-layout"><div class="brief-main"><section class="brief-card request-card"><div class="eyebrow">CUSTOMER REQUEST</div><blockquote>“${esc(c.request)}”</blockquote><div class="promise-line"><span>✳</span><div><small>PROMISES MADE</small><b>${esc(c.promise)}</b></div></div></section><section class="brief-card facts-card"><div class="section-title"><div><div class="eyebrow">CASE FACTS</div><h2 class="panel-title">Verified vs. claimed</h2></div><span class="fine-print">Select a source to highlight the original line</span></div>${factRows(c)}</section><section class="brief-card draft-card"><div class="section-title"><div><div class="eyebrow">REPLY DRAFT</div><h2 class="panel-title">Suggested response</h2></div><span class="status neutral">Mock AI draft</span></div><p>${esc(c.reply)}</p><button class="button tertiary" data-action="copy">Copy draft</button></section></div><aside class="brief-side"><section class="brief-card status-card"><div class="eyebrow">REVIEW STATUS</div><div class="status ${statusClass(status)}">${status}</div><p>${esc(reason)}</p>${c.type === 'ready' && !hasCustomPolicies ? '<div class="suggestion-strip"><small>SUGGESTED ACTION</small><b>Review and decide the refund as Team Lead</b></div>' : ''}${defectToggle}</section>${renderPolicyCard(c)}${renderCustomPolicyNotes()}${hasCustomPolicies ? renderCustomPolicyDecision(c) : renderDecision(c)}</aside></div>`;
  }
  function renderAudit() {
    const overrides = state.log.filter(row => row.override).length;
    return `<div class="page-heading"><div><div class="eyebrow">DECISIONS YOU RECORDED</div><h1>Decision log</h1><p>Every demo decision is saved in this browser and survives refresh.</p></div><span class="step-pill">${state.log.length} decisions</span></div><section class="audit-stats"><div class="card stat-card"><small>RECORDED DECISIONS</small><b>${state.log.length}</b></div><div class="card stat-card"><small>OVERRIDES</small><b>${overrides}</b></div><div class="card stat-card"><small>ACTIVE CASES</small><b>${data.cases.length}</b></div></section><section class="card audit-card"><div class="queue-head"><div><h2 class="panel-title">Audit history</h2><p>Suggestion, lead decision and reason</p></div></div>${state.log.length ? `<div class="audit-table-wrap"><table class="audit-table"><thead><tr><th>TIME</th><th>CASE</th><th>SUGGESTION</th><th>DECISION</th><th>REASON</th></tr></thead><tbody>${state.log.map(row => `<tr><td>${esc(row.time)}</td><td><b>${esc(row.caseId)}</b><small>${esc(row.title)}</small></td><td>${esc(row.suggestion)}</td><td><span class="audit-decision ${row.override ? 'override' : ''}">${esc(row.decision)}</span></td><td>${esc(row.reason || '—')}</td></tr>`).join('')}</tbody></table></div>` : `<div class="empty-log"><div class="empty-icon">◷</div><b>No decisions recorded yet</b><span>Open a ticket and choose a decision to build the audit trail.</span><button class="button primary" data-screen="queue">Go to review queue</button></div>`}</section>`;
  }
  function render() {
    const titles = { onboarding: 'Get started', queue: 'Review queue', brief: 'Escalation brief', audit: 'Decision log' };
    crumb.textContent = titles[screen] || 'Get started';
    nav.forEach(item => item.classList.toggle('active', item.dataset.screen === screen || (screen === 'brief' && item.dataset.screen === 'queue')));
    app.innerHTML = screen === 'onboarding' ? renderOnboarding() : screen === 'queue' ? renderQueue() : screen === 'brief' ? renderBrief() : renderAudit();
  }
  function reasonFor(action) {
    const reason = window.prompt(action === 'change' ? 'Why are you changing the suggested decision?' : action === 'reject' ? 'Why are you rejecting this request?' : 'Add a reason for this decision:');
    if (reason === null) return null;
    if (!reason.trim()) { notify('A reason is required.'); return null; }
    return reason.trim();
  }
  document.addEventListener('click', event => {
    const target = event.target.closest('button');
    if (!target) return;
    if (target.dataset.screen) { setScreen(target.dataset.screen); return; }
    if (target.dataset.open) { openCase(target.dataset.open); return; }
    if (target.id === 'open-sample') { if (state.policiesConfirmed) openCase('NC-1048'); return; }
    if (target.id === 'add-custom-policy') {
      const title = document.querySelector('#custom-policy-title')?.value.trim();
      const topic = document.querySelector('#custom-policy-topic')?.value.trim();
      const effective = document.querySelector('#custom-policy-date')?.value;
      const text = document.querySelector('#custom-policy-text')?.value.trim();
      if (!title || !topic || !effective || !text) { notify('Fill in the policy name, topic, date and text.'); return; }
      state.customPolicies = [...(state.customPolicies || []), { id: `custom-${Date.now()}`, title, topic, effective, text }];
      state.policiesConfirmed = false;
      persist(); render(); notify('Policy added. It will require lead review.'); return;
    }
    if (target.dataset.removePolicy) {
      state.customPolicies = (state.customPolicies || []).filter(policy => policy.id !== target.dataset.removePolicy);
      state.policiesConfirmed = false;
      persist(); render(); notify('Policy removed.'); return;
    }
    if (target.id === 'show-defect') { state.defectMode = !state.defectMode; persist(); render(); return; }
    if (target.dataset.cite) { const node = document.getElementById(target.dataset.cite); if (node) { document.querySelectorAll('.citation-highlight').forEach(el => el.classList.remove('citation-highlight')); node.classList.add('citation-highlight'); node.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => node.classList.remove('citation-highlight'), 1800); } return; }
    const action = target.dataset.action;
    if (action === 'owner') { recordDecision('Sent to policy owner', 'Policy documents conflict; requested clarification.'); return; }
    if (action === 'manual') { const why = reasonFor('manual'); if (why) recordDecision('Manual decision', why); return; }
    if (action === 'override') { const rule = document.querySelector('#override-rule')?.value; const why = document.querySelector('#decision-reason')?.value.trim(); if (!rule) { notify('Choose which policy rule you are applying.'); return; } if (!why) { notify('A reason is required for an override.'); return; } recordDecision(rule, why); return; }
    if (action === 'approve-high') { const note = document.querySelector('#payment-note')?.value.trim(); if (!state.highChecks || !note) { notify('Check payment records and add a note first.'); return; } confirmAction = () => recordDecision('Approve', `Payment check: ${note}`); document.querySelector('#confirm-copy').textContent = 'Check payment records before approving. This records approval only. It does not send money.'; document.querySelector('#confirm-dialog').showModal(); return; }
    if (action === 'approve') { recordDecision('Approve', 'Lead approved after reviewing the evidence.'); return; }
    if (action === 'change' || action === 'reject') { const why = reasonFor(action); if (why) recordDecision(action === 'change' ? 'Change' : 'Reject', why); return; }
    if (action === 'ask') { const why = reasonFor('ask'); if (why) recordDecision('Ask for information', why); return; }
    if (action === 'copy') { navigator.clipboard?.writeText(activeCase().reply).then(() => notify('Draft copied.')).catch(() => notify('Select and copy the draft text.')); return; }
    if (target.id === 'slow-response' || target.id === 'retry-slow') { startSlowSimulation(); return; }
    if (target.id === 'continue-manually') { slowTimers.forEach(clearTimeout); slowTimers = []; const button = document.querySelector('#slow-response'); if (button) { button.disabled = false; button.textContent = 'Simulate slow response'; } notify('Manual review is available.'); return; }
    if (target.id === 'cancel-confirm') { document.querySelector('#confirm-dialog').close(); confirmAction = null; return; }
    if (target.id === 'finish-confirm') { document.querySelector('#confirm-dialog').close(); const actionFn = confirmAction; confirmAction = null; actionFn?.(); }
  });
  document.addEventListener('change', event => {
    if (event.target.id === 'confirm-policies') { state.policiesConfirmed = event.target.checked; persist(); const open = document.querySelector('#open-sample'); if (open) open.disabled = !state.policiesConfirmed; return; }
    if (event.target.id === 'payment-check') { state.highChecks = event.target.checked; if (!event.target.checked) state.highNote = ''; persist(); render(); const box = document.querySelector('#payment-check'); if (box) box.checked = state.highChecks; const note = document.querySelector('#payment-note'); if (note) { note.disabled = !state.highChecks; note.value = state.highNote; } return; }
  });
  document.addEventListener('input', event => {
    if (event.target.id === 'payment-note') { state.highNote = event.target.value; persist(); const button = document.querySelector('[data-action="approve-high"]'); if (button) button.disabled = !state.highChecks || !state.highNote.trim(); }
  });
  document.querySelectorAll('#reset-demo,#top-reset').forEach(button => button.addEventListener('click', () => { state = blankState(); persist(); screen = 'onboarding'; render(); notify('Demo reset.'); }));
  updateCount();
  render();
})();
