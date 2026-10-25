// Initialize Local Storage for Profile Picture
const DEFAULT_PHOTO = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";

window.addEventListener('DOMContentLoaded', () => {
  const savedPhoto = localStorage.getItem('sandeep_portfolio_photo');
  if (savedPhoto) {
    document.getElementById('profile-display-img').src = savedPhoto;
  }

  // Mobile Menu Setup
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  menuBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('hidden');
  });

  // Close mobile nav on link click
  document.querySelectorAll('#mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.add('hidden');
    });
  });
});

// Handle Local Image Upload
function handlePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith('image/')) {
    showToast('Please select a valid image file', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const base64Img = e.target.result;
    document.getElementById('profile-display-img').src = base64Img;
    try {
      localStorage.setItem('sandeep_portfolio_photo', base64Img);
      showToast('Profile photo updated successfully!', 'success');
    } catch (err) {
      showToast('Photo displayed for this session (image too large for offline cache)', 'info');
    }
  };
  reader.readAsDataURL(file);
}

// Reset Default Photo
function resetDefaultPhoto() {
  localStorage.removeItem('sandeep_portfolio_photo');
  document.getElementById('profile-display-img').src = DEFAULT_PHOTO;
  showToast('Profile photo restored to default', 'info');
}

// Global Persona Switcher
function setPersonaFilter(persona) {
  // Button states
  document.querySelectorAll('.filter-persona-btn').forEach(btn => {
    btn.classList.remove('active', 'bg-slate-800', 'text-white', 'border-slate-600');
    btn.classList.add('text-slate-400');
  });

  const activeBtn = document.getElementById(`btn-filter-${persona}`);
  if (activeBtn) {
    activeBtn.classList.add('active', 'bg-slate-800', 'text-white', 'border', 'border-slate-600');
    activeBtn.classList.remove('text-slate-400');
  }

  // Filter project cards
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach(card => {
    const cardPersona = card.getAttribute('data-persona');
    if (persona === 'all' || cardPersona === persona) {
      card.classList.remove('item-hidden');
    } else {
      card.classList.add('item-hidden');
    }
  });

  // Switch resume tab automatically for convenience
  if (persona === 'vlsi') {
    switchResumeTab('vlsi');
    showToast('Focusing view: VLSI & Silicon Architecture', 'info');
  } else if (persona === 'business') {
    switchResumeTab('bba');
    showToast('Focusing view: Operations & Business Administration', 'info');
  } else {
    showToast('Viewing Comprehensive Profile', 'info');
  }
}

// Skill Tabs Filter
function filterSkills(category) {
  document.querySelectorAll('.skill-tab').forEach(tab => {
    tab.classList.remove('active', 'bg-slate-800', 'text-white');
    tab.classList.add('text-slate-400');
  });
  const activeTab = document.querySelector(`.skill-tab[data-category="${category}"]`);
  if (activeTab) {
    activeTab.classList.add('active', 'bg-slate-800', 'text-white');
    activeTab.classList.remove('text-slate-400');
  }

  const cards = document.querySelectorAll('.skill-card');
  cards.forEach(card => {
    const cardCat = card.getAttribute('data-category');
    if (category === 'all' || cardCat === category) {
      card.classList.remove('item-hidden');
    } else {
      card.classList.add('item-hidden');
    }
  });
}

// Dual Resume Switcher
function switchResumeTab(type) {
  const tabVlsi = document.getElementById('resume-tab-vlsi');
  const tabBba = document.getElementById('resume-tab-bba');
  const contentVlsi = document.getElementById('resume-content-vlsi');
  const contentBba = document.getElementById('resume-content-bba');

  if (type === 'vlsi') {
    tabVlsi.classList.add('border-brand-cyan', 'text-brand-cyan');
    tabVlsi.classList.remove('border-transparent', 'text-slate-400');
    tabBba.classList.remove('border-brand-emerald', 'text-brand-emerald');
    tabBba.classList.add('border-transparent', 'text-slate-400');

    contentVlsi.classList.remove('hidden');
    contentBba.classList.add('hidden');
  } else {
    tabBba.classList.add('border-brand-emerald', 'text-brand-emerald');
    tabBba.classList.remove('border-transparent', 'text-slate-400');
    tabVlsi.classList.remove('border-brand-cyan', 'text-brand-cyan');
    tabVlsi.classList.add('border-transparent', 'text-slate-400');

    contentBba.classList.remove('hidden');
    contentVlsi.classList.add('hidden');
  }
}

// Print Resume
function printResume() {
  window.print();
}

