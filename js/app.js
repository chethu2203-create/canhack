document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS
  if (typeof AOS !== "undefined") {
    AOS.init({
      duration: 800,
      easing: "ease-in-out",
      once: true,
      offset: 100,
    });
  }

  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("active");
      const icon = mobileMenuBtn.querySelector("i");
      if (navLinks.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }

  // Background Particles Generator
  const bg = document.querySelector(".animated-bg");
  if (bg && !bg.querySelector(".particles")) {
    const particlesContainer = document.createElement("div");
    particlesContainer.className = "particles";
    const icons = [
      "fa-heart-pulse",
      "fa-notes-medical",
      "fa-dna",
      "fa-pills",
      "fa-stethoscope",
    ];

    for (let i = 0; i < 5; i++) {
      const particle = document.createElement("div");
      particle.className = `particle`;
      particle.innerHTML = `<i class="fa-solid ${icons[i]}"></i>`;
      particlesContainer.appendChild(particle);
    }
    bg.appendChild(particlesContainer);

    // EKG Line
    const ekg = document.createElement("div");
    ekg.className = "ekg-line";
    bg.appendChild(ekg);
  }

  // Chatbot Initialization
  initChatbot();
});

// AI Chatbot Logic
function initChatbot() {
  // Inject Chatbot HTML if not present
  if (document.querySelector(".chatbot-widget")) return;

  const chatbotHTML = `
        <div class="chatbot-widget">
            <div class="chatbot-window" id="chatbotWindow">
                <div class="chat-header">
                    <div>
                        <h4><i class="fa-solid fa-robot"></i> AI Health Assistant</h4>
                    </div>
                    <div class="close-chat" id="closeChatBtn"><i class="fa-solid fa-xmark"></i></div>
                </div>
                <div class="chat-body" id="chatBody">
                    <div class="chat-bubble chat-bot fade-in">
                        Hello! I am your AI Health Assistant. How can I help you today?
                    </div>
                </div>
                <div class="chat-input">
                    <input type="text" id="chatInput" placeholder="Type your message..." autocomplete="off">
                    <button id="sendChatBtn"><i class="fa-solid fa-paper-plane"></i></button>
                </div>
            </div>
            <div class="chatbot-btn" id="chatbotToggle">
                <i class="fa-solid fa-comment-medical"></i>
            </div>
        </div>
    `;

  document.body.insertAdjacentHTML("beforeend", chatbotHTML);

  const toggleBtn = document.getElementById("chatbotToggle");
  const closeBtn = document.getElementById("closeChatBtn");
  const chatWindow = document.getElementById("chatbotWindow");
  const sendBtn = document.getElementById("sendChatBtn");
  const inputField = document.getElementById("chatInput");
  const chatBody = document.getElementById("chatBody");

  // Toggle Chat
  const toggleChat = () => {
    chatWindow.classList.toggle("active");
    if (chatWindow.classList.contains("active")) {
      inputField.focus();
    }
  };

  toggleBtn.addEventListener("click", toggleChat);
  closeBtn.addEventListener("click", toggleChat);

  // Send Message
  const sendMessage = () => {
    const text = inputField.value.trim();
    if (!text) return;

    // Add user message
    const userMsg = document.createElement("div");
    userMsg.className = "chat-bubble chat-user fade-in";
    userMsg.textContent = text;
    chatBody.appendChild(userMsg);
    inputField.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;

    // Simulate AI thinking and response
    setTimeout(() => {
      const botMsg = document.createElement("div");
      botMsg.className = "chat-bubble chat-bot fade-in";
      botMsg.textContent = getBotResponse(text.toLowerCase());
      chatBody.appendChild(botMsg);
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 800);
  };

  sendBtn.addEventListener("click", sendMessage);
  inputField.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });
}

