window.SS = {
  pageVideos: {
    home:       { id:"home", title:"Ten minutes. Body first.", len:"10 min", src:"", tool:"breath",
                  hook:"The free practice everyone starts with.",
                  keynotes:["Why we start with the body, not the mind","Three places to feel: heels, spine, breath","How to end, so the calm stays with you"],
                  feel:["Weight even in both heels","The spine growing longer on the in-breath","Air cool at the nostrils, warm on the way out"],
                  transcript:"Stand where you are. Feel the floor under both heels. Do not change anything yet. Just notice which heel carries more…" },
    free:       { id:"free", title:"Inside the free weekly class.", len:"6 min", src:"", tool:"timer",
                  hook:"What one live class feels like, before you join one.",
                  keynotes:["How a live class is paced","What props you need (a wall, a blanket, two books)","How to ask a question during class"],
                  feel:["The wall at your back","The blanket under the sit bones","The out-breath getting longer"],
                  transcript:"Welcome. Before we begin, find a wall. We will use it more than you expect…" },
    membership: { id:"membership", title:"A morning class, from the inside.", len:"12 min", src:"", tool:"timer",
                  hook:"Twelve minutes from a real daily class.",
                  keynotes:["The same order every day: body, breath, stillness","Why a short daily class beats a long weekly one","How the 80% free month works"],
                  feel:["Feet grounding before anything else","The breath slowing on its own","Two quiet minutes at the end"],
                  transcript:"Good morning. Same as yesterday: feet first. Feel the weight drop into the heels…" },
    courses:    { id:"courses", title:"How a course works.", len:"4 min", src:"", tool:"breath",
                  hook:"One problem. One practice. Every day.",
                  keynotes:["Why 21 days, and when 48","What a day looks like: one video, one practice, one check-in","How ₹100 a day comes back to you"],
                  feel:["The check-in as a small full stop","Day 7: the first change you notice","Day 21: the practice runs without you"],
                  transcript:"Every course here works on one thing. Not ten. One…" }
  },
  layers: [
    { id:"body", name:"Body", n:6, line:"For the places that feel tight or weak." },
    { id:"breath", name:"Breath", n:3, line:"For the tired, the wired, and the mind that will not stay." },
    { id:"stillness", name:"Stillness", n:2, line:"For what comes after." }
  ],
  courses: [
    { id:"lower-back", layer:"body", title:"Lower back", sub:"From tight to supported.", states:[5,3], tool:"timer",
      ep1:{ title:"Episode 1 · The floor holds you", len:"14 min" },
      keynotes:["Why the lower back guards","Supported lying: the first position","Two minutes of letting the floor take the weight"],
      feel:["The back of the pelvis heavy on the floor","The belly soft on the in-breath","The lower back widening, not arching"],
      days:["Days 1–7 · Let the floor hold you","Days 8–14 · Length with support","Days 15–21 · Strength without guarding"] },
    { id:"knees", layer:"body", title:"Knees", sub:"Steady under load.", states:[5], tool:"timer",
      ep1:{ title:"Episode 1 · Where the weight lands", len:"12 min" },
      keynotes:["How the feet decide the knees","Standing with weight in the heels","A wall and a block: your first kit"],
      feel:["Weight in the heel, not the toes","Thigh muscles lifting the kneecap","Both knees pointing where the toes point"],
      days:["Days 1–7 · Feet first","Days 8–14 · Thighs that lift","Days 15–21 · Stairs, squats, steadiness"] },
    { id:"hips", layer:"body", title:"Hips", sub:"Room to move.", states:[5,3], tool:"timer",
      ep1:{ title:"Episode 1 · Sitting bones, found", len:"13 min" },
      keynotes:["Why long sitting closes the hips","Finding the sitting bones","A blanket under the hips changes everything"],
      feel:["Both sitting bones touching the blanket","The groin softening","The pelvis upright without effort"],
      days:["Days 1–7 · Sit well","Days 8–14 · Open slowly","Days 15–21 · Move freely"] },
    { id:"neck-shoulders", layer:"body", title:"Neck and shoulders", sub:"Put the load down.", states:[2,4], tool:"breath",
      ep1:{ title:"Episode 1 · Shoulders away from the ears", len:"11 min" },
      keynotes:["Where the day collects","Shoulder blades: down and in","The breath that drops the shoulders"],
      feel:["Shoulder blades sliding down the back","The back of the neck growing long","The jaw unclenching"],
      days:["Days 1–7 · Drop the load","Days 8–14 · Open the chest","Days 15–21 · Carry the day lightly"] },
    { id:"back-of-legs", layer:"body", title:"Back of the legs", sub:"Length without force.", states:[5,1], tool:"timer",
      ep1:{ title:"Episode 1 · A strap, a wall, a breath", len:"12 min" },
      keynotes:["Why hamstrings tighten","Lengthening with a strap, never forcing","Breathing into the stretch"],
      feel:["The heel pressing away","The thigh lengthening, not the knee locking","The exhale making room"],
      days:["Days 1–7 · Lengthen with support","Days 8–14 · Hold and breathe","Days 15–21 · Fold with ease"] },
    { id:"legs-core", layer:"body", title:"Strong legs, steady centre", sub:"Support from the ground up.", states:[1,5], tool:"timer",
      ep1:{ title:"Episode 1 · Standing like you mean it", len:"15 min" },
      keynotes:["Weakness is a missing support, not a failing","Standing poses as the base","The belly as a quiet support"],
      feel:["Legs working, face soft","The lower belly drawing in on the exhale","Height through the crown"],
      days:["Days 1–7 · Stand strong","Days 8–14 · Hold longer","Days 15–21 · Strength that stays"] },
    { id:"breath-wake", layer:"breath", title:"Breath that wakes", sub:"For “I'm always tired.”", states:[1], tool:"breath",
      ep1:{ title:"Episode 1 · A longer in-breath", len:"10 min" },
      keynotes:["Why tiredness lives in the breath","Lengthening the inhale","Sitting tall to breathe"],
      feel:["The ribs widening sideways","Cool air reaching deeper","A small lift at the top of the breath"],
      days:["Days 1–7 · Notice the breath","Days 8–14 · Lengthen the in-breath","Days 15–21 · Energy without coffee"] },
    { id:"breath-switch-off", layer:"breath", title:"Breath that switches off", sub:"For “drained, but my mind won't switch off.”", states:[2], tool:"breath",
      ep1:{ title:"Episode 1 · A longer out-breath", len:"10 min" },
      keynotes:["The out-breath is the off switch","Exhale twice as long as the inhale","Lying down, before sleep"],
      feel:["The chest settling as the breath leaves","The belly falling","The gap after the exhale"],
      days:["Days 1–7 · Long out-breath","Days 8–14 · Before sleep","Days 15–21 · Off, when you choose"] },
    { id:"breath-steady", layer:"breath", title:"Breath that steadies", sub:"For “I can't sit still.”", states:[3,4], tool:"breath",
      ep1:{ title:"Episode 1 · Even in, even out", len:"9 min" },
      keynotes:["An even breath makes an even mind","Counting four in, four out","Moving first, then breathing"],
      feel:["In and out the same length","The breath quieter than before","Stillness arriving without effort"],
      days:["Days 1–7 · Even breath","Days 8–14 · Slower breath","Days 15–21 · Steady, anywhere"] },
    { id:"deep-rest", layer:"stillness", title:"Rest that reaches you", sub:"Deep rest, lying down.", states:[1,2], tool:"stillness",
      ep1:{ title:"Episode 1 · Lying still, fully supported", len:"16 min" },
      keynotes:["Rest is not sleep","Supporting every part of the body","Letting the breath breathe itself"],
      feel:["The body heavy, the mind awake","The breath slow and small","Quiet behind the eyes"],
      days:["Days 1–7 · Support","Days 8–14 · Release","Days 15–21 · Rest that restores"] },
    { id:"sit", layer:"stillness", title:"A sit that holds", sub:"Stillness, sitting up.", states:[3,4], tool:"stillness",
      ep1:{ title:"Episode 1 · Five minutes, upright", len:"12 min" },
      keynotes:["How to sit so the body stops asking","Attention resting on the breath","Five minutes, then ten"],
      feel:["Sitting bones grounded, crown lifted","The breath at the nostrils","Thoughts passing, not pulling"],
      days:["Days 1–7 · Sit well","Days 8–14 · Sit longer","Days 15–21 · Sit and stay"] }
  ],
  states: {1:"I'm always tired.",2:"I'm drained, but my mind won't switch off.",3:"I can't sit still.",4:"I get everything done, but nothing feels enough.",5:"My body feels tight or weak."}
};

