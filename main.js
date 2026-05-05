const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      sandbox: false 
    }
  });

  // 🔐 يفتح صفحة تسجيل الدخول أولاً لضمان وجود المسؤول
  win.loadFile(path.join(__dirname, 'index.html'));

  // إخفاء القوائم العلوية للفخامة
  Menu.setApplicationMenu(null);

  // استلام أمر الطباعة الصامتة من الواجهة
  ipcMain.on('print-silent', (event) => {
    const printerWin = BrowserWindow.fromWebContents(event.sender);
    printerWin.webContents.print({
      silent: true,            // طباعة فورية بدون نوافذ
      printBackground: true,   // طباعة الألوان والتنسيقات
      deviceName: ''           // يطبع على الطابعة الافتراضية للجهاز
    });
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});