// Dummy AI Responses
function getBotResponse(input) {
  if (input.includes("fever")) {
    return "I'm sorry to hear that. For a fever, stay hydrated, rest well, and you can take over-the-counter medication like Paracetamol. If it persists for more than 3 days, please book a consultation with our doctors.";
  }
  if (input.includes("headache")) {
    return "For a headache, ensure you are well hydrated and rested. Over-the-counter pain relievers can help. If it persists intensely, use our Symptom Checker.";
  }
  if (input.includes("chest pain") || input.includes("heart attack")) {
    triggerEmergencyAlert();
    return "DANGER: Triggering emergency protocols. Please follow the instructions on the screen.";
  }
  if (input.includes("cold") || input.includes("cough")) {
    return "For a cold, try drinking warm fluids, getting plenty of rest, and using saline nasal drops. Honey and ginger tea can soothe a cough.";
  }
  if (input.includes("immunity")) {
    return "To improve immunity, maintain a balanced diet rich in Vitamins C and D, exercise regularly, ensure 7-8 hours of sleep, and manage stress.";
  }
  if (input.includes("hello") || input.includes("hi")) {
    return "Hello! How can I assist you with your health today?";
  }
  if (input.includes("appointment")) {
    return "You can easily book an appointment by clicking the 'Find Doctors' button on your dashboard or navigating to the Doctor Recommendation page.";
  }

  return "I am an AI assistant. I recommend using our AI Disease Prediction or consulting a verified doctor for accurate medical advice based on your symptoms.";
}

// Global Emergency Detection System
function triggerEmergencyAlert() {
  if (!document.getElementById("globalEmergencyModal")) {
    const modalHTML = `
      <div id="globalEmergencyModal" style="display: flex; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(220, 38, 38, 0.9); z-index: 9999; justify-content: center; align-items: center; backdrop-filter: blur(10px);">
          <div style="background: var(--white); padding: 4rem; border-radius: 20px; text-align: center; max-width: 600px; width: 90%; box-shadow: 0 25px 50px rgba(0,0,0,0.5); animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
              <div style="width: 100px; height: 100px; border-radius: 50%; background: rgba(220, 38, 38, 0.1); color: var(--danger); font-size: 4rem; display: flex; justify-content: center; align-items: center; margin: 0 auto 2rem; animation: pulse-danger 1.5s infinite;">
                  <i class="fa-solid fa-truck-medical"></i>
              </div>
              <h1 style="color: var(--danger); font-size: 2.5rem; margin-bottom: 1rem;">CRITICAL HEALTH ALERT</h1>
              <p style="font-size: 1.2rem; margin-bottom: 2rem;">Simulated vitals or inputs appear critically severe. Please contact a doctor immediately.</p>
              
              <div style="background: var(--bg-light); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                  <h3 style="margin-bottom: 1rem;"><i class="fa-solid fa-phone"></i> Dial Emergency Services</h3>
                  <p style="margin: 0; font-size: 2rem; font-weight: 800; color: var(--danger); letter-spacing: 2px;">911</p>
              </div>
              
              <div style="text-align: left; margin-bottom: 2rem;">
                  <h4>Nearby Hospitals:</h4>
                  <ul style="padding-left: 1rem;">
                      <li><strong>City General Hospital</strong> (0.8 miles away)</li>
                      <li><strong>St. Jude's Medical Center</strong> (2.1 miles away)</li>
                  </ul>
              </div>
              
              <button class="btn btn-outline" style="width: 100%; border-color: #cbd5e1; color: var(--text-muted);" onclick="closeEmergencyAlert()">Dismiss Alert</button>
          </div>
      </div>
    `;
    document.body.insertAdjacentHTML("beforeend", modalHTML);
    
    // Add keyframes if not present
    if (!document.getElementById("emergencyStyles")) {
      const style = document.createElement('style');
      style.id = "emergencyStyles";
      style.innerHTML = `
        @keyframes pulse-danger {
            0% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.4); }
            70% { box-shadow: 0 0 0 40px rgba(220, 38, 38, 0); }
            100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0); }
        }
        @keyframes popIn {
            from { transform: scale(0.8); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
      `;
      document.head.appendChild(style);
    }
  } else {
    document.getElementById("globalEmergencyModal").style.display = "flex";
  }
}

function closeEmergencyAlert() {
  const modal = document.getElementById("globalEmergencyModal");
  if (modal) modal.style.display = "none";
}

// Global Form Validation Helper
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function checkRequired(inputs) {
  let isValid = true;
  inputs.forEach((input) => {
    const formGroup = input.parentElement;
    if (input.value.trim() === "") {
      formGroup.classList.add("error");
      isValid = false;
    } else {
      formGroup.classList.remove("error");
    }
  });
  return isValid;
}
