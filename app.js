// ============================================================================
// I18N: TRANSLATIONS
// ============================================================================

const translations = {
    en: {
        welcomeLanding: 'Welcome to International Travelers Medical Center. How may we assist you today?',
        walkInNow: 'Walk-In Now',
        bookAppointment: 'Book Appointment',
        emailPrompt: 'To begin, please provide your email address.',
        emailPlaceholder: 'patient@example.com',
        emailRequired: 'Please enter your email address',
        emailInvalid: 'Please enter a valid email address',
        verifyingInfo: 'Verifying your information...',
        verifyError: 'We apologize, but there was an error verifying your information. Please try again.',
        existingGreetingNamed: name => `Thank you, ${name}. What brings you in today?`,
        existingGreetingGeneric: 'What is the reason for your visit today?',
        existingConcernPlaceholder: 'Please describe your primary concern...',
        newInfoIntro: 'Thank you. To complete your registration, I\'ll need some information. May I have your full name?',
        fullNamePlaceholder: 'Full Name',
        askBirthdate: 'What is your date of birth?',
        birthdatePlaceholder: 'Date of Birth',
        askPhone: 'What is your contact phone number?',
        phonePlaceholder: '(555) 123-4567',
        askConcern: 'What is the reason for your visit today?',
        concernPlaceholder: 'Please describe your primary concern or reason for visit...',
        appointmentPrompt: 'Please select your preferred appointment date and time.',
        walkinScheduled: (date, time) => `Your walk-in has been scheduled for ${date} at ${time}.`,
        summaryIntro: 'Please review the information below and confirm:',
        summaryFullName: 'Full Name',
        summaryBirthdate: 'Date of Birth',
        summaryPhone: 'Phone Number',
        summaryEmail: 'Email Address',
        summaryConcern: 'Reason for Visit',
        summaryVisitType: 'Visit Type',
        summaryVisitTypeScheduled: 'Scheduled Appointment',
        summaryVisitTypeWalkin: 'Walk-In',
        summaryDate: 'Date',
        summaryTime: 'Time',
        continue: 'Continue',
        confirmSubmit: 'Confirm & Submit',
        submitProcessing: 'Processing your request...',
        submitSuccess: 'Thank you. Your information has been successfully submitted. We look forward to seeing you at International Travelers Medical Center.',
        submitError: 'We apologize, but there was an error submitting your information. Please try again or contact our office directly for assistance.',
        validationProvide: (field) => `Please provide ${field.toLowerCase()}`,
        validationSelect: (field) => `Please select ${field.toLowerCase()}`,
        notProvided: 'Not provided',
        notSpecified: 'Not specified',
        languageChanged: 'Language updated.'
    },
    fr: {
        welcomeLanding: 'Bienvenue au Centre Médical des Voyageurs Internationaux. Comment pouvons-nous vous aider aujourd’hui ?',
        walkInNow: 'Consultation immédiate',
        bookAppointment: 'Prendre rendez-vous',
        emailPrompt: 'Pour commencer, veuillez indiquer votre adresse e-mail.',
        emailPlaceholder: 'patient@example.com',
        emailRequired: 'Veuillez saisir votre adresse e-mail',
        emailInvalid: 'Veuillez saisir une adresse e-mail valide',
        verifyingInfo: 'Vérification de vos informations...',
        verifyError: 'Nous sommes désolés, une erreur s’est produite lors de la vérification. Veuillez réessayer.',
        existingGreetingNamed: name => `Merci, ${name}. Quel est le motif de votre visite aujourd’hui ?`,
        existingGreetingGeneric: 'Quel est le motif de votre visite aujourd’hui ?',
        existingConcernPlaceholder: 'Veuillez décrire votre principal motif de consultation...',
        newInfoIntro: 'Merci. Pour compléter votre enregistrement, j’aurai besoin de quelques informations. Puis-je avoir votre nom complet ?',
        fullNamePlaceholder: 'Nom complet',
        askBirthdate: 'Quelle est votre date de naissance ?',
        birthdatePlaceholder: 'Date de naissance',
        askPhone: 'Quel est votre numéro de téléphone ?',
        phonePlaceholder: '(555) 123-4567',
        askConcern: 'Quel est le motif de votre visite aujourd’hui ?',
        concernPlaceholder: 'Veuillez décrire votre principal motif ou raison de consultation...',
        appointmentPrompt: 'Veuillez sélectionner la date et l’heure souhaitées pour votre rendez-vous.',
        walkinScheduled: (date, time) => `Votre consultation sans rendez-vous est prévue le ${date} à ${time}.`,
        summaryIntro: 'Veuillez vérifier les informations ci-dessous et confirmer :',
        summaryFullName: 'Nom complet',
        summaryBirthdate: 'Date de naissance',
        summaryPhone: 'Numéro de téléphone',
        summaryEmail: 'Adresse e-mail',
        summaryConcern: 'Motif de visite',
        summaryVisitType: 'Type de visite',
        summaryVisitTypeScheduled: 'Rendez-vous programmé',
        summaryVisitTypeWalkin: 'Sans rendez-vous',
        summaryDate: 'Date',
        summaryTime: 'Heure',
        continue: 'Continuer',
        confirmSubmit: 'Confirmer et envoyer',
        submitProcessing: 'Traitement de votre demande...',
        submitSuccess: 'Merci. Vos informations ont été envoyées avec succès. Nous avons hâte de vous voir au Centre Médical des Voyageurs Internationaux.',
        submitError: 'Nous sommes désolés, une erreur s’est produite lors de l’envoi. Veuillez réessayer ou contacter notre bureau pour obtenir de l’aide.',
        validationProvide: (field) => `Veuillez fournir ${field.toLowerCase()}`,
        validationSelect: (field) => `Veuillez sélectionner ${field.toLowerCase()}`,
        notProvided: 'Non fourni',
        notSpecified: 'Non précisé',
        languageChanged: 'Langue mise à jour.'
    },
        zh: {
        welcomeLanding: '欢迎来到国际旅行者医疗中心。我们可以如何帮助您？',
        walkInNow: '立即就诊',
        bookAppointment: '预约就诊',
        bookAppointment: '预约就诊',
        emailPrompt: '请先提供您的电子邮箱。',
        emailPlaceholder: 'patient@example.com',
        emailRequired: '请输入电子邮箱',
        emailInvalid: '请输入有效的电子邮箱',
        verifyingInfo: '正在验证您的信息...',
        verifyError: '验证信息时出错，请重试。',
        existingGreetingNamed: name => `谢谢您，${name}。请问您今天的就诊原因是什么？`,
        existingGreetingGeneric: '请问您今天的就诊原因是什么？',
        existingConcernPlaceholder: '请描述您的主要症状...',
        newInfoIntro: '请提供您的全名以完成注册。',
        fullNamePlaceholder: '姓名',
        askBirthdate: '您的出生日期是？',
        birthdatePlaceholder: '出生日期',
        askPhone: '您的联系电话是？',
        phonePlaceholder: '电话号码',
        askConcern: '就诊原因是什么？',
        concernPlaceholder: '请描述您的症状...',
        appointmentPrompt: '请选择预约日期和时间。',
        walkinScheduled: (d, t) => `您的就诊时间为 ${d} ${t}`,
        summaryIntro: '请确认以下信息：',
        summaryFullName: '姓名',
        summaryBirthdate: '出生日期',
        summaryPhone: '电话',
        summaryEmail: '邮箱',
        summaryConcern: '就诊原因',
        summaryVisitType: '就诊类型',
        summaryVisitTypeScheduled: '预约',
        summaryVisitTypeWalkin: '现场就诊',
        summaryDate: '日期',
        summaryTime: '时间',
        continue: '继续',
        confirmSubmit: '确认并提交',
        submitProcessing: '提交中...',
        submitSuccess: '提交成功，我们期待您的到来。',
        submitError: '提交失败，请重试。',
        validationProvide: f => `请提供${f}`,
        validationSelect: f => `请选择${f}`,
        notProvided: '未提供',
        notSpecified: '未指定'
    }

};

