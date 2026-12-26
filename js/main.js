/* ═══════════════════════════════════════════
   RATNESH MAKWANA — main.js
═══════════════════════════════════════════ */

// ── TYPING ANIMATION ──
const TEXTS = ["Backend Developer","Python Engineer","FastAPI Specialist","API Architect","DevOps Enthusiast"];
let ti = 0, ci = 0, del = false;
const typEl = document.getElementById("typing");
function type() {
    const cur = TEXTS[ti];
    typEl.textContent = del ? cur.slice(0, ci-1) : cur.slice(0, ci+1);
    del ? ci-- : ci++;
    if (!del && ci === cur.length) { setTimeout(() => { del = true; type(); }, 2000); return; }
    if (del && ci === 0) { del = false; ti = (ti+1) % TEXTS.length; }
    setTimeout(type, del ? 45 : 95);
}
type();

// ── COUNTER ANIMATION ──
function animateCounters() {
    document.querySelectorAll('[data-count]').forEach(el => {
        const target = +el.getAttribute('data-count');
        let cur = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
            cur = Math.min(cur + step, target);
            el.textContent = cur;
            if (cur >= target) clearInterval(timer);
        }, 40);
    });
}

// ── NAVBAR ──
const navbar = document.getElementById("navbar");
const navLinks = document.getElementById("nav-links");
const hamburger = document.getElementById("hamburger");
let countersDone = false;

const progressBar = document.getElementById("scroll-progress");
const spySections = document.querySelectorAll("section[id]");
const spyLinks = document.querySelectorAll('.nav-links a[href^="#"]');
let scrollTicking = false;

function onScroll() {
    navbar.classList.toggle("scrolled", scrollY > 50);
    if (!countersDone && scrollY < 200) { animateCounters(); countersDone = true; }

    // scroll progress
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;

    // scroll spy (last section whose top has passed the nav; bottom of page => last section)
    let current = "";
    spySections.forEach(s => { if (scrollY >= s.offsetTop - 120) current = s.id; });
    if (max > 0 && scrollY >= max - 4 && spySections.length) current = spySections[spySections.length - 1].id;
    spyLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
    scrollTicking = false;
}
window.addEventListener("scroll", () => {
    if (!scrollTicking) { scrollTicking = true; requestAnimationFrame(onScroll); }
}, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();
animateCounters();

hamburger.addEventListener("click", () => navLinks.classList.toggle("active"));
document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("active")));

// ── FADE IN OBSERVER ──
const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
}, { threshold: 0.1 });
document.querySelectorAll(".fade-in").forEach(el => io.observe(el));

