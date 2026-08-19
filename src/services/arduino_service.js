require('dotenv').config()
const { SerialPort } = require('serialport')
const { ReadlineParser } = require('@serialport/parser-readline')

let port = null

function startingConnectionWArduino(dataCallback) {
  port = new SerialPort({ 
    path: process.env.ARDUINO_PORT || 'COM3', 
    baudRate: 9600 
  })

  const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }))

  parser.on('data', (data) => {
    console.log("=== ARDUINO: ===", data);
    const command = data.trim()
    if (command) {
      dataCallback(command)
    }
  })

  port.on('open', () => console.log(`
    \nConexão serial aberta na porta ${process.env.ARDUINO_PORT}
  `))
  port.on('error', (err) => console.error('Erro na porta serial:', err.message))

}

function sendDataToArduino(toggle) {
  if (!port || !port.isOpen) {
    console.error('Não foi possível enviar dados: Porta serial não está aberta.')
    return
  }

  port.write(`${toggle}\n`, (err) => {
    if (err) {
      console.error('Erro ao escrever na porta serial:', err.toggle)
    }
  })
}

module.exports = {
    startingConnectionWArduino,
    sendDataToArduino
}
