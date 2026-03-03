/**
 * CollabStudy - Preload скрипт
 * ============================
 * Этот файл выполняется перед загрузкой веб-страницы.
 * Он предоставляет безопасный мост между renderer и main процессами.
 */

const { contextBridge, ipcRenderer } = require('electron');

// API для взаимодействия с main процессом
const electronAPI = {
  /**
   * Получение версии приложения
   */
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  
  /**
   * Получение пути к пользовательским данным
   */
  getUserDataPath: () => ipcRenderer.invoke('get-user-data-path'),
  
  /**
   * Показ диалога сохранения файла
   */
  showSaveDialog: (options) => ipcRenderer.invoke('show-save-dialog', options),
  
  /**
   * Показ диалога открытия файла
   */
  showOpenDialog: (options) => ipcRenderer.invoke('show-open-dialog', options),
  
  /**
   * Показ сообщения
   */
  showMessageBox: (options) => ipcRenderer.invoke('show-message-box', options),
  
  /**
   * Платформа (win32, darwin, linux)
   */
  platform: process.platform,
  
  /**
   * Режим разработки
   */
  isDev: process.env.NODE_ENV === 'development'
};

// Регистрируем API в глобальном объекте window
try {
  contextBridge.exposeInMainWorld('electronAPI', electronAPI);
  console.log('[Preload] Electron API успешно загружен');
} catch (error) {
  console.error('[Preload] Ошибка загрузки API:', error);
}

// Дополнительные утилиты для работы с Electron
contextBridge.exposeInMainWorld('electronUtils', {
  /**
   * Проверка, запущено ли приложение в Electron
   */
  isElectron: true,
  
  /**
   * Версии
   */
  versions: {
    node: process.versions.node,
    chrome: process.versions.chrome,
    electron: process.versions.electron
  }
});
