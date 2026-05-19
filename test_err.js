const cp = require('child_process');
try {
  cp.execSync('npm ls --all --omit=dev --parseable', {
    cwd: '/home/dell/dev/code-server/lib/vscode/extensions/continue',
    env: { ...process.env, NODE_ENV: 'production' }
  });
} catch (err) {
  console.log('--- MSG ---');
  console.log(err.message);
  console.log('--- END MSG ---');
  
  // Test regex match
  const regex = /^npm (ERR!|error) .*$/gm;
  let match;
  while (match = regex.exec(err.message)) {
    const line = match[0];
    let matched = false;
    if (/ELSPROBLEMS/.test(line)) {
      matched = true;
    } else if (/invalid:/.test(line)) {
      matched = true;
    } else if (/missing:/.test(line)) {
      matched = true;
    } else if (/invalid: xterm/.test(line)) {
      matched = true;
    } else if (/A complete log of this run/.test(line)) {
      matched = true;
    }
    console.log(`Line: "${line}" -> Matched: ${matched}`);
  }
}
