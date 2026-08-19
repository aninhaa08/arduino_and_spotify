const { authFlow, executingCommands } = require('./services/spotify_service')
const { startingConnectionWArduino, sendDataToArduino } = require('./services/arduino_service')

function initiate() {
    console.log('Esperando por comandos no arduino...')

    executingCommands('refresh', sendDataToArduino)

    startingConnectionWArduino((command) => {
        executingCommands(command, sendDataToArduino)
    })

    setInterval(() => {
        executingCommands('refresh', sendDataToArduino)
    }, 3000)
}

authFlow(initiate)