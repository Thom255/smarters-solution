const http = require('http');

http.get('http://localhost:3000', (res) => {
  let data = '';
  res.on('data', (chunk) => (data += chunk));
  res.on('end', () => {
    const tailwindClassMatch = data.match(/class="(text-gradient|font-display|bg-brand|text-ink-950)[^"]*"/);
    const bodyMatch = data.match(/<body class="([^"]*)"/);
    const cssLinks = (data.match(/<link rel="stylesheet" href="([^"]*)"/g) || [])
      .map((x) => x.split('href="')[1].split('"')[0]);
    const titleMatch = data.match(/<title>([^<]*)<\/title>/);

    console.log('tailwindClassPresent:', !!tailwindClassMatch);
    console.log('bodyClasses:', bodyMatch ? bodyMatch[1] : 'none');
    console.log('cssLinks:', cssLinks.join(', '));
    console.log('documentTitle:', titleMatch ? titleMatch[1] : 'none');
    console.log('snapshotLength:', data.length);
    console.log('hasHeroSection:', data.includes('Technology That Makes Life'));
    console.log('hasServicesSection:', data.includes('What we do'));
    process.exit(0);
  });
}).on('error', (err) => {
  console.error('requestError', err.message);
  process.exit(2);
});

setTimeout(() => process.exit(1), 8000);
