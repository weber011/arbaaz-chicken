const https = require('https');

const searchImage = (query) => {
  return new Promise((resolve, reject) => {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&prop=imageinfo&iiprop=url&generator=search&gsrsearch=Filetype:bitmap+${encodeURIComponent(query)}&gsrlimit=1&format=json`;
    https.get(url, { headers: { 'User-Agent': 'MyBot/1.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.query && json.query.pages) {
            const page = Object.values(json.query.pages)[0];
            resolve(page.imageinfo[0].url);
          } else {
            resolve('No image found');
          }
        } catch (e) {
          resolve('Error parsing');
        }
      });
    });
  });
};

const queries = [
  'raw chicken feet',
  'raw chicken liver',
  'raw whole chicken',
  'raw chicken breast',
  'raw chicken leg',
  'raw chicken wings',
  'raw chicken meat'
];

async function run() {
  for (const q of queries) {
    const url = await searchImage(q);
    console.log(`${q}: ${url}`);
  }
}

run();