function t(key, ...args) {
    const lang = state.language || 'en';
    const value = translations[lang][key];
    if (typeof value === 'function') {
        return value(...args);
    }
    return value || key;
}

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

/**
 * Single source of truth for application state
 * patientStatus starts as 'unknown' and is only updated after n8n responds
 */
const state = {
    visitType: null, // 'walkin' | 'scheduled'
    patientStatus: 'unknown', // 'unknown' | 'existing' | 'new'
    currentStep: 'landing', // 'landing' | 'email' | 'patient-info' | 'appointment' | 'confirmation'
    language: 'en', // 'en' | 'fr'
    data: {
        email: '',
        name: '',
        birthdate: '',
        phone: '',
        concern: '',
        appointmentDateISO: '',
        appointmentTime: ''
    },
    // n8n response data (optional fields from backend)
    n8nData: {
        found: false,
        name: null,
        patientId: null
    }
};

// ============================================================================
// CONFIGURATION
// ============================================================================

const CONFIG = {
    // n8n webhook endpoints (update these with your actual URLs)
    CHECK_PATIENT_URL: 'https://n8n.chrisn8npogi.me/webhook/check-patient',
    SUBMIT_INTAKE_URL: 'https://n8n.chrisn8npogi.me/webhook/submit-visit',
    SOURCE: 'web'
};

