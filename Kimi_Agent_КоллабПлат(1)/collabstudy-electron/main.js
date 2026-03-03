/**
 * CollabStudy - Главный процесс Electron
 * ======================================
 * Этот файл управляет окном приложения и жизненным циклом.
 */

const { app, BrowserWindow, ipcMain, Menu, dialog } = require('electron');
const path = require('path');

// Отключаем предупреждения безопасности в консоли
process.env.ELECTRON_DISABLE_SECURITY_WARNINGS = 'true';

// Глобальная переменная для окна
let mainWindow;

/**
 * Создание главного окна приложения
 */
function createWindow() {
  // Создаем окно браузера
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 900,
    minHeight: 600,
    title: 'CollabStudy - Платформа для коллаборации студентов',
    icon: path.join(__dirname, 'src/assets/icons/icon.png'),
    
    // Настройки окна
    show: false, // Не показываем сразу, чтобы избежать мигания
    backgroundColor: '#f8fafc', // Цвет фона до загрузки
    
    // Настройки веб-контента
    webPreferences: {
      // Отключаем nodeIntegration для безопасности
      nodeIntegration: false,
      contextIsolation: true,
      
      // Подключаем preload скрипт
      preload: path.join(__dirname, 'preload.js'),
      
      // Разрешаем localStorage и другие API
      webSecurity: true,
      allowRunningInsecureContent: false,
      
      // Отключаем devTools в production
      devTools: process.env.NODE_ENV === 'development'
    }
  });

  // Загружаем HTML файл приложения
  mainWindow.loadFile(path.join(__dirname, 'src/index.html'));

  // Отключаем стандартное меню браузера
  Menu.setApplicationMenu(null);

  // Показываем окно когда контент загружен
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    
    // Раскомментируй для открытия DevTools в режиме разработки:
    // if (process.env.NODE_ENV === 'development') {
    //   mainWindow.webContents.openDevTools();
    // }
  });

  // Обработка закрытия окна
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Обработка внешних ссылок (открываем в браузере)
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    require('electron').shell.openExternal(url);
    return { action: 'deny' };
  });
}

/**
 * Жизненный цикл приложения
 */

// Когда Electron готов
app.whenReady().then(() => {
  createWindow();

  // Для macOS: создаем окно при клике на иконку, если нет окон
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Закрываем приложение когда все окна закрыты (кроме macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC обработчики для коммуникации между main и renderer процессами

/**
 * Получение версии приложения
 */
ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

/**
 * Получение пути к пользовательским данным
 */
ipcMain.handle('get-user-data-path', () => {
  return app.getPath('userData');
});

/**
 * Показ диалога сохранения файла
 */
ipcMain.handle('show-save-dialog', async (event, options) => {
  if (!mainWindow) return { canceled: true };
  
  const result = await dialog.showSaveDialog(mainWindow, options);
  return result;
});

/**
 * Показ диалога открытия файла
 */
ipcMain.handle('show-open-dialog', async (event, options) => {
  if (!mainWindow) return { canceled: true };
  
  const result = await dialog.showOpenDialog(mainWindow, options);
  return result;
});

/**
 * Показ информационного сообщения
 */
ipcMain.handle('show-message-box', async (event, options) => {
  if (!mainWindow) return { response: 0 };
  
  const result = await dialog.showMessageBox(mainWindow, options);
  return result;
});
