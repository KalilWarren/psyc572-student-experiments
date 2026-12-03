/************** 
 * Final *
 **************/

import { core, data, sound, util, visual, hardware } from '../lib/psychojs-2026.2.2.js';
import { createDataPipe, lockParticipantCode } from '../shared/datapipe.js?v=30087dd572';
const { PsychoJS } = core;
const { TrialHandler, MultiStairHandler } = data;
const { Scheduler } = util;
//some handy aliases as in the psychopy scripts;
const { abs, sin, cos, PI: pi, sqrt } = Math;
const { round } = util;


// store info about the experiment session:
let expName = 'final';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
    'session': '001',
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
  experimentID: "7GKVOmCpPnV7",
  expName: expName,
  expInfo: expInfo,
  saveIncomplete: false,
  next: Scheduler.Event.NEXT,
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: "Reading and rating study"
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(welcomeScreenRoutineBegin());
flowScheduler.add(welcomeScreenRoutineEachFrame());
flowScheduler.add(welcomeScreenRoutineEnd());
flowScheduler.add(inviteRoutineBegin());
flowScheduler.add(inviteRoutineEachFrame());
flowScheduler.add(inviteRoutineEnd());
flowScheduler.add(task1RoutineBegin());
flowScheduler.add(task1RoutineEachFrame());
flowScheduler.add(task1RoutineEnd());
flowScheduler.add(task1PracticeRoutineBegin());
flowScheduler.add(task1PracticeRoutineEachFrame());
flowScheduler.add(task1PracticeRoutineEnd());
flowScheduler.add(q1RoutineBegin());
flowScheduler.add(q1RoutineEachFrame());
flowScheduler.add(q1RoutineEnd());
flowScheduler.add(q2RoutineBegin());
flowScheduler.add(q2RoutineEachFrame());
flowScheduler.add(q2RoutineEnd());
flowScheduler.add(q3RoutineBegin());
flowScheduler.add(q3RoutineEachFrame());
flowScheduler.add(q3RoutineEnd());
flowScheduler.add(task1StartRoutineBegin());
flowScheduler.add(task1StartRoutineEachFrame());
flowScheduler.add(task1StartRoutineEnd());
const trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trialsLoopBegin(trialsLoopScheduler));
flowScheduler.add(trialsLoopScheduler);
flowScheduler.add(trialsLoopEnd);





flowScheduler.add(task2RoutineBegin());
flowScheduler.add(task2RoutineEachFrame());
flowScheduler.add(task2RoutineEnd());
const trials_2LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_2LoopBegin(trials_2LoopScheduler));
flowScheduler.add(trials_2LoopScheduler);
flowScheduler.add(trials_2LoopEnd);


flowScheduler.add(dataPipe.saveStep);  // added by build.py
flowScheduler.add(debriefRoutineBegin());
flowScheduler.add(debriefRoutineEachFrame());
flowScheduler.add(debriefRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'conditionsScenarios.csv', 'path': 'conditionsScenarios.csv'},
    {'name': 'conditionsWords.csv', 'path': 'conditionsWords.csv'},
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


