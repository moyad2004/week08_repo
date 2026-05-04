// okay so this is the javascript part
// i looked up how socket.io works for like 2 hours lol

// connecting to the websocket server
var socket = io();  // no idea why no parentheses args here but it works??

// counter variables to track the numbers at the top
var totalLogs = 0
var criticalCount = 0
var warningCount = 0
var threatCount = 0


function updateClock() {
    var now = new Date()
    // this formatting thing I copied from MDN
    var timeStr = now.toLocaleTimeString('en-GB')  // 24hr format
    document.getElementById('live-time').textContent = timeStr
}
setInterval(updateClock, 1000)  // runs every 1000ms = 1 second
updateClock()  // run it once immediately so it doesn't wait a second

// ---- WEBSOCKET EVENTS ---- //

// when we connect successfully
socket.on('connect', function() {
    console.log('connected!! yay')  // I always put console.log everywhere lol
    var dot = document.getElementById('connection-dot')
    var status = document.getElementById('connection-status')
    dot.className = 'dot connected'
    status.textContent = 'live'
})

// when we disconnect :(
socket.on('disconnect', function() {
    console.log('disconnected :(')
    var dot = document.getElementById('connection-dot')
    var status = document.getElementById('connection-status')
    dot.className = 'dot disconnected'
    status.textContent = 'disconnected'
})

// THIS IS THE MAIN ONE - when a new log comes in
socket.on('new_log', function(data) {
    console.log('got a log!!', data)  // I hope this works
    addLogToFeed(data)
    updateCounters(data.severity)
})

// when a threat alert comes in
socket.on('threat_alert', function(data) {
    console.log('THREAT DETECTED', data)
    addAlertToFeed(data)
    bumpNumber('threat-count', ++threatCount)
    document.getElementById('alert-badge').textContent = threatCount
})

// ---- FUNCTIONS ---- //

// adds a log row to the live feed table thingy
function addLogToFeed(log) {
    var feed = document.getElementById('log-feed')

    // remove the "waiting..." message if it's still there
    var emptyMsg = feed.querySelector('.empty-msg')
    if (emptyMsg) {
        emptyMsg.remove()
    }

    // figure out severity css class
    var sevClass = 'sev-unknown'  // default
    if (log.severity == 'critical') sevClass = 'sev-critical'
    if (log.severity == 'error') sevClass = 'sev-error'
    if (log.severity == 'warning') sevClass = 'sev-warning'
    if (log.severity == 'info') sevClass = 'sev-info'
    // I know I should use else if but i keep forgetting the syntax

    // make the html for one row
    // template literals!! just learned these, the backtick things
    var rowHTML = `
        <div class="log-row">
            <span class="log-time">${log.timestamp || 'no time??'}</span>
            <span class="log-src">${log.source_ip || '?.?.?.?'}</span>
            <span class="log-dst">${log.destination_ip || '?.?.?.?'}</span>
            <span class="sev ${sevClass}">${log.severity || 'unk'}</span>
            <span class="log-msg">${log.raw_message || 'no message'}</span>
        </div>
    `

    // stick it at the TOP of the feed
    feed.insertAdjacentHTML('afterbegin', rowHTML)

    // delete old logs if there's too many (keep last 100)
    // No idea why 100 but seems reasonable
    var rows = feed.querySelectorAll('.log-row')
    if (rows.length > 100) {
        rows[rows.length - 1].remove()  // remove the last one
    }
}

// adds a threat alert card to the right panel
function addAlertToFeed(alert) {
    var feed = document.getElementById('alert-feed')

    var emptyMsg = feed.querySelector('.empty-msg')
    if (emptyMsg) {
        emptyMsg.remove()
    }

    // round the score to 1 decimal
    var score = alert.threat_score ? alert.threat_score.toFixed(1) : '??'

    var cardHTML = `
        <div class="alert-card">
            <div class="alert-type">
                ${alert.threat_type || 'UNKNOWN THREAT'}
                <span class="alert-score">${score}</span>
            </div>
            <div class="alert-desc">${alert.description || 'no description provided'}</div>
            <div class="alert-meta">log_id: ${alert.log_id || '?'} · ${new Date().toLocaleTimeString()}</div>
        </div>
    `

    feed.insertAdjacentHTML('afterbegin', cardHTML)
}

// updates the counter numbers at the top
function updateCounters(severity) {
    bumpNumber('total-logs', ++totalLogs)

    if (severity == 'critical') {
        bumpNumber('critical-count', ++criticalCount)
    }
    if (severity == 'warning') {
        bumpNumber('warning-count', ++warningCount)
    }
    // I should probably handle error too but ill do it later
}

// makes the number do a little bump animation when it changes
function bumpNumber(elementId, newValue) {
    var el = document.getElementById(elementId)
    el.textContent = newValue
    el.classList.add('bump')
    // remove the class after the animation so it can bump again next time
    setTimeout(function() {
        el.classList.remove('bump')
    }, 300)
}

// clears all logs from the feed
function clearLogs() {
    var feed = document.getElementById('log-feed')
    feed.innerHTML = '<div class="empty-msg">feed cleared 🧹</div>'
    // reset counters too i guess
    totalLogs = 0
    criticalCount = 0
    warningCount = 0
    document.getElementById('total-logs').textContent = '0'
    document.getElementById('critical-count').textContent = '0'
    document.getElementById('warning-count').textContent = '0'
    // dont reset threats tho, those stay
}

// ---- DEMO MODE ---- //
// okay so if theres no real backend sending logs, this fake function
// simulates some logs so you can see it working
// I added this so i could test the UI without the full backend

var demoIPs = ['192.168.1.1', '10.0.0.5', '172.16.0.23', '8.8.8.8', '192.168.0.100']
var demoSeverities = ['info', 'info', 'info', 'warning', 'error', 'critical']  // more info than critical = realistic??
var demoMessages = [
    'Firewall blocked incoming connection',
    'Failed SSH login attempt',
    'DNS lookup for suspicious domain',
    'Port scan detected',
    'Unusual outbound traffic volume',
    'Authentication success',
    'New device connected to network'
]

function sendFakeLog() {
    // pick random stuff from the arrays above
    var randomIP1 = demoIPs[Math.floor(Math.random() * demoIPs.length)]
    var randomIP2 = demoIPs[Math.floor(Math.random() * demoIPs.length)]
    var randomSev = demoSeverities[Math.floor(Math.random() * demoSeverities.length)]
    var randomMsg = demoMessages[Math.floor(Math.random() * demoMessages.length)]

    var fakeLog = {
        timestamp: new Date().toLocaleTimeString(),
        source_ip: randomIP1,
        destination_ip: randomIP2,
        severity: randomSev,
        raw_message: randomMsg
    }

    addLogToFeed(fakeLog)
    updateCounters(randomSev)

    // randomly send a threat alert sometimes
    if (randomSev == 'critical' && Math.random() > 0.5) {
        var fakeAlert = {
            threat_type: 'BRUTE_FORCE',
            threat_score: Math.random() * 10,
            description: 'Multiple failed login attempts from ' + randomIP1,
            log_id: totalLogs
        }
        addAlertToFeed(fakeAlert)
        bumpNumber('threat-count', ++threatCount)
        document.getElementById('alert-badge').textContent = threatCount
    }
}

// send a fake log every 2 seconds for demo
// comment this out when the real backend is working!!
setInterval(sendFakeLog, 2000)
console.log('demo mode is ON - comment out setInterval at bottom of script.js to turn off')
