const { app, BrowserWindow, shell } = require('electron');
const path = require('path');

function createWindow() {
    const mainWindow = new BrowserWindow({
        width: 1440,
        height: 900,
        titleBarStyle: 'hiddenInset',
        backgroundColor: '#ffffff',
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')
        },
        icon: path.join(__dirname, 'assets/icon.png')
    });

    // Geliştirme URL'i (3002) veya Canlı Panel URL'i
    const startUrl = 'https://testmaker.kovancilar.com.tr';

    mainWindow.loadURL(startUrl).catch(err => {
        console.log('URL loading failed, retrying...', err);
        setTimeout(() => mainWindow.loadURL(startUrl), 3000);
    });

    // Linkleri dış tarayıcıda aç
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        if (url.startsWith('http')) {
            shell.openExternal(url);
        }
        return { action: 'deny' };
    });
}

app.whenReady().then(() => {
    createWindow();

    app.on('activate', function () {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') app.quit();
});
