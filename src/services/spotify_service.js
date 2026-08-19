const readline = require('readline')
const spotifyAPI = require('../config/spotify_config')

const scopes = [
    'user-read-playback-state',
    'user-modify-playback-state'
]

function getUserAuth() {
    return spotifyAPI.createAuthorizeURL(scopes)
}

async function codeAuth(code){
    const data = await spotifyAPI.authorizationCodeGrant(code)

    spotifyAPI.setAccessToken(data.body['access_token'])
    spotifyAPI.setRefreshToken(data.body['refresh_token'])
}

async function executingCommands(command, sendToArduino) {
    try {

        if (command.startsWith('VOLUME:')) {
            const volumeTarget = parseInt(command.split(':')[1], 10)
            if (!isNaN(volumeTarget)) {
                await spotifyAPI.setVolume(volumeTarget)
                console.log(`Volume alterado para: ${volumeTarget}%`)
            }
            return
        }

        switch (command) {
            case 'NEXT':
                await spotifyAPI.skipToNext()
                console.log('Avançou -->')
                break
            case 'PREV': 
                await spotifyAPI.skipToPrevious()
                console.log('Voltou <--')
                break
            case 'PAUSE':
                const playback = await spotifyAPI.getMyCurrentPlaybackState()
        
                if (playback.body && playback.body.is_playing) {
                    await spotifyAPI.pause()
                } else {
                    await spotifyAPI.play()
                }
                
                updateDisplay(sendToArduino)
                break
            case 'refresh':
                updateDisplay(sendToArduino)
                break
        }
    }

    catch (error) {
        console.error('Erro ao conectar com o Spotify: ', error.message)
    }
}

async function updateDisplay(sendToArduino) {
    setTimeout(async () => {
        try {
            const data = await spotifyAPI.getMyCurrentPlaybackState()
            
            if (data.body && data.body.item) {
                const item = data.body.item
                const name = item.name
                
                const artists = item.artists ? item.artists.map(a => a.name).join(', ') : 'Artista Desconhecido'
                
                const progress = data.body.progress_ms
                const duration = item.duration_ms
                const perc = Math.round((progress / duration) * 100)

                const dataDisplay = `${name} - ${artists}|${perc}`
                
                console.log(`[Spotify -> Arduino]: ${dataDisplay}`)
                
                if (typeof sendToArduino === 'function') {
                sendToArduino(dataDisplay)
                }
            }
        } catch (error) {
        console.error('Erro ao atualizar display:', error.message)
        }
    }, 500)
}

function authFlow(callbackArduino) {
    console.log('Visite a URL para autorizar o aplicativo: ')
    console.log(getUserAuth())

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    })

    rl.question('Digite o código de autorização: ', async (code) => {
        try {
            await codeAuth(code)
            console.log('\nAutenticado com sucesso no Spotify!\n')
            rl.close()
            callbackArduino()
        } catch (err) {
            console.error('Erro na autenticação:', err)
            rl.close()
        }
    })
}

module.exports = {
    authFlow,
    executingCommands
}