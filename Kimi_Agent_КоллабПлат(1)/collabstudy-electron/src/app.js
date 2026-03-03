/**
 * CollabStudy — Платформа для коллаборации студентов
 * ================================================
 * Простое минималистичное веб-приложение для поиска единомышленников,
 * обмена сообщениями и совместной работы над проектами.
 * 
 * Использует localStorage для хранения данных (без сервера).
 */

// ==================== ГЛОБАЛЬНОЕ СОСТОЯНИЕ ====================

const state = {
    currentUser: null,      // Текущий авторизованный пользователь
    users: [],              // Все пользователи
    projects: [],           // Все проекты
    messages: [],           // Все сообщения
    currentChat: null,      // ID текущего чата
    currentFilter: null,    // Текущий фильтр поиска
    authMode: 'login'       // Режим модалки авторизации
};

// ==================== ИНИЦИАЛИЗАЦИЯ ====================

/**
 * Инициализация приложения при загрузке страницы
 */
document.addEventListener('DOMContentLoaded', () => {
    loadDataFromStorage();
    initializeDemoData();
    setupEventListeners();
    updateUIForAuthStatus();
    updateHomeView();
});

/**
 * Загрузка данных из localStorage
 */
function loadDataFromStorage() {
    const storedUsers = localStorage.getItem('cs_users');
    const storedProjects = localStorage.getItem('cs_projects');
    const storedMessages = localStorage.getItem('cs_messages');
    const storedUser = localStorage.getItem('cs_currentUser');

    if (storedUsers) state.users = JSON.parse(storedUsers);
    if (storedProjects) state.projects = JSON.parse(storedProjects);
    if (storedMessages) state.messages = JSON.parse(storedMessages);
    if (storedUser) state.currentUser = JSON.parse(storedUser);
}

/**
 * Создание демо-данных для первого запуска
 */
function initializeDemoData() {
    // Если пользователей нет, создаем демо-данные
    if (state.users.length === 0) {
        state.users = [
            {
                id: 'demo1',
                name: 'Анна Петрова',
                email: 'anna@example.com',
                password: 'demo',
                bio: 'Студентка 3 курса, увлекаюсь веб-разработкой и дизайном.',
                goals: ['Сделать стартап', 'Выучить React', 'Найти команду'],
                skills: ['HTML/CSS', 'Figma', 'JavaScript'],
                createdAt: Date.now()
            },
            {
                id: 'demo2',
                name: 'Михаил Сидоров',
                email: 'mike@example.com',
                password: 'demo',
                bio: 'Backend разработчик, люблю Python и алгоритмы.',
                goals: ['Подготовиться к олимпиаде', 'Изучить Go'],
                skills: ['Python', 'Django', 'PostgreSQL', 'Алгоритмы'],
                createdAt: Date.now()
            },
            {
                id: 'demo3',
                name: 'Елена Васильева',
                email: 'elena@example.com',
                password: 'demo',
                bio: 'Маркетолог, интересуюсь продуктовым менеджментом.',
                goals: ['Запустить продукт', 'Научиться анализу данных'],
                skills: ['Маркетинг', 'SMM', 'Копирайтинг'],
                createdAt: Date.now()
            },
            {
                id: 'demo4',
                name: 'Алексей Козлов',
                email: 'alex@example.com',
                password: 'demo',
                bio: 'Фронтенд разработчик, изучаю React и TypeScript.',
                goals: ['Стать fullstack разработчиком', 'Сделать портфолио'],
                skills: ['React', 'TypeScript', 'Tailwind CSS'],
                createdAt: Date.now()
            },
            {
                id: 'demo5',
                name: 'Мария Иванова',
                email: 'maria@example.com',
                password: 'demo',
                bio: 'UX/UI дизайнер, ищу интересные проекты.',
                goals: ['Работать в продуктовой компании', 'Изучить анимацию'],
                skills: ['Figma', 'Adobe XD', 'Прототипирование'],
                createdAt: Date.now()
            }
        ];
        saveData();
    }

    // Если проектов нет, создаем демо-проекты
    if (state.projects.length === 0) {
        state.projects = [
            {
                id: 'proj1',
                title: 'Мобильное приложение для учета финансов',
                description: 'Разрабатываем приложение для студентов, которое поможет отслеживать расходы и планировать бюджет. Ищем мотивированных людей в команду!',
                authorId: 'demo1',
                needs: ['React Native', 'Node.js', 'UI/UX Дизайнер'],
                createdAt: Date.now()
            },
            {
                id: 'proj2',
                title: 'Платформа для онлайн-репетиторства',
                description: 'Создаем площадку, где студенты могут найти репетиторов по разным предметам. Нужны разработчики и маркетологи.',
                authorId: 'demo2',
                needs: ['Python', 'Vue.js', 'DevOps', 'Маркетолог'],
                createdAt: Date.now()
            },
            {
                id: 'proj3',
                title: 'Образовательный блог о технологиях',
                description: 'Создаем контент о новых технологиях для студентов. Ищем авторов, редакторов и SMM-специалистов.',
                authorId: 'demo3',
                needs: ['Копирайтер', 'SMM', 'Дизайнер'],
                createdAt: Date.now()
            }
        ];
        saveData();
    }
}

