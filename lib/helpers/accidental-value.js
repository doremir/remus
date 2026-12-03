var accidentalValues = {
  'bb': -2,
  '\u00beb': -1.5,
  'b': -1,
  '\u00bcb': -0.5,
  '': 0,
  '\u00bc#': 0.5,
  '#': 1,
  '\u00be#': 1.5,
  'x': 2
};

function accidentalNumber(accidental) {
  return accidentalValues[accidental];
}

accidentalNumber.interval = function(accidental) {
  var value = accidentalValues[accidental];
  return [0, value];
};

export default accidentalNumber;