// ============================================================================
// DOM ELEMENTS
// ============================================================================

const chatContainer = document.getElementById('chatContainer');
const inputArea = document.getElementById('inputArea');
const languageSelect = document.getElementById('languageSelect');

// ============================================================================
// UI HELPERS
// ============================================================================

/**
 * Add bot message to chat interface
 */
function addBotMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'flex items-start space-x-3 chat-bubble';
    messageDiv.innerHTML = `
        <div class="flex-shrink-0 w-10 h-10 bg-teal-600 rounded-full flex items-center justify-center shadow-md">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
        </div>
        <div class="flex-1 bg-white rounded-2xl rounded-tl-none px-4 py-3 shadow-sm border border-teal-100">
            <p class="text-gray-800 leading-relaxed">${text}</p>
        </div>
    `;
    chatContainer.appendChild(messageDiv);
    scrollToBottom();
}

/**
 * Add user message to chat interface
 */
function addUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'flex items-start space-x-3 justify-end chat-bubble';
    messageDiv.innerHTML = `
        <div class="flex-1 bg-teal-600 rounded-2xl rounded-tr-none px-4 py-3 shadow-sm max-w-[80%]">
            <p class="text-white leading-relaxed">${text}</p>
        </div>
        <div class="flex-shrink-0 w-10 h-10 bg-teal-500 rounded-full flex items-center justify-center shadow-md">
            <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
            </svg>
        </div>
    `;
    chatContainer.appendChild(messageDiv);
    scrollToBottom();
}

/**
 * Clear input area and show new content
 */
function clearInputArea() {
    inputArea.innerHTML = '';
}

/**
 * Scroll chat to bottom
 */
function scrollToBottom() {
    setTimeout(() => {
        chatContainer.scrollTop = chatContainer.scrollHeight;
    }, 100);
}

/**
 * Re-render current step in the selected language
 */
function rerenderCurrentStep() {
    switch (state.currentStep) {
        case 'landing':
            showLandingScreen();
            break;
        case 'email':
            showEmailScreen();
            break;
        case 'patient-info':
            if (state.patientStatus === 'existing') {
                showExistingPatientFlow();
            } else {
                showNewPatientFlow();
            }
            break;
        case 'appointment':
            handleAppointmentOrWalkIn();
            break;
        case 'confirmation':
            showConfirmationScreen();
            break;
        default:
            showLandingScreen();
    }
}

/**
 * Language handling
 */
function setLanguage(lang) {
    if (!translations[lang]) return;
    localStorage.setItem('language', lang);
    window.location.reload();
}



function initializeLanguage() {
    const saved = localStorage.getItem('language');
    if (saved && translations[saved]) {
        state.language = saved;
    }
    if (languageSelect) {
        languageSelect.value = state.language;
        languageSelect.addEventListener('change', (e) => {
            setLanguage(e.target.value);
        });
    }
}

// ============================================================================
// INPUT COMPONENTS (Reusable UI builders)
// ============================================================================

/**
 * Create email input component
 */
