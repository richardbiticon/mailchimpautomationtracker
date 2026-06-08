const raw = require('./_data_raw.json');

const periodsMeta = [
  {key:'2026-04-22', label:'Apr 22–25', full:'Apr 22–25, 2026', days:4, start:'2026-04-22', end:'2026-04-25', month:'2026-04'},
  {key:'2026-04-27', label:'Apr 27–May 3', full:'Apr 27 – May 3, 2026', days:7, start:'2026-04-27', end:'2026-05-03', month:'2026-04'},
  {key:'2026-05-04', label:'May 4–10', full:'May 4–10, 2026', days:7, start:'2026-05-04', end:'2026-05-10', month:'2026-05'},
  {key:'2026-05-11', label:'May 11–16', full:'May 11–16, 2026', days:6, start:'2026-05-11', end:'2026-05-16', month:'2026-05'},
  {key:'2026-05-17', label:'May 17–23', full:'May 17–23, 2026', days:7, start:'2026-05-17', end:'2026-05-23', month:'2026-05'},
  {key:'2026-05-24', label:'May 24–31', full:'May 24–31, 2026', days:8, start:'2026-05-24', end:'2026-05-31', month:'2026-05'},
  {key:'2026-06-01', label:'Jun 1–6', full:'Jun 1–6, 2026', days:6, start:'2026-06-01', end:'2026-06-06', month:'2026-06'},
];
const periodLabelByFull = {
  'Apr 22-25, 2026':'2026-04-22','Apr 27-May 3, 2026':'2026-04-27','May 4-10, 2026':'2026-05-04',
  'May 11-16, 2026':'2026-05-11','May 17-23, 2026':'2026-05-17','May 24-31, 2026':'2026-05-24','Jun 1-6, 2026':'2026-06-01'
};

const flowMeta = {
  'Nurturing':        {cat:'Broadcast',  color:'#6366f1'},
  'Scheduled-Universal':{cat:'Lifecycle',color:'#10b981'},
  'Not Scheduled':    {cat:'Trigger',    color:'#f59e0b'},
  'Not Scheduled (Dexa)':{cat:'Trigger', color:'#ec4899'},
  'Follow Up Unscheduled':{cat:'Trigger',color:'#06b6d4'},
  'No Answer 1':      {cat:'Re-engage',  color:'#8b5cf6'},
  'No Answer 2':      {cat:'Re-engage',  color:'#a855f7'},
  'Cancelled':        {cat:'Win-back',   color:'#ef4444'},
  'Downloaded Book':  {cat:'Lead Magnet',color:'#64748b'},
};

const flowPeriod = raw.flowRows.map(r => ({
  pk: periodLabelByFull[r.period],
  flow: r.flow,
  sent:r.sent||0, opens:r.opens||0, clicks:r.clicks||0, newSubs:r.newSubs||0,
  completed:r.completed||0, bounced:r.bounced||0, notes:r.notes||''
}));

const daily = raw.daily.map(r=>({date:r.date, day:r.day, flow:r.flow,
  sent:r.sent||0, opens:r.opens||0, clicks:r.clicks||0, newSubs:r.newSubs||0,
  completed:r.completed||0, bounced:r.bounced||0}));

const out = 'window.DATA = ' + JSON.stringify({
  generated:'2026-06-09',
  periods: periodsMeta,
  flowMeta,
  flowOrder: Object.keys(flowMeta),
  flowPeriod,
  daily
}, null, 1) + ';\n';
require('fs').writeFileSync('data.js', out);
console.log('data.js written:', out.length, 'bytes; flowPeriod rows:', flowPeriod.length, '; daily rows:', daily.length);