/**
 * Сохранение всех данных в localStorage
 */
function saveData() {
    localStorage.setItem('cs_users', JSON.stringify(state.users));
    localStorage.setItem('cs_projects', JSON.stringify(state.projects));
    localStorage.setItem('cs_messages', JSON.stringify(state.messages));
    if (state.currentUser) {
        localStorage.setItem('cs_currentUser', JSON.stringify(state.currentUser));
    }
}

// ==================== ОБРАБОТЧИКИ СОБЫТИЙ ====================

/**
 * Настройка всех обработчиков событий
 */
function setupEventListeners() {
    // Форма входа
    document.getElementById('login-form').addEventListener('submit', handleLogin);

    // Форма регистрации
    document.getElementById('register-form').addEventListener('submit', handleRegister);

    // Форма редактирования профиля
    document.getElementById('edit-profile-form').addEventListener('submit', handleEditProfile);

    // Форма создания проекта
    document.getElementById('create-project-form').addEventListener('submit', handleCreateProject);

    // Форма коллаборации
    document.getElementById('collab-form').addEventListener('submit', handleSendCollab);

    // Форма сообщения
    document.getElementById('message-form').addEventListener('submit', handleSendMessage);

    // Поиск
    document.getElementById('search-input').addEventListener('input', handleSearch);
}

// ==================== АУТЕНТИФИКАЦИЯ ====================

/**
 * Показать модальное окно авторизации
 */
function showAuthModal(mode) {
    state.authMode = mode;
    
    const modal = document.getElementById('auth-modal');
    const title = document.getElementById('auth-modal-title');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    
    if (mode === 'login') {
        title.textContent = 'Вход';
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    } else {
        title.textContent = 'Регистрация';
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
    }
    
    modal.classList.remove('hidden');
}

/**
 * Переключение между формами в модалке
 */
function switchAuthForm(mode) {
    showAuthModal(mode);
}

/**
 * Обработка входа пользователя
 */
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    const user = state.users.find(u => u.email === email && u.password === password);

    if (user) {
        state.currentUser = user;
        saveData();
        closeModal('auth-modal');
        showNotification('Добро пожаловать, ' + user.name + '!', 'success');
        updateUIForAuthStatus();
        
        // Если была открыта страница профиля или сообщений, обновим её
        if (!document.getElementById('profile-view').classList.contains('hidden')) {
            updateProfileView();
        }
        if (!document.getElementById('messages-view').classList.contains('hidden')) {
            updateMessagesView();
        }
    } else {
        showNotification('Неверный email или пароль', 'error');
    }
}

/**
 * Обработка регистрации нового пользователя
 */
function handleRegister(e) {
    e.preventDefault();
    
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const password = document.getElementById('reg-password').value;

    // Проверка на существующий email
    if (state.users.some(u => u.email === email)) {
        showNotification('Пользователь с таким email уже существует', 'error');
        return;
    }

    const newUser = {
        id: 'user_' + Date.now(),
        name,
        email,
        password,
        bio: '',
        goals: [],
        skills: [],
        createdAt: Date.now()
    };

    state.users.push(newUser);
    state.currentUser = newUser;
    saveData();

    closeModal('auth-modal');
    showNotification('Добро пожаловать, ' + name + '!', 'success');
    updateUIForAuthStatus();
}

