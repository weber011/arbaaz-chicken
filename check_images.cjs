const https = require('https');

const files = [
  'Chicken_feet.jpg',
  'Raw_chicken.jpg',
  'Raw_chicken_breast.jpg',
  'Raw_chicken_legs.jpg',
  'Raw_chicken_wings.jpg',
  'Chicken_liver.jpg',
  'Raw_chicken_liver.jpg',
  'Chicken_neck.jpg',
  'Raw_chicken_meat.jpg',
  'Chicken_Curry_Cut.jpg'
];

async function check() {
  for (const f of files) {
    const url = `https://commons.wikimedia.org/wiki/Special:FilePath/${f}?width=800`;
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        console.log(`${f} -> ${res.headers.location}`);
      } else {
        console.log(`${f} -> Status: ${res.statusCode}`);
      }
    });
  }
}
check();
