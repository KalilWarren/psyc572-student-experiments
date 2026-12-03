/********************** 
 * Stroopproject *
 **********************/

import { core, data, sound, util, visual, hardware } from '../lib/psychojs-2026.2.2.js';
import { createDataPipe, lockParticipantCode } from '../shared/datapipe.js?v=30087dd572';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'stroopProject';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'age': '',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: false
});

// Unique, uneditable participant code, added by build.py:
const participantCode = lockParticipantCode(expInfo);

// DataPipe saving, added by build.py:
const dataPipe = createDataPipe(psychoJS, {
  experimentID: "",
  expName: expName,
  expInfo: expInfo,
  saveIncomplete: false,
  next: Scheduler.Event.NEXT,
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0.3804, 0.5373, 0.7412]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: "Color and word study"
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(welcome1RoutineBegin());
flowScheduler.add(welcome1RoutineEachFrame());
flowScheduler.add(welcome1RoutineEnd());
flowScheduler.add(welcome2RoutineBegin());
flowScheduler.add(welcome2RoutineEachFrame());
flowScheduler.add(welcome2RoutineEnd());
flowScheduler.add(welcome3RoutineBegin());
flowScheduler.add(welcome3RoutineEachFrame());
flowScheduler.add(welcome3RoutineEnd());
const practiceLoopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(practiceLoopLoopBegin(practiceLoopLoopScheduler));
flowScheduler.add(practiceLoopLoopScheduler);
flowScheduler.add(practiceLoopLoopEnd);



flowScheduler.add(trialBeginRoutineBegin());
flowScheduler.add(trialBeginRoutineEachFrame());
flowScheduler.add(trialBeginRoutineEnd());
const loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(loopLoopBegin(loopLoopScheduler));
flowScheduler.add(loopLoopScheduler);
flowScheduler.add(loopLoopEnd);


flowScheduler.add(trialBreakRoutineBegin());
flowScheduler.add(trialBreakRoutineEachFrame());
flowScheduler.add(trialBreakRoutineEnd());
const backPracticetrialLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(backPracticetrialLoopBegin(backPracticetrialLoopScheduler));
flowScheduler.add(backPracticetrialLoopScheduler);
flowScheduler.add(backPracticetrialLoopEnd);



flowScheduler.add(backBeginRoutineBegin());
flowScheduler.add(backBeginRoutineEachFrame());
flowScheduler.add(backBeginRoutineEnd());
const backLoopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(backLoopLoopBegin(backLoopLoopScheduler));
flowScheduler.add(backLoopLoopScheduler);
flowScheduler.add(backLoopLoopEnd);


flowScheduler.add(dataPipe.saveStep);  // added by build.py
flowScheduler.add(theEndRoutineBegin());
flowScheduler.add(theEndRoutineEachFrame());
flowScheduler.add(theEndRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'practiceConditions.xlsx', 'path': 'practiceConditions.xlsx'},
    {'name': 'trialConditions.xlsx', 'path': 'trialConditions.xlsx'},
    {'name': 'practiceBackconditions.xlsx', 'path': 'practiceBackconditions.xlsx'},
    {'name': 'backConditions.xlsx', 'path': 'backConditions.xlsx'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.2';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  expInfo['participant'] = participantCode;  // added by build.py
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var welcome1Clock;
var welcome1Text;
var welcome1Key;
var welcome2Clock;
var welcome2Text;
var welcome2Key;
var welcome3Clock;
var welcome3Text;
var welcome3Key;
var trialPracticeClock;
var practiceText;
var practiceKey;
var nCorr;
var nTrials;
var accuracy;
var feedbackClock;
var text;
var trialBeginClock;
var beginText;
var pauseKey;
var trialClock;
var trialText;
var trialKey;
var trialBreakClock;
var breakText;
var breakKey;
var backPracticeClock;
var backgroundPractice;
var backPracticetext;
var backPracticekey;
var feedback2Clock;
var text_2;
var backBeginClock;
var backBegintext;
var beginKey;
var backTrialClock;
var background;
var backText;
var backKey;
var theEndClock;
var endText;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "welcome1"
  welcome1Clock = new util.Clock();
  welcome1Text = new visual.TextBox({
    win: psychoJS.window,
    name: 'welcome1Text',
    text: '1 — Welcome participants,  \nI am an undergraduate student at the University of South Carolina. I am administering an experiment as requirement for my Psychology degree. I am interested in measuring reaction times related to a changing stimulus. At any point you may opt out of completing this study. Your participation is entirely voluntary but greatly appreciated. If you decide to participate in this experiment, you will be asked to identify a word while ignoring the color it is written in. Your results will be kept in a secure location through the University of South Carolina. These results may be used for academic presentations or projects; however, no identifiable information will be taken from you.  \nPress *space* to view second page you cannot return to this page.                            ',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.25, 1.25],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  welcome1Key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "welcome2"
  welcome2Clock = new util.Clock();
  welcome2Text = new visual.TextBox({
    win: psychoJS.window,
    name: 'welcome2Text',
    text: '2 — CONTINUE AFTER YOU READ THE FOLLOWING INFORMATION CAREFULLY —  \nAt this time, do not continue the experiment if you have been diagnosed with/experience the following conditions:  \n1.) color blindness (any type)  \nor 2.) are prone to seizures  \nThis experiment will measure how quickly you can determine a word while ignoring the color of the font. There is also a changing background that may effect some people.  \nPress *escape* at this time if you are voluntarily withdrawing from this research study or if health conditons prevent completion. I appreciate your time.  \nIf you wish to continue, press *space* to view third page. You may not return to this screen.  \n— CONTINUE AFTER YOU READ THE FOLLOWING INFORMATION CAREFULLY —                                ',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.3, 1.3],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  welcome2Key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "welcome3"
  welcome3Clock = new util.Clock();
  welcome3Text = new visual.TextBox({
    win: psychoJS.window,
    name: 'welcome3Text',
    text: '3 — The experiment you are doing today is relatively simple. In a few moments you are going to be shown a word. The word is going to be written in a certain color. You must respond with the color that matches the word itself.  \nYour color options are:  \n1 = Red  \n2 = Green  \n3 = Blue  \n4 = Black  \n5 = White  \nRemember the numbers associated with the colors, these will not be present during trial.  \nReminder: you are clicking the key that matches the word, nothing else. We will start with a practice trial.  \nPress *space* when you understand the directions and are ready to continue.                                       ',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.3, 1.3],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  welcome3Key = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "trialPractice"
  trialPracticeClock = new util.Clock();
  practiceText = new visual.TextBox({
    win: psychoJS.window,
    name: 'practiceText',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  practiceKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Run 'Begin Experiment' code from code
  nCorr = 0;
  nTrials = 0;
  accuracy = 0;
  
  // Initialize components for Routine "feedback"
  feedbackClock = new util.Clock();
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "trialBegin"
  trialBeginClock = new util.Clock();
  beginText = new visual.TextBox({
    win: psychoJS.window,
    name: 'beginText',
    text: 'You have completed the practice trial! \n\nPress *space* when you are ready to continue. ',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1, 1],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  pauseKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "trial"
  trialClock = new util.Clock();
  trialText = new visual.TextBox({
    win: psychoJS.window,
    name: 'trialText',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  trialKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "trialBreak"
  trialBreakClock = new util.Clock();
  breakText = new visual.TextBox({
    win: psychoJS.window,
    name: 'breakText',
    text: 'Take a moment to relax. This break will last until you press *space*.  \nAnother practice trial will begin after this introducing a new variable. The second experiment will follow shortly after.  \nIn a few moments you will be asked to determine the word while ignoring the changing background.  \nSame keys as earlier.  \n1 = Red  \n2 = Green  \n3 = Blue  \n4 = Black  \n5 = White  \nGood Luck!  \nPress *space* when you are ready to continue. ',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1.25, 1.25],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  breakKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "backPractice"
  backPracticeClock = new util.Clock();
  backgroundPractice = new visual.Rect ({
    win: psychoJS.window, name: 'backgroundPractice', units : 'norm', 
    width: [2, 2][0], height: [2, 2][1],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  backPracticetext = new visual.TextBox({
    win: psychoJS.window,
    name: 'backPracticetext',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  backPracticekey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Run 'Begin Experiment' code from code_3
  nCorr = 0;
  nTrials = 0;
  accuracy = 0;
  
  // Initialize components for Routine "feedback2"
  feedback2Clock = new util.Clock();
  text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_2',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "backBegin"
  backBeginClock = new util.Clock();
  backBegintext = new visual.TextBox({
    win: psychoJS.window,
    name: 'backBegintext',
    text: 'You have completed the second practice trial!\n\nPress *space* when you are ready to continue :)',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1, 1],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  beginKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "backTrial"
  backTrialClock = new util.Clock();
  background = new visual.Rect ({
    win: psychoJS.window, name: 'background', units : 'norm', 
    width: [2, 2][0], height: [2, 2][1],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  backText = new visual.TextBox({
    win: psychoJS.window,
    name: 'backText',
    text: '',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [0.5, 0.5],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: -1.0 
  });
  
  backKey = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "theEnd"
  theEndClock = new util.Clock();
  endText = new visual.TextBox({
    win: psychoJS.window,
    name: 'endText',
    text: 'That is all, you have finished the experiment :) \n\nYour data will be saved on this computer and will be used for analysis in a Cognitive Psychology Lab at UofSC. The data will be held indefinitely with no identifiable information attached to your results. \n\nThis experiment will end automatically and your data will be saved. \n\nThank you for completing my experiment, I appreciate you <3!\n\nGoodbye! ',
    placeholder: 'Type here...',
    font: 'Arial',
    pos: [0, 0], 
    draggable: false,
    letterHeight: 0.05,
    lineSpacing: 1.0,
    size: [1, 1],  units: undefined, 
    ori: 0.0,
    color: 'white', colorSpace: 'rgb',
    fillColor: undefined, borderColor: undefined,
    languageStyle: 'LTR',
    formattingSyntax: 'md',
    bold: false, italic: false,
    opacity: undefined,
    padding: 0.0,
    alignment: 'center',
    overflow: 'visible',
    editable: false,
    multiline: true,
    anchor: 'center',
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var welcome1MaxDurationReached;
var _welcome1Key_allKeys;
var welcome1MaxDuration;
var welcome1Components;
function welcome1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcome1Clock.reset();
    routineTimer.reset();
    welcome1MaxDurationReached = false;
    // update component parameters for each repeat
    welcome1Key.keys = undefined;
    welcome1Key.rt = undefined;
    _welcome1Key_allKeys = [];
    psychoJS.experiment.addData('welcome1.started', globalClock.getTime());
    welcome1MaxDuration = null
    // keep track of which components have finished
    welcome1Components = [];
    welcome1Components.push(welcome1Text);
    welcome1Components.push(welcome1Key);
    
    for (const thisComponent of welcome1Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcome1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome1' ---
    // get current time
    t = welcome1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcome1Text* updates
    if (t >= 0.5 && welcome1Text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome1Text.tStart = t;  // (not accounting for frame time here)
      welcome1Text.frameNStart = frameN;  // exact frame index
      
      welcome1Text.setAutoDraw(true);
    }
    
    
    // if welcome1Text is active this frame...
    if (welcome1Text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *welcome1Key* updates
    if (t >= 0.5 && welcome1Key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome1Key.tStart = t;  // (not accounting for frame time here)
      welcome1Key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { welcome1Key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { welcome1Key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { welcome1Key.clearEvents(); });
    }
    
    // if welcome1Key is active this frame...
    if (welcome1Key.status === PsychoJS.Status.STARTED) {
      let theseKeys = welcome1Key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _welcome1Key_allKeys = _welcome1Key_allKeys.concat(theseKeys);
      if (_welcome1Key_allKeys.length > 0) {
        welcome1Key.keys = _welcome1Key_allKeys[_welcome1Key_allKeys.length - 1].name;  // just the last key pressed
        welcome1Key.rt = _welcome1Key_allKeys[_welcome1Key_allKeys.length - 1].rt;
        welcome1Key.duration = _welcome1Key_allKeys[_welcome1Key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of welcome1Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcome1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome1' ---
    for (const thisComponent of welcome1Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('welcome1.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(welcome1Key.corr, level);
    }
    psychoJS.experiment.addData('welcome1Key.keys', welcome1Key.keys);
    if (typeof welcome1Key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('welcome1Key.rt', welcome1Key.rt);
        psychoJS.experiment.addData('welcome1Key.duration', welcome1Key.duration);
        routineTimer.reset();
        }
    
    welcome1Key.stop();
    // the Routine "welcome1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var welcome2MaxDurationReached;
var _welcome2Key_allKeys;
var welcome2MaxDuration;
var welcome2Components;
function welcome2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcome2Clock.reset();
    routineTimer.reset();
    welcome2MaxDurationReached = false;
    // update component parameters for each repeat
    welcome2Key.keys = undefined;
    welcome2Key.rt = undefined;
    _welcome2Key_allKeys = [];
    psychoJS.experiment.addData('welcome2.started', globalClock.getTime());
    welcome2MaxDuration = null
    // keep track of which components have finished
    welcome2Components = [];
    welcome2Components.push(welcome2Text);
    welcome2Components.push(welcome2Key);
    
    for (const thisComponent of welcome2Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcome2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome2' ---
    // get current time
    t = welcome2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcome2Text* updates
    if (t >= 0.5 && welcome2Text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome2Text.tStart = t;  // (not accounting for frame time here)
      welcome2Text.frameNStart = frameN;  // exact frame index
      
      welcome2Text.setAutoDraw(true);
    }
    
    
    // if welcome2Text is active this frame...
    if (welcome2Text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *welcome2Key* updates
    if (t >= 0.5 && welcome2Key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome2Key.tStart = t;  // (not accounting for frame time here)
      welcome2Key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { welcome2Key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { welcome2Key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { welcome2Key.clearEvents(); });
    }
    
    // if welcome2Key is active this frame...
    if (welcome2Key.status === PsychoJS.Status.STARTED) {
      let theseKeys = welcome2Key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _welcome2Key_allKeys = _welcome2Key_allKeys.concat(theseKeys);
      if (_welcome2Key_allKeys.length > 0) {
        welcome2Key.keys = _welcome2Key_allKeys[_welcome2Key_allKeys.length - 1].name;  // just the last key pressed
        welcome2Key.rt = _welcome2Key_allKeys[_welcome2Key_allKeys.length - 1].rt;
        welcome2Key.duration = _welcome2Key_allKeys[_welcome2Key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of welcome2Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcome2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome2' ---
    for (const thisComponent of welcome2Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('welcome2.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(welcome2Key.corr, level);
    }
    psychoJS.experiment.addData('welcome2Key.keys', welcome2Key.keys);
    if (typeof welcome2Key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('welcome2Key.rt', welcome2Key.rt);
        psychoJS.experiment.addData('welcome2Key.duration', welcome2Key.duration);
        routineTimer.reset();
        }
    
    welcome2Key.stop();
    // the Routine "welcome2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var welcome3MaxDurationReached;
var _welcome3Key_allKeys;
var welcome3MaxDuration;
var welcome3Components;
function welcome3RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcome3' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcome3Clock.reset();
    routineTimer.reset();
    welcome3MaxDurationReached = false;
    // update component parameters for each repeat
    welcome3Key.keys = undefined;
    welcome3Key.rt = undefined;
    _welcome3Key_allKeys = [];
    psychoJS.experiment.addData('welcome3.started', globalClock.getTime());
    welcome3MaxDuration = null
    // keep track of which components have finished
    welcome3Components = [];
    welcome3Components.push(welcome3Text);
    welcome3Components.push(welcome3Key);
    
    for (const thisComponent of welcome3Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcome3RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcome3' ---
    // get current time
    t = welcome3Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *welcome3Text* updates
    if (t >= 0.5 && welcome3Text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome3Text.tStart = t;  // (not accounting for frame time here)
      welcome3Text.frameNStart = frameN;  // exact frame index
      
      welcome3Text.setAutoDraw(true);
    }
    
    
    // if welcome3Text is active this frame...
    if (welcome3Text.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *welcome3Key* updates
    if (t >= 0.5 && welcome3Key.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      welcome3Key.tStart = t;  // (not accounting for frame time here)
      welcome3Key.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { welcome3Key.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { welcome3Key.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { welcome3Key.clearEvents(); });
    }
    
    // if welcome3Key is active this frame...
    if (welcome3Key.status === PsychoJS.Status.STARTED) {
      let theseKeys = welcome3Key.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _welcome3Key_allKeys = _welcome3Key_allKeys.concat(theseKeys);
      if (_welcome3Key_allKeys.length > 0) {
        welcome3Key.keys = _welcome3Key_allKeys[_welcome3Key_allKeys.length - 1].name;  // just the last key pressed
        welcome3Key.rt = _welcome3Key_allKeys[_welcome3Key_allKeys.length - 1].rt;
        welcome3Key.duration = _welcome3Key_allKeys[_welcome3Key_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of welcome3Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function welcome3RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcome3' ---
    for (const thisComponent of welcome3Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('welcome3.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(welcome3Key.corr, level);
    }
    psychoJS.experiment.addData('welcome3Key.keys', welcome3Key.keys);
    if (typeof welcome3Key.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('welcome3Key.rt', welcome3Key.rt);
        psychoJS.experiment.addData('welcome3Key.duration', welcome3Key.duration);
        routineTimer.reset();
        }
    
    welcome3Key.stop();
    // the Routine "welcome3" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var practiceLoop;
function practiceLoopLoopBegin(practiceLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    practiceLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'practiceConditions.xlsx',
      seed: undefined, name: 'practiceLoop'
    });
    psychoJS.experiment.addLoop(practiceLoop); // add the loop to the experiment
    currentLoop = practiceLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisPracticeLoop of practiceLoop) {
      snapshot = practiceLoop.getSnapshot();
      practiceLoopLoopScheduler.add(importConditions(snapshot));
      practiceLoopLoopScheduler.add(trialPracticeRoutineBegin(snapshot));
      practiceLoopLoopScheduler.add(trialPracticeRoutineEachFrame());
      practiceLoopLoopScheduler.add(trialPracticeRoutineEnd(snapshot));
      practiceLoopLoopScheduler.add(feedbackRoutineBegin(snapshot));
      practiceLoopLoopScheduler.add(feedbackRoutineEachFrame());
      practiceLoopLoopScheduler.add(feedbackRoutineEnd(snapshot));
      practiceLoopLoopScheduler.add(practiceLoopLoopEndIteration(practiceLoopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function practiceLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(practiceLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function practiceLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var loop;
function loopLoopBegin(loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 2, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'trialConditions.xlsx',
      seed: undefined, name: 'loop'
    });
    psychoJS.experiment.addLoop(loop); // add the loop to the experiment
    currentLoop = loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisLoop of loop) {
      snapshot = loop.getSnapshot();
      loopLoopScheduler.add(importConditions(snapshot));
      loopLoopScheduler.add(trialRoutineBegin(snapshot));
      loopLoopScheduler.add(trialRoutineEachFrame());
      loopLoopScheduler.add(trialRoutineEnd(snapshot));
      loopLoopScheduler.add(loopLoopEndIteration(loopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var backPracticetrial;
function backPracticetrialLoopBegin(backPracticetrialLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    backPracticetrial = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'practiceBackconditions.xlsx',
      seed: undefined, name: 'backPracticetrial'
    });
    psychoJS.experiment.addLoop(backPracticetrial); // add the loop to the experiment
    currentLoop = backPracticetrial;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisBackPracticetrial of backPracticetrial) {
      snapshot = backPracticetrial.getSnapshot();
      backPracticetrialLoopScheduler.add(importConditions(snapshot));
      backPracticetrialLoopScheduler.add(backPracticeRoutineBegin(snapshot));
      backPracticetrialLoopScheduler.add(backPracticeRoutineEachFrame());
      backPracticetrialLoopScheduler.add(backPracticeRoutineEnd(snapshot));
      backPracticetrialLoopScheduler.add(feedback2RoutineBegin(snapshot));
      backPracticetrialLoopScheduler.add(feedback2RoutineEachFrame());
      backPracticetrialLoopScheduler.add(feedback2RoutineEnd(snapshot));
      backPracticetrialLoopScheduler.add(backPracticetrialLoopEndIteration(backPracticetrialLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function backPracticetrialLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(backPracticetrial);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function backPracticetrialLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var backLoop;
function backLoopLoopBegin(backLoopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    backLoop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 2, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'backConditions.xlsx',
      seed: undefined, name: 'backLoop'
    });
    psychoJS.experiment.addLoop(backLoop); // add the loop to the experiment
    currentLoop = backLoop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisBackLoop of backLoop) {
      snapshot = backLoop.getSnapshot();
      backLoopLoopScheduler.add(importConditions(snapshot));
      backLoopLoopScheduler.add(backTrialRoutineBegin(snapshot));
      backLoopLoopScheduler.add(backTrialRoutineEachFrame());
      backLoopLoopScheduler.add(backTrialRoutineEnd(snapshot));
      backLoopLoopScheduler.add(backLoopLoopEndIteration(backLoopLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function backLoopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(backLoop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function backLoopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trialPracticeMaxDurationReached;
var _practiceKey_allKeys;
var trialPracticeMaxDuration;
var trialPracticeComponents;
function trialPracticeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trialPractice' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    trialPracticeClock.reset();
    routineTimer.reset();
    trialPracticeMaxDurationReached = false;
    // update component parameters for each repeat
    practiceText.setColor(new util.Color(letterColor));
    practiceText.setText(word);
    practiceKey.keys = undefined;
    practiceKey.rt = undefined;
    _practiceKey_allKeys = [];
    psychoJS.experiment.addData('trialPractice.started', globalClock.getTime());
    trialPracticeMaxDuration = null
    // keep track of which components have finished
    trialPracticeComponents = [];
    trialPracticeComponents.push(practiceText);
    trialPracticeComponents.push(practiceKey);
    
    for (const thisComponent of trialPracticeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function trialPracticeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trialPractice' ---
    // get current time
    t = trialPracticeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *practiceText* updates
    if (t >= 0.5 && practiceText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      practiceText.tStart = t;  // (not accounting for frame time here)
      practiceText.frameNStart = frameN;  // exact frame index
      
      practiceText.setAutoDraw(true);
    }
    
    
    // if practiceText is active this frame...
    if (practiceText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *practiceKey* updates
    if (t >= 0.5 && practiceKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      practiceKey.tStart = t;  // (not accounting for frame time here)
      practiceKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { practiceKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { practiceKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { practiceKey.clearEvents(); });
    }
    
    // if practiceKey is active this frame...
    if (practiceKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = practiceKey.getKeys({
        keyList: typeof ['1','2','3','4','5'] === 'string' ? [['1','2','3','4','5']] : ['1','2','3','4','5'], 
        waitRelease: false
      });
      _practiceKey_allKeys = _practiceKey_allKeys.concat(theseKeys);
      if (_practiceKey_allKeys.length > 0) {
        practiceKey.keys = _practiceKey_allKeys[_practiceKey_allKeys.length - 1].name;  // just the last key pressed
        practiceKey.rt = _practiceKey_allKeys[_practiceKey_allKeys.length - 1].rt;
        practiceKey.duration = _practiceKey_allKeys[_practiceKey_allKeys.length - 1].duration;
        // was this correct?
        if (practiceKey.keys == corrAns) {
            practiceKey.corr = 1;
        } else {
            practiceKey.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of trialPracticeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


var msg;
function trialPracticeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trialPractice' ---
    for (const thisComponent of trialPracticeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('trialPractice.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (practiceKey.keys === undefined) {
      if (['None','none',undefined].includes(corrAns)) {
         practiceKey.corr = 1;  // correct non-response
      } else {
         practiceKey.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(practiceKey.corr, level);
    }
    psychoJS.experiment.addData('practiceKey.keys', practiceKey.keys);
    psychoJS.experiment.addData('practiceKey.corr', practiceKey.corr);
    if (typeof practiceKey.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('practiceKey.rt', practiceKey.rt);
        psychoJS.experiment.addData('practiceKey.duration', practiceKey.duration);
        routineTimer.reset();
        }
    
    practiceKey.stop();
    // Run 'End Routine' code from code
    nTrials += 1;
    nCorr += practiceKey.corr;
    accuracy = util.round(((nCorr / nTrials) * 100));
    
    // Run 'End Routine' code from code_2
    msg = (practiceKey.corr ? "Correct!" : "Incorrect");
    
    // the Routine "trialPractice" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var feedbackMaxDurationReached;
var feedbackMaxDuration;
var feedbackComponents;
function feedbackRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'feedback' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    feedbackClock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    feedbackMaxDurationReached = false;
    // update component parameters for each repeat
    text.setText(msg);
    psychoJS.experiment.addData('feedback.started', globalClock.getTime());
    feedbackMaxDuration = null
    // keep track of which components have finished
    feedbackComponents = [];
    feedbackComponents.push(text);
    
    for (const thisComponent of feedbackComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function feedbackRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'feedback' ---
    // get current time
    t = feedbackClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text* updates
    if (t >= 0.0 && text.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text.tStart = t;  // (not accounting for frame time here)
      text.frameNStart = frameN;  // exact frame index
      
      text.setAutoDraw(true);
    }
    
    
    // if text is active this frame...
    if (text.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (text.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      text.tStop = t;  // not accounting for scr refresh
      text.frameNStop = frameN;  // exact frame index
      // update status
      text.status = PsychoJS.Status.FINISHED;
      text.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of feedbackComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function feedbackRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'feedback' ---
    for (const thisComponent of feedbackComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('feedback.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (feedbackMaxDurationReached) {
        feedbackClock.add(feedbackMaxDuration);
    } else {
        feedbackClock.add(1.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trialBeginMaxDurationReached;
var _pauseKey_allKeys;
var trialBeginMaxDuration;
var trialBeginComponents;
function trialBeginRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trialBegin' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    trialBeginClock.reset();
    routineTimer.reset();
    trialBeginMaxDurationReached = false;
    // update component parameters for each repeat
    pauseKey.keys = undefined;
    pauseKey.rt = undefined;
    _pauseKey_allKeys = [];
    psychoJS.experiment.addData('trialBegin.started', globalClock.getTime());
    trialBeginMaxDuration = null
    // keep track of which components have finished
    trialBeginComponents = [];
    trialBeginComponents.push(beginText);
    trialBeginComponents.push(pauseKey);
    
    for (const thisComponent of trialBeginComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function trialBeginRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trialBegin' ---
    // get current time
    t = trialBeginClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *beginText* updates
    if (t >= 0.5 && beginText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      beginText.tStart = t;  // (not accounting for frame time here)
      beginText.frameNStart = frameN;  // exact frame index
      
      beginText.setAutoDraw(true);
    }
    
    
    // if beginText is active this frame...
    if (beginText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *pauseKey* updates
    if (t >= 0.5 && pauseKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      pauseKey.tStart = t;  // (not accounting for frame time here)
      pauseKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { pauseKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { pauseKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { pauseKey.clearEvents(); });
    }
    
    // if pauseKey is active this frame...
    if (pauseKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = pauseKey.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _pauseKey_allKeys = _pauseKey_allKeys.concat(theseKeys);
      if (_pauseKey_allKeys.length > 0) {
        pauseKey.keys = _pauseKey_allKeys[_pauseKey_allKeys.length - 1].name;  // just the last key pressed
        pauseKey.rt = _pauseKey_allKeys[_pauseKey_allKeys.length - 1].rt;
        pauseKey.duration = _pauseKey_allKeys[_pauseKey_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of trialBeginComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function trialBeginRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trialBegin' ---
    for (const thisComponent of trialBeginComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('trialBegin.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(pauseKey.corr, level);
    }
    psychoJS.experiment.addData('pauseKey.keys', pauseKey.keys);
    if (typeof pauseKey.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('pauseKey.rt', pauseKey.rt);
        psychoJS.experiment.addData('pauseKey.duration', pauseKey.duration);
        routineTimer.reset();
        }
    
    pauseKey.stop();
    // the Routine "trialBegin" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trialMaxDurationReached;
var _trialKey_allKeys;
var trialMaxDuration;
var trialComponents;
function trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    trialClock.reset();
    routineTimer.reset();
    trialMaxDurationReached = false;
    // update component parameters for each repeat
    trialText.setColor(new util.Color(letterColor));
    trialText.setText(word);
    trialKey.keys = undefined;
    trialKey.rt = undefined;
    _trialKey_allKeys = [];
    psychoJS.experiment.addData('trial.started', globalClock.getTime());
    trialMaxDuration = null
    // keep track of which components have finished
    trialComponents = [];
    trialComponents.push(trialText);
    trialComponents.push(trialKey);
    
    for (const thisComponent of trialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trial' ---
    // get current time
    t = trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *trialText* updates
    if (t >= 0.5 && trialText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      trialText.tStart = t;  // (not accounting for frame time here)
      trialText.frameNStart = frameN;  // exact frame index
      
      trialText.setAutoDraw(true);
    }
    
    
    // if trialText is active this frame...
    if (trialText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *trialKey* updates
    if (t >= 0.5 && trialKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      trialKey.tStart = t;  // (not accounting for frame time here)
      trialKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { trialKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { trialKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { trialKey.clearEvents(); });
    }
    
    // if trialKey is active this frame...
    if (trialKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = trialKey.getKeys({
        keyList: typeof ['1','2','3','4','5'] === 'string' ? [['1','2','3','4','5']] : ['1','2','3','4','5'], 
        waitRelease: false
      });
      _trialKey_allKeys = _trialKey_allKeys.concat(theseKeys);
      if (_trialKey_allKeys.length > 0) {
        trialKey.keys = _trialKey_allKeys[_trialKey_allKeys.length - 1].name;  // just the last key pressed
        trialKey.rt = _trialKey_allKeys[_trialKey_allKeys.length - 1].rt;
        trialKey.duration = _trialKey_allKeys[_trialKey_allKeys.length - 1].duration;
        // was this correct?
        if (trialKey.keys == corrAns) {
            trialKey.corr = 1;
        } else {
            trialKey.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of trialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trial' ---
    for (const thisComponent of trialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('trial.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (trialKey.keys === undefined) {
      if (['None','none',undefined].includes(corrAns)) {
         trialKey.corr = 1;  // correct non-response
      } else {
         trialKey.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(trialKey.corr, level);
    }
    psychoJS.experiment.addData('trialKey.keys', trialKey.keys);
    psychoJS.experiment.addData('trialKey.corr', trialKey.corr);
    if (typeof trialKey.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('trialKey.rt', trialKey.rt);
        psychoJS.experiment.addData('trialKey.duration', trialKey.duration);
        routineTimer.reset();
        }
    
    trialKey.stop();
    // the Routine "trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trialBreakMaxDurationReached;
var _breakKey_allKeys;
var trialBreakMaxDuration;
var trialBreakComponents;
function trialBreakRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'trialBreak' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    trialBreakClock.reset();
    routineTimer.reset();
    trialBreakMaxDurationReached = false;
    // update component parameters for each repeat
    breakKey.keys = undefined;
    breakKey.rt = undefined;
    _breakKey_allKeys = [];
    psychoJS.experiment.addData('trialBreak.started', globalClock.getTime());
    trialBreakMaxDuration = null
    // keep track of which components have finished
    trialBreakComponents = [];
    trialBreakComponents.push(breakText);
    trialBreakComponents.push(breakKey);
    
    for (const thisComponent of trialBreakComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function trialBreakRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'trialBreak' ---
    // get current time
    t = trialBreakClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *breakText* updates
    if (t >= 0.5 && breakText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      breakText.tStart = t;  // (not accounting for frame time here)
      breakText.frameNStart = frameN;  // exact frame index
      
      breakText.setAutoDraw(true);
    }
    
    
    // if breakText is active this frame...
    if (breakText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *breakKey* updates
    if (t >= 0.5 && breakKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      breakKey.tStart = t;  // (not accounting for frame time here)
      breakKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { breakKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { breakKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { breakKey.clearEvents(); });
    }
    
    // if breakKey is active this frame...
    if (breakKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = breakKey.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _breakKey_allKeys = _breakKey_allKeys.concat(theseKeys);
      if (_breakKey_allKeys.length > 0) {
        breakKey.keys = _breakKey_allKeys[_breakKey_allKeys.length - 1].name;  // just the last key pressed
        breakKey.rt = _breakKey_allKeys[_breakKey_allKeys.length - 1].rt;
        breakKey.duration = _breakKey_allKeys[_breakKey_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of trialBreakComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function trialBreakRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'trialBreak' ---
    for (const thisComponent of trialBreakComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('trialBreak.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(breakKey.corr, level);
    }
    psychoJS.experiment.addData('breakKey.keys', breakKey.keys);
    if (typeof breakKey.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('breakKey.rt', breakKey.rt);
        psychoJS.experiment.addData('breakKey.duration', breakKey.duration);
        routineTimer.reset();
        }
    
    breakKey.stop();
    // the Routine "trialBreak" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var backPracticeMaxDurationReached;
var _backPracticekey_allKeys;
var backPracticeMaxDuration;
var backPracticeComponents;
function backPracticeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'backPractice' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    backPracticeClock.reset();
    routineTimer.reset();
    backPracticeMaxDurationReached = false;
    // update component parameters for each repeat
    backgroundPractice.setFillColor(new util.Color(backColor));
    backgroundPractice.setLineColor(new util.Color(backColor));
    backPracticetext.setColor(new util.Color(letterColor));
    backPracticetext.setText(word);
    backPracticekey.keys = undefined;
    backPracticekey.rt = undefined;
    _backPracticekey_allKeys = [];
    psychoJS.experiment.addData('backPractice.started', globalClock.getTime());
    backPracticeMaxDuration = null
    // keep track of which components have finished
    backPracticeComponents = [];
    backPracticeComponents.push(backgroundPractice);
    backPracticeComponents.push(backPracticetext);
    backPracticeComponents.push(backPracticekey);
    
    for (const thisComponent of backPracticeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function backPracticeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'backPractice' ---
    // get current time
    t = backPracticeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *backgroundPractice* updates
    if (t >= 0.0 && backgroundPractice.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      backgroundPractice.tStart = t;  // (not accounting for frame time here)
      backgroundPractice.frameNStart = frameN;  // exact frame index
      
      backgroundPractice.setAutoDraw(true);
    }
    
    
    // if backgroundPractice is active this frame...
    if (backgroundPractice.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *backPracticetext* updates
    if (t >= 0.5 && backPracticetext.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      backPracticetext.tStart = t;  // (not accounting for frame time here)
      backPracticetext.frameNStart = frameN;  // exact frame index
      
      backPracticetext.setAutoDraw(true);
    }
    
    
    // if backPracticetext is active this frame...
    if (backPracticetext.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *backPracticekey* updates
    if (t >= 0.5 && backPracticekey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      backPracticekey.tStart = t;  // (not accounting for frame time here)
      backPracticekey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { backPracticekey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { backPracticekey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { backPracticekey.clearEvents(); });
    }
    
    // if backPracticekey is active this frame...
    if (backPracticekey.status === PsychoJS.Status.STARTED) {
      let theseKeys = backPracticekey.getKeys({
        keyList: typeof ['1','2','3','4','5'] === 'string' ? [['1','2','3','4','5']] : ['1','2','3','4','5'], 
        waitRelease: false
      });
      _backPracticekey_allKeys = _backPracticekey_allKeys.concat(theseKeys);
      if (_backPracticekey_allKeys.length > 0) {
        backPracticekey.keys = _backPracticekey_allKeys[_backPracticekey_allKeys.length - 1].name;  // just the last key pressed
        backPracticekey.rt = _backPracticekey_allKeys[_backPracticekey_allKeys.length - 1].rt;
        backPracticekey.duration = _backPracticekey_allKeys[_backPracticekey_allKeys.length - 1].duration;
        // was this correct?
        if (backPracticekey.keys == corrAns) {
            backPracticekey.corr = 1;
        } else {
            backPracticekey.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of backPracticeComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function backPracticeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'backPractice' ---
    for (const thisComponent of backPracticeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('backPractice.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (backPracticekey.keys === undefined) {
      if (['None','none',undefined].includes(corrAns)) {
         backPracticekey.corr = 1;  // correct non-response
      } else {
         backPracticekey.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(backPracticekey.corr, level);
    }
    psychoJS.experiment.addData('backPracticekey.keys', backPracticekey.keys);
    psychoJS.experiment.addData('backPracticekey.corr', backPracticekey.corr);
    if (typeof backPracticekey.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('backPracticekey.rt', backPracticekey.rt);
        psychoJS.experiment.addData('backPracticekey.duration', backPracticekey.duration);
        routineTimer.reset();
        }
    
    backPracticekey.stop();
    // Run 'End Routine' code from code_3
    nTrials += 1;
    nCorr += backPracticekey.corr;
    accuracy = util.round(((nCorr / nTrials) * 100));
    
    // Run 'End Routine' code from code_4
    msg = (backPracticekey.corr ? "Correct!" : "Incorrect");
    
    // the Routine "backPractice" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var feedback2MaxDurationReached;
var feedback2MaxDuration;
var feedback2Components;
function feedback2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'feedback2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    feedback2Clock.reset(routineTimer.getTime());
    routineTimer.add(1.000000);
    feedback2MaxDurationReached = false;
    // update component parameters for each repeat
    text_2.setText(msg);
    psychoJS.experiment.addData('feedback2.started', globalClock.getTime());
    feedback2MaxDuration = null
    // keep track of which components have finished
    feedback2Components = [];
    feedback2Components.push(text_2);
    
    for (const thisComponent of feedback2Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function feedback2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'feedback2' ---
    // get current time
    t = feedback2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_2* updates
    if (t >= 0.0 && text_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_2.tStart = t;  // (not accounting for frame time here)
      text_2.frameNStart = frameN;  // exact frame index
      
      text_2.setAutoDraw(true);
    }
    
    
    // if text_2 is active this frame...
    if (text_2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (text_2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      text_2.tStop = t;  // not accounting for scr refresh
      text_2.frameNStop = frameN;  // exact frame index
      // update status
      text_2.status = PsychoJS.Status.FINISHED;
      text_2.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of feedback2Components)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function feedback2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'feedback2' ---
    for (const thisComponent of feedback2Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('feedback2.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (feedback2MaxDurationReached) {
        feedback2Clock.add(feedback2MaxDuration);
    } else {
        feedback2Clock.add(1.000000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var backBeginMaxDurationReached;
var _beginKey_allKeys;
var backBeginMaxDuration;
var backBeginComponents;
function backBeginRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'backBegin' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    backBeginClock.reset();
    routineTimer.reset();
    backBeginMaxDurationReached = false;
    // update component parameters for each repeat
    beginKey.keys = undefined;
    beginKey.rt = undefined;
    _beginKey_allKeys = [];
    psychoJS.experiment.addData('backBegin.started', globalClock.getTime());
    backBeginMaxDuration = null
    // keep track of which components have finished
    backBeginComponents = [];
    backBeginComponents.push(backBegintext);
    backBeginComponents.push(beginKey);
    
    for (const thisComponent of backBeginComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function backBeginRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'backBegin' ---
    // get current time
    t = backBeginClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *backBegintext* updates
    if (t >= 0.5 && backBegintext.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      backBegintext.tStart = t;  // (not accounting for frame time here)
      backBegintext.frameNStart = frameN;  // exact frame index
      
      backBegintext.setAutoDraw(true);
    }
    
    
    // if backBegintext is active this frame...
    if (backBegintext.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *beginKey* updates
    if (t >= 0.5 && beginKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      beginKey.tStart = t;  // (not accounting for frame time here)
      beginKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { beginKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { beginKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { beginKey.clearEvents(); });
    }
    
    // if beginKey is active this frame...
    if (beginKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = beginKey.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _beginKey_allKeys = _beginKey_allKeys.concat(theseKeys);
      if (_beginKey_allKeys.length > 0) {
        beginKey.keys = _beginKey_allKeys[_beginKey_allKeys.length - 1].name;  // just the last key pressed
        beginKey.rt = _beginKey_allKeys[_beginKey_allKeys.length - 1].rt;
        beginKey.duration = _beginKey_allKeys[_beginKey_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of backBeginComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function backBeginRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'backBegin' ---
    for (const thisComponent of backBeginComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('backBegin.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(beginKey.corr, level);
    }
    psychoJS.experiment.addData('beginKey.keys', beginKey.keys);
    if (typeof beginKey.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('beginKey.rt', beginKey.rt);
        psychoJS.experiment.addData('beginKey.duration', beginKey.duration);
        routineTimer.reset();
        }
    
    beginKey.stop();
    // the Routine "backBegin" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var backTrialMaxDurationReached;
var _backKey_allKeys;
var backTrialMaxDuration;
var backTrialComponents;
function backTrialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'backTrial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    backTrialClock.reset();
    routineTimer.reset();
    backTrialMaxDurationReached = false;
    // update component parameters for each repeat
    background.setFillColor(new util.Color(backColor));
    background.setLineColor(new util.Color(backColor));
    backText.setColor(new util.Color(letterColor));
    backText.setText(word);
    backKey.keys = undefined;
    backKey.rt = undefined;
    _backKey_allKeys = [];
    psychoJS.experiment.addData('backTrial.started', globalClock.getTime());
    backTrialMaxDuration = null
    // keep track of which components have finished
    backTrialComponents = [];
    backTrialComponents.push(background);
    backTrialComponents.push(backText);
    backTrialComponents.push(backKey);
    
    for (const thisComponent of backTrialComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function backTrialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'backTrial' ---
    // get current time
    t = backTrialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *background* updates
    if (t >= 0 && background.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      background.tStart = t;  // (not accounting for frame time here)
      background.frameNStart = frameN;  // exact frame index
      
      background.setAutoDraw(true);
    }
    
    
    // if background is active this frame...
    if (background.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *backText* updates
    if (t >= 0.5 && backText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      backText.tStart = t;  // (not accounting for frame time here)
      backText.frameNStart = frameN;  // exact frame index
      
      backText.setAutoDraw(true);
    }
    
    
    // if backText is active this frame...
    if (backText.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *backKey* updates
    if (t >= 0.5 && backKey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      backKey.tStart = t;  // (not accounting for frame time here)
      backKey.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { backKey.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { backKey.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { backKey.clearEvents(); });
    }
    
    // if backKey is active this frame...
    if (backKey.status === PsychoJS.Status.STARTED) {
      let theseKeys = backKey.getKeys({
        keyList: typeof ['1','2','3','4','5'] === 'string' ? [['1','2','3','4','5']] : ['1','2','3','4','5'], 
        waitRelease: false
      });
      _backKey_allKeys = _backKey_allKeys.concat(theseKeys);
      if (_backKey_allKeys.length > 0) {
        backKey.keys = _backKey_allKeys[_backKey_allKeys.length - 1].name;  // just the last key pressed
        backKey.rt = _backKey_allKeys[_backKey_allKeys.length - 1].rt;
        backKey.duration = _backKey_allKeys[_backKey_allKeys.length - 1].duration;
        // was this correct?
        if (backKey.keys == corrAns) {
            backKey.corr = 1;
        } else {
            backKey.corr = 0;
        }
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of backTrialComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function backTrialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'backTrial' ---
    for (const thisComponent of backTrialComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('backTrial.stopped', globalClock.getTime());
    // was no response the correct answer?!
    if (backKey.keys === undefined) {
      if (['None','none',undefined].includes(corrAns)) {
         backKey.corr = 1;  // correct non-response
      } else {
         backKey.corr = 0;  // failed to respond (incorrectly)
      }
    }
    // store data for current loop
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(backKey.corr, level);
    }
    psychoJS.experiment.addData('backKey.keys', backKey.keys);
    psychoJS.experiment.addData('backKey.corr', backKey.corr);
    if (typeof backKey.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('backKey.rt', backKey.rt);
        psychoJS.experiment.addData('backKey.duration', backKey.duration);
        routineTimer.reset();
        }
    
    backKey.stop();
    // the Routine "backTrial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var theEndMaxDurationReached;
var theEndMaxDuration;
var theEndComponents;
function theEndRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'theEnd' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    theEndClock.reset(routineTimer.getTime());
    routineTimer.add(25.500000);
    theEndMaxDurationReached = false;
    // update component parameters for each repeat
    psychoJS.experiment.addData('theEnd.started', globalClock.getTime());
    theEndMaxDuration = null
    // keep track of which components have finished
    theEndComponents = [];
    theEndComponents.push(endText);
    
    for (const thisComponent of theEndComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function theEndRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'theEnd' ---
    // get current time
    t = theEndClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *endText* updates
    if (t >= 0.5 && endText.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      endText.tStart = t;  // (not accounting for frame time here)
      endText.frameNStart = frameN;  // exact frame index
      
      endText.setAutoDraw(true);
    }
    
    
    // if endText is active this frame...
    if (endText.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.5 + 25.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (endText.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      endText.tStop = t;  // not accounting for scr refresh
      endText.frameNStop = frameN;  // exact frame index
      // update status
      endText.status = PsychoJS.Status.FINISHED;
      endText.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    for (const thisComponent of theEndComponents)
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
        break;
      }
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function theEndRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'theEnd' ---
    for (const thisComponent of theEndComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('theEnd.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (theEndMaxDurationReached) {
        theEndClock.add(theEndMaxDuration);
    } else {
        theEndClock.add(25.500000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  await dataPipe.saveOnQuit(isCompleted);  // added by build.py
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