// ── SKILLS RADAR CHART ──
(function() {
    const canvas = document.getElementById("skillsRadar");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const CX = W/2, CY = H/2, R = Math.min(W,H)*0.38;

    const labels = ["Python","APIs","Data","Cloud","Testing"];
    const values = [0.92, 0.88, 0.85, 0.80, 0.82];
    const N = labels.length;
    const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#64ffda";

    function draw() {
        ctx.clearRect(0, 0, W, H);
        const acc = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#64ffda";
        const t2  = getComputedStyle(document.documentElement).getPropertyValue("--text-2").trim() || "#a0aec0";
        const t3  = getComputedStyle(document.documentElement).getPropertyValue("--text-3").trim() || "#64748b";

        // Grid rings
        for (let r = 1; r <= 4; r++) {
            ctx.beginPath();
            for (let i = 0; i < N; i++) {
                const angle = (Math.PI*2 * i / N) - Math.PI/2;
                const x = CX + Math.cos(angle) * R * r/4;
                const y = CY + Math.sin(angle) * R * r/4;
                i === 0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
            }
            ctx.closePath();
            ctx.strokeStyle = r === 4 ? `${acc}22` : `${acc}10`;
            ctx.lineWidth = r === 4 ? 1 : 0.5;
            ctx.stroke();
        }

        // Spokes
        for (let i = 0; i < N; i++) {
            const angle = (Math.PI*2 * i / N) - Math.PI/2;
            ctx.beginPath();
            ctx.moveTo(CX, CY);
            ctx.lineTo(CX + Math.cos(angle)*R, CY + Math.sin(angle)*R);
            ctx.strokeStyle = `${acc}18`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
        }

        // Data polygon
        ctx.beginPath();
        for (let i = 0; i < N; i++) {
            const angle = (Math.PI*2 * i / N) - Math.PI/2;
            const x = CX + Math.cos(angle)*R*values[i];
            const y = CY + Math.sin(angle)*R*values[i];
            i === 0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
        }
        ctx.closePath();
        const grad = ctx.createRadialGradient(CX,CY,0,CX,CY,R);
        grad.addColorStop(0, `${acc}40`);
        grad.addColorStop(1, `${acc}10`);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = acc;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Points + labels
        for (let i = 0; i < N; i++) {
            const angle = (Math.PI*2*i/N) - Math.PI/2;
            const x = CX + Math.cos(angle)*R*values[i];
            const y = CY + Math.sin(angle)*R*values[i];
            ctx.beginPath(); ctx.arc(x,y,4,0,Math.PI*2);
            ctx.fillStyle = acc; ctx.fill();
            ctx.strokeStyle = "#050b14"; ctx.lineWidth = 1.5; ctx.stroke();

            const lx = CX + Math.cos(angle)*(R+28);
            const ly = CY + Math.sin(angle)*(R+28);
            ctx.font = `600 11px 'Fira Code', monospace`;
            ctx.fillStyle = t2; ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(labels[i], lx, ly);
        }
    }
    draw();
    // Redraw on theme change
    const observer = new MutationObserver(draw);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
})();

