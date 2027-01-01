// Preload in the CLI process so tests never invoke Salesforce or overwrite data/.
const flows = [
  { id: '301000000000001AAA', name: 'Order', status: 'Draft' },
  { id: '301000000000002AAA', name: 'Order_Copy', status: 'Obsolete' }
];
const reports = {};
const calls = [];

Object.assign(require('../src/file.service'), {
  mkdir: async () => {},
  writeJson: async (name, rows) => { reports[name] = rows; }
});

Object.assign(require('../src/sfdx.service'), {
  login: async () => {},
  queryFlowsByNameAndStatus: async () => [
    ...flows, { name: 'Order_Copy', status: 'Active' }
  ],
  queryInactiveFlows: async () => flows,
  queryInterviewsByFlowVersion: async ids => {
    calls.push(['query', ...ids]);
    return ids.map(id => ({ id: 'interview-' + id, flowVersionId: id }));
  },
  deleteFlowInterview: async id => calls.push(['interview', id]),
  deleteFlow: async id => calls.push(['flow', id])
});

process.on('beforeExit', () => console.log(JSON.stringify({ reports, calls })));
