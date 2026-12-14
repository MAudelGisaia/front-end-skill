const fs = require('fs');

const ALLOWED_SOURCE = 'MAudelGisaia/skill-workflow';
const lockPath = 'skills-lock.json';

if (!fs.existsSync(lockPath)) {
  console.error('❌ Missing skills-lock.json');
  process.exit(1);
}

const lock = JSON.parse(fs.readFileSync(lockPath, 'utf8'));
const skills = lock.skills || {};

const unauthorized = Object.entries(skills).filter(
  ([, meta]) => meta.source !== ALLOWED_SOURCE
);

if (unauthorized.length > 0) {
  console.error(`❌ Unauthorized skills detected (only "${ALLOWED_SOURCE}" is allowed):`);
  for (const [name, meta] of unauthorized) {
    console.error(`   - ${name} (source: ${meta.source})`);
  }
  process.exit(1);
}

console.log('✅ All skills verified against', ALLOWED_SOURCE);
