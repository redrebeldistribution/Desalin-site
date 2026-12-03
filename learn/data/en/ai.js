DATA.ai = {
  units: [
    {
      id: "a1",
      t: "What is AI?",
      s: "Rules versus learning from data, and the AI you already use every day",
      goals: [
        "I can explain the difference between a program that follows rules and a system that learns from data.",
        "I can name at least four everyday tools that use AI and say what each one does.",
        "I can explain that AI is a tool made by people, not a thinking person."
      ],
      body: `<p><b>Artificial intelligence (AI)</b> is the name for computer systems that do tasks we usually connect with human thinking: recognising faces, understanding speech, translating, recommending, answering questions. AI does not "think" or "feel" like a person. It is a tool built by people, using maths and lots of examples.</p>
<h4>Two ways to make a computer do a task</h4>
<table>
<tr><th></th><th>Rules (classic program)</th><th>Learning from data (machine learning)</th></tr>
<tr><td>How it works</td><td>A programmer writes every step: "IF this, THEN do that".</td><td>The computer is shown many examples and finds the patterns itself.</td></tr>
<tr><td>Good for</td><td>Clear tasks with exact rules: a calculator, a timetable, a school fee total.</td><td>Fuzzy tasks that are hard to describe with rules: recognising a voice, a cat in a photo, handwriting.</td></tr>
<tr><td>Mistakes</td><td>Only if the rules are wrong.</td><td>Can make mistakes even when it seems confident, especially on examples unlike the ones it learned from.</td></tr>
</table>
<p>Most modern AI uses <b>machine learning</b>: it learns from data instead of following only hand-written rules. An <b>algorithm</b> is a list of steps for solving a problem. A <b>model</b> is what you get after a learning algorithm has studied the data.</p>
<div class="ex"><b>Example 1: Rules</b><br>A program decides if a student passes: IF average is 5 or more out of 10, THEN "pass", ELSE "repeat". A person wrote the rule. The computer never learns anything new; it just follows the rule.</div>
<div class="ex"><b>Example 2: Learning from data</b><br>A phone keyboard suggests your next word. Nobody wrote a rule for every sentence. The system studied huge amounts of text and learned which words often come after others, so after "Good" it may suggest "morning".</div>
<h4>AI in everyday life</h4>
<ul>
<li><b>Maps and navigation</b>: estimate traffic and the fastest route from many phones' movement data.</li>
<li><b>Translation</b>: turn a sentence from French into English (or Kreyòl) after learning from millions of translated sentences.</li>
<li><b>Recommendations</b>: video and music apps suggest what to watch next based on what you and similar people chose before.</li>
<li><b>Voice assistants</b>: turn your speech into text, guess what you want, and answer.</li>
<li><b>Spam filters</b>: put suspicious messages in a separate folder.</li>
<li><b>Photo apps</b>: find faces or group pictures by place.</li>
</ul>
<div class="try"><b>Your turn</b><br>Decide whether each task is better done with <b>rules</b> or with <b>learning from data</b>:<br>a) Adding up the price of 3 items in a shop.<br>b) Recognising which bird is in a photo.<br>c) Converting 100 gourdes into another currency at a fixed rate.<br>d) Understanding a person who speaks quickly with background noise.
<details><summary>Answer</summary>a) Rules (exact maths). b) Learning from data (birds look different in every photo). c) Rules (one fixed formula). d) Learning from data (voices and noise vary too much to write rules for every case).</details></div>
<div class="tip"><b>Tip:</b> "Smart" does not mean "always right". AI is very good at the patterns in its training data and can be poor outside them. Always ask: what data did it learn from?</div>`,
      quiz: [
        ["Which best describes artificial intelligence?", ["A computer that has feelings like a human", "Computer systems that do tasks linked to human thinking, often by learning from data", "Any machine that uses electricity", "A robot that looks like a person"], 1, "AI is about tasks like recognising, predicting and translating. It does not need a body and does not have feelings."],
        ["A calculator adds 25 + 17. What kind of system is this?", ["Machine learning", "A voice assistant", "A rule-based program", "A recommendation system"], 2, "Adding follows exact rules written by programmers. No learning from examples is needed."],
        ["Why is machine learning used to recognise handwriting?", ["Because handwriting is different for every person and hard to describe with exact rules", "Because it is cheaper to use paper", "Because rules are illegal", "Because computers cannot follow rules"], 0, "Handwriting varies a lot, so it is easier to learn the patterns from many examples than to write every rule."],
        ["A music app suggests a new song you might like. What is it probably using?", ["A fixed timetable", "A random number only", "A calculator", "Patterns from what you and similar listeners chose before"], 3, "Recommendation systems learn from past choices of many users to predict what you might like."],
        ["Which statement is true?", ["AI is always correct because it is a computer", "AI can make mistakes, especially on cases unlike its training data", "AI learns without any data", "AI only exists in films"], 1, "AI learns patterns from data. When a new case looks very different from its examples, it can be wrong."]
      ],
      explain: "Explain to a younger cousin the difference between a computer following rules and a computer learning from examples. Use one everyday example for each."
    },
    {
      id: "a2",
      t: "How machines learn",
      s: "Data, patterns, training and testing, and being the algorithm yourself",
      goals: [
        "I can describe the steps of machine learning: collect data, train, test, use.",
        "I can explain why we test a model on examples it has never seen.",
        "I can classify examples by hand using simple features, like a machine learning model."
      ],
      body: `<p>Machine learning works a bit like learning to recognise ripe mangoes: after seeing many mangoes and being told "ripe" or "not ripe", you notice the clues (colour, softness, smell). A computer does something similar, but with numbers.</p>
<h4>The steps</h4>
<ol>
<li><b>Collect data</b>: many examples. Each example has <b>features</b> (measurable clues) and often a <b>label</b> (the correct answer).</li>
<li><b>Train</b>: the algorithm looks for <b>patterns</b> that connect the features to the labels. The result is a <b>model</b>.</li>
<li><b>Test</b>: we give the model new examples it has <b>never seen</b> and check how many it gets right. This tells us if it really learned, or only memorised.</li>
<li><b>Use and improve</b>: the model makes predictions. People check its errors and add better data.</li>
</ol>
<div class="ex"><b>Example 1: Spam filter</b><br>Data: 10,000 messages, each labelled "spam" or "not spam". Features: does it contain "you won", many links, an unknown sender? Training: the model learns that "you won" plus many links often means spam. Testing: on 2,000 new messages it is right 1,900 times, so its <b>accuracy</b> is 1,900 / 2,000 = 95%.</div>
<div class="ex"><b>Example 2: Why testing on new data matters</b><br>A student memorises the answers to last year's test without understanding. On last year's test: 100%. On a new test: 40%. A model can do the same thing ("overfitting"). That is why we always keep some data aside for testing.</div>
<h4>Good data matters</h4>
<p>A model can only learn what is in its data. If the data is too small, has wrong labels, or only shows some kinds of examples, the model will make more mistakes. "Garbage in, garbage out."</p>
<div class="try"><b>Your turn: be the algorithm</b><br>Training data (fruit, features, label):<br>
<table><tr><th>Fruit</th><th>Colour</th><th>Soft?</th><th>Label</th></tr>
<tr><td>1</td><td>yellow-orange</td><td>yes</td><td>ripe</td></tr>
<tr><td>2</td><td>green</td><td>no</td><td>not ripe</td></tr>
<tr><td>3</td><td>yellow-orange</td><td>yes</td><td>ripe</td></tr>
<tr><td>4</td><td>green</td><td>no</td><td>not ripe</td></tr>
<tr><td>5</td><td>green-yellow</td><td>a little</td><td>not ripe</td></tr>
<tr><td>6</td><td>orange</td><td>yes</td><td>ripe</td></tr></table>
On paper: 1) Write one rule that fits all 6 examples. 2) Use your rule to label these test fruits: A (orange, soft), B (green, hard), C (yellow-orange, not soft). 3) Which test fruit is hardest, and what extra data would help?
<details><summary>Answer</summary>1) Example rule: "If it is soft AND yellow-orange or orange, it is ripe; otherwise not ripe." 2) A: ripe. B: not ripe. C: your rule says "not ripe", but this case never appeared in training, so you are unsure. 3) C is hardest. More examples of yellow-orange fruits that are not soft (and their true labels), or a new feature like smell, would help. This is exactly the problem real models have with unusual cases.</details></div>
<div class="tip"><b>Common mistake:</b> thinking high accuracy on the training data proves the model is good. Only results on <b>new</b> test data show that.</div>`,
      quiz: [
        ["In machine learning, what is a label?", ["The brand name of the computer", "The correct answer attached to a training example", "The colour of the screen", "The name of the programmer"], 1, "Labels like 'spam' or 'ripe' tell the algorithm the right answer during training."],
        ["Why do we test a model on examples it has never seen?", ["To make the computer faster", "Because training data is always wrong", "To check that it learned general patterns and did not just memorise", "Because testing is required by law"], 2, "Good results on new data show the model can generalise, like a student who truly understands."],
        ["A model is right on 45 out of 50 test examples. What is its accuracy?", ["90%", "45%", "95%", "5%"], 0, "45 / 50 = 0.9 = 90%."],
        ["Which data would probably train the WORST model for recognising ripe mangoes?", ["2,000 photos of mangoes at all stages, correctly labelled", "1,000 photos from different markets and lighting", "Photos labelled by experienced farmers", "20 photos, all of green mangoes, some with wrong labels"], 3, "Too few examples, only one kind, and wrong labels: the model cannot learn the real pattern."],
        ["What is a feature?", ["A measurable clue used to make a prediction, such as colour or size", "The final answer of the model", "A type of computer screen", "An advertisement"], 0, "Features are the inputs the model uses to find patterns."]
      ],
      explain: "Using the mango activity, explain the four steps of machine learning and why testing on new examples is important."
    },
    {
      id: "a3",
      t: "Chatbots and large language models",
      s: "Predicting the next word, and why a chatbot can sound sure and still be wrong",
      goals: [
        "I can explain in simple words how a large language model produces text by predicting likely next words.",
        "I can explain what a 'hallucination' is and why it happens.",
        "I can list situations where I must double-check a chatbot's answer."
      ],
      body: `<p>A <b>chatbot</b> is a program you can talk to in normal language. Many modern chatbots are built on a <b>large language model (LLM)</b>: a model trained on an enormous amount of text from books, websites and other sources.</p>
<h4>How it writes: predicting the next word</h4>
<p>During training, the model plays a giant game of "guess the next word" billions of times. It learns which words (or pieces of words) are likely to follow others. When you ask a question, it builds an answer one piece at a time, each time choosing a likely next piece based on everything before it.</p>
<div class="ex"><b>Example 1: Guess the next word</b><br>"The capital of Haiti is ..." The most likely next word is "Port-au-Prince", because that sentence appears many times in the training text. Here, likely and true are the same.</div>
<div class="ex"><b>Example 2: A hallucination</b><br>A student asks a chatbot for "three books written about the history of my small village". The model produces three titles with authors and years. They sound real, but the student cannot find them anywhere: the model invented them. Text that <b>sounds likely</b> is not always <b>true</b>.</div>
<h4>Why chatbots can be confidently wrong</h4>
<ul>
<li>The model is built to produce text that sounds right, not to check facts in a database.</li>
<li>Its training data has errors, gaps and old information, and may know little about small places or recent events.</li>
<li>It often uses the same confident tone whether it is right or wrong.</li>
<li>Small changes in how you ask can change the answer.</li>
</ul>
<p>An invented fact, quote, source, number or event is called a <b>hallucination</b>. Some chatbots can search the web or show sources, which helps, but you must still check those sources yourself.</p>
<p>Chatbots are still very useful: explaining ideas in different ways, giving practice questions, helping organise your thoughts, or suggesting a first draft that you then improve.</p>
<div class="try"><b>Your turn</b><br>For each request, say whether you can trust the chatbot answer as it is, or must check it: <br>a) "Give me 5 ideas for a science fair project."<br>b) "What did the Minister of Education say yesterday?"<br>c) "Give me the exact date and page number of a quote about Dessalines."<br>d) "Explain photosynthesis more simply."
<details><summary>Answer</summary>a) Fine as ideas; you choose and check if they are safe and possible. b) Must check: recent news may be missing or invented. c) Must check carefully: exact dates, quotes and page numbers are common hallucinations. d) Usually helpful, but compare with your textbook to be sure it is correct.</details></div>
<div class="tip"><b>Tip:</b> The more exact the answer (names, numbers, dates, quotes, references, laws, medicine), the more you must verify it with a reliable source.</div>`,
      quiz: [
        ["How does a large language model produce an answer?", ["It looks up the one correct answer in a big database every time", "It predicts likely next pieces of text, one after another, based on patterns learned in training", "A person types every answer in real time", "It copies the first website it finds"], 1, "LLMs generate text by repeatedly predicting likely next words from patterns in their training data."],
        ["What is a 'hallucination' in AI?", ["When the screen flickers", "When the AI refuses to answer", "When the AI gives invented information that sounds believable", "When the AI speaks with a voice"], 2, "A hallucination is false content, such as a fake source or wrong date, presented as if it were true."],
        ["Why can a chatbot sound confident but be wrong?", ["It is trained to produce text that sounds right, not to check every fact", "It is lying on purpose to trick you", "Computers cannot write sentences", "It always knows when it is wrong"], 0, "Fluent, confident text is what the model learned to produce; confidence is not proof of truth."],
        ["Which answer from a chatbot most needs checking?", ["A list of ideas for a poem", "A simpler explanation of a word", "A suggested title for your story", "A quote with an author's name, date and page number"], 3, "Exact quotes, dates and references are easy to invent and must be verified."],
        ["A chatbot gives you a source link. What should you do?", ["Trust it, since it gave a link", "Open the source and check that it exists and really says what the chatbot claims", "Ignore all links forever", "Copy it into your homework without reading"], 1, "Sources can be wrong, misread or made up. Always open and read them yourself."]
      ],
      explain: "Explain to a friend how a chatbot writes its answers and give them two rules for deciding when to double-check what it says."
    },
    {
      id: "a4",
      t: "Using AI well",
      s: "Good prompts, asking for explanations, AI as a tutor, and honesty at school",
      goals: [
        "I can write a clear prompt that gives context, a task and the format I want.",
        "I can use AI to help me understand and practise, not to do my work for me.",
        "I can explain my school's honesty rules and when I must say that I used AI."
      ],
      body: `<p>A <b>prompt</b> is what you type to an AI tool. Better prompts give better help. But the most important question is not "how do I get the answer?" It is "how do I <b>learn</b>?"</p>
<h4>A good prompt has 4 parts</h4>
<ol>
<li><b>Who you are / context</b>: "I am in 8th grade and I am studying fractions."</li>
<li><b>The task</b>: "Explain how to add fractions with different denominators."</li>
<li><b>How</b>: "Use a simple example with food, step by step."</li>
<li><b>Format and limits</b>: "Then give me 3 practice questions without the answers."</li>
</ol>
<div class="ex"><b>Example 1: Weak versus strong prompt</b><br>Weak: "fractions"<br>Strong: "I am 13 and I don't understand how to add 1/3 + 1/4. Explain the idea step by step with a pizza example. Then give me 2 similar questions and wait for my answers before correcting them."</div>
<div class="ex"><b>Example 2: Tutor, not cheater</b><br>Homework: write a paragraph about why rivers flood.<br>Cheating: "Write my paragraph about floods." Then copying it.<br>Learning: "Ask me 4 questions to help me think about why rivers flood." Then you write your own paragraph and ask: "What is unclear in my paragraph? Do not rewrite it, just give me 2 tips."</div>
<h4>Ways AI can help you learn</h4>
<ul>
<li>Explain a difficult idea in a different way, or in your own language.</li>
<li>Quiz you before a test and explain your mistakes.</li>
<li>Give feedback on your draft (you make the changes).</li>
<li>Help you plan: break a big project into small steps.</li>
</ul>
<h4>School honesty</h4>
<p>Your teacher wants to see <b>your</b> thinking. Handing in AI-written work as your own is dishonest, just like copying a classmate. Rules are different in each school and for each task, so:</p>
<ul>
<li>Ask your teacher if AI is allowed for this task, and how.</li>
<li>If you used AI, say how ("I used a chatbot to quiz me" or "to check my spelling").</li>
<li>Never use AI during a test unless the teacher says so.</li>
</ul>
<p>Remember: if AI does all the work, your brain does not get the practice, and you will struggle on the exam where there is no AI.</p>
<div class="try"><b>Your turn</b><br>Rewrite this prompt so it helps you learn instead of giving you the answer: "Solve 2x + 5 = 17."
<details><summary>Answer</summary>Example: "I am in 8th grade. I want to learn to solve equations like 2x + 5 = 17. Do not give me the final answer. Give me a hint for the first step, then wait. After I try, tell me if I am right and explain any mistake." (You should find x = 6.)</details></div>
<div class="tip"><b>Tip:</b> A good test: could you explain your work to your teacher without the AI? If not, you have not learned it yet.</div>`,
      quiz: [
        ["Which prompt is most likely to help you learn?", ["\"Do my homework\"", "\"Explain the steps to find the area of a triangle with an example, then give me 2 questions to try\"", "\"Answer\"", "\"Write everything for me\""], 1, "It gives context, a clear task and asks for practice, so you do the thinking."],
        ["What is a prompt?", ["The instruction or question you give to an AI tool", "A type of virus", "The AI's final grade", "A computer part"], 0, "A prompt is your input; clearer prompts usually give more useful replies."],
        ["Your teacher has not said whether AI is allowed for an essay. What should you do?", ["Use it secretly", "Copy a friend instead", "Ask the teacher what is allowed before using it", "Never write the essay"], 2, "Rules differ by school and task. Asking first is the honest choice."],
        ["Which use of AI is honest learning?", ["Handing in an AI-written story as your own", "Using a chatbot during a test without permission", "Asking AI to write all your answers", "Asking AI to quiz you and explain your mistakes before an exam"], 3, "Using AI as a practice partner builds your own skills."],
        ["Why is letting AI do all your homework a problem, even if you are not caught?", ["Your brain does not practise, so you will not have the skills when you need them", "AI homework is always longer", "Teachers like AI work more", "It uses too much paper"], 0, "Learning comes from your own effort; skipping it hurts you later."]
      ],
      explain: "Explain the difference between using AI as a tutor and using AI to cheat. Give one example of each and one good prompt."
    },
    {
      id: "a5",
      t: "Checking facts and spotting fakes",
      s: "Reliable sources, the SIFT method, AI images, video and deepfakes",
      goals: [
        "I can use the four SIFT moves to check a claim before I believe or share it.",
        "I can name signs that an image, audio or video might be AI-generated or edited.",
        "I can choose more reliable sources and compare several of them."
      ],
      body: `<p>AI can now create realistic text, images, voices and videos. Some are fun, but others are made to trick people. A <b>deepfake</b> is a fake video, image or audio that makes a real person seem to say or do something they never did. You need habits to check before you believe or share.</p>
<h4>The SIFT method</h4>
<ol>
<li><b>S - Stop.</b> Before reacting or sharing, pause. Does the post make you very angry, scared or excited? Strong emotion is a warning sign.</li>
<li><b>I - Investigate the source.</b> Who posted it? A known news organisation, a school, a ministry, or an unknown account created last week?</li>
<li><b>F - Find better coverage.</b> Search the claim. Do several reliable sources report the same thing?</li>
<li><b>T - Trace to the original.</b> Find where the quote, photo or video first came from. Was it cut, changed or taken from another event?</li>
</ol>
<div class="ex"><b>Example 1: A shocking message</b><br>A voice message says "Schools will close for 3 months, the Ministry announced it." Stop: it is alarming. Investigate: it was forwarded many times, no name. Find better coverage: no news site or official Ministry page mentions it. Conclusion: do not share; wait for an official announcement.</div>
<div class="ex"><b>Example 2: An old photo, new story</b><br>A photo of a flooded street is shared as "today in our city". A reverse image search shows the same photo online years ago, from another country. The photo is real, but the story is false.</div>
<h4>Signs of AI-made or edited media</h4>
<ul>
<li>Odd details: wrong number of fingers, melted or strange text on signs, mismatched earrings, blurry edges around hair.</li>
<li>Lighting or shadows that do not match.</li>
<li>In videos: lips not matching words, unnatural blinking, a flat or robotic voice.</li>
<li>No trusted source anywhere else has the same picture or video.</li>
</ul>
<p>Be careful: AI fakes are getting better, so these signs do not always appear. Checking the <b>source</b> and finding <b>other coverage</b> is more reliable than looking for mistakes in the picture.</p>
<h4>More reliable sources</h4>
<p>Official websites (ministries, health organisations, universities), established news media that correct their errors, encyclopedias and textbooks. Compare at least two independent sources.</p>
<div class="try"><b>Your turn</b><br>A video shows a famous singer saying she will give 50,000 gourdes to everyone who shares the video. Apply SIFT: write one action for each letter.
<details><summary>Answer</summary>S: stop, the promise is too good to be true and pushes you to share fast. I: check who posted it: is it the singer's verified account? F: search news and her official pages for this offer. T: try to find the original video; the voice may be fake or the clip taken from another speech. Most likely a scam or deepfake: do not share it and do not give any personal information.</details></div>
<div class="tip"><b>Tip:</b> If you are not sure, do not share. Sharing a false post, even as a joke, helps it spread.</div>`,
      quiz: [
        ["What does the S in SIFT stand for?", ["Share", "Search", "Stop", "Save"], 2, "The first move is to stop and not react or share right away."],
        ["What is a deepfake?", ["A very deep swimming pool", "A fake video, image or audio that makes a real person seem to say or do something they did not", "A broken phone", "A type of password"], 1, "Deepfakes use AI to imitate real people's faces or voices."],
        ["A photo is real but is from another country years ago, now shared as 'today here'. What is the problem?", ["The photo is taken out of context, so the story is false", "There is no problem, the photo is real", "The photo is a drawing", "The photo is too small"], 0, "Real images can be used to tell false stories. Tracing to the original reveals this."],
        ["What is the MOST reliable way to check a surprising claim?", ["Count how many likes it has", "Ask the person who forwarded it if they are sure", "Look only at whether the picture looks real", "Check whether several reliable, independent sources report it"], 3, "Likes and good-looking pictures prove nothing; independent reliable coverage does."],
        ["Why should you not rely only on visual clues like strange fingers to spot AI images?", ["Fingers are never wrong in photos", "AI tools are improving, so many fakes no longer show obvious mistakes", "Visual clues are illegal to use", "Only experts can see images"], 1, "As AI improves, checking the source and other coverage becomes more important."]
      ],
      explain: "Explain the SIFT method to your family and show how they could use it on a message forwarded in a group chat."
    },
    {
      id: "a6",
      t: "Bias and fairness",
      s: "Where bias comes from, how it shows up in AI, and how to question outputs",
      goals: [
        "I can explain how bias in data can lead to unfair AI results.",
        "I can describe common kinds of AI bias with general examples.",
        "I can ask good questions to check whether an AI output is fair."
      ],
      body: `<p><b>Bias</b> means a tendency to favour or disadvantage some people or ideas unfairly. AI learns from data made by people, so it can learn and even repeat human biases, often without anyone noticing.</p>
<h4>Where bias comes from</h4>
<ul>
<li><b>Missing groups in the data</b>: if a system learned mostly from one kind of people, it may work worse for others.</li>
<li><b>Past unfairness in the data</b>: if past decisions were unfair, a model trained on them can copy the unfairness.</li>
<li><b>Labels chosen by people</b>: the people labelling data bring their own opinions.</li>
<li><b>Language</b>: many AI tools learned mostly from a few large languages, so they may work less well in smaller languages such as Kreyòl.</li>
</ul>
<div class="ex"><b>Example 1: Recognising faces</b><br>Researchers have found that some face-recognition systems made more errors for people with darker skin and for women, when their training photos contained mostly lighter-skinned men. The fix starts with more balanced data and careful testing on all groups.</div>
<div class="ex"><b>Example 2: Copying past decisions</b><br>Imagine a company trains a model on 10 years of its hiring decisions. If in the past it mostly hired men, the model may learn that "man" predicts "good candidate" and rank women lower. Cases like this have been reported, and that is why automated decisions about people must be checked by humans.</div>
<div class="ex"><b>Example 3: Stereotypes in generated images</b><br>When asked for "a picture of a doctor" or "a picture of a nurse", some image generators have tended to show the same gender or skin colour again and again, repeating stereotypes found in their data.</div>
<h4>How to question an output</h4>
<ul>
<li>Who might be left out or treated differently by this answer?</li>
<li>Would the answer change if I changed the person's name, gender, region or language?</li>
<li>Does it describe my country or culture correctly, or with clichés?</li>
<li>Is a human checking important decisions (school, jobs, health, loans)?</li>
</ul>
<div class="try"><b>Your turn</b><br>A school wants an AI to choose which students get a scholarship. The model is trained only on data from students in the capital's private schools. List 2 possible problems and 2 ways to make it fairer.
<details><summary>Answer</summary>Problems: students from rural or public schools are missing from the data, so the model may score them unfairly; the model may favour things linked to money (like private tutoring) rather than effort or talent. Fairer: include data from many kinds of schools and regions; test results separately for each group; let a human committee make the final decision and allow students to appeal.</details></div>
<div class="tip"><b>Tip:</b> AI is not neutral just because it is a machine. It reflects its data and the choices of the people who built it.</div>`,
      quiz: [
        ["Why can an AI system be biased?", ["Machines dislike some people", "It learns from data and choices made by people, which can contain unfair patterns", "Electricity causes bias", "AI is always perfectly fair"], 1, "Bias usually comes from the data, the labels or the design choices."],
        ["A voice assistant understands some accents much better than others. What is a likely cause?", ["The microphone is broken", "People with those accents speak incorrectly", "Its training data had many more recordings of some accents than others", "Voice assistants cannot hear"], 2, "Groups that are under-represented in training data often get worse results."],
        ["A model trained on unfair past hiring decisions...", ["can repeat the same unfairness", "will automatically become fair", "cannot learn anything", "will only hire robots"], 0, "Models copy patterns in the data, including unfair ones."],
        ["Which question helps you check an AI answer for bias?", ["How fast did it answer?", "What colour is the screen?", "How long is the answer?", "Would the answer change if I changed the person's name, gender or region?"], 3, "Swapping these details is a simple way to test for unequal treatment."],
        ["What is one good way to reduce bias in an AI system?", ["Use data from only one group", "Test the system on many different groups and include diverse data", "Hide the results", "Remove all humans from decisions"], 1, "Balanced data, testing on all groups and human oversight reduce bias."]
      ],
      explain: "Explain, with one example, how bias can get into an AI system and what people can do about it."
    },
    {
      id: "a7",
      t: "Privacy and safety",
      s: "Protect your data, respect others, check age rules, and get help when needed",
      goals: [
        "I can list information I should never share with an AI tool or online.",
        "I can explain why I must check a tool's age rules and use it with a parent or teacher.",
        "I can say what to do if something online makes me uncomfortable."
      ],
      body: `<p>What you type into an AI tool may be stored, read by the company, or used to improve its systems. Once information is online, it is hard to delete. Protect yourself and others.</p>
<h4>Never share</h4>
<ul>
<li>Your full name with your address, school, phone number or exact location.</li>
<li><b>Passwords</b>, codes sent by SMS, bank or mobile-money PIN numbers.</li>
<li>ID numbers or photos of documents.</li>
<li>Private photos of yourself, or <b>photos of other people without their permission</b>.</li>
<li>Private information about friends or family (health, problems, secrets).</li>
</ul>
<div class="ex"><b>Example 1: Safe versus unsafe question</b><br>Unsafe: "I am Marie Joseph, I live at 12 Rue ... in Pétion-Ville, I go to ... school. Help me with my essay." Safe: "I am an 8th-grade student. Help me plan an essay about water in my region." You get the same help without giving away who you are.</div>
<div class="ex"><b>Example 2: Photos of others</b><br>A student uploads a classmate's photo to an app that changes faces, then shares the result as a joke. Even as a joke, this can hurt, humiliate or endanger the classmate, and in many places it can break rules or laws. Fake images of real people must never be made to mock or harm them.</div>
<h4>Age rules</h4>
<p>Many AI tools say in their terms that users must be at least 13 years old, and that users under 18 need a parent's or guardian's permission. Some tools have higher limits. Rules are different for each tool and can change, so:</p>
<ul>
<li>Check each tool's terms (age rules) before using it.</li>
<li>Use AI tools with a parent, guardian or teacher, especially at your age.</li>
<li>Use the school's approved tools when there are some.</li>
</ul>
<h4>If something makes you uncomfortable</h4>
<ul>
<li>Stop. Do not reply, do not send anything.</li>
<li>Keep evidence (screenshot) if it is safe to do so, but do not share it around.</li>
<li>Tell a trusted adult: a parent, teacher, school counsellor.</li>
<li>Use the block and report buttons.</li>
<li>Nobody, human or AI, has the right to ask you for secret photos or to keep secrets from your parents. That is a danger sign.</li>
</ul>
<div class="try"><b>Your turn</b><br>For each, write "OK" or "Do not share": a) your favourite subject; b) the code you just received by SMS; c) a photo of your friend at the beach; d) "I live in the South department"; e) your school's name and your class timetable.
<details><summary>Answer</summary>a) OK. b) Do not share (never share codes or passwords). c) Do not share without your friend's permission (and even then, think twice). d) Usually OK, it is general. e) Do not share: together they tell strangers exactly where to find you and when.</details></div>
<div class="tip"><b>Tip:</b> Before typing, ask: "Would I be OK if a stranger read this?" If not, do not type it.</div>`,
      quiz: [
        ["Which is safe to tell an AI tool?", ["Your password", "\"I am in 8th grade and I need help with fractions\"", "Your home address", "Your parents' bank PIN"], 1, "General information about your level helps the tool without identifying you."],
        ["What should you do before using a new AI app?", ["Check its age rules in the terms and use it with a parent or teacher", "Give it all your contacts", "Share it with strangers", "Nothing, all apps are for every age"], 0, "Age rules differ by tool; many need you to be at least 13 and need parental permission under 18."],
        ["Someone online asks you for private photos and says 'Do not tell your parents'. What should you do?", ["Send them so they stop asking", "Keep it secret", "Stop replying, block and report, and tell a trusted adult", "Ask a chatbot what to do and do nothing else"], 2, "This is a danger sign. Get help from a trusted adult right away."],
        ["Why is uploading a classmate's photo to a face-changing app a problem?", ["Photos are too big", "Apps cannot use photos", "It is always allowed", "It uses someone's image without permission and can hurt them"], 3, "Other people have the right to control their own image."],
        ["Why should you be careful about what you type into AI tools?", ["What you type may be stored and used by the company", "AI tools forget everything instantly in all cases", "Typing damages the keyboard", "AI tools cannot read text"], 0, "Your messages may be saved; assume they are not private."]
      ],
      explain: "Make a short list of rules for staying safe with AI tools and explain each rule to a younger student."
    },
    {
      id: "a8",
      t: "AI and the future",
      s: "Changing jobs, human skills, AI for your community, and ethics",
      goals: [
        "I can explain how AI may change jobs and which skills stay human.",
        "I can describe ways AI could help a community in Haiti, and its limits.",
        "I can discuss an ethical question about AI and give reasons for my view."
      ],
      body: `<p>AI will change how many people work and live. Some tasks will be done by machines, new jobs will appear, and many jobs will change. Nobody knows exactly how fast. What you can do is build skills that stay valuable.</p>
<h4>Jobs that change</h4>
<ul>
<li>Repetitive tasks (typing data, sorting forms, simple translations) are easier to automate.</li>
<li>Many jobs will use AI as a tool: a doctor checks an AI suggestion, an agronomist uses AI to read crop photos, a teacher prepares exercises faster.</li>
<li>New jobs appear: people who build, test, explain, repair and supervise AI systems, and who prepare good data.</li>
</ul>
<h4>Skills that stay human</h4>
<table>
<tr><th>Skill</th><th>Why it matters</th></tr>
<tr><td>Creativity</td><td>Imagining new ideas, art, solutions that fit your community.</td></tr>
<tr><td>Empathy</td><td>Understanding feelings, caring for people, building trust.</td></tr>
<tr><td>Judgment</td><td>Deciding what is right, true and important; checking AI.</td></tr>
<tr><td>Teamwork and communication</td><td>Working with others, solving conflicts, explaining clearly.</td></tr>
</table>
<p>Strong basics (reading, writing, maths, science) also matter more, not less: you need them to understand and check what AI says.</p>
<div class="ex"><b>Example 1: Agriculture</b><br>Apps exist that try to identify plant diseases from a photo of a leaf. A farmer in the Artibonite could get a first idea about a problem with rice or vegetables. But the app may be wrong for local varieties, so an agronomist or experienced farmer should confirm before spending money on treatment.</div>
<div class="ex"><b>Example 2: Health and language</b><br>AI can help translate health information into Kreyòl so more people understand it, or help a clinic organise appointments. But a translation of medical advice must be checked by a person who speaks Kreyòl well and knows health, because a small mistake could be dangerous. More good Kreyòl texts and recordings would help AI tools work better in Kreyòl.</div>
<h4>Ethics: questions to ask</h4>
<ul>
<li><b>Who benefits, and who could be harmed?</b></li>
<li><b>Who is responsible</b> when AI makes a mistake? (A person or company, never "the machine".)</li>
<li><b>Is it fair</b> for everyone, including people without internet or in rural areas?</li>
<li><b>Is it honest</b>: do people know when they are talking to AI or seeing AI-made content?</li>
<li><b>What about the environment</b>: large AI systems use a lot of electricity and water for data centres.</li>
</ul>
<div class="try"><b>Your turn</b><br>Choose one problem in your neighbourhood (for example: rubbish, water, getting information about vaccinations, learning to read). Write: 1) how AI might help; 2) one risk or limit; 3) which human skill is still needed.
<details><summary>Answer</summary>Example: Problem: families do not know vaccination dates. 1) A simple chatbot by SMS in Kreyòl could remind parents of dates and answer common questions. 2) Risk: wrong answers about health, and families without phones are left out; the information must come from the health centre. 3) Human skills: empathy and communication of health workers who talk with families, and judgment to check the messages. Many answers are possible.</details></div>
<div class="tip"><b>Tip:</b> You do not have to fear AI or worship it. Learn how it works, use it wisely, and keep thinking for yourself. The future needs people who can do both.</div>`,
      quiz: [
        ["Which task is MOST likely to be automated by AI?", ["Comforting a sad friend", "Leading a community meeting", "Copying data from paper forms into a computer", "Deciding the values of a family"], 2, "Repetitive, rule-like tasks are the easiest to automate."],
        ["Which skill is hardest for AI to replace?", ["Empathy: understanding and caring for others", "Sorting numbers", "Spell-checking", "Doing quick calculations"], 0, "Empathy, judgment and real human relationships remain human strengths."],
        ["An AI app says a farmer's plant has a disease. What is the wisest next step?", ["Buy every chemical it suggests immediately", "Ignore the app forever", "Delete the photo", "Confirm with an agronomist or experienced farmer before acting"], 3, "AI can give a first idea, but local experts should confirm, especially before spending money."],
        ["Who is responsible when an AI system causes harm?", ["Nobody, it was the machine", "The people and organisations that built, chose or used it", "The electricity company", "The internet"], 1, "Responsibility always belongs to people and organisations, not to the tool."],
        ["Why is it important to have more good texts and recordings in Kreyòl?", ["So AI tools can learn the language better and serve Kreyòl speakers well", "Because Kreyòl is the only language in the world", "To make computers slower", "It is not important"], 0, "AI learns from data; more quality Kreyòl data helps tools work better for Haitians."]
      ],
      explain: "Explain how AI might change one job you are interested in, and which human skills you want to build for the future."
    }
  ]
};
