const https = require('https');

https.get('https://shootive.surge.sh', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('HTTP Status:', res.statusCode);
    console.log('Has inlined CSS:', data.includes('id="inlined-shootive-css"'));
    console.log('Has Manrope font:', data.includes('Manrope'));
    console.log('Has Hero title:', data.includes("The world's 1") || data.includes("world&#x27;s 1"));
    console.log('Has Press Bar:', data.includes('SHARK TANK'));
    console.log('Has GeminiStar / SVG:', data.includes('M12 0C12 6.627'));
  });
}).on('error', err => console.error(err));
