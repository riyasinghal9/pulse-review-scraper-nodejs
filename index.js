const yargs = require('yargs');
const { hideBin } = require('yargs/helpers');
const scrapeG2 = require('./scrapers/g2');
const scrapeCapterra = require('./scrapers/capterra');
const scrapeTrustpilot = require('./scrapers/trustpilot');
const fs = require('fs');

const argv = yargs(hideBin(process.argv)).options({
  company: { type: 'string', demandOption: true },
  start: { type: 'string', demandOption: true },
  end: { type: 'string', demandOption: true },
  source: { type: 'string', choices: ['g2', 'capterra', 'trustpilot'], demandOption: true }
}).argv;

(async () => {
  let reviews = [];

  try {
    if (argv.source === 'g2') {
      reviews = await scrapeG2(argv.company, argv.start, argv.end);
    } else if (argv.source === 'capterra') {
      reviews = await scrapeCapterra(argv.company, argv.start, argv.end);
    } else if (argv.source === 'trustpilot') {
      reviews = await scrapeTrustpilot(argv.company, argv.start, argv.end);
    }

    fs.writeFileSync('output.json', JSON.stringify(reviews, null, 2));
    console.log(`✅ Saved ${reviews.length} reviews to output.json`);
  } catch (err) {
    console.error('❌ Error:', err.message);
  }
})();