// Copy Resume Clean Text
function copyResumeText() {
  const activeIsVlsi = !document.getElementById('resume-content-vlsi').classList.contains('hidden');
  let textToCopy = "";

  if (activeIsVlsi) {
    textToCopy = `GOWRAVAM SANDEEP KUMAR - VLSI & FPGA RESUME
Contact: Madanapalle | +91 6300354369 | sandeepgowravam@gmail.com | LinkedIn: Sandeep Gowravam
Education: RGUKT Srikakulam - B.Tech in EEE (2024-2028), PUC in MPC (2022-2024)
Technical Skills: Verilog HDL, Vivado Suite, Multisim, MATLAB, RISC-V, AMBA (AXI/AHB/APB), I2C, SPI, UART, C/C++, Python.
Projects: Real-Time FPGA-Based AMBA Protocol Development, High-Performance 1GB RAM Architecture (100 MHz Clock).
Experience: IIT Jodhpur Special Project Intern (Chip Comm), Ugyan Edutech VLSI Mentor.
Honors: INSPIRE-MANAK 2nd Rank, IISc CeNSE Distinction, NMMS 1st Rank.`;
  } else {
    textToCopy = `GOWRAVAM SANDEEP KUMAR - BUSINESS & OPERATIONS RESUME
Contact: Madanapalle | +91 6300354369 | sandeepgowravam@gmail.com | LinkedIn: Sandeep Gowravam
Education: RGUKT Srikakulam - B.Tech EEE Foundation / BBA Operations Focus
Core Skills: Event & Exam Management, Project Coordination, Stakeholder Relations, Advanced Excel, PowerPoint Storytelling, SWOT Analysis.
Leadership: Higher Education Cell Developer at RGUKT Srikakulam (July 2024 - Present) - planned preparation pipelines, scheduled university examinations, coordinated external academies.
Honors: INSPIRE-MANAK 2nd Rank, NMMS District 1st Rank, IIIT Nagpur Web3 3rd Rank.`;
  }

  copyToClipboard(textToCopy, "Active Resume Summary");
}

// Copy Quick Short Bio
function copyQuickBio() {
  const bio = "Mr. Gowravam Sandeep Kumar is an Electrical and Electronics Engineering scholar at RGUKT Srikakulam (2024-2028) bridging VLSI/FPGA architecture (AMBA, RISC-V, Vivado) with operations and stakeholder leadership as Higher Education Cell Developer. Contact: sandeepgowravam@gmail.com";
  copyToClipboard(bio, "Short Professional Bio");
}

// Copy to Clipboard Fallback Safe
function copyToClipboard(text, label = "Item") {
  const tempTextArea = document.createElement("textarea");
  tempTextArea.value = text;
  document.body.appendChild(tempTextArea);
  tempTextArea.select();
  try {
    document.execCommand('copy');
    showToast(`${label} copied to clipboard!`, 'success');
  } catch (err) {
    showToast('Unable to copy automatically.', 'error');
  }
  document.body.removeChild(tempTextArea);
}

// Modal Manager for Projects
const projectDetails = {
  amba: {
    title: "Real-Time FPGA AMBA Bus Protocol Suite",
    tag: "VLSI SoC Interconnect",
    accent: "brand-cyan",
    description: "A comprehensive hardware register-transfer-level (RTL) implementation of the AMBA (Advanced Microcontroller Bus Architecture) standard for on-chip communications.",
    specs: [
      { label: "Supported Protocols", val: "AXI4-Lite, AHB-Lite, APB3" },
      { label: "Target FPGA", val: "AMD Xilinx Artix-7 / Vivado" },
      { label: "Arbitration", val: "Round-Robin & Fixed Priority" },
      { label: "Verification", val: "Self-Checking Verilog Testbench" }
    ],
    details: "Modeled master and slave interfaces with low latency handshake handoffs (VALID/READY). Optimized bus interconnect paths to guarantee zero setup and hold timing violations at high synthesis clock targets."
  },
  ram: {
    title: "1GB High-Speed RAM Architecture (100 MHz)",
    tag: "Memory Systems",
    accent: "brand-cyan",
    description: "High-density synchronous RAM addressing matrix engineered with optimized decoding and cycle-accurate read/write control lines.",
    specs: [
      { label: "Operating Clock", val: "100 MHz Verified" },
      { label: "Addressing Scheme", val: "Optimized Wordline / Bitline" },
      { label: "Word Length", val: "32-bit / 64-bit Compatible" },
      { label: "Synthesis Tool", val: "Vivado Synthesis & Simulation" }
    ],
    details: "Addressed latency and signal attenuation issues over multi-megabit addressing boundaries. Functional simulations confirmed robust read/write cycles without race conditions under rapid clock switching."
  },
  iit: {
    title: "IIT Jodhpur - Chip Communication Design",
    tag: "Research Fellowship",
    accent: "blue-400",
    description: "Specialized project internship focusing on the high-fidelity transmission of signals across integrated circuit boundaries.",
    specs: [
      { label: "Institution", val: "IIT Jodhpur" },
      { label: "Duration", val: "Apr 2026 - May 2026" },
      { label: "Domain", val: "Interchip Communication & Signal Integrity" },
      { label: "Focus", val: "Clock Synchronization & Jitter Reduction" }
    ],
    details: "Analyzed hardware-level constraints when driving data across chip pins, modeling propagation delays, impedance matching, and synchronization protocols for multi-chip packaging."
  },
  hec: {
    title: "RGUKT Higher Education Cell Platform",
    tag: "Operations & Leadership",
    accent: "brand-emerald",
    description: "Systematic administration and educational technology integration serving hundreds of RGUKT Srikakulam undergraduates.",
    specs: [
      { label: "Role", val: "Cell Developer & Coordinator" },
      { label: "Impact", val: "500+ Engineering Candidates" },
      { label: "Functions", val: "Exam Scheduling, Partner Ties, Resource Logistics" },
      { label: "Timeline", val: "July 2024 - Present" }
    ],
    details: "Established formal tie-ups with external coaching institutions, introduced digital preparation pipelines, and personally directed physical logistics for multi-hall competitive test administrations."
  }
};