// ── 3D SKILL GLOBE ──
(function() {
    const canvas = document.getElementById("skillGlobe");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const W = canvas.width, H = canvas.height;
    const CX = W/2, CY = H/2, R = W*0.4;

    const tags = [
        "Python","FastAPI","Flask","MySQL","MongoDB",
        "Redis","Docker","AWS S3","JWT","RBAC",
        "SQLAlchemy","Pydantic","Pytest","GitHub Actions",
        "CI/CD","REST API","bcrypt","Render","Vercel",
        "Microservices","Background Tasks","Bash","Linux"
    ];

    const pts = tags.map((tag,i) => {
        const phi   = Math.acos(1 - 2*(i+0.5)/tags.length);
        const theta = Math.PI*(1+Math.sqrt(5))*i;
        return { tag, ox:Math.sin(phi)*Math.cos(theta), oy:Math.sin(phi)*Math.sin(theta), oz:Math.cos(phi), x:0,y:0,z:0, hovered:false };
    });

    let rotX=0.3, rotY=0, vX=0, vY=0.003;
    let dragging=false, lmx=0, lmy=0, hovered=null;

    function rotate(p) {
        const x1 = p.ox*Math.cos(rotY) - p.oz*Math.sin(rotY);
        const z1 = p.ox*Math.sin(rotY) + p.oz*Math.cos(rotY);
        const y2 = p.oy*Math.cos(rotX) - z1*Math.sin(rotX);
        const z2 = p.oy*Math.sin(rotX) + z1*Math.cos(rotX);
        p.x = CX + x1*R; p.y = CY + y2*R; p.z = z2;
    }

    function draw() {
        const acc = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#64ffda";
        const acc2 = getComputedStyle(document.documentElement).getPropertyValue("--accent-2").trim() || "#5de6ff";
        ctx.clearRect(0,0,W,H);

        // Globe glow
        const g = ctx.createRadialGradient(CX,CY,R*0.1,CX,CY,R);
        g.addColorStop(0,`${acc}06`); g.addColorStop(1,`${acc}00`);
        ctx.beginPath(); ctx.arc(CX,CY,R,0,Math.PI*2);
        ctx.fillStyle = g; ctx.fill();
        ctx.strokeStyle = `${acc}12`; ctx.lineWidth = 1; ctx.stroke();

        // Grid
        for (let lat=-60;lat<=60;lat+=30) {
            const lr = R*Math.cos(lat*Math.PI/180);
            const ly = CY + R*Math.sin(lat*Math.PI/180)*Math.sin(rotX);
            ctx.beginPath();
            ctx.ellipse(CX,ly,lr,lr*Math.abs(Math.sin(rotX+0.01)),0,0,Math.PI*2);
            ctx.strokeStyle=`${acc}08`; ctx.lineWidth=0.5; ctx.stroke();
        }

        pts.forEach(p => rotate(p));
        [...pts].sort((a,b) => a.z-b.z).forEach(p => {
            const a = (p.z+1)/2;
            const sz = 8.5 + a*5;
            const r = Math.round(27+(100-27)*a);
            const gr = Math.round(58+(255-58)*a);
            const b = Math.round(107+(218-107)*a);
            ctx.save();
            ctx.globalAlpha = 0.3 + a*0.7;
            ctx.font = `${p.hovered?"bold ":""}${sz}px 'Fira Code',monospace`;
            ctx.fillStyle = p.hovered ? acc : `rgb(${r},${gr},${b})`;
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            if (p.hovered) { ctx.shadowColor = acc; ctx.shadowBlur = 14; }
            ctx.fillText(p.tag, p.x, p.y);
            ctx.restore();
        });

        if (hovered) {
            ctx.save();
            ctx.font = "bold 12px 'Fira Code',monospace";
            ctx.fillStyle = acc; ctx.textAlign = "center";
            ctx.shadowColor = acc; ctx.shadowBlur = 18;
            ctx.fillText("◉ " + hovered, CX, H-18);
            ctx.restore();
        }
    }

    function loop() {
        if (!dragging) { rotY += vY; rotX += vX*0.3; vX *= 0.95; }
        draw(); requestAnimationFrame(loop);
    }

    canvas.addEventListener("mousedown", e => { dragging=true; lmx=e.clientX; lmy=e.clientY; });
    window.addEventListener("mouseup", () => { dragging=false; });
    window.addEventListener("mousemove", e => {
        if (dragging) {
            vY=(e.clientX-lmx)*0.008; vX=(e.clientY-lmy)*0.008;
            rotY+=vY; rotX+=vX; lmx=e.clientX; lmy=e.clientY;
        }
        const rect = canvas.getBoundingClientRect();
        const mx=(e.clientX-rect.left)*(W/rect.width);
        const my=(e.clientY-rect.top)*(H/rect.height);
        hovered=null;
        pts.forEach(p => {
            const dx=p.x-mx,dy=p.y-my;
            p.hovered = Math.sqrt(dx*dx+dy*dy)<34;
            if (p.hovered) hovered=p.tag;
        });
    });
    canvas.addEventListener("touchstart", e => { lmx=e.touches[0].clientX; lmy=e.touches[0].clientY; });
    canvas.addEventListener("touchmove", e => {
        e.preventDefault();
        const tx=e.touches[0].clientX,ty=e.touches[0].clientY;
        rotY+=(tx-lmx)*0.008; rotX+=(ty-lmy)*0.008; lmx=tx; lmy=ty;
    }, {passive:false});
    loop();
})();

// ── CONTACT FORM ──
const form = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const formStatus = document.getElementById("form-status");

form.addEventListener("submit", async e => {
    e.preventDefault();
    const name    = document.getElementById("name").value.trim();
    const email   = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    if (!name || !email || !message) { showStatus("Please fill all required fields.", "error"); return; }

    submitBtn.disabled = true;
    submitBtn.querySelector(".btn-text").style.display = "none";
    submitBtn.querySelector(".btn-loader").style.display = "inline";

    try {
        await emailjs.send("service_gfidmw4","template_61j2gej",{ name, email, subject, message });
        showStatus("✅ Message sent! I'll get back to you soon.", "success");
        form.reset();
    } catch (err) {
        console.error(err);
        showStatus("❌ Could not send. Email directly: ratneshmakwana51@gmail.com", "error");
    } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector(".btn-text").style.display = "inline";
        submitBtn.querySelector(".btn-loader").style.display = "none";
    }
});