function createEmailInput(onSubmit) {
    const inputDiv = document.createElement('div');
    inputDiv.className = 'space-y-3';
    
    const input = document.createElement('input');
    input.type = 'email';
    input.className = 'w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-teal-500 focus:outline-none text-lg';
    input.placeholder = t('emailPlaceholder');
    input.required = true;
    input.autocomplete = 'email';
    
    const button = document.createElement('button');
    button.className = 'w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-6 rounded-xl text-lg shadow-md transition-colors duration-200';
    button.textContent = t('continue');
    button.addEventListener('click', () => {
        const email = input.value.trim();
        if (!email) {
            alert(t('emailRequired'));
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert(t('emailInvalid'));
            return;
        }
        onSubmit(email);
    });
    
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            button.click();
        }
    });
    
    inputDiv.appendChild(input);
    inputDiv.appendChild(button);
    return inputDiv;
}

/**
 * Create text input component
 */
function createTextInput(placeholder, onSubmit, type = 'text') {
    const inputDiv = document.createElement('div');
    inputDiv.className = 'space-y-3';
    
    const input = document.createElement('input');
    input.type = type;
    input.className = 'w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-teal-500 focus:outline-none text-lg';
    input.placeholder = placeholder;
    input.required = true;
    
    if (type === 'tel') {
        input.autocomplete = 'tel';
    }
    
    const button = document.createElement('button');
    button.className = 'w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-6 rounded-xl text-lg shadow-md transition-colors duration-200';
    button.textContent = t('continue');
    button.addEventListener('click', () => {
        const value = input.value.trim();
        if (!value) {
            alert(t('validationProvide', placeholder));
            return;
        }
        onSubmit(value);
    });
    
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            button.click();
        }
    });
    
    inputDiv.appendChild(input);
    inputDiv.appendChild(button);
    return inputDiv;
}

/**
 * Create date input component
 */
function createDateInput(placeholder, onSubmit, maxDate = null) {
    const inputDiv = document.createElement('div');
    inputDiv.className = 'space-y-3';
    
    const input = document.createElement('input');
    input.type = 'date';
    input.className = 'w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-teal-500 focus:outline-none text-lg';
    input.required = true;
    if (maxDate) {
        input.max = maxDate;
    }
    
    const button = document.createElement('button');
    button.className = 'w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-6 rounded-xl text-lg shadow-md transition-colors duration-200';
    button.textContent = t('continue');
    button.addEventListener('click', () => {
        if (!input.value) {
            alert(t('validationSelect', placeholder));
            return;
        }
        onSubmit(input.value);
    });
    
    inputDiv.appendChild(input);
    inputDiv.appendChild(button);
    return inputDiv;
}

/**
 * Create textarea component
 */
function createTextareaInput(placeholder, onSubmit) {
    const inputDiv = document.createElement('div');
    inputDiv.className = 'space-y-3';
    
    const textarea = document.createElement('textarea');
    textarea.rows = 3;
    textarea.className = 'w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-teal-500 focus:outline-none text-lg resize-none';
    textarea.placeholder = placeholder;
    textarea.required = true;
    
    const button = document.createElement('button');
    button.className = 'w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-6 rounded-xl text-lg shadow-md transition-colors duration-200';
    button.textContent = t('continue');
    button.addEventListener('click', () => {
        const value = textarea.value.trim();
        if (!value) {
            alert(t('validationProvide', placeholder));
            return;
        }
        onSubmit(value);
    });
    
    inputDiv.appendChild(textarea);
    inputDiv.appendChild(button);
    return inputDiv;
}

/**
 * Create choice buttons component
 */
function createChoiceButtons(options, onSubmit) {
    const buttonDiv = document.createElement('div');
    buttonDiv.className = 'space-y-3';
    
    options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-6 rounded-xl text-lg shadow-md transition-colors duration-200';
        button.textContent = option.text;
        button.addEventListener('click', () => {
            onSubmit(option.value, option.text);
        });
        buttonDiv.appendChild(button);
    });
    
    return buttonDiv;
}

/**
 * Create appointment date/time picker
 */
