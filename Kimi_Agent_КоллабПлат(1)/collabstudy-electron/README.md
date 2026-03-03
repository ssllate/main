# CollabStudy Desktop

🖥️ Десктопное приложение CollabStudy на базе Electron для Windows.

## 📁 Структура проекта

```
collabstudy-electron/
├── main.js                    # Главный процесс Electron
├── preload.js                 # Preload скрипт (безопасный мост)
├── package.json               # Конфигурация npm и сборки
├── README.md                  # Этот файл
├── src/                       # Исходный код приложения
│   ├── index.html            # Главная HTML страница
│   ├── styles.css            # Стили приложения
│   ├── app.js                # Логика приложения
│   └── assets/
│       └── icons/
│           ├── icon.png      # Иконка приложения (256x256)
│           └── icon.ico      # Иконка для Windows (multi-size)
└── dist/                     # 📦 Папка с собранным приложением (создается при сборке)
```

## 🚀 Быстрый старт

### 1. Установка зависимостей

Откройте терминал в папке проекта и выполните:

```bash
npm install
```

Это установит Electron и electron-builder.

### 2. Запуск в режиме разработки

```bash
npm start
```

Приложение откроется в окне Electron.

### 3. Сборка .exe файла

#### Вариант A: Установщик (рекомендуется)
```bash
npm run build:win
```

Создаст:
- `dist/CollabStudy Setup 1.0.0.exe` — установщик
- `dist/CollabStudy-1.0.0-win.zip` — portable версия в архиве

#### Вариант B: Портативная версия (один .exe файл)
```bash
npm run build:win:portable
```

Создаст:
- `dist/CollabStudy-Portable.exe` — запускается без установки

#### Вариант C: Все форматы
```bash
npm run build
```

## 📋 Подробные инструкции

### Требования

- **Node.js** версии 16 или выше: [скачать](https://nodejs.org/)
- **npm** (устанавливается вместе с Node.js)
- **Windows** 10/11 (x64 или x86)

### Полная установка с нуля

```bash
# 1. Перейдите в папку проекта
cd collabstudy-electron

# 2. Установите зависимости
npm install

# 3. Запустите для проверки
npm start

# 4. Соберите установщик
npm run build:win
```

### Где найти собранные файлы

После сборки файлы находятся в папке `dist/`:

```
dist/
├── CollabStudy Setup 1.0.0.exe      # ⬅️ Установщик (рекомендуется)
├── CollabStudy-1.0.0-win.zip        # Архив portable версии
├── CollabStudy-Portable.exe         # ⬅️ Портативная версия
└── win-unpacked/                    # Распакованные файлы
```

### Установка приложения

1. **Через установщик** (рекомендуется):
   - Запустите `CollabStudy Setup 1.0.0.exe`
   - Следуйте инструкциям мастера установки
   - Приложение появится в меню Пуск и на рабочем столе

2. **Портативная версия**:
   - Скопируйте `CollabStudy-Portable.exe` в любую папку
   - Запустите — установка не требуется
   - Все данные хранятся в папке `%APPDATA%/CollabStudy/`

## ⚙️ Настройка сборки

### Изменение версии

Отредактируйте `package.json`:

```json
{
  "version": "1.0.1",
  "build": {
    "productName": "CollabStudy"
  }
}
```

### Изменение иконки

Замените файлы в `src/assets/icons/`:
- `icon.png` — 256x256 пикселей
- `icon.ico` — Windows иконка (можно создать через [favicon.io](https://favicon.io/favicon-converter/))

### Дополнительные настройки

В `package.json` → `build`:

```json
{
  "build": {
    "appId": "com.yourcompany.app",
    "productName": "Your App Name",
    "win": {
      "target": ["nsis", "portable"],
      "icon": "src/assets/icons/icon.ico"
    }
  }
}
```

## 🔒 Безопасность

- ✅ `nodeIntegration: false` — отключен доступ к Node.js из renderer
- ✅ `contextIsolation: true` — изоляция контекстов
- ✅ CSP (Content Security Policy) — защита от XSS
- ✅ Preload скрипт — безопасный мост между процессами

## 🐛 Отладка

### Открыть DevTools

В `main.js` раскомментируйте:

```javascript
mainWindow.webContents.openDevTools();
```

Или нажмите `Ctrl+Shift+I` в запущенном приложении.

### Очистка данных

Данные приложения хранятся в:
- **Windows**: `%APPDATA%/CollabStudy/`
- **localStorage**: внутри приложения (через DevTools → Application)

## 📦 Размер сборки

| Формат | Размер | Описание |
|--------|--------|----------|
| Установщик | ~70-90 MB | Полная установка |
| Portable | ~70-90 MB | Один файл, без установки |
| Распакованный | ~200 MB | Для разработки |

## 🔄 Обновление приложения

1. Измените версию в `package.json`
2. Пересоберите: `npm run build:win`
3. Распространите новый установщик

При установке новой версии старая будет автоматически заменена.

## 📝 Лицензия

MIT License — свободное использование и модификация.

---

**CollabStudy Desktop** — найди свою команду для обучения! 🎓
