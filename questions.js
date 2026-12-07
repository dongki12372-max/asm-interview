// Question bank for mock.html. Format: { id, part: "pre"|"post"|"closing", by: "ken"|"maya", text, simple }
// "simple" is the easier wording read on the second "Could you repeat that?".
// "len" is the expected answer length used for grading: "short" (10-30 s), none = normal (20-60 s), "long" (40-90 s).
window.QUESTIONS = [
  // ---- Part 1: before the presentation — Ken ----
  { id: "pre-k1", len: "short", part: "pre", by: "ken", text: "Please introduce yourself briefly.", simple: "Please tell us a little about yourself." },
  { id: "pre-k2", part: "pre", by: "ken", text: "Why did you apply to ASM?", simple: "Why do you want to work at ASM?" },
  { id: "pre-k3", part: "pre", by: "ken", text: "Why are you interested in PEALD in particular?", simple: "Why do you like PEALD? What is interesting about it for you?" },
  { id: "pre-k4", part: "pre", by: "ken", text: "Why Japan? Why Tokyo and not ASM Korea?", simple: "Why do you want to work in Japan? ASM also has an office in Korea." },
  { id: "pre-k5", part: "pre", by: "ken", text: "What do you know about ASM and our products?", simple: "What does ASM make? Tell us what you know." },
  { id: "pre-k6", len: "short", part: "pre", by: "ken", text: "Where do you see yourself in five years?", simple: "What do you want to be doing five years from now?" },
  { id: "pre-k7", len: "short", part: "pre", by: "ken", text: "Are you comfortable relocating to Tokyo? Do you have any concerns?", simple: "Is it okay for you to move to Tokyo? Are you worried about anything?" },
  { id: "pre-k8", len: "short", part: "pre", by: "ken", text: "Do you speak Japanese? Are you willing to learn?", simple: "Can you speak Japanese? Will you study Japanese?" },
  { id: "pre-k9", part: "pre", by: "ken", text: "How do you feel about working in an English-speaking, multicultural team?", simple: "Our team uses English and has people from many countries. Is that okay for you?" },
  { id: "pre-k10", part: "pre", by: "ken", text: "What are your strengths and weaknesses?", simple: "What are you good at? And what is difficult for you?" },
  { id: "pre-k11", len: "short", part: "pre", by: "ken", text: "When could you start?", simple: "When can you start working with us?" },

  // ---- Part 1: before the presentation — Maya ----
  { id: "pre-m1", part: "pre", by: "maya", text: "Your background is in etching. Why do you want to move to deposition?", simple: "You worked on etching. Why do you want to work on deposition now?" },
  { id: "pre-m2", len: "short", part: "pre", by: "maya", text: "In one or two sentences, what was your master's research about?", simple: "Please explain your master's research very shortly." },
  { id: "pre-m3", part: "pre", by: "maya", text: "What instruments and diagnostic tools have you used yourself?", simple: "Which machines and measurement tools did you use by yourself?" },
  { id: "pre-m4", part: "pre", by: "maya", text: "Can you explain the ALD cycle? What makes it self-limiting?", simple: "What are the steps in one ALD cycle? Why does the reaction stop by itself?" },
  { id: "pre-m5", part: "pre", by: "maya", text: "What is the difference between thermal ALD and PEALD?", simple: "How is thermal ALD different from plasma ALD?" },
  { id: "pre-m6", part: "pre", by: "maya", text: "Why does PEALD allow a lower thermal budget?", simple: "Why can PEALD work at a lower temperature?" },
  { id: "pre-m7", part: "pre", by: "maya", text: "How are ALE and ALD related?", simple: "What is similar between ALE and ALD?" },
  { id: "pre-m8", part: "pre", by: "maya", text: "What is DOE? Have you used it?", simple: "Do you know design of experiments, DOE? Did you use it?" },
  { id: "pre-m9", part: "pre", by: "maya", text: "What is the difference between CCP and ICP?", simple: "How is a CCP plasma different from an ICP plasma?" },
  { id: "pre-m10", part: "pre", by: "maya", text: "What programming or software skills do you have?", simple: "Can you write programs? Which software can you use?" },

  // ---- Part 2: after the presentation — Maya ----
  { id: "post-m1", len: "long", part: "post", by: "maya", text: "Thank you for the presentation. What exactly was your own contribution, compared with your seniors' work?", simple: "Thank you for the presentation. Which part did you do yourself, and which part did your seniors do?" },
  { id: "post-m2", part: "post", by: "maya", text: "What was the innovative part of your research?", simple: "What was new in your research?" },
  { id: "post-m3", part: "post", by: "maya", text: "How much of this work did you do independently?", simple: "How much of this work did you do alone?" },
  { id: "post-m4", part: "post", by: "maya", text: "What is \"dragging decrease\", and how is it different from over-etching?", simple: "Please explain dragging decrease. Is it different from over-etching?" },
  { id: "post-m5", len: "long", part: "post", by: "maya", text: "How did you find the root cause? Why did it take about a year?", simple: "How did you find the real cause of the problem? Why did it take one year?" },
  { id: "post-m6", part: "post", by: "maya", text: "Why didn't the helium leak test detect the problem?", simple: "You did a helium leak test. Why did it not find the problem?" },
  { id: "post-m7", part: "post", by: "maya", text: "How did you identify the cause of the over-etching?", simple: "How did you find what caused the over-etching?" },
  { id: "post-m8", part: "post", by: "maya", text: "What is the role of oxygen in a fluorocarbon plasma?", simple: "What does oxygen do in a fluorocarbon plasma?" },
  { id: "post-m9", len: "long", part: "post", by: "maya", text: "Why did you change the QMS orifice? What else did you change in the sampling setup?", simple: "Why did you use a different orifice for the QMS? Did you change anything else?" },
  { id: "post-m10", part: "post", by: "maya", text: "How do you define etch per cycle, and how did you decide the saturation point?", simple: "What is etch per cycle? How did you decide where it saturates?" },
  { id: "post-m11", part: "post", by: "maya", text: "Where does the SiO2 to Si3N4 selectivity come from in your process?", simple: "Why does your process etch oxide more than nitride?" },
  { id: "post-m12", len: "long", part: "post", by: "maya", text: "How do you know your process is really ALE? How did you check self-limiting behavior?", simple: "How can you show that your process is really ALE? How did you check that it stops by itself?" },
  { id: "post-m13", part: "post", by: "maya", text: "Why did you lower the bias power from 30 watts to 10 watts?", simple: "Why did you use 10 watts of bias power instead of 30 watts?" },
  { id: "post-m14", part: "post", by: "maya", text: "How reproducible is the process now?", simple: "If you run the process again, do you get the same result now?" },
  { id: "post-m15", part: "post", by: "maya", text: "If you could redo this research, what would you do differently?", simple: "If you started this research again, what would you change?" },
  { id: "post-m16", part: "post", by: "maya", text: "How does an in situ ellipsometer work, and what are its limitations?", simple: "How does an in situ ellipsometer measure thickness? What can it not do well?" },
  { id: "post-m17", part: "post", by: "maya", text: "How does a cut-off probe measure electron density?", simple: "How can a cut-off probe tell you the electron density?" },
  { id: "post-m18", part: "post", by: "maya", text: "If you had to evaluate a PEALD film, which measurements would you use?", simple: "You made a PEALD film. How would you check if it is a good film?" },
  { id: "post-m19", part: "post", by: "maya", text: "How does plasma affect conformality in high aspect ratio structures?", simple: "In deep and narrow holes, how does plasma change film coverage?" },
  { id: "post-m20", len: "long", part: "post", by: "maya", text: "Suppose growth per cycle suddenly drops by ten percent. How would you troubleshoot it?", simple: "Growth per cycle is suddenly ten percent lower. What would you check first?" },
  { id: "post-m21", len: "long", part: "post", by: "maya", text: "How would you develop a new PEALD process from scratch?", simple: "You need to make a new PEALD process. What steps would you take?" },
  { id: "post-m22", part: "post", by: "maya", text: "How does chamber wall condition affect reproducibility?", simple: "Can the chamber wall change your results? How?" },

  // ---- Part 2: after the presentation — Ken ----
  { id: "post-k1", part: "post", by: "ken", text: "You said you have no ALD experience. How will you catch up?", simple: "You have not done ALD before. How will you learn it quickly?" },
  { id: "post-k2", len: "long", part: "post", by: "ken", text: "Tell me about your biggest failure and what you learned from it.", simple: "What was your biggest mistake or failure? What did you learn?" },
  { id: "post-k3", len: "long", part: "post", by: "ken", text: "Tell me about a disagreement with a colleague. How did you resolve it?", simple: "Did you ever have a different opinion from a coworker? What did you do?" },
  { id: "post-k4", len: "long", part: "post", by: "ken", text: "Describe a time you persuaded someone with data.", simple: "Tell me about a time you used data to change someone's mind." },
  { id: "post-k5", len: "long", part: "post", by: "ken", text: "How did you handle a tight deadline?", simple: "Tell me about a time you had very little time. What did you do?" },
  { id: "post-k6", part: "post", by: "ken", text: "How do you report a result when you are not sure about the cause?", simple: "You got a result, but you don't know why. How do you tell your boss?" },
  { id: "post-k7", len: "long", part: "post", by: "ken", text: "Tell me about the chamber control software you built. Why did you build it?", simple: "You made software to control the chamber. What does it do, and why did you make it?" },
  { id: "post-k8", part: "post", by: "ken", text: "How do you work with junior members?", simple: "How do you help and work with younger lab members?" },
  { id: "post-k9", len: "short", part: "post", by: "ken", text: "This role may involve customer support and business travel. Are you comfortable with that?", simple: "In this job you may visit customers and travel for work. Is that okay?" },
  { id: "post-k10", part: "post", by: "ken", text: "What kind of manager or team helps you do your best work?", simple: "What kind of boss or team is best for you?" },
  { id: "post-k11", len: "short", part: "post", by: "ken", text: "Are you interviewing with other companies?", simple: "Are you also applying to other companies?" },
  { id: "post-k12", len: "short", part: "post", by: "ken", text: "What are your salary expectations?", simple: "How much salary do you want?" },

  // ---- Closing ----
  { id: "closing-k1", part: "closing", by: "ken", text: "Do you have any questions for us?", simple: "Do you want to ask us anything?" }
];
