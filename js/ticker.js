let currentLocation = 'Fetching location...'

function updateTicker(locationText = 'Location unavailable') {
  const now = new Date()
  const date = now.toDateString()
  const time = now.toLocaleTimeString()

  const tickerText = `${date} | ${time} | ${locationText}`
  $('#ticker').text(tickerText)
}

// Update time every second
setInterval(() => updateTicker(currentLocation), 1000)

// Get user location using HTML5 Geolocation API
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude.toFixed(2)
      const lon = position.coords.longitude.toFixed(2)
      currentLocation = `Lat: ${lat}, Lon: ${lon}`
    },
    () => {
      currentLocation = 'Location permission denied'
    }
  )
} else {
  currentLocation = 'Geolocation not supported'
}

// Initial call
updateTicker(currentLocation)