/**
 * Выход из системы
 */
function logout() {
    state.currentUser = null;
    localStorage.removeItem('cs_currentUser');
    updateUIForAuthStatus();
    showView('home');
    showNotification('Вы вышли из системы', 'info');
}

/**
 * Обновление UI в зависимости от статуса авторизации
 */
function updateUIForAuthStatus() {
    const authButtons = document.getElementById('auth-buttons');
    const userMenu = document.getElementById('user-menu');
    const createProjectBtn = document.getElementById('create-project-btn');
    
    if (state.currentUser) {
        // Авторизован
        authButtons.classList.add('hidden');
        userMenu.classList.remove('hidden');
        if (createProjectBtn) {
            createProjectBtn.classList.remove('hidden');
        }
    } else {
        // Не авторизован
        authButtons.classList.remove('hidden');
        userMenu.classList.add('hidden');
        if (createProjectBtn) {
            createProjectBtn.classList.add('hidden');
        }
    }
}

/**
 * Проверка авторизации перед действием
 */
function requireAuth(action) {
    if (!state.currentUser) {
        showAuthModal('login');
        showNotification('Войдите, чтобы ' + action, 'info');
        return false;
    }
    return true;
}

// ==================== НАВИГАЦИЯ ====================

/**
 * Переключение между разделами приложения
 */
function showView(viewName) {
    // Скрыть все виды
    document.querySelectorAll('.view').forEach(view => view.classList.add('hidden'));
    
    // Показать нужный вид
    const viewId = `${viewName}-view`;
    document.getElementById(viewId).classList.remove('hidden');

    // Обновить контент в зависимости от вида
    switch (viewName) {
        case 'home':
            updateHomeView();
            break;
        case 'search':
            updateSearchView();
            break;
        case 'profile':
            if (state.currentUser) {
                updateProfileView();
            } else {
                showAuthModal('login');
                showNotification('Войдите, чтобы просмотреть профиль', 'info');
            }
            break;
        case 'projects':
            updateProjectsView();
            break;
        case 'messages':
            if (state.currentUser) {
                updateMessagesView();
            } else {
                showAuthModal('login');
                showNotification('Войдите, чтобы просмотреть сообщения', 'info');
            }
            break;
    }

    // Прокрутить вверх
    window.scrollTo(0, 0);
}

// ==================== ГЛАВНАЯ СТРАНИЦА ====================

/**
 * Обновление главной страницы
 */
function updateHomeView() {
    // Обновить статистику
    document.getElementById('hero-users-count').textContent = state.users.length;
    document.getElementById('hero-projects-count').textContent = state.projects.length;
    
    const collabsCount = state.messages.filter(m => m.type === 'collab').length;
    document.getElementById('hero-collabs-count').textContent = collabsCount;

    // Показать рекомендованных пользователей (всех, кроме текущего)
    const recommendedUsers = state.users
        .filter(u => !state.currentUser || u.id !== state.currentUser.id)
        .slice(0, 4);
    renderUsersGrid(recommendedUsers, 'recommended-users');
}

// ==================== ПОИСК ====================

/**
 * Обновление страницы поиска
 */
function updateSearchView() {
    const otherUsers = state.users.filter(u => !state.currentUser || u.id !== state.currentUser.id);
    renderUsersGrid(otherUsers, 'search-results');
}

/**
 * Обработка поиска
 */
function handleSearch(e) {
    const query = e.target.value.toLowerCase().trim();
    
    let filteredUsers = state.users.filter(u => !state.currentUser || u.id !== state.currentUser.id);
    
    if (query) {
        filteredUsers = filteredUsers.filter(u => 
            u.name.toLowerCase().includes(query) ||
            u.skills.some(s => s.toLowerCase().includes(query)) ||
            u.goals.some(g => g.toLowerCase().includes(query))
        );
    }

    if (state.currentFilter) {
        filteredUsers = filteredUsers.filter(u => 
            u.skills.includes(state.currentFilter) || 
            u.goals.includes(state.currentFilter)
        );
    }

    renderUsersGrid(filteredUsers, 'search-results');
}