function showStatus(msg, type) {
    formStatus.textContent = msg; formStatus.className = `form-status ${type}`;
    setTimeout(() => { formStatus.textContent=""; formStatus.className="form-status"; }, 6000);
}

// ── CHATBOT ──
const chatToggle = document.getElementById("chat-toggle");
const chatWindow = document.getElementById("chat-window");
const chatClose  = document.getElementById("chat-close");
const chatMessages = document.getElementById("chat-messages");
const chatInput  = document.getElementById("chat-input");
const chatSend   = document.getElementById("chat-send");
const chatBadge  = document.getElementById("chat-badge");
const chatIcon   = document.querySelector(".chat-icon");
const chatX      = document.querySelector(".chat-x");

const CHAT_URL = "https://portfolio-3li6.onrender.com/chat";
let open = false;

chatToggle.addEventListener("click", () => {
    open = !open;
    chatWindow.classList.toggle("open", open);
    chatIcon.style.display = open ? "none" : "inline";
    chatX.style.display    = open ? "inline" : "none";
    if (open) { chatBadge.style.display = "none"; chatInput.focus(); }
});
chatClose.addEventListener("click", () => {
    open = false; chatWindow.classList.remove("open");
    chatIcon.style.display = "inline"; chatX.style.display = "none";
});
chatSend.addEventListener("click", sendMsg);
chatInput.addEventListener("keydown", e => { if (e.key==="Enter" && !e.shiftKey) { e.preventDefault(); sendMsg(); } });

function askQuick(q) { chatInput.value = q; sendMsg(); }

function escHtml(t) { const d=document.createElement("div"); d.textContent=t; return d.innerHTML; }

