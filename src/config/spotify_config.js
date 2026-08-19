require('dotenv').config()
const SpotifyWebApi = require('spotify-web-api-node')

const spotifyAPI = new SpotifyWebApi({
  clientId: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  redirectUri: process.env.URL
})

module.exports = spotifyAPI