/**
 * Фильтрация по навыку
 */
function filterBySkill(skill) {
    state.currentFilter = skill;
    document.getElementById('search-input').value = '';
    
    // Переключаемся на страницу поиска если мы не на ней
    if (document.getElementById('search-view').classList.contains('hidden')) {
        showView('search');
    }
    
    const filteredUsers = state.users.filter(u => 
        (!state.currentUser || u.id !== state.currentUser.id) && 
        (u.skills.includes(skill) || u.goals.includes(skill))
    );
    
    renderUsersGrid(filteredUsers, 'search-results');
    showNotification(`Фильтр: ${skill}`, 'info');
}

/**
 * Сброс фильтров
 */
function clearFilters() {
    state.currentFilter = null;
    document.getElementById('search-input').value = '';
    updateSearchView();
}

// ==================== ПРОФИЛЬ ====================

/**
 * Обновление страницы профиля
 */
function updateProfileView() {
    if (!state.currentUser) return;
    
    const user = state.currentUser;
    
    document.getElementById('profile-name').textContent = user.name;
    document.getElementById('profile-email').textContent = user.email;
    document.getElementById('profile-bio').textContent = user.bio || 'Описание отсутствует';

    // Отобразить цели
    const goalsContainer = document.getElementById('profile-goals');
    const noGoalsMsg = document.getElementById('no-goals');
    
    if (user.goals && user.goals.length > 0) {
        goalsContainer.innerHTML = user.goals
            .map(goal => `<span class="tag tag-goal">${escapeHtml(goal)}</span>`)
            .join('');
        goalsContainer.classList.remove('hidden');
        noGoalsMsg.classList.add('hidden');
    } else {
        goalsContainer.classList.add('hidden');
        noGoalsMsg.classList.remove('hidden');
    }

    // Отобразить навыки
    const skillsContainer = document.getElementById('profile-skills');
    const noSkillsMsg = document.getElementById('no-skills');
    
    if (user.skills && user.skills.length > 0) {
        skillsContainer.innerHTML = user.skills
            .map(skill => `<span class="tag tag-skill">${escapeHtml(skill)}</span>`)
            .join('');
        skillsContainer.classList.remove('hidden');
        noSkillsMsg.classList.add('hidden');
    } else {
        skillsContainer.classList.add('hidden');
        noSkillsMsg.classList.remove('hidden');
    }
}

/**
 * Показать модальное окно редактирования профиля
 */
function showEditProfileModal() {
    if (!requireAuth('редактировать профиль')) return;
    
    const user = state.currentUser;
    
    document.getElementById('edit-bio').value = user.bio || '';
    document.getElementById('edit-goals').value = user.goals ? user.goals.join(', ') : '';
    document.getElementById('edit-skills').value = user.skills ? user.skills.join(', ') : '';
    
    document.getElementById('edit-profile-modal').classList.remove('hidden');
}

/**
 * Обработка редактирования профиля
 */
function handleEditProfile(e) {
    e.preventDefault();
    
    const bio = document.getElementById('edit-bio').value.trim();
    const goalsInput = document.getElementById('edit-goals').value;
    const skillsInput = document.getElementById('edit-skills').value;

    // Парсинг целей и навыков (разделены запятыми)
    const goals = goalsInput
        .split(',')
        .map(g => g.trim())
        .filter(g => g.length > 0);
    
    const skills = skillsInput
        .split(',')
        .map(s => s.trim())
        .filter(s => s.length > 0);

    // Обновление текущего пользователя
    state.currentUser.bio = bio;
    state.currentUser.goals = goals;
    state.currentUser.skills = skills;

    // Обновление в массиве пользователей
    const userIndex = state.users.findIndex(u => u.id === state.currentUser.id);
    if (userIndex !== -1) {
        state.users[userIndex] = state.currentUser;
    }

    saveData();
    closeModal('edit-profile-modal');
    updateProfileView();
    showNotification('Профиль обновлен!', 'success');
}

