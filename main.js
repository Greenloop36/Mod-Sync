const { app, BrowserWindow, dialog } = require('electron')

const createWindow = () => {
    const win = new BrowserWindow({
        width: 800,
        height: 600
    })

    win.loadFile('index.html')

    return win
}

app.whenReady().then(() => {
    // No macOS support
    if (process.platform == 'darwin') {
        dialog.showErrorBox("Platform Error", "This app is not supported on macOS/darwin platforms.")
        app.quit()
        return
    }

    let window = createWindow()

    app.on('window-all-closed', () => {
        if (process.platform !== 'darwin') app.quit()
    })
})