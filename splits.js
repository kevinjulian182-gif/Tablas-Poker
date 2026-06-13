// Split-cell data extracted from original range images
// Format: hand → [colorA, colorB, pctOfColorA]
// Colors: 1=4BET ALLIN (red), 2=4BET FOLD (amber), 3=CALL 3BET (green), 4=OR FOLD (blue)
// Gradient: 90deg vertical — colorA on left pct%, colorB on right

const SPLITS = {

'or-early-vsMP': { splits: {
  '88':[3,4,50], '99':[3,4,50], 'KTs':[2,4,50], 'JTs':[3,4,50]
}},

'or-early-vsCO': { splits: {
  '88':[3,4,50], '99':[3,4,50], 'AJs':[2,3,50], 'ATs':[3,4,50],
  'KTs':[2,4,50], 'QQ':[1,3,50]
}},

'or-early-vsBTN': { splits: {
  '99':[3,4,50], 'ATs':[2,4,50], 'JJ':[1,3,50], 'TT':[3,4,50]
}},

'or-early-vsSB': { splits: {
  '99':[3,4,50], 'ATs':[2,4,50], 'KQs':[2,3,50], 'KJs':[2,3,50],
  'AQo':[2,4,50], 'QQ':[1,3,50], 'QJs':[3,4,30], 'JTs':[3,4,30]
}},

'or-early-vsBB': { splits: {
  '99':[3,4,50], 'ATs':[2,3,50], 'KQs':[2,3,50], 'KJs':[2,4,50],
  'KTs':[2,4,50], 'JTs':[3,4,50]
}},

'or-mid-vsCO': { splits: {
  '77':[3,4,50], '88':[3,4,50]
}},

'or-mid-vsBTN': { splits: {
  '77':[3,4,50], '88':[3,4,50], 'AQs':[2,3,50], 'AJs':[2,3,50],
  'A5s':[2,4,50], 'KQs':[2,3,50]
}},

'or-mid-vsSB': { splits: {
  'AJs':[2,4,50], 'AKo':[1,3,50], 'KTs':[2,4,50], 'JJ':[1,3,50], 'TT':[2,3,50]
}},

'or-mid-vsBB': { splits: {
  '77':[3,4,50], '88':[3,4,50], 'A9s':[2,4,50], 'AKo':[1,3,50]
}},

'or-co-vsBTN': { splits: {
  '99':[2,3,50], 'QJs':[2,4,50], 'TT':[1,3,50]
}},

'or-co-vsBB': { splits: {
  'A9s':[2,4,50], 'AKo':[1,3,50], 'KTs':[2,3,50], 'QQ':[1,3,50]
}},

'or-btn-vsSB': { splits: {
  'T9s':[3,4,50], '98s':[3,4,50]
}},

'or-btn-vsBB': { splits: {
  'A4s':[3,4,50], 'ATo':[2,4,50], 'TT':[1,3,50], 'T9s':[3,4,50]
}},

'or-sb-vsBB': { splits: {
  '55':[2,4,50], 'A7s':[2,4,50], 'KTs':[2,3,50], 'K9s':[2,3,50],
  'Q9s':[2,3,50], 'KJo':[2,4,50], 'ATo':[2,4,50], 'T9s':[2,3,50]
}},

'bb-vsEP': { splits: {
  'AQs':[2,3,50]
}},

'bb-vsMP': { splits: {
  'AJo':[3,4,50]
}},

'bb-vsCO': { splits: {
  'A5s':[1,3,50]
}},

'bb-vsBTN': { splits: {
  'A5s':[1,3,50]
}},

'bb-vsSB': { splits: {
  'A7o':[3,4,50], 'A6o':[3,4,50], 'A5o':[3,4,50]
}},

'sqz-sb': { splits: {
  'JJ':[1,3,50]
}},

'3bet-co-vsep': { splits: {
  'TT':[3,4,50]
}},

'3bet-co-vsmp': { splits: {
  'AA':[1,3,50], 'QQ':[1,3,50], 'TT':[3,4,50]
}},

'3bet-btn-vsep': { splits: {
  'AA':[1,3,50], 'AJs':[3,4,50], 'KQs':[3,4,50], 'KJs':[3,4,50], 'QQ':[1,3,50]
}},

'3bet-btn-vsmp': { splits: {
  'AA':[1,3,50], 'KQs':[3,4,50], 'TT':[3,4,50]
}},

'3bet-btn-vsco': { splits: {
  'A5s':[1,4,30]
}},

'3bet-sb-vsep': { splits: {
  '99':[3,4,50], 'TT':[3,4,50]
}},

'3bet-sb-vsmp': { splits: {
  'AKs':[1,2,70], 'AJs':[3,4,50], 'QQ':[3,4,70], 'JJ':[3,2,70], 'TT':[3,4,50]
}},

'3bet-sb-vsco': { splits: {
  '99':[3,4,50], 'A5s':[1,4,30]
}},

'3bet-sb-vsbtn': { splits: {
  'A5s':[1,4,30]
}},

};

if (typeof module !== 'undefined') module.exports = SPLITS;