var welcomeScreenClock;
var text;
var keyResp;
var inviteClock;
var text_14;
var key_resp_2;
var task1Clock;
var text_4;
var keyresp;
var task1PracticeClock;
var text_3;
var keyresp_3;
var q1Clock;
var slider_5;
var text_11;
var q2Clock;
var slider_6;
var text_12;
var q3Clock;
var slider_7;
var text_13;
var task1StartClock;
var text_2;
var Keyresp;
var scenariosClock;
var text_6;
var Keyresp_2;
var Question1Clock;
var text_8;
var slider_3;
var Question2Clock;
var text_9;
var slider_4;
var Question3Clock;
var text_10;
var slider;
var task2Clock;
var text_5;
var keyresp_2;
var wordsClock;
var text_7;
var key_resp;
var debriefClock;
var text_15;
var key_resp_debrief;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "welcomeScreen"
  welcomeScreenClock = new util.Clock();
  text = new visual.TextStim({
    win: psychoJS.window,
    name: 'text',
    text: 'Hello! Welcome to my experiment!\n\nFor this experiment you will be completing two tasks. There will be a brief break in between the two tasks, a practice task, and any additional instructions needed.\n \n\nClick space to continue. ',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  keyResp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "invite"
  inviteClock = new util.Clock();
  text_14 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_14',
    text: 'Dear Participant,\n \nMy name is Jaslynn Norman. I am an undergraduate student at the University of South Carolina. I am conducting a research study as part of the requirements of my degree in Psychology, and I would like to invite you to participate. \n \nI am studying how language can make a difference when being used to describe topics. If you decide to participate, you will be asked to answer questions on a rating scale.\n \nYou will be asked questions about scenarios. You may feel uncomfortable answering some of the questions.  You do not have to answer any questions that you do not wish to answer. The study will last about 25 minutes. \n \nAlthough we have described the general nature of the tasks that you will be asked to perform during this study, the full intent and purpose of the study cannot be explained because doing so would bias the study results. \n \nParticipation is anonymous, which means no one will be able to link your responses back to you. So, please do not place your name or other identifying information on any of the study materials. The results of the study may be published or presented at professional meetings, but your identity will not be revealed. \n \nI am happy to answer any questions you have about the study.  You may contact me at normanjd@email.sc.edu  or my faculty advisor, Kalil Warren, at knwarren@email.sc.edu.\n\nThank you for your consideration.  If you would like to participate, please press the space bar when ready; if you choose not to participate or would like to quit at any time, press the Esc key. When you are done, you are free to close the survey.\n \nIf you have concerns about your rights as a research subject, please contact the University of South Carolina’s Office of Research Compliance (803) 777-6670.\n \nWith kind regards,\nJaslynn Norman\nnormanjd@email.sc.edu\n \n\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.02,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "task1"
  task1Clock = new util.Clock();
  text_4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_4',
    text: 'In this part of the study, you will read 17 short scenarios.\n\nAfter each scenario, you will answer three questions:\n1. How judgmental did the language feel?\n\n2. How willing would you be to seek resources if needed?\n\n3. How concerned would you be that others would judge you for seeking resources?\n\nUse the 1–7 scale shown on the screen. Please answer based on your first impression. There are no right or wrong answers.\n\nPress the space bar to begin a practice trial.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  keyresp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "task1Practice"
  task1PracticeClock = new util.Clock();
  text_3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_3',
    text: 'Nia sees a campus message that says, “Free tutoring appointments are available for students who have questions about course material or study strategies.”\n\nPress Space to move onto the rating.\nPlease rate the following statements from 1 (Not at all) to 7 (Extremely):\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  keyresp_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "q1"
  q1Clock = new util.Clock();
  slider_5 = new visual.Slider({
    win: psychoJS.window, name: 'slider_5',
    startValue: undefined,
    size: [1.0, 0.05], pos: [0, (- 0.3)], ori: 0.0, units: psychoJS.window.units,
    labels: [1, 2, 3, 4, 5, 6, 7], fontSize: 0.04, ticks: [1, 2, 3, 4, 5, 6, 7],
    granularity: 0.0, style: ["RATING"],
    color: new util.Color('LightGray'), markerColor: new util.Color('Red'), lineColor: new util.Color('White'), 
    opacity: undefined, fontFamily: 'Noto Sans', bold: true, italic: false, depth: 0, 
    flip: false,
  });
  
  text_11 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_11',
    text: 'How judgmental did the language in this scenario feel? \n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "q2"
  q2Clock = new util.Clock();
  slider_6 = new visual.Slider({
    win: psychoJS.window, name: 'slider_6',
    startValue: undefined,
    size: [1.0, 0.05], pos: [0, (- 0.3)], ori: 0.0, units: psychoJS.window.units,
    labels: [1, 2, 3, 4, 5, 6, 7], fontSize: 0.04, ticks: [1, 2, 3, 4, 5, 6, 7],
    granularity: 0.0, style: ["RATING"],
    color: new util.Color('LightGray'), markerColor: new util.Color('Red'), lineColor: new util.Color('White'), 
    opacity: undefined, fontFamily: 'Noto Sans', bold: true, italic: false, depth: 0, 
    flip: false,
  });
  
  text_12 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_12',
    text: 'How willing would you be to seek resources if needed?',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "q3"
  q3Clock = new util.Clock();
  slider_7 = new visual.Slider({
    win: psychoJS.window, name: 'slider_7',
    startValue: undefined,
    size: [1.0, 0.05], pos: [0, (- 0.3)], ori: 0.0, units: psychoJS.window.units,
    labels: [1, 2, 3, 4, 5, 6, 7], fontSize: 0.04, ticks: [1, 2, 3, 4, 5, 6, 7],
    granularity: 0.0, style: ["RATING"],
    color: new util.Color('LightGray'), markerColor: new util.Color('Red'), lineColor: new util.Color('White'), 
    opacity: undefined, fontFamily: 'Noto Sans', bold: true, italic: false, depth: 0, 
    flip: false,
  });
  
  text_13 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_13',
    text: 'How concerned would you be that others would judge you for seeking resources?',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "task1Start"
  task1StartClock = new util.Clock();
  text_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_2',
    text: 'Now that you’ve got some practice you’re ready to begin. \n\nPress space once you’re ready to begin.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  Keyresp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "scenarios"
  scenariosClock = new util.Clock();
  text_6 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_6',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  Keyresp_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "Question1"
  Question1Clock = new util.Clock();
  text_8 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_8',
    text: 'How judgmental did the language in this scenario feel? \n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  slider_3 = new visual.Slider({
    win: psychoJS.window, name: 'slider_3',
    startValue: undefined,
    size: [1.0, 0.05], pos: [0, (- 0.3)], ori: 0.0, units: psychoJS.window.units,
    labels: [1, 2, 3, 4, 5, 6, 7], fontSize: 0.04, ticks: [1, 2, 3, 4, 5, 6, 7],
    granularity: 0.0, style: ["RATING"],
    color: new util.Color('LightGray'), markerColor: new util.Color('Red'), lineColor: new util.Color('White'), 
    opacity: undefined, fontFamily: 'Noto Sans', bold: true, italic: false, depth: -1, 
    flip: false,
  });
  
  // Initialize components for Routine "Question2"
  Question2Clock = new util.Clock();
  text_9 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_9',
    text: 'After reading this scenario, how willing would you be to seek STI testing if you needed it?',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  slider_4 = new visual.Slider({
    win: psychoJS.window, name: 'slider_4',
    startValue: undefined,
    size: [1.0, 0.05], pos: [0, (- 0.3)], ori: 0.0, units: psychoJS.window.units,
    labels: [1, 2, 3, 4, 5, 6, 7], fontSize: 0.04, ticks: [1, 2, 3, 4, 5, 6, 7],
    granularity: 0.0, style: ["RATING"],
    color: new util.Color('LightGray'), markerColor: new util.Color('Red'), lineColor: new util.Color('White'), 
    opacity: undefined, fontFamily: 'Noto Sans', bold: true, italic: false, depth: -1, 
    flip: false,
  });
  
  // Initialize components for Routine "Question3"
  Question3Clock = new util.Clock();
  text_10 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_10',
    text: 'After reading this scenario, how concerned would you be that others would judge you for seeking STI testing?',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  slider = new visual.Slider({
    win: psychoJS.window, name: 'slider',
    startValue: undefined,
    size: [1.0, 0.05], pos: [0, (- 0.3)], ori: 0.0, units: psychoJS.window.units,
    labels: [1, 2, 3, 4, 5, 6, 7], fontSize: 0.04, ticks: [1, 2, 3, 4, 5, 6, 7],
    granularity: 0.0, style: ["RATING"],
    color: new util.Color('LightGray'), markerColor: new util.Color('Red'), lineColor: new util.Color('White'), 
    opacity: undefined, fontFamily: 'Noto Sans', bold: true, italic: false, depth: -1, 
    flip: false,
  });
  
  // Initialize components for Routine "task2"
  task2Clock = new util.Clock();
  text_5 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_5',
    text: 'You have completed the scenario-rating portion of the study.\n\nNext, you will complete a word-sorting activity. You will see one word at a time and decide whether it feels more:\n- Neutral/medical: press the left arrow key\n- Stigmatizing/judgmental: press the right arrow key\nThere are no correct or incorrect responses. Choose the category that best matches your personal impression of each word.\n\nPress the space bar to begin.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  keyresp_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "words"
  wordsClock = new util.Clock();
  text_7 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_7',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "debrief"
  debriefClock = new util.Clock();
  text_15 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_15',
    text: 'Thank you for participating in this study.\n\nThe purpose of this study was to examine how different types of language may affect the way people perceive sexual-health information, sexually transmitted infections (STIs), and sexual-health resources. Although the study did not identify the scenarios as sexual-health related at the beginning, the scenarios were designed to include either more neutral/medical language or language that could feel more stigmatizing, uncomfortable, or judgmental.\n\nYou were asked to rate how judgmental the language felt, how willing you would be to use the resource described, and how worried you would be about being judged. The word-sorting activity also examined whether sexual-health-related words were viewed as neutral/medical or stigmatizing/judgmental. There were no right or wrong answers; the study focuses on individual perceptions of language.\n\nThe specific purpose was not disclosed at the beginning so that knowing the study was about STI stigma would not influence your responses. Your responses will be kept anonymous and used only for this class project.\n\nPress the space bar to finish.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_debrief = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var welcomeScreenMaxDurationReached;