function openProjectModal(key) {
  const data = projectDetails[key];
  if (!data) return;

  const container = document.getElementById('modal-content-container');
  container.innerHTML = `
    <span class="text-xs font-mono font-bold uppercase text-${data.accent} tracking-wider">${data.tag}</span>
    <h3 class="text-2xl font-heading font-bold text-white mt-1">${data.title}</h3>
    <p class="text-sm text-slate-300 mt-3 leading-relaxed">${data.description}</p>
    
    <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
      ${data.specs.map(s => `
        <div class="p-3 rounded-xl bg-slate-900 border border-slate-800">
          <span class="text-[11px] font-mono text-slate-400 block">${s.label}</span>
          <span class="text-xs font-semibold text-white">${s.val}</span>
        </div>
      `).join('')}
    </div>

    <div class="mt-6 p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 leading-relaxed">
      <strong class="text-white block mb-1">Architecture & Operational Highlights:</strong>
      ${data.details}
    </div>
  `;

  document.getElementById('tech-modal').classList.remove('hidden');
  document.getElementById('tech-modal').classList.add('flex');
}

function closeProjectModal() {
  document.getElementById('tech-modal').classList.add('hidden');
  document.getElementById('tech-modal').classList.remove('flex');
}

// Waveform Simulation Demo
function openWaveformDemo() {
  document.getElementById('waveform-modal').classList.remove('hidden');
  document.getElementById('waveform-modal').classList.add('flex');
}
function closeWaveformDemo() {
  document.getElementById('waveform-modal').classList.add('hidden');
  document.getElementById('waveform-modal').classList.remove('flex');
}

// Contact Form Handler
function handleContactSubmit(event) {
  event.preventDefault();
  const name = document.getElementById('contact-name').value;
  const email = document.getElementById('contact-email').value;
  const topic = document.getElementById('contact-topic').value;
  const msg = document.getElementById('contact-message').value;

  const subject = encodeURIComponent(`[Portfolio Inquiry] ${topic} - from ${name}`);
  const body = encodeURIComponent(`Hello Sandeep,\n\nName: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${msg}\n\nSent via Portfolio Website.`);

  // Launch Mailto
  window.location.href = `mailto:sandeepgowravam@gmail.com?subject=${subject}&body=${body}`;

  showToast('Opening default mail client with formatted message!', 'success');
  event.target.reset();
}

// Toast Notification System
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  
  let borderCol = "border-brand-cyan/40";
  let icon = "fa-info-circle text-brand-cyan";
  if (type === 'success') {
    borderCol = "border-brand-emerald/40";
    icon = "fa-circle-check text-brand-emerald";
  } else if (type === 'error') {
    borderCol = "border-rose-500/40";
    icon = "fa-circle-xmark text-rose-400";
  }

  toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-brand-card/95 backdrop-blur-md border ${borderCol} text-xs font-medium text-white shadow-2xl transition duration-300 transform translate-y-2 opacity-0`;
  toast.innerHTML = `<i class="fa-solid ${icon}"></i> <span>${message}</span>`;
  
  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-2', 'opacity-0');
  });

  // Auto dismiss
  setTimeout(() => {
    toast.classList.add('translate-y-2', 'opacity-0');
    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 300);
  }, 3500);
}