const {app,BrowserWindow} = require('electron')

app.on('ready',()=>{
    const win = new BrowserWindow({
        width:800,
        height:600,
        autoHideMenuBar:true,
    })
    win.loadFile('./pages/index.html')
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
})

