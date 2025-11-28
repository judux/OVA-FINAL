const fs = require('fs');
const path = require('path');

// Allow overriding root directory via command-line arg (useful when running from workspace root)
const root = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, '..');
const skipDirs = ['node_modules', 'dist', '.git', 'images', 'assets', 'public'];
const textExtensions = new Set(['.ts', '.js', '.json', '.html', '.css', '.md', '.txt', '.scss', '.svg']);

// Unicode ranges to remove (common emoji & dingbats)
const emojiRegex = /[\u{1F300}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F900}-\u{1F9FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F1E6}-\u{1F1FF}]/gu;

function shouldSkip(dir) {
  return skipDirs.some(s => dir.includes(path.sep + s + path.sep) || dir.endsWith(path.sep + s));
}

function walk(dir) {
  const items = fs.readdirSync(dir, { withFileTypes: true });
  for (const it of items) {
    const full = path.join(dir, it.name);
    if (it.isDirectory()) {
      if (shouldSkip(full)) continue;
      walk(full);
    } else if (it.isFile()) {
      const ext = path.extname(it.name).toLowerCase();
      if (!textExtensions.has(ext)) continue;
      try {
        let content = fs.readFileSync(full, 'utf8');
        const newContent = content.replace(emojiRegex, '');
        if (newContent !== content) {
          fs.writeFileSync(full, newContent, 'utf8');
          console.log('Cleaned emojis in', path.relative(root, full));
        }
      } catch (err) {
        console.error('Skipped', full, err.message);
      }
    }
  }
}

console.log('Starting emoji cleanup...');
walk(root);
console.log('Done.');