SS.workshops = [
  { id:"ws-switch-off", title:"Switch off", sub:"Three evenings for “drained, but my mind won't switch off.”", states:[2], layer:"breath",
    days:["Evening 1 · The body puts the day down","Evening 2 · The long out-breath","Evening 3 · Rest that reaches you"] },
  { id:"ws-wake", title:"Wake up", sub:"Three mornings for “I'm always tired.”", states:[1], layer:"body",
    days:["Morning 1 · Standing like you mean it","Morning 2 · A longer in-breath","Morning 3 · Energy that stays"] },
  { id:"ws-sit", title:"Sit still", sub:"Three days for “I can't sit still.”", states:[3,4], layer:"stillness",
    days:["Day 1 · Move first","Day 2 · Even in, even out","Day 3 · A sit that holds"] },
  { id:"ws-props", title:"Props at home", sub:"Three days to build your home practice with a wall, a blanket and two books.", states:[5], layer:"body",
    days:["Day 1 · Your wall","Day 2 · Your blanket","Day 3 · Your daily twenty minutes"] }
];
SS.retreats = [
  { id:"rt-weekend", title:"A weekend of practice", sub:"Two nights near Bangalore. Body, breath, stillness, with nothing else to do.", len:"2 nights",
    rhythm:["Morning · Long practice with props","Midday · Silence, food, rest","Evening · Breath and a sit","Last morning · A practice to take home"] },
  { id:"rt-five", title:"Five days, away and back", sub:"Five days to build a practice you keep when you return.", len:"5 nights",
    rhythm:["Days 1–2 · Put the load down","Days 3–4 · Breath and long sits","Day 5 · Your practice, written for home"] }
];
SS.lenses = [
  { id:"body", name:"The body" }, { id:"breath", name:"The breath" }, { id:"science", name:"Modern science" },
  { id:"texts", name:"The classical texts" }, { id:"sitting", name:"Sitting practice" }
];
SS.hub = [
  { id:"why-body-first", lens:["body","texts"], q:"Why body first?", t:"A restless body keeps the mind busy. Settle what you can feel, and the rest has somewhere to land.", links:["home","lower-back","legs-core"] },
  { id:"why-props", lens:["body","science"], q:"Why props?", t:"Support takes the decision out of the brain. When the body stops guarding, the practice can begin.", links:["free","knees","hips"] },
  { id:"guarding", lens:["body","science"], q:"Why does the body guard?", t:"Tightness is often protection, not shortness. We work with the guard, not against it.", links:["lower-back","neck-shoulders","back-of-legs"] },
  { id:"out-breath", lens:["breath","science"], q:"Why does a long out-breath switch you off?", t:"The out-breath and the resting state move together. Lengthen one, and the other follows.", links:["breath-switch-off","courses"] },
  { id:"in-breath", lens:["breath","texts"], q:"Can breath wake you up?", t:"Tiredness lives partly in how we breathe. A fuller in-breath changes the morning.", links:["breath-wake"] },
  { id:"even-breath", lens:["breath","sitting"], q:"Why an even breath?", t:"An even breath and an even mind keep each other company.", links:["breath-steady","membership"] },
  { id:"rest-not-sleep", lens:["science","sitting"], q:"Is rest the same as sleep?", t:"No. You can sleep eight hours and never rest. Deep rest is practised awake.", links:["deep-rest"] },
  { id:"thoughts", lens:["sitting","texts"], q:"Why can't thoughts solve thoughts?", t:"Thinking about restlessness adds to it. Attention placed on the body does not.", links:["sit"] },
  { id:"peace-path", lens:["texts","sitting"], q:"Is peace the goal, or the way?", t:"Both. Peace is how each step is walked, not a prize at the end.", links:["membership","home"] },
  { id:"five-states", lens:["texts","science"], q:"Why five states of restlessness?", t:"Heavy, wired, busy, empty, tight. Naming the state shows where to begin.", links:["home","courses"] }
];
SS.why = {
  home:["why-body-first","peace-path"], free:["why-props"], membership:["even-breath","peace-path"], courses:["five-states"],
  "lower-back":["guarding","why-body-first"], "knees":["why-props"], "hips":["why-props","guarding"], "neck-shoulders":["guarding"],
  "back-of-legs":["guarding"], "legs-core":["why-body-first"], "breath-wake":["in-breath"], "breath-switch-off":["out-breath","rest-not-sleep"],
  "breath-steady":["even-breath"], "deep-rest":["rest-not-sleep"], "sit":["thoughts","peace-path"]
};
SS.pageVideos.workshops = { id:"workshops", title:"What three days can do.", len:"5 min", src:"", tool:"breath",
  hook:"Short enough to fit a life. Long enough to change a habit.",
  keynotes:["Why three days, not one","How each day builds on the last","What you keep after the third day"],
  feel:["Day 1: the body quieter than usual","Day 2: the breath slower without trying","Day 3: a practice that feels like yours"],
  transcript:"One day shows you something. Three days start to keep it…" };
SS.pageVideos.retreats = { id:"retreats", title:"A morning at the retreat.", len:"8 min", src:"", tool:"stillness",
  hook:"Not an escape. Practice you bring home.",
  keynotes:["The rhythm of a retreat day","Why silence at midday","How the practice comes home with you"],
  feel:["Waking without an alarm","The first practice in cool morning air","Quiet that lasts into the afternoon"],
  transcript:"We begin before the day has a chance to begin for us…" };
SS.why.workshops = ["why-body-first","five-states"]; SS.why.retreats = ["peace-path","rest-not-sleep"];

SS.collect = { form: "https://docs.google.com/forms/d/e/1FAIpQLSfQG_y69epiTElD9pdb3fNTfXtnhi4jZiSqM4dcA120RqofBg/viewform", email: "entry.1004507922", what: "entry.603518015", page: "entry.282333094" };