var _keyResp_allKeys;
var welcomeScreenMaxDuration;
var welcomeScreenComponents;
function welcomeScreenRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'welcomeScreen' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    welcomeScreenClock.reset();
    routineTimer.reset();
    welcomeScreenMaxDurationReached = false;
    // update component parameters for each repeat
    keyResp.keys = undefined;
    keyResp.rt = undefined;
    _keyResp_allKeys = [];
    psychoJS.experiment.addData('welcomeScreen.started', globalClock.getTime());
    welcomeScreenMaxDuration = null
    // keep track of which components have finished
    welcomeScreenComponents = [];
    welcomeScreenComponents.push(text);
    welcomeScreenComponents.push(keyResp);
    
    for (const thisComponent of welcomeScreenComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function welcomeScreenRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'welcomeScreen' ---
    // get current time
    t = welcomeScreenClock.getTime();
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
    
    
    // *keyResp* updates
    if (t >= 0.0 && keyResp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      keyResp.tStart = t;  // (not accounting for frame time here)
      keyResp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { keyResp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { keyResp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { keyResp.clearEvents(); });
    }
    
    // if keyResp is active this frame...
    if (keyResp.status === PsychoJS.Status.STARTED) {
      let theseKeys = keyResp.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _keyResp_allKeys = _keyResp_allKeys.concat(theseKeys);
      if (_keyResp_allKeys.length > 0) {
        keyResp.keys = _keyResp_allKeys[_keyResp_allKeys.length - 1].name;  // just the last key pressed
        keyResp.rt = _keyResp_allKeys[_keyResp_allKeys.length - 1].rt;
        keyResp.duration = _keyResp_allKeys[_keyResp_allKeys.length - 1].duration;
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
    for (const thisComponent of welcomeScreenComponents)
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


function welcomeScreenRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'welcomeScreen' ---
    for (const thisComponent of welcomeScreenComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('welcomeScreen.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(keyResp.corr, level);
    }
    psychoJS.experiment.addData('keyResp.keys', keyResp.keys);
    if (typeof keyResp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('keyResp.rt', keyResp.rt);
        psychoJS.experiment.addData('keyResp.duration', keyResp.duration);
        routineTimer.reset();
        }
    
    keyResp.stop();
    // the Routine "welcomeScreen" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var inviteMaxDurationReached;
var _key_resp_2_allKeys;
var inviteMaxDuration;
var inviteComponents;
function inviteRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'invite' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    inviteClock.reset();
    routineTimer.reset();
    inviteMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_2.keys = undefined;
    key_resp_2.rt = undefined;
    _key_resp_2_allKeys = [];
    psychoJS.experiment.addData('invite.started', globalClock.getTime());
    inviteMaxDuration = null
    // keep track of which components have finished
    inviteComponents = [];
    inviteComponents.push(text_14);
    inviteComponents.push(key_resp_2);
    
    for (const thisComponent of inviteComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function inviteRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'invite' ---
    // get current time
    t = inviteClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_14* updates
    if (t >= 0.0 && text_14.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_14.tStart = t;  // (not accounting for frame time here)
      text_14.frameNStart = frameN;  // exact frame index
      
      text_14.setAutoDraw(true);
    }
    
    
    // if text_14 is active this frame...
    if (text_14.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_2* updates
    if (t >= 0.0 && key_resp_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_2.tStart = t;  // (not accounting for frame time here)
      key_resp_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_2.clearEvents(); });
    }
    
    // if key_resp_2 is active this frame...
    if (key_resp_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_2.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_2_allKeys = _key_resp_2_allKeys.concat(theseKeys);
      if (_key_resp_2_allKeys.length > 0) {
        key_resp_2.keys = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].name;  // just the last key pressed
        key_resp_2.rt = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].rt;
        key_resp_2.duration = _key_resp_2_allKeys[_key_resp_2_allKeys.length - 1].duration;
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
    for (const thisComponent of inviteComponents)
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


function inviteRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'invite' ---
    for (const thisComponent of inviteComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('invite.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_2.corr, level);
    }
    psychoJS.experiment.addData('key_resp_2.keys', key_resp_2.keys);
    if (typeof key_resp_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_2.rt', key_resp_2.rt);
        psychoJS.experiment.addData('key_resp_2.duration', key_resp_2.duration);
        routineTimer.reset();
        }
    
    key_resp_2.stop();
    // the Routine "invite" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var task1MaxDurationReached;
var _keyresp_allKeys;
var task1MaxDuration;
var task1Components;
function task1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'task1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    task1Clock.reset();
    routineTimer.reset();
    task1MaxDurationReached = false;
    // update component parameters for each repeat
    keyresp.keys = undefined;
    keyresp.rt = undefined;
    _keyresp_allKeys = [];
    psychoJS.experiment.addData('task1.started', globalClock.getTime());
    task1MaxDuration = null
    // keep track of which components have finished
    task1Components = [];
    task1Components.push(text_4);
    task1Components.push(keyresp);
    
    for (const thisComponent of task1Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function task1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'task1' ---
    // get current time
    t = task1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_4* updates
    if (t >= 0.0 && text_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_4.tStart = t;  // (not accounting for frame time here)
      text_4.frameNStart = frameN;  // exact frame index
      
      text_4.setAutoDraw(true);
    }
    
    
    // if text_4 is active this frame...
    if (text_4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *keyresp* updates
    if (t >= 0.0 && keyresp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      keyresp.tStart = t;  // (not accounting for frame time here)
      keyresp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { keyresp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { keyresp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { keyresp.clearEvents(); });
    }
    
    // if keyresp is active this frame...
    if (keyresp.status === PsychoJS.Status.STARTED) {
      let theseKeys = keyresp.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _keyresp_allKeys = _keyresp_allKeys.concat(theseKeys);
      if (_keyresp_allKeys.length > 0) {
        keyresp.keys = _keyresp_allKeys[_keyresp_allKeys.length - 1].name;  // just the last key pressed
        keyresp.rt = _keyresp_allKeys[_keyresp_allKeys.length - 1].rt;
        keyresp.duration = _keyresp_allKeys[_keyresp_allKeys.length - 1].duration;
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
    for (const thisComponent of task1Components)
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


function task1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'task1' ---
    for (const thisComponent of task1Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('task1.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(keyresp.corr, level);
    }
    psychoJS.experiment.addData('keyresp.keys', keyresp.keys);
    if (typeof keyresp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('keyresp.rt', keyresp.rt);
        psychoJS.experiment.addData('keyresp.duration', keyresp.duration);
        routineTimer.reset();
        }
    
    keyresp.stop();
    // the Routine "task1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var task1PracticeMaxDurationReached;
var _keyresp_3_allKeys;
var task1PracticeMaxDuration;
var task1PracticeComponents;
function task1PracticeRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'task1Practice' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    task1PracticeClock.reset();
    routineTimer.reset();
    task1PracticeMaxDurationReached = false;
    // update component parameters for each repeat
    keyresp_3.keys = undefined;
    keyresp_3.rt = undefined;
    _keyresp_3_allKeys = [];
    psychoJS.experiment.addData('task1Practice.started', globalClock.getTime());
    task1PracticeMaxDuration = null
    // keep track of which components have finished
    task1PracticeComponents = [];
    task1PracticeComponents.push(text_3);
    task1PracticeComponents.push(keyresp_3);
    
    for (const thisComponent of task1PracticeComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function task1PracticeRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'task1Practice' ---
    // get current time
    t = task1PracticeClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_3* updates
    if (t >= 0.0 && text_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_3.tStart = t;  // (not accounting for frame time here)
      text_3.frameNStart = frameN;  // exact frame index
      
      text_3.setAutoDraw(true);
    }
    
    
    // if text_3 is active this frame...
    if (text_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *keyresp_3* updates
    if (t >= 0.0 && keyresp_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      keyresp_3.tStart = t;  // (not accounting for frame time here)
      keyresp_3.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { keyresp_3.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { keyresp_3.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { keyresp_3.clearEvents(); });
    }
    
    // if keyresp_3 is active this frame...
    if (keyresp_3.status === PsychoJS.Status.STARTED) {
      let theseKeys = keyresp_3.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _keyresp_3_allKeys = _keyresp_3_allKeys.concat(theseKeys);
      if (_keyresp_3_allKeys.length > 0) {
        keyresp_3.keys = _keyresp_3_allKeys[_keyresp_3_allKeys.length - 1].name;  // just the last key pressed
        keyresp_3.rt = _keyresp_3_allKeys[_keyresp_3_allKeys.length - 1].rt;
        keyresp_3.duration = _keyresp_3_allKeys[_keyresp_3_allKeys.length - 1].duration;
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
    for (const thisComponent of task1PracticeComponents)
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


function task1PracticeRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'task1Practice' ---
    for (const thisComponent of task1PracticeComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('task1Practice.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(keyresp_3.corr, level);
    }
    psychoJS.experiment.addData('keyresp_3.keys', keyresp_3.keys);
    if (typeof keyresp_3.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('keyresp_3.rt', keyresp_3.rt);
        psychoJS.experiment.addData('keyresp_3.duration', keyresp_3.duration);
        routineTimer.reset();
        }
    
    keyresp_3.stop();
    // the Routine "task1Practice" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var q1MaxDurationReached;
var q1MaxDuration;
var q1Components;
function q1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'q1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    q1Clock.reset();
    routineTimer.reset();
    q1MaxDurationReached = false;
    // update component parameters for each repeat
    slider_5.reset()
    psychoJS.experiment.addData('q1.started', globalClock.getTime());
    q1MaxDuration = null
    // keep track of which components have finished
    q1Components = [];
    q1Components.push(slider_5);
    q1Components.push(text_11);
    
    for (const thisComponent of q1Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function q1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'q1' ---
    // get current time
    t = q1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *slider_5* updates
    if (t >= 0.0 && slider_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_5.tStart = t;  // (not accounting for frame time here)
      slider_5.frameNStart = frameN;  // exact frame index
      
      slider_5.setAutoDraw(true);
    }
    
    
    // if slider_5 is active this frame...
    if (slider_5.status === PsychoJS.Status.STARTED) {
    }
    
    
    // Check slider_5 for response to end Routine
    if (slider_5.getRating() !== undefined && slider_5.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
    
    // *text_11* updates
    if (t >= 0.0 && text_11.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_11.tStart = t;  // (not accounting for frame time here)
      text_11.frameNStart = frameN;  // exact frame index
      
      text_11.setAutoDraw(true);
    }
    
    
    // if text_11 is active this frame...
    if (text_11.status === PsychoJS.Status.STARTED) {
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
    for (const thisComponent of q1Components)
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


function q1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'q1' ---
    for (const thisComponent of q1Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('q1.stopped', globalClock.getTime());
    psychoJS.experiment.addData('slider_5.response', slider_5.getRating());
    psychoJS.experiment.addData('slider_5.rt', slider_5.getRT());
    // the Routine "q1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var q2MaxDurationReached;
var q2MaxDuration;
var q2Components;
function q2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'q2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    q2Clock.reset();
    routineTimer.reset();
    q2MaxDurationReached = false;
    // update component parameters for each repeat
    slider_6.reset()
    psychoJS.experiment.addData('q2.started', globalClock.getTime());
    q2MaxDuration = null
    // keep track of which components have finished
    q2Components = [];
    q2Components.push(slider_6);
    q2Components.push(text_12);
    
    for (const thisComponent of q2Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function q2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'q2' ---
    // get current time
    t = q2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *slider_6* updates
    if (t >= 0.0 && slider_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_6.tStart = t;  // (not accounting for frame time here)
      slider_6.frameNStart = frameN;  // exact frame index
      
      slider_6.setAutoDraw(true);
    }
    
    
    // if slider_6 is active this frame...
    if (slider_6.status === PsychoJS.Status.STARTED) {
    }
    
    
    // Check slider_6 for response to end Routine
    if (slider_6.getRating() !== undefined && slider_6.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
    
    // *text_12* updates
    if (t >= 0.0 && text_12.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_12.tStart = t;  // (not accounting for frame time here)
      text_12.frameNStart = frameN;  // exact frame index
      
      text_12.setAutoDraw(true);
    }
    
    
    // if text_12 is active this frame...
    if (text_12.status === PsychoJS.Status.STARTED) {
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
    for (const thisComponent of q2Components)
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


function q2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'q2' ---
    for (const thisComponent of q2Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('q2.stopped', globalClock.getTime());
    psychoJS.experiment.addData('slider_6.response', slider_6.getRating());
    psychoJS.experiment.addData('slider_6.rt', slider_6.getRT());
    // the Routine "q2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var q3MaxDurationReached;
var q3MaxDuration;
var q3Components;
function q3RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'q3' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    q3Clock.reset();
    routineTimer.reset();
    q3MaxDurationReached = false;
    // update component parameters for each repeat
    slider_7.reset()
    psychoJS.experiment.addData('q3.started', globalClock.getTime());
    q3MaxDuration = null
    // keep track of which components have finished
    q3Components = [];
    q3Components.push(slider_7);
    q3Components.push(text_13);
    
    for (const thisComponent of q3Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function q3RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'q3' ---
    // get current time
    t = q3Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *slider_7* updates
    if (t >= 0.0 && slider_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_7.tStart = t;  // (not accounting for frame time here)
      slider_7.frameNStart = frameN;  // exact frame index
      
      slider_7.setAutoDraw(true);
    }
    
    
    // if slider_7 is active this frame...
    if (slider_7.status === PsychoJS.Status.STARTED) {
    }
    
    
    // Check slider_7 for response to end Routine
    if (slider_7.getRating() !== undefined && slider_7.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
    
    // *text_13* updates
    if (t >= 0.0 && text_13.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_13.tStart = t;  // (not accounting for frame time here)
      text_13.frameNStart = frameN;  // exact frame index
      
      text_13.setAutoDraw(true);
    }
    
    
    // if text_13 is active this frame...
    if (text_13.status === PsychoJS.Status.STARTED) {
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
    for (const thisComponent of q3Components)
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


function q3RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'q3' ---
    for (const thisComponent of q3Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('q3.stopped', globalClock.getTime());
    psychoJS.experiment.addData('slider_7.response', slider_7.getRating());
    psychoJS.experiment.addData('slider_7.rt', slider_7.getRT());
    // the Routine "q3" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var task1StartMaxDurationReached;
var _Keyresp_allKeys;
var scenarios;
var chosenScenarios;
var task1StartMaxDuration;
var task1StartComponents;
function task1StartRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'task1Start' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    task1StartClock.reset();
    routineTimer.reset();
    task1StartMaxDurationReached = false;
    // update component parameters for each repeat
    Keyresp.keys = undefined;
    Keyresp.rt = undefined;
    _Keyresp_allKeys = [];
    // JavaScript version of the Python code in the other tab (needed to run online).
    // One randomly chosen row from each Category of conditionsScenarios.csv.
    scenarios = TrialHandler.importConditions(psychoJS.serverManager, 'conditionsScenarios.csv');
    const rowsByCategory = {};
    scenarios.forEach((row, i) => {
      const category = String(row['Category']).trim();
      if (!(category in rowsByCategory)) { rowsByCategory[category] = []; }
      rowsByCategory[category].push(i);
    });
    chosenScenarios = Object.values(rowsByCategory).map(
      (rows) => rows[Math.floor(Math.random() * rows.length)]);
    psychoJS.experiment.addData('task1Start.started', globalClock.getTime());
    task1StartMaxDuration = null
    // keep track of which components have finished
    task1StartComponents = [];
    task1StartComponents.push(text_2);
    task1StartComponents.push(Keyresp);
    
    for (const thisComponent of task1StartComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function task1StartRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'task1Start' ---
    // get current time
    t = task1StartClock.getTime();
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
    
    
    // *Keyresp* updates
    if (t >= 0.0 && Keyresp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Keyresp.tStart = t;  // (not accounting for frame time here)
      Keyresp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { Keyresp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { Keyresp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { Keyresp.clearEvents(); });
    }
    
    // if Keyresp is active this frame...
    if (Keyresp.status === PsychoJS.Status.STARTED) {
      let theseKeys = Keyresp.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _Keyresp_allKeys = _Keyresp_allKeys.concat(theseKeys);
      if (_Keyresp_allKeys.length > 0) {
        Keyresp.keys = _Keyresp_allKeys[_Keyresp_allKeys.length - 1].name;  // just the last key pressed
        Keyresp.rt = _Keyresp_allKeys[_Keyresp_allKeys.length - 1].rt;
        Keyresp.duration = _Keyresp_allKeys[_Keyresp_allKeys.length - 1].duration;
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
    for (const thisComponent of task1StartComponents)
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


function task1StartRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'task1Start' ---
    for (const thisComponent of task1StartComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('task1Start.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(Keyresp.corr, level);
    }
    psychoJS.experiment.addData('Keyresp.keys', Keyresp.keys);
    if (typeof Keyresp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('Keyresp.rt', Keyresp.rt);
        psychoJS.experiment.addData('Keyresp.duration', Keyresp.duration);
        routineTimer.reset();
        }
    
    Keyresp.stop();
    // the Routine "task1Start" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var trials;
function trialsLoopBegin(trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: TrialHandler.importConditions(psychoJS.serverManager, 'conditionsScenarios.csv', chosenScenarios),
      seed: undefined, name: 'trials'
    });
    psychoJS.experiment.addLoop(trials); // add the loop to the experiment
    currentLoop = trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial of trials) {
      snapshot = trials.getSnapshot();
      trialsLoopScheduler.add(importConditions(snapshot));
      trialsLoopScheduler.add(scenariosRoutineBegin(snapshot));
      trialsLoopScheduler.add(scenariosRoutineEachFrame());
      trialsLoopScheduler.add(scenariosRoutineEnd(snapshot));
      trialsLoopScheduler.add(Question1RoutineBegin(snapshot));
      trialsLoopScheduler.add(Question1RoutineEachFrame());
      trialsLoopScheduler.add(Question1RoutineEnd(snapshot));
      trialsLoopScheduler.add(Question2RoutineBegin(snapshot));
      trialsLoopScheduler.add(Question2RoutineEachFrame());
      trialsLoopScheduler.add(Question2RoutineEnd(snapshot));
      trialsLoopScheduler.add(Question3RoutineBegin(snapshot));
      trialsLoopScheduler.add(Question3RoutineEachFrame());
      trialsLoopScheduler.add(Question3RoutineEnd(snapshot));
      trialsLoopScheduler.add(trialsLoopEndIteration(trialsLoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trialsLoopEndIteration(scheduler, snapshot) {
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


var trials_2;
function trials_2LoopBegin(trials_2LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_2 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: TrialHandler.importConditions(psychoJS.serverManager, 'conditionsWords.csv', chosen),
      seed: undefined, name: 'trials_2'
    });
    psychoJS.experiment.addLoop(trials_2); // add the loop to the experiment
    currentLoop = trials_2;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    for (const thisTrial_2 of trials_2) {
      snapshot = trials_2.getSnapshot();
      trials_2LoopScheduler.add(importConditions(snapshot));
      trials_2LoopScheduler.add(wordsRoutineBegin(snapshot));
      trials_2LoopScheduler.add(wordsRoutineEachFrame());
      trials_2LoopScheduler.add(wordsRoutineEnd(snapshot));
      trials_2LoopScheduler.add(trials_2LoopEndIteration(trials_2LoopScheduler, snapshot));
    }
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_2LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_2);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_2LoopEndIteration(scheduler, snapshot) {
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


var scenariosMaxDurationReached;
var _Keyresp_2_allKeys;
var scenariosMaxDuration;
var scenariosComponents;
function scenariosRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'scenarios' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    scenariosClock.reset();
    routineTimer.reset();
    scenariosMaxDurationReached = false;
    // update component parameters for each repeat
    text_6.setText(Scenario);
    Keyresp_2.keys = undefined;
    Keyresp_2.rt = undefined;
    _Keyresp_2_allKeys = [];
    psychoJS.experiment.addData('scenarios.started', globalClock.getTime());
    scenariosMaxDuration = null
    // keep track of which components have finished
    scenariosComponents = [];
    scenariosComponents.push(text_6);
    scenariosComponents.push(Keyresp_2);
    
    for (const thisComponent of scenariosComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function scenariosRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'scenarios' ---
    // get current time
    t = scenariosClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_6* updates
    if (t >= 0.0 && text_6.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_6.tStart = t;  // (not accounting for frame time here)
      text_6.frameNStart = frameN;  // exact frame index
      
      text_6.setAutoDraw(true);
    }
    
    
    // if text_6 is active this frame...
    if (text_6.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Keyresp_2* updates
    if (t >= 0.0 && Keyresp_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Keyresp_2.tStart = t;  // (not accounting for frame time here)
      Keyresp_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { Keyresp_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { Keyresp_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { Keyresp_2.clearEvents(); });
    }
    
    // if Keyresp_2 is active this frame...
    if (Keyresp_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = Keyresp_2.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _Keyresp_2_allKeys = _Keyresp_2_allKeys.concat(theseKeys);
      if (_Keyresp_2_allKeys.length > 0) {
        Keyresp_2.keys = _Keyresp_2_allKeys[_Keyresp_2_allKeys.length - 1].name;  // just the last key pressed
        Keyresp_2.rt = _Keyresp_2_allKeys[_Keyresp_2_allKeys.length - 1].rt;
        Keyresp_2.duration = _Keyresp_2_allKeys[_Keyresp_2_allKeys.length - 1].duration;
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
    for (const thisComponent of scenariosComponents)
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


function scenariosRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'scenarios' ---
    for (const thisComponent of scenariosComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('scenarios.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(Keyresp_2.corr, level);
    }
    psychoJS.experiment.addData('Keyresp_2.keys', Keyresp_2.keys);
    if (typeof Keyresp_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('Keyresp_2.rt', Keyresp_2.rt);
        psychoJS.experiment.addData('Keyresp_2.duration', Keyresp_2.duration);
        routineTimer.reset();
        }
    
    Keyresp_2.stop();
    // the Routine "scenarios" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Question1MaxDurationReached;
var Question1MaxDuration;
var Question1Components;
function Question1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Question1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Question1Clock.reset();
    routineTimer.reset();
    Question1MaxDurationReached = false;
    // update component parameters for each repeat
    slider_3.reset()
    psychoJS.experiment.addData('Question1.started', globalClock.getTime());
    Question1MaxDuration = null
    // keep track of which components have finished
    Question1Components = [];
    Question1Components.push(text_8);
    Question1Components.push(slider_3);
    
    for (const thisComponent of Question1Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function Question1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Question1' ---
    // get current time
    t = Question1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_8* updates
    if (t >= 0.0 && text_8.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_8.tStart = t;  // (not accounting for frame time here)
      text_8.frameNStart = frameN;  // exact frame index
      
      text_8.setAutoDraw(true);
    }
    
    
    // if text_8 is active this frame...
    if (text_8.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *slider_3* updates
    if (t >= 0.0 && slider_3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_3.tStart = t;  // (not accounting for frame time here)
      slider_3.frameNStart = frameN;  // exact frame index
      
      slider_3.setAutoDraw(true);
    }
    
    
    // if slider_3 is active this frame...
    if (slider_3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // Check slider_3 for response to end Routine
    if (slider_3.getRating() !== undefined && slider_3.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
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
    for (const thisComponent of Question1Components)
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


function Question1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Question1' ---
    for (const thisComponent of Question1Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Question1.stopped', globalClock.getTime());
    psychoJS.experiment.addData('slider_3.response', slider_3.getRating());
    psychoJS.experiment.addData('slider_3.rt', slider_3.getRT());
    // the Routine "Question1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Question2MaxDurationReached;
var Question2MaxDuration;
var Question2Components;
function Question2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Question2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Question2Clock.reset();
    routineTimer.reset();
    Question2MaxDurationReached = false;
    // update component parameters for each repeat
    slider_4.reset()
    psychoJS.experiment.addData('Question2.started', globalClock.getTime());
    Question2MaxDuration = null
    // keep track of which components have finished
    Question2Components = [];
    Question2Components.push(text_9);
    Question2Components.push(slider_4);
    
    for (const thisComponent of Question2Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function Question2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Question2' ---
    // get current time
    t = Question2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_9* updates
    if (t >= 0.0 && text_9.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_9.tStart = t;  // (not accounting for frame time here)
      text_9.frameNStart = frameN;  // exact frame index
      
      text_9.setAutoDraw(true);
    }
    
    
    // if text_9 is active this frame...
    if (text_9.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *slider_4* updates
    if (t >= 0.0 && slider_4.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider_4.tStart = t;  // (not accounting for frame time here)
      slider_4.frameNStart = frameN;  // exact frame index
      
      slider_4.setAutoDraw(true);
    }
    
    
    // if slider_4 is active this frame...
    if (slider_4.status === PsychoJS.Status.STARTED) {
    }
    
    
    // Check slider_4 for response to end Routine
    if (slider_4.getRating() !== undefined && slider_4.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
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
    for (const thisComponent of Question2Components)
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


function Question2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Question2' ---
    for (const thisComponent of Question2Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Question2.stopped', globalClock.getTime());
    psychoJS.experiment.addData('slider_4.response', slider_4.getRating());
    psychoJS.experiment.addData('slider_4.rt', slider_4.getRT());
    // the Routine "Question2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Question3MaxDurationReached;
var Question3MaxDuration;
var Question3Components;
function Question3RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Question3' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Question3Clock.reset();
    routineTimer.reset();
    Question3MaxDurationReached = false;
    // update component parameters for each repeat
    slider.reset()
    psychoJS.experiment.addData('Question3.started', globalClock.getTime());
    Question3MaxDuration = null
    // keep track of which components have finished
    Question3Components = [];
    Question3Components.push(text_10);
    Question3Components.push(slider);
    
    for (const thisComponent of Question3Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function Question3RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Question3' ---
    // get current time
    t = Question3Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_10* updates
    if (t >= 0.0 && text_10.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_10.tStart = t;  // (not accounting for frame time here)
      text_10.frameNStart = frameN;  // exact frame index
      
      text_10.setAutoDraw(true);
    }
    
    
    // if text_10 is active this frame...
    if (text_10.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *slider* updates
    if (t >= 0.0 && slider.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      slider.tStart = t;  // (not accounting for frame time here)
      slider.frameNStart = frameN;  // exact frame index
      
      slider.setAutoDraw(true);
    }
    
    
    // if slider is active this frame...
    if (slider.status === PsychoJS.Status.STARTED) {
    }
    
    
    // Check slider for response to end Routine
    if (slider.getRating() !== undefined && slider.status === PsychoJS.Status.STARTED) {
      continueRoutine = false; }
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
    for (const thisComponent of Question3Components)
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


function Question3RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Question3' ---
    for (const thisComponent of Question3Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('Question3.stopped', globalClock.getTime());
    psychoJS.experiment.addData('slider.response', slider.getRating());
    psychoJS.experiment.addData('slider.rt', slider.getRT());
    // the Routine "Question3" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var task2MaxDurationReached;
var _keyresp_2_allKeys;
var cond;
var chosen;
var task2MaxDuration;
var task2Components;
function task2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'task2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    task2Clock.reset();
    routineTimer.reset();
    task2MaxDurationReached = false;
    // update component parameters for each repeat
    keyresp_2.keys = undefined;
    keyresp_2.rt = undefined;
    _keyresp_2_allKeys = [];
    // JavaScript version of the Python code in the other tab (needed to run online).
    // 24 randomly chosen rows of conditionsWords.csv, without repeats.
    cond = TrialHandler.importConditions(psychoJS.serverManager, 'conditionsWords.csv');
    const shuffleInPlace = (a) => {
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };
    chosen = shuffleInPlace(cond.map((row, i) => i)).slice(0, 24);
    psychoJS.experiment.addData('task2.started', globalClock.getTime());
    task2MaxDuration = null
    // keep track of which components have finished
    task2Components = [];
    task2Components.push(text_5);
    task2Components.push(keyresp_2);
    
    for (const thisComponent of task2Components)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function task2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'task2' ---
    // get current time
    t = task2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_5* updates
    if (t >= 0.0 && text_5.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_5.tStart = t;  // (not accounting for frame time here)
      text_5.frameNStart = frameN;  // exact frame index
      
      text_5.setAutoDraw(true);
    }
    
    
    // if text_5 is active this frame...
    if (text_5.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *keyresp_2* updates
    if (t >= 0.0 && keyresp_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      keyresp_2.tStart = t;  // (not accounting for frame time here)
      keyresp_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { keyresp_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { keyresp_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { keyresp_2.clearEvents(); });
    }
    
    // if keyresp_2 is active this frame...
    if (keyresp_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = keyresp_2.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _keyresp_2_allKeys = _keyresp_2_allKeys.concat(theseKeys);
      if (_keyresp_2_allKeys.length > 0) {
        keyresp_2.keys = _keyresp_2_allKeys[_keyresp_2_allKeys.length - 1].name;  // just the last key pressed
        keyresp_2.rt = _keyresp_2_allKeys[_keyresp_2_allKeys.length - 1].rt;
        keyresp_2.duration = _keyresp_2_allKeys[_keyresp_2_allKeys.length - 1].duration;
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
    for (const thisComponent of task2Components)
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


function task2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'task2' ---
    for (const thisComponent of task2Components) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('task2.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(keyresp_2.corr, level);
    }
    psychoJS.experiment.addData('keyresp_2.keys', keyresp_2.keys);
    if (typeof keyresp_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('keyresp_2.rt', keyresp_2.rt);
        psychoJS.experiment.addData('keyresp_2.duration', keyresp_2.duration);
        routineTimer.reset();
        }
    
    keyresp_2.stop();
    // the Routine "task2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var wordsMaxDurationReached;
var _key_resp_allKeys;
var wordsMaxDuration;
var wordsComponents;
function wordsRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'words' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    wordsClock.reset();
    routineTimer.reset();
    wordsMaxDurationReached = false;
    // update component parameters for each repeat
    text_7.setText(Word);
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    psychoJS.experiment.addData('words.started', globalClock.getTime());
    wordsMaxDuration = null
    // keep track of which components have finished
    wordsComponents = [];
    wordsComponents.push(text_7);
    wordsComponents.push(key_resp);
    
    for (const thisComponent of wordsComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function wordsRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'words' ---
    // get current time
    t = wordsClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_7* updates
    if (t >= 0.0 && text_7.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_7.tStart = t;  // (not accounting for frame time here)
      text_7.frameNStart = frameN;  // exact frame index
      
      text_7.setAutoDraw(true);
    }
    
    
    // if text_7 is active this frame...
    if (text_7.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    // if key_resp is active this frame...
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({
        keyList: typeof ['left','right'] === 'string' ? [['left','right']] : ['left','right'], 
        waitRelease: false
      });
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys.map((key) => key.name);  // storing all keys
        key_resp.rt = _key_resp_allKeys.map((key) => key.rt);
        key_resp.duration = _key_resp_allKeys.map((key) => key.duration);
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
    for (const thisComponent of wordsComponents)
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


function wordsRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'words' ---
    for (const thisComponent of wordsComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('words.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "words" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var debriefMaxDurationReached;
var _key_resp_debrief_allKeys;
var debriefMaxDuration;
var debriefComponents;
function debriefRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'debrief' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    debriefClock.reset();
    routineTimer.reset();
    debriefMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_debrief.keys = undefined;
    key_resp_debrief.rt = undefined;
    _key_resp_debrief_allKeys = [];
    psychoJS.experiment.addData('debrief.started', globalClock.getTime());
    debriefMaxDuration = null
    // keep track of which components have finished
    debriefComponents = [];
    debriefComponents.push(text_15);
    debriefComponents.push(key_resp_debrief);
    
    for (const thisComponent of debriefComponents)
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
    return Scheduler.Event.NEXT;
  }
}


function debriefRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'debrief' ---
    // get current time
    t = debriefClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_15* updates
    if (t >= 0.0 && text_15.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_15.tStart = t;  // (not accounting for frame time here)
      text_15.frameNStart = frameN;  // exact frame index
      
      text_15.setAutoDraw(true);
    }
    
    
    // if text_15 is active this frame...
    if (text_15.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_debrief* updates
    if (t >= 0.0 && key_resp_debrief.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_debrief.tStart = t;  // (not accounting for frame time here)
      key_resp_debrief.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_debrief.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_debrief.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_debrief.clearEvents(); });
    }
    
    // if key_resp_debrief is active this frame...
    if (key_resp_debrief.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_debrief.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_debrief_allKeys = _key_resp_debrief_allKeys.concat(theseKeys);
      if (_key_resp_debrief_allKeys.length > 0) {
        key_resp_debrief.keys = _key_resp_debrief_allKeys[_key_resp_debrief_allKeys.length - 1].name;  // just the last key pressed
        key_resp_debrief.rt = _key_resp_debrief_allKeys[_key_resp_debrief_allKeys.length - 1].rt;
        key_resp_debrief.duration = _key_resp_debrief_allKeys[_key_resp_debrief_allKeys.length - 1].duration;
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
    for (const thisComponent of debriefComponents)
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


function debriefRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'debrief' ---
    for (const thisComponent of debriefComponents) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    }
    psychoJS.experiment.addData('debrief.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_debrief.corr, level);
    }
    psychoJS.experiment.addData('key_resp_debrief.keys', key_resp_debrief.keys);
    if (typeof key_resp_debrief.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_debrief.rt', key_resp_debrief.rt);
        psychoJS.experiment.addData('key_resp_debrief.duration', key_resp_debrief.duration);
        routineTimer.reset();
        }
    
    key_resp_debrief.stop();
    // the Routine "debrief" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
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