// ==================== ПРОЕКТЫ ====================

/**
 * Обновление страницы проектов
 */
function updateProjectsView() {
    renderProjectsGrid(state.projects, 'all-projects', false);
}

/**
 * Обработка клика на создание проекта
 */
function handleCreateProjectClick() {
    if (!requireAuth('создать проект')) return;
    showCreateProjectModal();
}

/**
 * Показать модальное окно создания проекта
 */
function showCreateProjectModal() {
    document.getElementById('create-project-form').reset();
    document.getElementById('create-project-modal').classList.remove('hidden');
}

/**
 * Обработка создания проекта
 */
function handleCreateProject(e) {
    e.preventDefault();
    
    const title = document.getElementById('project-title').value.trim();
    const description = document.getElementById('project-description').value.trim();
    const needsInput = document.getElementById('project-needs').value;

    const needs = needsInput
        .split(',')
        .map(n => n.trim())
        .filter(n => n.length > 0);

    const newProject = {
        id: 'proj_' + Date.now(),
        title,
        description,
        authorId: state.currentUser.id,
        needs,
        createdAt: Date.now()
    };

    state.projects.push(newProject);
    saveData();
    
    closeModal('create-project-modal');
    updateProjectsView();
    updateHomeView();
    
    showNotification('Проект создан!', 'success');
}

/**
 * Присоединиться к проекту
 */
function joinProject(projectId) {
    if (!requireAuth('присоединиться к проекту')) return;
    
    const project = state.projects.find(p => p.id === projectId);
    if (!project) return;

    const author = state.users.find(u => u.id === project.authorId);
    
    // Открываем чат с автором проекта
    openChat(project.authorId);
    showView('messages');
    
    // Предзаполняем сообщение
    document.getElementById('message-input').value = `Привет! Я заинтересован(а) в твоем проекте "${project.title}". Давай обсудим детали?`;
}

// ==================== СООБЩЕНИЯ ====================

/**
 * Обновление страницы сообщений
 */
function updateMessagesView() {
    if (!state.currentUser) return;
    
    renderConversationsList();
    
    if (state.currentChat) {
        renderChatMessages(state.currentChat);
    }
}

/**
 * Отрисовка списка диалогов
 */
