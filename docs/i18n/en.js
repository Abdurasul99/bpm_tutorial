window.PL_I18N = window.PL_I18N || {};
window.PL_I18N.en = Object.assign(window.PL_I18N.en || {}, {
  name: 'English',
  ui: {
    step: 'Step', of: 'of', back: 'Back', next: 'Next', nextLesson: 'Next lesson',
    keys: '<kbd>←</kbd> <kbd>→</kbd> steps · <kbd>Space</kbd> play / pause',
    tagline: 'Business processes in moving pictures',
    source: 'Based on Anupindi, Chopra, Deshmukh, Van Mieghem, Zemel — <i>Managing Business Process Flows</i> (3rd ed.); forecasting from Cachon &amp; Terwiesch — <i>Matching Supply with Demand</i>.',
    gradeA: 'Excellent — you know this chapter.', gradeB: 'Good. Review the lessons for the questions you missed.', gradeC: 'Go back to the chapter lessons and try again.', retake: 'Retake the test', quizRight: 'Correct!', quizWrong: 'Wrong.', rightAnswer: 'Correct answer', score: 'Score',
    yourAnswer: 'Your answer', check: 'Check', showSolution: 'Show solution', answer: 'Answer', answerIn: 'Answer in',
    correct: 'Correct! Open the solution to see it worked out on the scene.', wrong: 'Not yet. Try again, or open the solution.',
  },
  kinds: { quiz: 'Test question', result: 'Result',
    concept: 'Concept', sim: 'Live', example: 'Book example', task: 'Task', solution: 'Solution',
    fix: 'Improvement', edge: 'Edge case', summary: 'Summary', formula: 'Formula',
  },
  w: Object.assign((window.PL_I18N.en && window.PL_I18N.en.w) || {}, {
    part_exam: '★ Quiz prep: EOQ · ROP · Newsvendor · Lean · Forecasting', part_ch1: '1 · Processes & performance', part_ch2: '2 · Operations strategy', part_ch3: '3 · Process flow measures',
    part_ch4: '4 · Flow-time analysis', part_ch5: '5 · Flow rate & capacity', part_ch6: '6 · Inventory analysis',
    part_ch7: '7 · Safety inventory', part_ch8: '8 · Safety capacity & queues', part_ch9: '9 · Process control & capability',
    part_ch10: '10 · Lean operations', part_fc: 'F · Forecasting',
    inQueue: 'In queue', avgWait: 'Avg wait', lost: 'Lost', min: 'min', h: 'h', day: 'day', days: 'days', wk: 'wk', yr: 'yr',
    pax: 'pax', processBoundary: 'Process boundary', in: 'In', out: 'Out',
  }),
  lessons: (window.PL_I18N.en && window.PL_I18N.en.lessons) || {},
});
