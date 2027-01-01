const argv = process.argv.slice(2);
const args = require('minimist')(argv, {
  alias: { f: 'flow-name' },
  string: ['f']
});

const username = args.u || args.username;
const checkonly = args.c || args.checkonly;
const includeManaged = args.m || args['include-managed'];
const flowName = args.f;

// A misspelled filter must not silently turn into an unrestricted cleanup.
const options = ['_', 'u', 'username', 'c', 'checkonly', 'm', 'include-managed', 'f', 'flow-name'];
if (args._.length || Object.keys(args).some(key => !options.includes(key))) {
  console.error('Unexpected argument. Use --username, --checkonly, --include-managed or --flow-name.');
  process.exit(1);
}

if (argv.some(arg => /^--no-(f|flow-name)$/.test(arg)) ||
    (flowName !== undefined && (typeof flowName !== 'string' || !flowName.trim()))) {
  console.error('Specify exactly one non-empty Flow DeveloperName with -f or --flow-name.');
  process.exit(1);
}

console.log('config', { username, checkonly, includeManaged, flowName });

module.exports = {
  username,
  checkonly,
  includeManaged,
  flowName
};
