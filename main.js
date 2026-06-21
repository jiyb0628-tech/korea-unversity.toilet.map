const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

function createWindow() {
  // Create the browser window.
  const mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: "서울시 공중화장실 안심 지도 - KU Special",
    icon: path.join(__dirname, 'icon.png'), // Will fallback if icon is missing
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    }
  });

  // Load the index.html of the app.
  mainWindow.loadFile('index.html');

  // Build a custom template menu (clean design, hide default heavy Chromium developer menus in production)
  const menuTemplate = [
    {
      label: '파일 (File)',
      submenu: [
        { label: '새로고침 (Reload)', role: 'reload' },
        { label: '개발자 도구 (DevTools)', role: 'toggleDevTools' },
        { type: 'separator' },
        { label: '종료 (Exit)', role: 'quit' }
      ]
    },
    {
      label: '보기 (View)',
      submenu: [
        { label: '실제 크기 (Actual Size)', role: 'resetZoom' },
        { label: '확대 (Zoom In)', role: 'zoomIn' },
        { label: '축소 (Zoom Out)', role: 'zoomOut' },
        { type: 'separator' },
        { label: '전체화면 (Toggle Full Screen)', role: 'togglefullscreen' }
      ]
    },
    {
      label: '도움말 (Help)',
      submenu: [
        {
          label: '앱 정보 (About)',
          click: async () => {
            const { dialog } = require('electron');
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: '안심화장실 지도',
              message: '서울시 공중화장실 안심 지도 (KU Special)',
              detail: '고려대학교 학생 과제용으로 개발된 공중화장실 지도 프로그램입니다.\n리뷰 작성, 별점 평가, 위생/편의시설 관리 기능 제공.\n\nElectron v' + process.versions.electron,
              buttons: ['확인']
            });
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(menuTemplate);
  Menu.setApplicationMenu(menu);

  // Open the DevTools. (optional, comment out for clean startup, user can toggle via File menu)
  // mainWindow.webContents.openDevTools();
}

// This method will be called when Electron has finished
// initialization and is ready to create browser windows.
// Some APIs can only be used after this event occurs.
app.whenReady().then(() => {
  createWindow();

  app.on('activate', function () {
    // On macOS it's common to re-create a window in the app when the
    // dock icon is clicked and there are no other windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Quit when all windows are closed, except on macOS. There, it's common
// for applications and their menu bar to stay active until the user quits
// explicitly with Cmd + Q.
app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});
