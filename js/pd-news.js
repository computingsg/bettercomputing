// What changed in each month's edition of the professional development page, newest first. The page marks the newest edition's entries.
//   month    the month that the edition is for. on: the day it was published
//   added    ids of new entries
//   changed  [id, what is different now, in one short sentence]
//   gone     [name, why it left]
// Put a new edition at the top, and then run: node tools/pd-archive.js
const PD_NEWS = [
  { month: '2027-01', on: '2026-12-30',
    added: ['sumobot', 'e-tws-robot', 'e-tws-vision', 'e-tws-city', 'e-tws-vibe', 'e-tws-data', 'e-ocr', 'e-rpf2', 'e-rpf3', 'bitbybit', 'bblocs', 'noaip'],
    changed: [
      ['noi', 'The 2027 dates are out, but tentative: 24 February and 20 March.'],
      ['tws', 'The 2027 programme is out.'],
      ['coolest', 'The online celebration is on 23 June.'],
      ['bebras', 'The fee for schools outside MOE is now listed.'],
      ['e-aqa', 'The link now goes to the event itself.'],
    ],
    gone: [] },
  { month: '2026-12', on: '2026-12-24', first: 1, added: [], changed: [], gone: [] },
];