function renderConversationsList() {
    const container = document.getElementById('conversations-list');
    
    // Получаем уникальных собеседников
    const conversations = new Map();
    
    state.messages.forEach(msg => {
        const otherId = msg.senderId === state.currentUser.id ? msg.recipientId : msg.senderId;
        
        if (!conversations.has(otherId) || conversations.get(otherId).timestamp < msg.timestamp) {
            conversations.set(otherId, {
                userId: otherId,
                lastMessage: msg,
                timestamp: msg.timestamp
            });
        }
    });

    // Сортируем по времени (новые сверху)
    const sortedConversations = Array.from(conversations.values())
        .sort((a, b) => b.timestamp - a.timestamp);

    if (sortedConversations.length === 0) {
        container.innerHTML = `
            <div class="no-conversations" style="padding: 20px; text-align: center; color: var(--text-muted);">
                <p>У вас пока нет сообщений</p>
                <p style="font-size: 0.875rem; margin-top: 8px;">Найдите пользователей и начните общение!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = sortedConversations.map(conv => {
        const user = state.users.find(u => u.id === conv.userId);
        if (!user) return '';

        const isActive = state.currentChat === user.id;
        const preview = conv.lastMessage.content.substring(0, 40) + 
            (conv.lastMessage.content.length > 40 ? '...' : '');

        return `
            <div class="conversation-item ${isActive ? 'active' : ''}" 
                 onclick="openChat('${user.id}')">
                <div class="conversation-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="conversation-info">
                    <div class="conversation-name">${escapeHtml(user.name)}</div>
                    <div class="conversation-preview">${escapeHtml(preview)}</div>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Открыть чат с пользователем
 */
function openChat(userId) {
    if (!state.currentUser) {
        showAuthModal('login');
        showNotification('Войдите, чтобы написать сообщение', 'info');
        return;
    }
    
    state.currentChat = userId;
    
    document.getElementById('no-chat-selected').classList.add('hidden');
    document.getElementById('chat-area').classList.remove('hidden');
    
    const user = state.users.find(u => u.id === userId);
    document.getElementById('chat-with').textContent = user ? user.name : 'Пользователь';
    
    renderChatMessages(userId);
    renderConversationsList(); // Обновить активный статус
}

/**
 * Отрисовка сообщений в чате
 */
function renderChatMessages(userId) {
    const container = document.getElementById('chat-messages');
    
    // Фильтруем сообщения между текущим пользователем и выбранным
    const chatMessages = state.messages.filter(msg => 
        (msg.senderId === state.currentUser.id && msg.recipientId === userId) ||
        (msg.senderId === userId && msg.recipientId === state.currentUser.id)
    ).sort((a, b) => a.timestamp - b.timestamp);

    if (chatMessages.length === 0) {
        container.innerHTML = `
            <div style="text-align: center; color: var(--text-muted); padding: 40px;">
                <p>Начните общение!</p>
            </div>
        `;
        return;
    }

    container.innerHTML = chatMessages.map(msg => {
        const isSent = msg.senderId === state.currentUser.id;
        const time = new Date(msg.timestamp).toLocaleTimeString('ru-RU', { 
            hour: '2-digit', 
            minute: '2-digit' 
        });

        return `
            <div class="message ${isSent ? 'message-sent' : 'message-received'}">
                ${escapeHtml(msg.content)}
                <div class="message-time">${time}</div>
            </div>
        `;
    }).join('');

    // Прокрутка вниз
    container.scrollTop = container.scrollHeight;
}

/**
 * Отправка сообщения
 */
function handleSendMessage(e) {
    e.preventDefault();
    
    if (!state.currentChat) return;

    const input = document.getElementById('message-input');
    const content = input.value.trim();
    
    if (!content) return;

    const newMessage = {
        id: 'msg_' + Date.now(),
        senderId: state.currentUser.id,
        recipientId: state.currentChat,
        content,
        type: 'message',
        timestamp: Date.now()
    };

    state.messages.push(newMessage);
    saveData();
    
    input.value = '';
    renderChatMessages(state.currentChat);
    renderConversationsList();
}

// ==================== КОЛЛАБОРАЦИЯ ====================

/**
 * Показать модальное окно предложения коллаборации
 */
function showCollabModal(userId) {
    if (!requireAuth('предложить коллаборацию')) return;
    
    const user = state.users.find(u => u.id === userId);
    if (!user) return;

    document.getElementById('collab-recipient').querySelector('strong').textContent = user.name;
    document.getElementById('collab-form').dataset.recipientId = userId;
    document.getElementById('collab-message').value = '';
    
    document.getElementById('collab-modal').classList.remove('hidden');
}

/**
 * Отправка предложения коллаборации
 */
function handleSendCollab(e) {
    e.preventDefault();
    
    const recipientId = document.getElementById('collab-form').dataset.recipientId;
    const content = document.getElementById('collab-message').value.trim();
    
    if (!content || !recipientId) return;

    const newMessage = {
        id: 'msg_' + Date.now(),
        senderId: state.currentUser.id,
        recipientId,
        content: `💡 Предложение коллаборации: ${content}`,
        type: 'collab',
        timestamp: Date.now()
    };

    state.messages.push(newMessage);
    saveData();
    
    closeModal('collab-modal');
    showNotification('Предложение отправлено!', 'success');
}

// ==================== РЕНДЕРИНГ ====================

/**
 * Отрисовка сетки пользователей
 */
function renderUsersGrid(users, containerId) {
    const container = document.getElementById(containerId);
    
    if (users.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
                <i class="fas fa-search" style="font-size: 2rem; margin-bottom: 16px; opacity: 0.5;"></i>
                <p>Пользователи не найдены</p>
            </div>
        `;
        return;
    }

    container.innerHTML = users.map(user => {
        const goalsHtml = user.goals && user.goals.length > 0
            ? user.goals.slice(0, 2).map(g => `<span class="tag tag-goal">${escapeHtml(g)}</span>`).join('')
            : '<span class="tag">Нет целей</span>';

        const skillsHtml = user.skills && user.skills.length > 0
            ? user.skills.slice(0, 3).map(s => `<span class="tag tag-skill">${escapeHtml(s)}</span>`).join('')
            : '<span class="tag">Нет навыков</span>';

        return `
            <div class="user-card">
                <div class="user-card-header">
                    <div class="user-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="user-info">
                        <div class="user-name">${escapeHtml(user.name)}</div>
                        <div class="user-email">${escapeHtml(user.email)}</div>
                    </div>
                </div>
                <p class="user-bio">${escapeHtml(user.bio || 'Описание отсутствует')}</p>
                <div class="user-section">
                    <div class="user-section-title">Цели</div>
                    <div class="tags-container">
                        ${goalsHtml}
                    </div>
                </div>
                <div class="user-section">
                    <div class="user-section-title">Навыки</div>
                    <div class="tags-container">
                        ${skillsHtml}
                    </div>
                </div>
                <div class="user-actions">
                    <button onclick="showCollabModal('${user.id}')" class="btn btn-primary btn-small">
                        <i class="fas fa-handshake"></i> Коллаб
                    </button>
                    <button onclick="openChat('${user.id}'); showView('messages');" class="btn btn-secondary btn-small">
                        <i class="fas fa-envelope"></i> Написать
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Отрисовка сетки проектов
 */
function renderProjectsGrid(projects, containerId, isCompact = false) {
    const container = document.getElementById(containerId);
    
    if (projects.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px; color: var(--text-muted);">
                <i class="fas fa-folder-open" style="font-size: 2rem; margin-bottom: 16px; opacity: 0.5;"></i>
                <p>Проекты не найдены</p>
            </div>
        `;
        return;
    }

    container.innerHTML = projects.map(project => {
        const author = state.users.find(u => u.id === project.authorId);
        const authorName = author ? author.name : 'Неизвестный';
        
        const needsHtml = project.needs && project.needs.length > 0
            ? project.needs.map(n => `<span class="tag">${escapeHtml(n)}</span>`).join('')
            : '<span class="tag">Не указано</span>';

        const isMyProject = state.currentUser && project.authorId === state.currentUser.id;

        return `
            <div class="project-card">
                <div class="project-header">
                    <div>
                        <div class="project-title">${escapeHtml(project.title)}</div>
                        <div class="project-author">от ${escapeHtml(authorName)}</div>
                    </div>
                </div>
                <p class="project-description">${escapeHtml(project.description || 'Описание отсутствует')}</p>
                <div class="project-needs">
                    <div class="project-needs-title">Ищем в команду</div>
                    <div class="tags-container">
                        ${needsHtml}
                    </div>
                </div>
                ${!isMyProject ? `
                    <div class="project-actions">
                        <button onclick="joinProject('${project.id}')" class="btn btn-primary btn-small">
                            <i class="fas fa-handshake"></i> Присоединиться
                        </button>
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
}

// ==================== УТИЛИТЫ ====================

/**
 * Закрыть модальное окно
 */
function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

/**
 * Показать уведомление
 */
function showNotification(message, type = 'info') {
    const container = document.getElementById('notifications');
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle'
    };

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${icons[type]}"></i>
        <span>${escapeHtml(message)}</span>
    `;

    container.appendChild(notification);

    // Автоматическое удаление через 3 секунды
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Экранирование HTML для безопасности
 */
function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==================== ГЛОБАЛЬНЫЕ ФУНКЦИИ ====================
// Эти функции должны быть доступны глобально для onclick в HTML

window.showView = showView;
window.logout = logout;
window.showAuthModal = showAuthModal;
window.switchAuthForm = switchAuthForm;
window.showEditProfileModal = showEditProfileModal;
window.showCreateProjectModal = showCreateProjectModal;
window.showCollabModal = showCollabModal;
window.closeModal = closeModal;
window.filterBySkill = filterBySkill;
window.clearFilters = clearFilters;
window.openChat = openChat;
window.joinProject = joinProject;
window.handleCreateProjectClick = handleCreateProjectClick;
