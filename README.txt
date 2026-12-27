UNSTABLE KRILLION
Unzip the whole folder. Keep index.html, style.css and game.js together.
The four character images are embedded in index.html.

ONE DEVICE
Open index.html in a browser. Daily, Shuffle, Infinite, the Episode guide
and Multiplayer > Pass & play all work offline. Home ends the current run.

SEPARATE DEVICES
1. Use a computer with Node.js 18 or newer installed (https://nodejs.org).
2. Open Terminal or Command Prompt in the extracted folder and run
   node server.js
3. Keep that window open. Connect all devices to the same trusted Wi-Fi.
   Open the "Same network" address printed by the server in each browser.
   If only localhost appears, use the computer's local IPv4 address with
   port 8080, for example http://192.168.1.42:8080. Localhost only works
   on the host computer. Guest Wi-Fi may block device-to-device traffic.
4. Choose Multiplayer. Quick Match pairs two people in the same server's
   queue. For a group, choose Party then Create party on one device.
   Others select Party and enter the six-character code. The host starts
   when 2 to 6 players have joined. Each player gets a temporary nickname.
5. Press Ctrl+C in the terminal to stop the server.

Answers lock on the first accepted guess. All players share a 25-second
timer. Seven rounds, 700 points maximum. Leaving or refreshing disconnects
your player. Inactive players time out after 30 seconds. The server keeps
matches in memory only. Browser best scores are local to each address.

This package does not include public hosting or a worldwide queue.
For friends on separate networks, run this Node app on a shared HTTPS
host with a single persistent process and use the same URL. The server
reads PORT or defaults to 8080. Intended for casual play with friends.
