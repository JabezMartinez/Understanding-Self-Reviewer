// Summaries, "Identify the kind" practice and extra trivia. Load after data.js.
// D.summaries[chapter][section]
D.summaries=[
["The spiritual self is the inner, moral part of us that searches for meaning. Religion is a set of beliefs and practices, and rituals are its symbolic acts.",
"Life involves suffering, which can be overcome through wisdom, meditation (Samatha and Vipassana) and the Eightfold Path.",
"One God in three persons: Father (Creator), Son (Savior), Holy Spirit (Sustainer). Key sacraments are Baptism and Communion.",
"No single founder. Souls go through birth, death and rebirth, governed by karma. The Vedas are its scriptures.",
"Willing submission to one God, Allah, with Mohammed as the last prophet. Five pillars: Shahadah, Salat, Zakat, Sawm, Hajj.",
"Faith in the God of Abraham, guided by the Torah, awaiting the Messiah. Festivals recall events such as the Exodus."],
["Frankl, a Holocaust survivor, founded logotherapy: life has meaning under all circumstances, even in suffering.",
"A person is body (soma), mind (psyche) and spirit (noos), unique and free to use the will to meaning.",
"Meaning comes through purposeful work, courage in difficulty, and love."],
["Filipino identity is shaped by history and foreign influence. The 1987 Constitution defines who is a citizen.",
"Strengths include hospitality, respect and bayanihan. Weak spots include crab mentality, ningas kugon and the mañana habit.",
"Superstitions, myths, legends, heroes, icons and proverbs mark Filipino culture.",
"Vote, study history, support local products, check facts and disagree respectfully."],
["People build positive images online. The Philippines is among the most active social media users.",
"Devices and profiles extend the self. Anonymity lowers inhibitions, which can bring openness or cyberbullying.",
"Foucault links online confession to self-governance and surveillance. Sex is biological; gender is socially constructed.",
"Think before you click, check privacy settings, and treat anything posted as public."],
["Metacognition is thinking about thinking: self-appraisal plus self-management.",
"Three variables: personal (yourself), task (what is required) and strategy (what you can use).",
"Know your limits and change approach when needed. Skim, rehearse and self-test instead of only rereading.",
"From least to most advanced: Tacit, Aware, Reflective, Strategic."],
["Self-efficacy is belief in your ability. It comes from mastery, watching others, persuasion, and body and emotional states.",
"A fixed mindset sees ability as set; a growth mindset sees it as developed by effort and learning.",
"Goals work best with clarity, challenge, commitment, feedback and suitable task complexity. SMART goals help."],
["Stress is the body’s response to threats. GAS stages: alarm, resistance, exhaustion. Chronic stress harms health.",
"Problem-focused coping changes the source; emotion-focused coping manages feelings. No single strategy fits everyone.",
"Be kind to yourself in hard times, rest, eat well and take short breaks."]];

// [chapter, question, correct, wrong, wrong, wrong]
D.kinds=[
[6,"Jun has an exam, so he makes a study timetable. What kind of coping is this?","Problem-focused","Emotion-focused","Avoidance","Self-compassion"],
[6,"Mia calls a friend to talk out her feelings. What kind of coping is this?","Emotion-focused","Problem-focused","Cost-benefit analysis","Time management"],
[6,"A student is nervous but excited before a dance contest. What kind of stress is this?","Good stress","Distress","Chronic stress","Exhaustion"],
[6,"After months of pressure, Leo has no energy left and keeps getting sick. What GAS stage is this?","Exhaustion","Alarm","Resistance","Recovery"],
[4,"Ana notices her method is not working, checks why and changes it. What kind of learner is she?","Reflective","Tacit","Aware","Unaware"],
[4,"Ben studies without ever thinking about how he learns. What kind of learner is he?","Tacit","Aware","Reflective","Strategic"],
[5,"“I’m just not a math person, so why try?” What kind of mindset is this?","Fixed mindset","Growth mindset","High self-efficacy","Goal commitment"],
[5,"Carla tries public speaking after seeing a classmate like her succeed. What source of self-efficacy is this?","Vicarious experience","Mastery experience","Verbal persuasion","Physiological state"],
[5,"A coach says “You can do this!” and the player believes it more. What source is this?","Verbal persuasion","Mastery experience","Vicarious experience","Emotional state"],
[2,"Someone mocks a neighbor’s promotion and tries to pull them down. What trait is this?","Crab mentality","Ningas kugon","Bayanihan","Bahala na"],
[2,"Rico starts a project eagerly, then loses interest within days. What trait is this?","Ningas kugon","Mañana habit","Colonial mentality","Filipino time"],
[2,"Neighbors help carry a family’s house without asking for pay. What value is this?","Bayanihan","Hospitality","Self-sacrifice","Pride"],
[3,"A shy user posts harsh comments from an anonymous account. What concept explains this?","Online disinhibition effect","Extended self","Digital etiquette","Privacy first"],
[0,"A Muslim fasts from dawn to sunset during Ramadan. What pillar is this?","Sawm","Zakat","Salat","Hajj"],
[1,"A patient finds purpose by caring for a loved one despite hardship. What source of meaning is this?","Love","Power","Pleasure","Wealth"]];

// Extra trivia. "Beyond the reviewer" facts may not be on your exam.
[[ "The five pillars of Islam are Shahadah, Salat, Zakat, Sawm and Hajj.","Samatha and Vipassana are the two main types of Buddhist meditation.","Shavuot is connected with the giving of the Torah.","Beyond the reviewer: the title “Buddha” means “Awakened One”.","Beyond the reviewer: Judaism, Christianity and Islam are often called the Abrahamic religions."],
["Soma, psyche and noos make up the whole person in logotherapy.","Guilt can be turned into a chance to change for the better.","Beyond the reviewer: Frankl’s book Man’s Search for Meaning first appeared in 1946.","Beyond the reviewer: Frankl was born in Vienna in 1905."],
["“Po” and “opo” are used to show respect.","“Kung may tiyaga, may nilaga” is a proverb about perseverance.","Beyond the reviewer: June 12, 1898 marks the declaration of Philippine independence.","Beyond the reviewer: Manny Pacquiao won world titles in eight weight divisions.","Beyond the reviewer: August is Buwan ng Wika."],
["Digital etiquette means treating people online as you would in person.","Van Dijck (2008) saw profiles as idealized views of ourselves.","Beyond the reviewer: John Suler’s paper on online disinhibition appeared in 2004.","Beyond the reviewer: the trail of data you leave online is called a digital footprint."],
["Skimming focuses on titles, headings, keywords, introduction and conclusion.","The Strategic learner is the most metacognitively advanced type.","Beyond the reviewer: John Flavell is credited with popularizing the term “metacognition” in the 1970s."],
["Locke’s goal-setting research began in the mid-1960s.","Watching someone like you succeed is called a vicarious experience.","Beyond the reviewer: George Doran’s 1981 SMART list used “Assignable” for A.","Beyond the reviewer: Dweck’s book Mindset was published in 2006."],
["The GAS order is alarm, resistance, exhaustion.","Epinephrine raises heart rate and blood pressure.","Mini-breaks last 5 to 10 minutes.","Beyond the reviewer: positive, motivating stress is often called eustress.","Beyond the reviewer: cortisol is made by the adrenal glands."]
].forEach(function(list,i){D.trivia[i]=D.trivia[i].concat(list);});