function createAppointmentPicker(onSubmit) {
    const pickerDiv = document.createElement('div');
    pickerDiv.className = 'space-y-3';
    
    const dateInput = document.createElement('input');
    dateInput.type = 'date';
    dateInput.className = 'w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-teal-500 focus:outline-none text-lg';
    dateInput.min = new Date().toISOString().split('T')[0];
    dateInput.required = true;
    
    const timeInput = document.createElement('input');
    timeInput.type = 'time';
    timeInput.className = 'w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-teal-500 focus:outline-none text-lg';
    
    const button = document.createElement('button');
    button.className = 'w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-6 rounded-xl text-lg shadow-md transition-colors duration-200';
    button.textContent = t('continue');
    button.addEventListener('click', () => {
        if (!dateInput.value) {
            alert(t('validationSelect', t('summaryDate')));
            return;
        }
        
        const selectedDate = new Date(dateInput.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            alert(t('validationSelect', t('summaryDate')));
            return;
        }
        
        onSubmit(dateInput.value, timeInput.value || '');
    });
    
    pickerDiv.appendChild(dateInput);
    pickerDiv.appendChild(timeInput);
    pickerDiv.appendChild(button);
    return pickerDiv;
}

// ============================================================================
// N8N INTEGRATION
// ============================================================================

/**
 * Check patient status with n8n webhook
 * Frontend does NOT decide patient type - n8n does
 */
async function checkPatientWithN8n(email) {
    try {
        addBotMessage(t('verifyingInfo'));
        
        const now = new Date();
        const isoNow = now.toISOString();
        const currentTime = now.toTimeString().split(' ')[0].substring(0, 5); // HH:MM

        const response = await fetch(CONFIG.CHECK_PATIENT_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                source: CONFIG.SOURCE,
                // Full ISO timestamp for logging/audit
                timestamp: isoNow,
                // Convenience field that n8n can use directly as \"time right now\"
                time: currentTime
            })
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Update state based on n8n response
        // Frontend does NOT make assumptions - trusts n8n's decision
        state.patientStatus = data.found ? 'existing' : 'new';
        state.n8nData = {
            found: data.found || false,
            name: data.name || null,
            patientId: data.patientId || null
        };
        
        // If n8n provides patient profile details, store them for submission
        if (data.found) {
            if (data.name) state.data.name = data.name;
            if (data.phone) state.data.phone = data.phone;
            if (data.birthdate) state.data.birthdate = data.birthdate;
        }
        
        return data;
    } catch (error) {
        console.error('Error checking patient:', error);
        addBotMessage(t('verifyError'));
        // On error, default to new patient flow to be safe
        state.patientStatus = 'new';
        return { found: false };
    }
}

/**
 * Submit final intake data to n8n
 * n8n handles deduplication, routing, notifications
 */