function getTime() { return new Date().toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"}); }

function addMsg(text, role) {
    const d = document.createElement("div");
    d.className = `message ${role}-message`;
    d.innerHTML = `<div class="message-bubble">${text}</div><div class="message-time">${getTime()}</div>`;
    chatMessages.appendChild(d);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTyping() {
    const d = document.createElement("div");
    d.className = "message bot-message typing-indicator"; d.id = "typing-ind";
    d.innerHTML = `<div class="message-bubble"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
    chatMessages.appendChild(d); chatMessages.scrollTop = chatMessages.scrollHeight;
}
function removeTyping() { const t=document.getElementById("typing-ind"); if(t) t.remove(); }

function renderQuick() {
    document.querySelectorAll(".quick-questions").forEach(q => q.remove());
    const q = document.createElement("div"); q.className = "quick-questions";
    q.innerHTML = `<p class="quick-label">Quick Questions:</p>
        <button class="quick-btn" onclick="askQuick('What are your top skills?')">🔧 Top Skills</button>
        <button class="quick-btn" onclick="askQuick('Tell me about MiniStream project')">🚀 MiniStream</button>
        <button class="quick-btn" onclick="askQuick('What technologies do you use?')">💻 Tech Stack</button>
        <button class="quick-btn" onclick="askQuick('Are you available for hire?')">💼 Hire?</button>`;
    chatMessages.appendChild(q); chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function sendMsg() {
    const msg = chatInput.value.trim(); if (!msg) return;
    chatInput.value = ""; chatSend.disabled = true; chatInput.disabled = true;
    document.querySelectorAll(".quick-questions").forEach(q => q.remove());
    addMsg(escHtml(msg), "user"); showTyping();

    const ctrl = new AbortController();
    const timeout = setTimeout(() => ctrl.abort(), 30000);

    try {
        const res = await fetch(CHAT_URL, {
            method:"POST",
            headers:{"Content-Type":"application/json","Accept":"application/json"},
            body:JSON.stringify({message:msg}),
            signal:ctrl.signal
        });
        clearTimeout(timeout);
        const data = await res.json().catch(() => ({}));
        removeTyping();
        if (!res.ok) throw new Error(data.detail || `Error ${res.status}`);
        if (!data.reply) throw new Error("Empty response.");
        addMsg(escHtml(data.reply), "bot");
        renderQuick();
    } catch (err) {
        clearTimeout(timeout); removeTyping();
        const errMsg = err.name === "AbortError"
            ? "Response took too long. Please try again."
            : "AI assistant is temporarily unavailable.";
        addMsg(`${escHtml(errMsg)}<br><br>Email directly: <a href="mailto:ratneshmakwana51@gmail.com" style="color:var(--accent)">ratneshmakwana51@gmail.com</a>`, "bot");
        renderQuick();
    } finally {
        chatSend.disabled = false; chatInput.disabled = false; chatInput.focus();
    }
}

// ── ROPE THEME TOGGLE ──
(function() {
    const wrap = document.getElementById("rope-wrap");
    if (!wrap) return;

    function sound(type) {
        try {
            const A = new (window.AudioContext || window.webkitAudioContext)();
            if (type === "pull") {
                const buf = A.createBuffer(1, A.sampleRate*0.25, A.sampleRate);
                const d = buf.getChannelData(0);
                for (let i=0;i<d.length;i++) d[i] = (Math.random()*2-1)*Math.exp(-i/(A.sampleRate*0.07));
                const src=A.createBufferSource(), filt=A.createBiquadFilter(), g=A.createGain();
                filt.type="bandpass"; filt.frequency.value=700; filt.Q.value=0.6;
                g.gain.setValueAtTime(0.5,A.currentTime);
                g.gain.exponentialRampToValueAtTime(0.001,A.currentTime+0.3);
                src.buffer=buf; src.connect(filt); filt.connect(g); g.connect(A.destination); src.start();
            } else if (type === "dark") {
                [80,55,38].forEach((f,i) => {
                    const o=A.createOscillator(),g=A.createGain();
                    o.type="sine"; o.frequency.value=f;
                    g.gain.setValueAtTime(0.35,A.currentTime+i*0.05);
                    g.gain.exponentialRampToValueAtTime(0.001,A.currentTime+0.8);
                    o.connect(g); g.connect(A.destination);
                    o.start(A.currentTime+i*0.05); o.stop(A.currentTime+0.9);
                });
            } else if (type === "light") {
                [523,659,784,1047].forEach((f,i) => {
                    const o=A.createOscillator(),g=A.createGain();
                    o.type="sine"; o.frequency.value=f;
                    g.gain.setValueAtTime(0,A.currentTime+i*0.11);
                    g.gain.linearRampToValueAtTime(0.32,A.currentTime+i*0.11+0.05);
                    g.gain.exponentialRampToValueAtTime(0.001,A.currentTime+i*0.11+0.45);
                    o.connect(g); g.connect(A.destination);
                    o.start(A.currentTime+i*0.11); o.stop(A.currentTime+i*0.11+0.55);
                });
            }
        } catch(e) {}
    }

    function getTheme() {
        return document.documentElement.getAttribute("data-theme") || localStorage.getItem("theme") || "dark";
    }
    function setTheme(t) {
        document.documentElement.setAttribute("data-theme", t);
        document.body.classList.toggle("light-mode", t === "light");
        localStorage.setItem("theme", t);
    }
    setTheme(getTheme());

    let busy = false;
    function pull() {
        if (busy) return; busy = true;
        sound("pull"); wrap.classList.add("pulled");
        setTimeout(() => {
            wrap.classList.remove("pulled");
            const next = getTheme() === "dark" ? "light" : "dark";
            setTheme(next); sound(next); busy = false;
        }, 350);
    }
    wrap.addEventListener("click", pull);
    wrap.addEventListener("keydown", e => { if (e.key==="Enter"||e.key===" ") { e.preventDefault(); pull(); } });
})();
