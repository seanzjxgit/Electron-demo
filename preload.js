console.log('preload',process.version)
const { contextBridge } = require("electron")

contextBridge.exposeInMainWorld('myAPI',{
    version:process.version
})



