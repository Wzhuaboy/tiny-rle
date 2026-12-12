// Readable source for the golfed main.ts entrypoint.
// Reads the single .in file in /input, drops the leading test-count line,
// run-length encodes each remaining line, and writes the matching .out file.
const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const text = fs.readFileSync('/input/' + name, 'utf8');
const body = text.replace(/^\d+\r?\n/, ''); // tolerate CRLF headers
const encoded = body.replace(/(.)\1*/g, (m: string) => m.length + m[0]);
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', encoded);
