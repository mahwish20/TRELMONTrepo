/* ===== CHOOSE YOUR LOGO: 1, 2, 3 or 4 (see logo-options.html) ===== */

const favicon = document.createElement('link');
favicon.rel = 'icon';
favicon.type = 'image/svg+xml';
favicon.href = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='12' fill='%230b2a5b'/%3E%3Ctext x='32' y='44' font-family='Arial' font-size='42' font-weight='700' text-anchor='middle' fill='white'%3ET%3C/text%3E%3C/svg%3E";
document.head.appendChild(favicon);

const SELECTED_LOGO = 4;
const T = (inner) => `<svg viewBox="0 0 230 48" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TRELMONT GROUP">${inner}</svg>`;
const TXT = (x) => `<text x="${x}" y="25" font-family="Poppins,sans-serif" font-weight="700" font-size="19" letter-spacing="1.5" fill="currentColor">TRELMONT</text><text x="${x}" y="41" font-family="Poppins,sans-serif" font-weight="500" font-size="10.5" letter-spacing="6" fill="#f4511e">GROUP</text>`;
const LOGOS = {
 1: T(`<rect width="44" height="44" y="2" rx="9" fill="currentColor"/><path d="M12 14h20M22 14v20" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="33" cy="33" r="4" fill="#f4511e"/>${TXT(56)}`),
 2: T(`<path d="M4 38V18l14-12 14 12v20" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M12 38V24l6-5 6 5v14" fill="#f4511e"/>${TXT(44)}`),
 3: T(`<path d="M24 2l19 11v22L24 46 5 35V13z" fill="currentColor"/><path d="M15 17h18M24 17v17" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M24 2l19 11" stroke="#f4511e" stroke-width="4"/>${TXT(56)}`),
 4: T(`<text x="0" y="30" font-family="Poppins,sans-serif" font-weight="700" font-size="26" letter-spacing="2" fill="currentColor">TRELMONT<tspan fill="#f4511e">.</tspan></text><rect x="2" y="37" width="46" height="4" fill="#f4511e"/><text x="56" y="43" font-family="Poppins,sans-serif" font-size="10" letter-spacing="7" fill="currentColor">GROUP</text>`)
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
/* ===== SOCIAL LINKS: replace each '#' with your profile URL ===== */
const SOCIAL = { facebook: '#', linkedin: '#', instagram: '#', x: '#' };
const DD = 'https://digitaldivine.trelmontgroup.com';
const EMAIL = 'info@trelmontgroup.com', WA = '923377778660';
const WA_SVG = '<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
const SERVICES = [
 ['bi-kanban','Project & Programme Management','Bring structure, visibility and accountability to important initiatives, from project definition and planning to governance and delivery oversight.',['Project initiation, planning and delivery oversight','Scope, schedule, milestones and resource coordination','Stakeholder engagement and governance','Risk, issue and change management','Progress reporting and delivery assurance']],
 ['bi-cpu','IT Consulting & Digital Transformation','Connect business objectives with technology solutions. We clarify requirements, assess opportunities and support the adoption of digital tools and platforms.',['IT project leadership and business analysis','Digital transformation planning','SaaS solution assessment and implementation coordination','Business requirements and acceptance criteria','User acceptance and implementation support']],
 ['bi-robot','AI & Business Process Automation','Simplify workflows, reduce repetitive tasks and improve the flow of information, with business rules and human review at the centre.',['Workflow and automation opportunity assessment','AI-enabled business use-case discovery','Process mapping and requirements definition','Automation planning and implementation coordination','Human review and decision controls']],
 ['bi-diagram-3','Business Analysis & Operational Excellence','Improve the way work gets done by understanding current processes, identifying gaps and defining realistic improvements.',['Business process assessment and mapping','Requirements gathering and documentation','Gap and impact analysis','Process improvement recommendations','Operational workflow and governance design']],
 ['bi-globe2','Digital Solutions & Technology Advisory','Make informed decisions about your digital presence and technology priorities, supported by our specialist digital capability.',['Website and digital presence planning','Search engine optimisation (SEO) direction','Digital marketing coordination','Technology and platform advisory','Coordination with specialist delivery resources']]];
const POSTS = [
 ['photo-1454165804606-c3d57bc86b40','From Strategy to Execution: Making Transformation Manageable','A practical look at translating business priorities into clear outcomes, accountable workstreams and realistic delivery plans.'],
 ['photo-1460925895917-afdab827c52f','Five Signs Your Business Process May Be Ready for Automation','How to recognise repetitive tasks, fragmented information and avoidable delays, and assess whether automation is appropriate.'],
 ['photo-1522071820081-009f0129c71c','Why Clear Requirements Make Technology Projects Stronger','How stakeholder input, well-defined requirements and acceptance criteria can reduce ambiguity and support better delivery.']];
const U = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

/* ---------- shared components ---------- */
const pg = document.body.dataset.page || '';
const nav = [['home','index.html','Home'],['about','about.html','About Us'],['','index.html#services','Services'],['','about.html#expertise','Expertise'],['','about.html#founder','Founder'],['','index.html#insights','Insights'],['contact','contact.html','Contact']];
const hd = $('#site-header');
if (hd) hd.innerHTML = `<nav class="navbar navbar-expand-lg fixed-top"><div class="container"><a class="brand" href="index.html" data-logo></a>
<button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nv" aria-label="Menu"><span class="navbar-toggler-icon"></span></button>
<div class="collapse navbar-collapse" id="nv"><ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">${nav.map(n => `<li class="nav-item"><a class="nav-link ${n[0] && n[0] === pg ? 'active' : ''}" href="${n[1]}">${n[2]}</a></li>`).join('')}
<li class="nav-item ms-lg-2"><a class="btn btn-org btn-sm" href="contact.html#callback">Let's Talk</a></li></ul></div></div></nav>`;
const ft = $('#site-footer');
if (ft) ft.innerHTML = `<footer><div class="container"><div class="row g-4"><div class="col-lg-5"><a class="brand brand-light mb-3" href="index.html" data-logo></a><p>Management, technology and transformation expertise to help businesses move forward.</p><p class="small">Email: <a href="mailto:${EMAIL}">${EMAIL}</a><br>WhatsApp: <a href="https://wa.me/${WA}">+92 337 7778660</a></p>
<div class="social">${[['facebook','Facebook','bi-facebook'],['linkedin','LinkedIn','bi-linkedin'],['instagram','Instagram','bi-instagram'],['x','X','bi-twitter-x']].map(x => `<a href="${SOCIAL[x[0]]}" target="_blank" rel="noopener" aria-label="${x[1]}"><i class="bi ${x[2]}"></i></a>`).join('')}</div></div>
<div class="col-6 col-lg-3"><h6>Quick Links</h6><ul class="list-unstyled small"><li><a href="about.html">About Us</a></li><li><a href="index.html#services">Services</a></li><li><a href="about.html#expertise">Our Expertise</a></li><li><a href="about.html#founder">Founder</a></li><li><a href="index.html#insights">Insights</a></li><li><a href="contact.html">Contact</a></li></ul></div>
<div class="col-6 col-lg-4"><h6>Legal</h6><ul class="list-unstyled small"><li><a href="privacy.html">Privacy Policy</a></li><li><a href="cookies.html">Cookie Policy</a></li><li><a href="#" id="ckset">Cookie Settings</a></li></ul></div></div>
<hr class="border-secondary mt-4"><p class="small text-center mb-0">© ${new Date().getFullYear()} TRELMONT GROUP. All rights reserved.</p></div></footer>
<a id="wa" href="https://wa.me/${WA}?text=${encodeURIComponent('Hello TRELMONT GROUP, I would like to discuss an initiative.')}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${WA_SVG}</a>
<button id="cbtn" aria-label="Open chat"><i class="bi bi-chat-dots-fill"></i></button>
<div id="cbox" role="dialog" aria-label="Chat"><div class="ch"><div><b>TRELMONT Assistant</b><div class="small opacity-75">Ask us anything</div></div><button id="cx" aria-label="Close">&times;</button></div><div id="cmsg"></div><form id="cform"><input id="cin" placeholder="Type your question..." autocomplete="off"><button aria-label="Send"><i class="bi bi-send-fill"></i></button></form></div>
<div id="ck"><b>We value your privacy</b><p class="my-2">We use essential cookies to run this site and, with your consent, optional cookies to improve it. See our <a href="cookies.html">Cookie Policy</a>.</p><button class="btn btn-org btn-sm" data-ck="all">Accept all</button> <button class="btn btn-outline-secondary btn-sm" data-ck="essential">Essential only</button></div>
<button id="top" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>
<div class="modal fade" id="mdl"><div class="modal-dialog modal-dialog-centered modal-lg"><div class="modal-content"><div class="modal-header"><h5 class="modal-title" id="mt"></h5><button class="btn-close" data-bs-dismiss="modal"></button></div><div class="modal-body" id="mb"></div><div class="modal-footer"><a href="contact.html#callback" class="btn btn-org">Request a Call Back</a></div></div></div></div>`;
$$('[data-logo]').forEach(e => e.innerHTML = LOGOS[SELECTED_LOGO]);
$$('img[data-u]').forEach(i => { i.src = U(i.dataset.u, 1000); i.onerror = () => i.style.visibility = 'hidden'; });

/* services + insights */
const sg = $('#services-grid');
if (sg) sg.innerHTML = SERVICES.map((s, i) => `<div class="col-md-6 col-lg-4 reveal"><div class="card-s"><i class="bi ${s[0]} ico"></i><h5 class="my-3">${s[1]}</h5><p class="small">${s[2]}</p><button data-svc="${i}">Learn more <i class="bi bi-arrow-right"></i></button></div></div>`).join('');
const ig = $('#insights-grid');
if (ig) ig.innerHTML = POSTS.map((p, i) => `<div class="col-md-4 reveal"><div class="card-s post p-0 overflow-hidden" data-post="${i}"><img data-u="${p[0]}" alt=""><div class="p-4"><span class="eyebrow">Insight</span><h6>${p[1]}</h6><p class="small mb-0">${p[2]}</p></div></div></div>`).join('');
$$('#insights-grid img[data-u]').forEach(i => { i.src = U(i.dataset.u); i.onerror = () => i.style.visibility = 'hidden'; });
const modal = (t, h) => { $('#mt').textContent = t; $('#mb').innerHTML = h; bootstrap.Modal.getOrCreateInstance('#mdl').show(); };
document.addEventListener('click', e => {
  const s = e.target.closest('[data-svc]'), p = e.target.closest('[data-post]');
  if (s) { const v = SERVICES[s.dataset.svc]; modal(v[1], `<p>${v[2]}</p><ul>${v[3].map(x => `<li>${x}</li>`).join('')}</ul>`); }
  if (p) { const v = POSTS[p.dataset.post]; modal(v[1], `<p>${v[2]}</p><p class="small text-muted">The full article is coming soon. Get in touch to discuss this topic with us.</p>`); }
});

/* callback form (Formspree) */
$$('[data-form]').forEach(box => {
  box.innerHTML = `<form id="callback-form" novalidate class="row g-3"><input type="hidden" name="_subject" value="New call back request - TRELMONT GROUP website"><input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off">
<div class="col-md-6"><input class="form-control" name="name" placeholder="Full Name *" required></div><div class="col-md-6"><input class="form-control" type="email" name="email" placeholder="Business Email *" required></div>
<div class="col-md-6"><input class="form-control" name="company" placeholder="Company"></div>
<div class="col-md-6"><select class="form-select" name="service"><option value="">Service of Interest</option>${SERVICES.map(s => `<option>${s[1]}</option>`).join('')}<option>Not sure yet</option></select></div>
<div class="col-12"><textarea class="form-control" name="message" rows="4" placeholder="Brief description of your requirements *" required></textarea></div>
<div class="col-12"><label class="small me-3">Preferred contact method:</label>${['Email', 'WhatsApp', 'Phone call'].map((m, i) => `<div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="contact_method" value="${m}" ${i ? '' : 'checked'}><label class="form-check-label small">${m}</label></div>`).join('')}</div>
<div class="col-12"><button class="btn btn-org" type="submit">Request a Call Back</button></div><div class="col-12" id="fmsg" role="status"></div></form>`;
  const f = $('form', box), m = $('#fmsg', box);
  f.addEventListener('submit', async e => {
    e.preventDefault(); f.classList.add('was-validated');
    if (!f.checkValidity()) { m.innerHTML = '<div class="alert alert-warning mb-0">Please fill in the required fields.</div>'; return; }
    const b = $('button', f); b.disabled = true; b.textContent = 'Sending...';
    try {
      const r = await fetch('https://formspree.io/f/xbgygykw', { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
      if (!r.ok) throw 0;
      f.reset(); f.classList.remove('was-validated'); m.innerHTML = '<div class="alert alert-success mb-0"><i class="bi bi-check-circle"></i> Thank you! We have received your request and will be in touch soon.</div>';
    } catch { m.innerHTML = `<div class="alert alert-danger mb-0">Something went wrong. Please email <a href="mailto:${EMAIL}">${EMAIL}</a> or message us on WhatsApp.</div>`; }
    b.disabled = false; b.textContent = 'Request a Call Back';
  });
});

/* chatbot */
if(ft){
const KB = [
 [['service','offer','what do you do','help'],'We offer 5 service areas: Project & Programme Management, IT Consulting & Digital Transformation, AI & Business Process Automation, Business Analysis & Operational Excellence, and Digital Solutions & Technology Advisory. See them on the <a href="index.html#services">Services</a> section.'],
 [['who','about','company','trelmont'],'TRELMONT GROUP is a management and digital transformation consultancy. We turn business priorities into practical, well-managed outcomes. <a href="about.html">Learn more about us</a>.'],
 [['founder','ceo','mahwish','owner'],'Our Founder & CEO, Mahwish Naveed, has 20 years in the IT industry, including 5 years in IT leadership and project management. <a href="about.html#founder">Meet our founder</a>.'],
 [['digital divine','website','seo','marketing'],'Digital Divine is our specialist digital agency brand for website development, SEO and digital marketing. <a href="'+DD+'" target="_blank" rel="noopener">Visit Digital Divine</a>.'],
 [['automation','ai ','artificial'],'We help assess workflows and AI use-cases, with business rules and human review at the centre.'],
 [['client','startup','sme','enterprise','who do you work'],'We work with startups and entrepreneurs, small and medium-sized businesses, and large enterprises.'],
 [['where','location','country','remote','usa','europe','gcc'],'We work remotely with clients in international markets including the USA, Europe and GCC.'],
 [['price','cost','quote','fee','rate'],'Engagements are tailored to your needs, so pricing depends on scope. Please share your requirements through our form and we will get back to you.'],
 [['email','phone','whatsapp','contact','number'],`Email: <a href="mailto:${EMAIL}">${EMAIL}</a><br>WhatsApp: <a href="https://wa.me/${WA}" target="_blank">+92 337 7778660</a>`],
 [['hi','hello','hey'],'Hello! How can I help you today?']];
const cm = $('#cmsg'), say = (h, c = 'b') => { const d = document.createElement('div'); d.className = 'm ' + c; d.innerHTML = h; cm.appendChild(d); cm.scrollTop = cm.scrollHeight; };
const CTA = '<br><a class="btn btn-org btn-sm mt-2" href="contact.html#callback">Open contact form</a>';
const chips = () => { const d = document.createElement('div'); d.innerHTML = ['Our services', 'Who are you?', 'Pricing', 'Contact details', 'Request a call back'].map(c => `<button class="chip">${c}</button>`).join(''); cm.appendChild(d); };
const reply = q => {
  q = ' ' + q.toLowerCase() + ' ';
  if (/call ?back|talk|speak|more info|consult|book|meeting/.test(q)) return 'Great! Please fill in our short form and we will get back to you.' + CTA;
  const k = KB.find(x => x[0].some(w => q.includes(w)));
  return k ? k[1] + '<br><small>Want more detail?</small>' + CTA : "I'm not sure about that one, but our team can help. Please share your question through our form." + CTA;
};
const ask = q => { say(q, 'u'); setTimeout(() => say(reply(q)), 500); };
say('Hi! I\'m the TRELMONT assistant. Ask me a question or pick a topic.'); chips();
$('#cbtn').onclick = () => $('#cbox').classList.toggle('open'); $('#cx').onclick = () => $('#cbox').classList.remove('open');
$('#cform').onsubmit = e => { e.preventDefault(); const v = $('#cin').value.trim(); if (v) { ask(v); $('#cin').value = ''; } };
cm.addEventListener('click', e => { if (e.target.classList.contains('chip')) ask(e.target.textContent); });

}
/* cookies, scroll effects, counters */
const ck = $('#ck') || {style:{}, querySelectorAll:()=>[]}, setCk = v => { try { localStorage.setItem('tg_cookie', v); } catch {} ck.style.display = 'none'; };
let saved = null; try { saved = localStorage.getItem('tg_cookie'); } catch {}
if (!saved) setTimeout(() => ck.style.display = 'block', 1200);
if(ft){$$('[data-ck]', ck).forEach(b => b.onclick = () => setCk(b.dataset.ck));
$('#ckset').onclick = e => { e.preventDefault(); ck.style.display = 'block'; };
addEventListener('scroll', () => { $('.navbar').classList.toggle('scrolled', scrollY > 40); $('#top').style.display = scrollY > 400 ? 'block' : 'none'; });
$('#top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; e.target.classList.add('in'); io.unobserve(e.target);
  const c = e.target.dataset.count; if (c) { let n = 0; const t = setInterval(() => { n += Math.ceil(c / 40); if (n >= c) { n = c; clearInterval(t); } e.target.textContent = n + (e.target.dataset.suffix || ''); }, 35); }
}), { threshold: .15 });
const watch = () => $$('.reveal,[data-count]').forEach(el => io.observe(el)); watch();
