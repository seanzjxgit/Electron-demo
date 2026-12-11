const {app,BrowserWindow,ipcMain} = require('electron')
const path = require('path')
const fs = require('fs')

function writeFile(_,data){
    fs.writeFileSync('E:/Electron-test/hello.txt',data)
}

function readFile(){
    const res = fs.readFileSync('E:/Electron-test/hello.txt').toString()
    return res

}

function createWindow(){
    const win = new BrowserWindow({
        width:800,
        height:600,
        autoHideMenuBar:true,
        webPreferences:{
            preload:path.resolve(__dirname,'./preload.js')
        }
    })
    ipcMain.on('file-save',writeFile)
    ipcMain.handle('file-read',readFile)
    win.loadFile('./pages/index.html')
}



app.on('ready',()=>{
    console.log('应用准备完毕了!!!')
    createWindow()
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})



