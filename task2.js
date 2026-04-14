const fs = require('fs');
const path = require('path');

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i += 2) {
    const key = argv[i];
    const value = argv[i + 1];
    if (!key || value === undefined) {
      continue;
    }
    switch (key) {
      case '--project':
      case '-p':
        args.project = value;
        break;
      case '--author':
      case '-a':
        args.author = value;
        break;
      case '--items':
      case '-i':
        try {
          args.items = JSON.parse(value);
        } catch {
        }
        break;
      default:
        console.warn(`Невідомий параметр: ${key}`);
    }
  }
  return args;
}

const userArgs = parseArgs(process.argv);

const data = {
  project: userArgs.project,
  author: userArgs.author,
  createdAt: new Date().toISOString(),
  items: Array.isArray(userArgs.items)
}

const jsonString = JSON.stringify(data, null, 2);
const outputPath = path.join(__dirname, 'data.json');

fs.writeFileSync(outputPath, jsonString, 'utf8');
console.log(`JSON файл збережено: ${outputPath}`);