async function submitIntakeToN8n() {
    try {
        addBotMessage(t('submitProcessing'));
        
        const now = new Date();
        const isoNow = now.toISOString();
        const currentTime = now.toTimeString().split(' ')[0].substring(0, 5); // HH:MM (\"time right now\")

        const payload = {
            email: state.data.email,
            name: state.data.name,
            birthdate: state.data.birthdate,
            phone: state.data.phone,
            concern: state.data.concern,
            // Visit date/time
            date: state.data.appointmentDateISO,
            appointmentTime: state.data.appointmentTime,
            // Request metadata
            timestamp: isoNow,
            time: currentTime,
            visitType: state.visitType,
            patientStatus: state.patientStatus,
            source: CONFIG.SOURCE,
            patientId: state.n8nData.patientId || null
        };
        
        const response = await fetch(CONFIG.SUBMIT_INTAKE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        return result;
    } catch (error) {
        console.error('Error submitting intake:', error);
        throw error;
    }
}

// ============================================================================
// FLOW CONTROLLERS (State-driven navigation)
// ============================================================================

/**
 * Show landing screen with visit type selection
 */
function showLandingScreen() {
    state.currentStep = 'landing';
    addBotMessage(t('welcomeLanding'));
    
    clearInputArea();
    const buttons = createChoiceButtons([
        { text: t('walkInNow'), value: 'walkin' }
    ], (value, text) => {
        state.visitType = value;
        addUserMessage(text);
        setTimeout(() => {
            showEmailScreen();
        }, 500);
    });
    
    inputArea.appendChild(buttons);
}

/**
 * Show email input screen
 * Email is asked FIRST, before any patient classification
 */
function showEmailScreen() {
    state.currentStep = 'email';
    addBotMessage(t('emailPrompt'));
    
    clearInputArea();
    const emailInput = createEmailInput(async (email) => {
        state.data.email = email;
        addUserMessage(email);
        
        clearInputArea();
        
        // Check patient status with n8n
        const n8nResponse = await checkPatientWithN8n(email);
        
        // Wait a moment for UX
        setTimeout(() => {
            // Navigate based on n8n's decision
            if (state.patientStatus === 'existing') {
                showExistingPatientFlow();
            } else {
                showNewPatientFlow();
            }
        }, 500);
    });
    
    inputArea.appendChild(emailInput);
}

/**
 * Flow for existing patients (only ask for concern)
 */
function showExistingPatientFlow() {
    state.currentStep = 'patient-info';
    
    // Use name from n8n if available
    const greeting = state.n8nData.name 
        ? t('existingGreetingNamed', state.n8nData.name)
        : t('existingGreetingGeneric');
    
    addBotMessage(greeting);
    
    clearInputArea();
    const concernInput = createTextareaInput(t('existingConcernPlaceholder'), (concern) => {
        state.data.concern = concern;
        addUserMessage(concern);
        setTimeout(() => {
            handleAppointmentOrWalkIn();
        }, 500);
    });
    
    inputArea.appendChild(concernInput);
}

/**
 * Flow for new patients (ask for all required fields)
 */
function showNewPatientFlow() {
    state.currentStep = 'patient-info';
    
    // Collect new patient information sequentially
    addBotMessage(t('newInfoIntro'));
    
    clearInputArea();
    const nameInput = createTextInput(t('fullNamePlaceholder'), (name) => {
        state.data.name = name;
        addUserMessage(name);
        
        setTimeout(() => {
            addBotMessage(t('askBirthdate'));
            clearInputArea();
            const birthdateInput = createDateInput(t('birthdatePlaceholder'), (birthdate) => {
                state.data.birthdate = birthdate;
                addUserMessage(formatBirthdate(birthdate));
                
                setTimeout(() => {
                    addBotMessage(t('askPhone'));
                    clearInputArea();
                    const phoneInput = createTextInput(t('phonePlaceholder'), (phone) => {
                        state.data.phone = phone;
                        addUserMessage(formatPhone(phone));
                        
                        setTimeout(() => {
                            addBotMessage(t('askConcern'));
                            clearInputArea();
                            const concernInput = createTextareaInput(t('concernPlaceholder'), (concern) => {
                                state.data.concern = concern;
                                addUserMessage(concern);
                                setTimeout(() => {
                                    handleAppointmentOrWalkIn();
                                }, 500);
                            });
                            inputArea.appendChild(concernInput);
                        }, 500);
                    }, 'tel');
                    inputArea.appendChild(phoneInput);
                }, 500);
            }, new Date().toISOString().split('T')[0]);
            inputArea.appendChild(birthdateInput);
        }, 500);
    });
    
    inputArea.appendChild(nameInput);
}

/**
 * Handle appointment date/time or walk-in auto-fill
 * Walk-in is treated as auto-filled appointment
 */
function handleAppointmentOrWalkIn() {
    state.currentStep = 'appointment';
    
    if (state.visitType === 'walkin') {
        // Auto-fill walk-in: treat as appointment with today's date/time
        const { date, time } = getCurrentDateTime();
        state.data.appointmentDateISO = date;
        state.data.appointmentTime = time;
        
        addBotMessage(t('walkinScheduled', formatDate(date), formatTime(time)));
        
        setTimeout(() => {
            showConfirmationScreen();
        }, 1500);
    } else {
        // Show appointment date/time picker
        addBotMessage(t('appointmentPrompt'));
        
        clearInputArea();
        const picker = createAppointmentPicker((date, time) => {
            state.data.appointmentDateISO = date;
            state.data.appointmentTime = time;
            
            const dateDisplay = formatDate(date);
            const timeDisplay = time ? formatTime(time) : 'Not specified';
            addUserMessage(`${dateDisplay}${time ? ` at ${timeDisplay}` : ''}`);
            
            setTimeout(() => {
                showConfirmationScreen();
            }, 500);
        });
        
        inputArea.appendChild(picker);
    }
}

/**
 * Show confirmation summary and submit button
 */
function showConfirmationScreen() {
    state.currentStep = 'confirmation';
    
    addBotMessage(t('summaryIntro'));
    
    const summaryDiv = document.createElement('div');
    summaryDiv.className = 'bg-white rounded-2xl shadow-lg p-6 mt-4 space-y-4 border border-teal-100';
    
    // Build summary based on patient status
    let summaryHTML = '';
    
    if (state.patientStatus === 'new') {
        summaryHTML += `
            <div class="bg-teal-50 rounded-xl p-4 border-l-4 border-teal-600">
                <p class="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-1">${t('summaryFullName')}</p>
                <p class="text-lg font-semibold text-gray-800">${state.data.name}</p>
            </div>
            <div class="bg-teal-50 rounded-xl p-4 border-l-4 border-teal-600">
                <p class="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-1">${t('summaryBirthdate')}</p>
                <p class="text-lg font-semibold text-gray-800">${formatBirthdate(state.data.birthdate)}</p>
            </div>
            <div class="bg-teal-50 rounded-xl p-4 border-l-4 border-teal-600">
                <p class="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-1">${t('summaryPhone')}</p>
                <p class="text-lg font-semibold text-gray-800">${formatPhone(state.data.phone)}</p>
            </div>
        `;
    }
    
    summaryHTML += `
        <div class="bg-teal-50 rounded-xl p-4 border-l-4 border-teal-600">
            <p class="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-1">${t('summaryEmail')}</p>
            <p class="text-lg font-semibold text-gray-800">${state.data.email}</p>
        </div>
        <div class="bg-teal-50 rounded-xl p-4 border-l-4 border-teal-600">
            <p class="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-1">${t('summaryConcern')}</p>
            <p class="text-lg font-semibold text-gray-800">${state.data.concern}</p>
        </div>
        <div class="bg-teal-50 rounded-xl p-4 border-l-4 border-teal-600">
            <p class="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-1">${t('summaryVisitType')}</p>
            <p class="text-lg font-semibold text-gray-800">${state.visitType === 'scheduled' ? t('summaryVisitTypeScheduled') : t('summaryVisitTypeWalkin')}</p>
        </div>
        <div class="bg-teal-50 rounded-xl p-4 border-l-4 border-teal-600">
            <p class="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-1">${t('summaryDate')}</p>
            <p class="text-lg font-semibold text-gray-800">${formatDate(state.data.appointmentDateISO)}</p>
        </div>
        <div class="bg-teal-50 rounded-xl p-4 border-l-4 border-teal-600">
            <p class="text-xs font-semibold text-teal-700 uppercase tracking-wide mb-1">${t('summaryTime')}</p>
            <p class="text-lg font-semibold text-gray-800">${formatTime(state.data.appointmentTime)}</p>
        </div>
    `;
    
    summaryDiv.innerHTML = summaryHTML;
    chatContainer.appendChild(summaryDiv);
    scrollToBottom();
    
    clearInputArea();
    const confirmButton = document.createElement('button');
    confirmButton.className = 'w-full bg-teal-600 hover:bg-teal-700 text-white font-semibold py-4 px-6 rounded-xl text-lg shadow-md transition-colors duration-200';
    confirmButton.textContent = t('confirmSubmit');
    confirmButton.addEventListener('click', async () => {
        try {
            await submitIntakeToN8n();
            addBotMessage(t('submitSuccess'));
            clearInputArea();
        } catch (error) {
            addBotMessage(t('submitError'));
            console.error('Submission error:', error);
        }
    });
    inputArea.appendChild(confirmButton);
}

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

function formatDate(dateString) {
    if (!dateString) return t('notProvided');
    const date = new Date(dateString);
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function formatTime(timeString) {
    if (!timeString) return t('notSpecified');
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

function formatBirthdate(dateString) {
    if (!dateString) return t('notProvided');
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function formatPhone(phone) {
    if (!phone) return t('notProvided');
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length === 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
    }
    return phone;
}

function getCurrentDateTime() {
    const now = new Date();
    const date = now.toISOString().split('T')[0];
    const time = now.toTimeString().split(' ')[0].substring(0, 5);
    return { date, time };
}

// ============================================================================
// INITIALIZATION
// ============================================================================

function initialize() {
    initializeLanguage();
    // Start with landing screen
    showLandingScreen();
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    initialize();
}
