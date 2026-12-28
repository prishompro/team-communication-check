(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Team = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var ITEMS = [
    ['Meetings', 'Our last meeting opened with what we needed to decide or finish.', 'Open the next meeting with one sentence: “By the end, we need to decide ___.”'],
    ['Meetings', 'It ended with a name and a date beside each action.', 'Save the last three minutes to read each action aloud with its owner and date.'],
    ['Speaking up', 'Someone raised a concern, and we talked it through.', 'Before a decision, ask “What could go wrong with this?” and wait for an answer.'],
    ['Speaking up', 'People finished their points without being cut off.', 'When someone gets cut off, hand the floor back: “I’d like to hear the end of that.”'],
    ['Updates', 'Spoken updates began with the main point.', 'Ask for each update in this order: the headline, the reason, then what you need.'],
    ['Updates', 'Someone outside the team could have followed our latest update.', 'Ask one person outside the team to read your next update and mark what’s unclear.'],
    ['Listening', 'Someone checked a request by saying it back in their own words.', 'After a request, try “So you need ___ by ___. Is that right?”'],
    ['Listening', 'Questions got an answer, or a time when the answer would come.', 'If you can’t answer yet, say when you will: “I’ll tell you by Thursday.”'],
    ['Feedback', 'Someone was thanked for a specific thing they did.', 'Thank one person this week by naming what they did and what it helped.'],
    ['Feedback', 'When something went wrong, the person involved heard it directly.', 'Take the next problem to the person first, in private: what happened, then its effect.']
  ].map(function (x) { return { area: x[0], text: x[1], practice: x[2] }; });
  var SCORE = { Y: 2, P: 1, N: 0 };

  function focus(code) {
    var low = [], keep = [], ask = [];
    code.split('').forEach(function (c, i) { if (c === 'Y') keep.push(i); else if (c === 'D') ask.push(i); else low.push(i); });
    low.sort(function (a, b) { return SCORE[code[a]] - SCORE[code[b]] || a - b; });
    return { work: low.slice(0, 2), more: Math.max(0, low.length - 2), keep: keep, ask: ask };
  }
  function parse(text) {
    var good = [], bad = [];
    String(text).split(/\r?\n|,|;/).forEach(function (l) {
      var c = l.toUpperCase().replace(/[\s-]/g, '');
      if (c) (/^[YPND]{10}$/.test(c) ? good : bad).push(c);
    });
    return { good: good, bad: bad };
  }
  function compare(codes) {
    var differ = [], low = [];
    ITEMS.forEach(function (_, i) {
      var n = { Y: 0, P: 0, N: 0, D: 0 };
      codes.forEach(function (c) { n[c[i]]++; });
      var s = codes.map(function (c) { return SCORE[c[i]]; }).filter(function (v) { return v !== undefined; });
      if (s.length < 2) return;
      var gap = Math.max.apply(null, s) - Math.min.apply(null, s);
      if (gap) differ.push({ i: i, gap: gap, n: n });
      else if (s[0] < 2) low.push({ i: i, gap: 0, n: n });
    });
    differ.sort(function (a, b) { return b.gap - a.gap || a.i - b.i; });
    return { differ: differ, low: low };
  }
  function show(code) { return code.slice(0, 5) + '-' + code.slice(5); }
  return { ITEMS: ITEMS, focus: focus, parse: parse, compare: compare, show: show };
});
