/* ==========================================================
   BLACK HOLE — CORE ENGINE
   ========================================================== */

const BlackHole = {
  mcqLocked: false,
  activeScreen: null,

  dataset: [],
  currentItem: null,

  audio: {
    cancelToken: { cancel: false },
    generation: 0,
    current: null
  }
};

/* ==========================================================
   AUDIO CONTROL
   ========================================================== */

BlackHole.stopAllAudio = function () {
  BlackHole.audio.cancelToken.cancel = true;
  BlackHole.audio.generation++;

  if (BlackHole.audio.current) {
    try {
      BlackHole.audio.current.pause();
      BlackHole.audio.current.currentTime = 0;
    } catch (e) {}
  }
};

BlackHole.generationGuards = function () {
  BlackHole.audio.cancelToken.cancel = false;
  BlackHole.audio.generation++;
  BlackHole.audio.current = null;
};

BlackHole.playAudio = function (file) {
  if (!file) return;

  BlackHole.stopAllAudio();
  BlackHole.generationGuards();

  const audio = BlackHole.audio.current || new Audio();
  BlackHole.audio.current = audio;
  audio.src = file;

  audio.play().catch(() => {});
};

/* ==========================================================
   SCREEN SWITCHER
   ========================================================== */

BlackHole.show = function (id) {
  document.querySelectorAll(".blackhole-screen")
    .forEach(el => el.classList.remove("show"));

  document.getElementById(id)?.classList.add("show");
  BlackHole.activeScreen = id;
};

/* ==========================================================
   RANDOM PICK
   ========================================================== */

BlackHole.pickRandom = function () {
  const arr = BlackHole.dataset;
  const item = arr[Math.floor(Math.random() * arr.length)];
  BlackHole.currentItem = item;
  return item;
};

/* ==========================================================
   START
   ========================================================== */

BlackHole.start = function () {
  BlackHole.mcqLocked = false;
  BlackHole.currentItem = null;

  BlackHole.stopAllAudio();
  BlackHole.audio.cancelToken.cancel = false;
  BlackHole.audio.generation++;

  BlackHole.screen1();
};

/* ==========================================================
   SCREEN 1 — AUDIO ONLY
   ========================================================== */

BlackHole.screen1 = function () {
  BlackHole.show("blackHoleScreen1");

  const item = BlackHole.pickRandom();
  if (!item.audio) return;

  BlackHole.playAudio(item.audio);
};

/* ==========================================================
   SCREEN 2 — MCQ
   ========================================================== */

BlackHole.screen2 = function () {
  BlackHole.show("blackHoleScreen2");
  BlackHole.mcqLocked = false;

  const item = BlackHole.currentItem;
  const mcqBox = document.getElementById("blackHoleMcqContainer");
  mcqBox.innerHTML = "";

  const options = [...item.choices];

  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }

  options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "mcqBtn";
    btn.textContent = opt;

    btn.onclick = () => BlackHole.handleMCQ(opt);
    mcqBox.appendChild(btn);
  });
};

/* ==========================================================
   HANDLE MCQ
   ========================================================== */

BlackHole.handleMCQ = function (choice) {
  if (BlackHole.mcqLocked) return;
  BlackHole.mcqLocked = true;

  const item = BlackHole.currentItem;
  const correct = item.answer;

  const buttons = document.querySelectorAll("#blackHoleMcqContainer .mcqBtn");

  buttons.forEach(btn => {
    btn.disabled = true;
    const val = btn.textContent.trim();
    if (val === correct) btn.classList.add("correct");
    else btn.classList.add("wrong");
  });

  setTimeout(() => {
    BlackHole.screen3(choice === correct);
  }, 900);
};

/* ==========================================================
   SCREEN 3 — JUDGEMENT
   ========================================================== */

BlackHole.screen3 = function (isCorrect) {
  BlackHole.show("blackHoleScreen3");

  const item = BlackHole.currentItem;

  const live = document.getElementById("blackHoleLive");
  const hole = document.getElementById("blackHoleHole");

  document.getElementById("blackHoleEnglish").textContent =
    item.answer || "";

  document.getElementById("blackHoleJapanese").textContent =
    item.japanese || "";

  document.getElementById("blackHoleReveal").style.display = "block";

  if (isCorrect) {
    live.style.display = "block";
    hole.style.display = "none";
  } else {
    live.style.display = "none";
    hole.style.display = "block";

    const person = document.getElementById("fallingPerson");
    person.style.animation = "none";
    void person.offsetWidth;
    person.style.animation = "fallIntoHole 2.8s ease-in forwards";
  }
};

/* ==========================================================
   RESTART
   ========================================================== */

BlackHole.restart = function () {
  BlackHole.start();
};

/* ==========================================================
   BUTTON HOOKS
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("blackHoleNext1").onclick = () => BlackHole.screen2();
  document.getElementById("blackHoleRestartLive").onclick = () => BlackHole.restart();
  document.getElementById("blackHoleRestartHole").onclick = () => BlackHole.restart();
});

/* ==========================================================
   DATASET (BOTTOM OF FILE)
   ========================================================== */

const blackHoleDataset = [
  {
  id: "blackhole1",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole1.wav",
  choices: [
    "I greeted my boss politely in the morning.",
    "I casually said good morning to a friend.",
    "I greeted my boss at night with good evening."
  ],
  answer: "I greeted my boss politely in the morning.",
  japanese: "朝上司に会った時「おはようございます」と申しました。"
},



{
  id: "blackhole2",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole2.wav",
  choices: [
    "I introduced myself politely to the department chief for the first time.",
    "I casually greeted a coworker I already knew.",
    "I apologized to my boss for being late."
  ],
  answer: "I introduced myself politely to the department chief for the first time.",
  japanese: "はじめて部長に会ったとき、「はじめまして、ゴメズ・エリックと申します。よろしくお願いいたします」と言いました。"
},


{
  id: "blackhole3",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole3.wav",
  choices: [
    "At the end of the formal event, I politely took my leave.",
    "I interrupted the speaker in the middle of the presentation.",
    "I asked everyone to stay longer for an additional discussion."
  ],
  answer: "At the end of the formal event, I politely took my leave.",
  japanese: "大会の別れ際では、私が「失礼いたしました」と申し上げました。"
},





{
  id: "blackhole4",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole4.wav",
  choices: [
    "I expressed appreciation to a coworker for their hard work.",
    "I casually joked with a friend after the event.",
    "I asked my team to work overtime without warning."
  ],
  answer: "I expressed appreciation to a coworker for their hard work.",
  japanese: "同僚をねぎらうために、「お疲れさまでございました」と申し上げました。"
},





{
  id: "blackhole5",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole5.wav",
  choices: [
    "I greeted my department chief politely after not seeing him for a long time.",
    "I casually chatted with a coworker I see every day.",
    "I complained to my boss about recent workload issues."
  ],
  answer: "I greeted my department chief politely after not seeing him for a long time.",
  japanese: "久しぶりに部長にお会いした時、「ご無沙汰しております」と申し上げました。"
},





{
  id: "blackhole6",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole6.wav",
  choices: [
    "I introduced myself politely to someone connected to my husband.",
    "I casually greeted a neighbor I see every day.",
    "I asked a stranger for directions in an informal way."
  ],
  answer: "I introduced myself politely to someone connected to my husband.",
  japanese: "夫の関係者に名乗る場合は、ワタクシは夫の妻でございますと申しました。"
},




{
  id: "blackhole7",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole7.wav",
  choices: [
    "I politely thanked a stranger at my company for opening the door for me.",
    "I casually greeted a coworker I already knew well.",
    "I asked a visitor to wait outside in an informal tone."
  ],
  answer: "I politely thanked a stranger at my company for opening the door for me.",
  japanese: "会社で面識のない方に戸を開けていただいたので、私が「恐れ入ります」と申し上げました。"
},






{
  id: "blackhole8",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole8.wav",
  choices: [
    "I apologized formally after accidentally stepping on someone's foot at the company.",
    "I casually bumped into a friend and laughed it off.",
    "I ignored someone after accidentally stepping on their foot."
  ],
  answer: "I apologized formally after accidentally stepping on someone's foot at the company.",
  japanese: "会社で誰かの足を踏んでしまった時、ワタクシが「申し訳ございません」と申し上げました。"
},





{
  id: "blackhole9",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole9.wav",
  choices: [
    "I politely directed someone to the end of the line after they cut in.",
    "I ignored someone who stepped ahead of me in line.",
    "I scolded a coworker harshly for cutting in line."
  ],
  answer: "I politely directed someone to the end of the line after they cut in.",
  japanese: "会社で誰かが列を割り込んだ時、ワタシが「あちらが列の最後尾でございます」と申し上げました。"
},







{
  id: "blackhole10",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole10.wav",
  choices: [
    "I expressed formal gratitude after someone kindly lent me money when I was in need.",
    "I casually borrowed money from a friend without thanking them.",
    "I demanded financial help from a colleague in a rude manner."
  ],
  answer: "I expressed formal gratitude after someone kindly lent me money when I was in need.",
  japanese: "小遣いがなく困っていたところ、ある方が私にご親切でお金を貸してくださり、そのご厚意に対して御礼を申し上げました。"
},





{
  id: "blackhole11",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole11.wav",
  choices: [
    "I expressed gratitude to a nurse for kindly taking care of my mother.",
    "I ignored the nurse who was caring for my mother.",
    "I complained to the nurse about my mother's treatment."
  ],
  answer: "I expressed gratitude to a nurse for kindly taking care of my mother.",
  japanese: "病院で看護師の方が母にいろいろとお世話くださり、「いろいろとお世話になりました」と申し上げました。"
},






{
  id: "blackhole12",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole12.wav",
  choices: [
    "I offered my seat to my grandmother when I saw her passing by.",
    "I refused to give up my seat even when my grandmother walked past.",
    "I asked someone else to give up their seat for my grandmother."
  ],
  answer: "I offered my seat to my grandmother when I saw her passing by.",
  japanese: "わたしは祖母が通りかかるのをみると、すぐ席をゆずるために「どうぞおかけください」と申しました。"
},





{
  id: "blackhole13",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole13.wav",
  choices: [
    "I humbly told a stranger that I did not know the area when asked for directions.",
    "I gave incorrect directions even though I wasn’t sure.",
    "I ignored someone who asked me for directions."
  ],
  answer: "I humbly told a stranger that I did not know the area when asked for directions.",
  japanese: "だれかに道を聞かれたら、わたしがわからない場合は「すみません、わたしもこのあたりはよく存じておりません」と申します。"
},




{
  id: "blackhole14",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole14.wav",
  choices: [
    "I politely explained that the new clothes did not fit me when someone asked me to try them on.",
    "I agreed to try on the new clothes even though I knew they didn’t fit.",
    "I ignored the person who asked me to try on the new clothes."
  ],
  answer: "I politely explained that the new clothes did not fit me when someone asked me to try them on.",
  japanese: "だれかに新しい服の試着をお願いされたら、「大きさが合わなかったのでございます」と申します。"
},





{
  id: "blackhole15",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole15.wav",
  choices: [
    "I politely asked a person who looked unwell if something was wrong.",
    "I walked past a person who looked unwell without saying anything.",
    "I scolded a person who looked unwell for sitting on the ground."
  ],
  answer: "I politely asked a person who looked unwell if something was wrong.",
  japanese: "具合の悪そうな人に声をかけると「どうかなさいましたか」とお声がけします。"
},





{
  id: "blackhole16",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole16.wav",
  choices: [
    "I politely explained the directions while mentioning that it takes about fifteen minutes from here.",
    "I refused to give directions and walked away without helping.",
    "I told the person that I had no idea how long it would take."
  ],
  answer: "I politely explained the directions while mentioning that it takes about fifteen minutes from here.",
  japanese: "あるところに行く道をお教えしながら、「こちらから約十五分ほどでございます」と申しました。"
},





{
  id: "blackhole17",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole17.wav",
  choices: [
    "I politely asked whether takeout was allowed, and the employee confirmed that it was.",
    "I demanded takeout rudely without asking first.",
    "I insisted that takeout was forbidden even though I wasn’t sure."
  ],
  answer: "I politely asked whether takeout was allowed, and the employee confirmed that it was.",
  japanese: "レストランで食べ物をお持ち帰りしてもよろしいかと私がうかがうと、従業員が「はい、お持ち帰りでも大丈夫でございます」と申しました。"
},





{
  id: "blackhole18",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole18.wav",
  choices: [
    "I offered my heartfelt congratulations on their children's successful employment and wished them continued success.",
    "I ignored their children's achievement and said nothing about their future.",
    "I criticized their children's career choices and discouraged them."
  ],
  answer: "I offered my heartfelt congratulations on their children's successful employment and wished them continued success.",
  japanese: "お嬢様とご子息様のご就職、誠におめでとうございます。今後ますますのご活躍を心よりお祈り申し上げます。"
},





{
  id: "blackhole19",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole19.wav",
  choices: [
    "I offered birthday congratulations and politely remarked that they looked young.",
    "I ignored their birthday entirely and changed the subject.",
    "I bluntly told them they looked older than expected."
  ],
  answer: "I offered birthday congratulations and politely remarked that they looked young.",
  japanese: "お誕生日おめでとうございます。お若く見えますと申し上げました。"
},






{
  id: "blackhole20",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole20.wav",
  choices: [
    "I congratulated them on their birthday and politely remarked that their formal attire suited them beautifully and their smile was truly lovely.",
    "I made no comment about their appearance and simply ended the conversation.",
    "I criticized their outfit and said their smile looked awkward."
  ],
  answer: "I congratulated them on their birthday and politely remarked that their formal attire suited them beautifully and their smile was truly lovely.",
  japanese: "お誕生日おめでとうございます。晴れ着がよくお似合いで、笑顔がとても素敵でいらっしゃいました。"
},





{
  id: "blackhole21",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole21.wav",
  choices: [
    "I congratulated them on their child's school entrance and expressed that their child's future growth is something to look forward to.",
    "I ignored their child's school entrance and changed the topic abruptly.",
    "I said their child's future did not seem promising."
  ],
  answer: "I congratulated them on their child's school entrance and expressed that their child's future growth is something to look forward to.",
  japanese: "お子様のご入学おめでとうございます。これからのご成長がますます楽しみでございます。"
},





{
  id: "blackhole22",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole22.wav",
  choices: [
    "I congratulated them on the birth of their baby and mentioned that she is a healthy and lively girl.",
    "I ignored the news of their baby's birth and talked about something unrelated.",
    "I said their newborn did not seem healthy."
  ],
  answer: "I congratulated them on the birth of their baby and mentioned that she is a healthy and lively girl.",
  japanese: "赤ちゃんのご出産おめでとうございます。元気で健やかな女の子でございます。"
},






{
  id: "blackhole23",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole23.wav",
  choices: [
    "I expressed my gratitude to my supervisor for kindly lending me money.",
    "I refused to acknowledge my supervisor’s help and acted as if nothing happened.",
    "I complained that my supervisor did not lend me enough money."
  ],
  answer: "I expressed my gratitude to my supervisor for kindly lending me money.",
  japanese: "上司が私にお金を貸してくださり、そのご厚意に対して御礼を申し上げました。"
},





{
  id: "blackhole24",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole24.wav",
  choices: [
    "I thanked them sincerely for taking the trouble to deliver the goods so carefully.",
    "I ignored the delivery and acted as if it was not important.",
    "I complained that the goods were not delivered quickly enough."
  ],
  answer: "I thanked them sincerely for taking the trouble to deliver the goods so carefully.",
  japanese: "納品物をご丁寧にお届けいただき、誠にありがとうございます。"
},





{
  id: "blackhole25",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole25.wav",
  choices: [
    "I thanked them politely for taking the trouble to look after my dog and for all their help.",
    "I acted as if they had not helped with my dog at all.",
    "I complained that they did not take good enough care of my dog."
  ],
  answer: "I thanked them politely for taking the trouble to look after my dog and for all their help.",
  japanese: "わざわざ犬の世話をしていただき、いろいろとお世話になりましたと申し上げました。"
},




{
  id: "blackhole26",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole26.wav",
  choices: [
    "I congratulated them on their new home and commented that it is a lovely place rich in nature.",
    "I criticized their new home for being in an area with too much nature.",
    "I ignored their new home entirely and talked about something unrelated."
  ],
  answer: "I congratulated them on their new home and commented that it is a lovely place rich in nature.",
  japanese: "ご新築をおめでとうございます。自然が豊かで良いところですね。"
},







{
  id: "blackhole27",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole27.wav",
  choices: [
    "I understand you have been through a difficult experience because of this disaster, and I offer my heartfelt sympathies.",
    "I congratulated them on successfully overcoming the disaster without any problems.",
    "I advised them to prepare for future disasters and avoid worrying too much."
  ],
  answer: "I understand you have been through a difficult experience because of this disaster, and I offer my heartfelt sympathies.",
  japanese: "このたびの災害により、大変な思いをされたことと存じます。心よりお見舞い申し上げます。"
},





{
  id: "blackhole28",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole28.wav",
  choices: [
    "As I was leaving after visiting the sick person, I respectfully said, 'Please take good care of yourself.'",
    "Before visiting the sick person, I asked whether they needed anything from me.",
    "I told them that they should return to work as soon as possible after recovering."
  ],
  answer: "As I was leaving after visiting the sick person, I respectfully said, 'Please take good care of yourself.'",
  japanese: "お見舞いの帰り際に、「どうぞお大事になさってください」と申し上げました。"
},





{
  id: "blackhole29",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole29.wav",
  choices: [
    "I expressed gratitude for their daily caregiving and told them to take care of their own health as well.",
    "I apologized for not being able to visit the patient more often.",
    "I recommended that they hire a professional caregiver immediately."
  ],
  answer: "I expressed gratitude for their daily caregiving and told them to take care of their own health as well.",
  japanese: "日々のご看病に感謝申し上げます。お疲れが出ませんよう、どうぞご自愛ください。"
},






{
  id: "blackhole30",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole30.wav",
  choices: [
    "When entering the hospital room during a visit, I respectfully said, 'Excuse my intrusion.'",
    "When leaving the hospital room after a visit, I apologized for staying too long.",
    "I informed the nurse that I would return the next day."
  ],
  answer: "When entering the hospital room during a visit, I respectfully said, 'Excuse my intrusion.'",
  japanese: "お見舞いで病室に入る時、「おじゃまいたします」と申し上げました。"
},








{
  id: "blackhole31",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole31.wav",
  choices: [
    "During a hospital visit, I encouraged the patient by saying, 'You seem to be doing well, which puts me at ease.'",
    "I asked the patient whether they were ready to leave the hospital soon.",
    "I advised the patient to follow the doctor's instructions more carefully."
  ],
  answer: "During a hospital visit, I encouraged the patient by saying, 'You seem to be doing well, which puts me at ease.'",
  japanese: "お見舞いの際、患者さんを元気づけるために、「お元気そうで安心いたしました」と申し上げました。"
},







{
  id: "blackhole32",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole32.wav",
  choices: [
    "During a hospital visit, I politely asked about the patient's condition by saying, 'How have you been feeling?'",
    "During a hospital visit, I asked whether the patient would like a larger hospital room.",
    "During a hospital visit, I suggested that the patient take a walk outside the hospital."
  ],
  answer: "During a hospital visit, I politely asked about the patient's condition by saying, 'How have you been feeling?'",
  japanese: "お見舞いに伺い、お具合をお尋ねする時、「お加減はいかがでいらっしゃいますか」と申し上げました。"
},









{
  id: "blackhole33",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole33.wav",
  choices: [
    "At a restaurant, since my ordered food had not arrived for quite some time, I politely asked how much longer it would take.",
    "At a restaurant, I complained that the food tasted bad and asked for a refund.",
    "At a restaurant, I immediately canceled my order without speaking to the staff."
  ],
  answer: "At a restaurant, since my ordered food had not arrived for quite some time, I politely asked how much longer it would take.",
  japanese: "注文した料理がなかなか来ないので、あとどのぐらいでできますかとお尋ねしました。"
},









{
  id: "blackhole34",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole34.wav",
  choices: [
    "My supervisor took me out for a meal and treated me. At the end of the meal, I respectfully thanked them and told them the food was very delicious.",
    "My supervisor asked me to pay for everyone's meal, so I apologized and left early.",
    "My supervisor invited me to a restaurant, but I declined because I was not hungry."
  ],
  answer: "My supervisor took me out for a meal and treated me. At the end of the meal, I respectfully thanked them and told them the food was very delicious.",
  japanese: "上司がワタクシを食事に連れて行ってくださり、おごってくださいました。それから食事の終わりに「ごちそうさまでした。とても美味しかったです。ありがとうございました。」と申し上げました。"
},






{
  id: "blackhole35",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole35.wav",
  choices: [
    "At a restaurant, when I was ready to place an order, I politely called the server and said, 'Excuse me, may I place an order?'",
    "At a restaurant, I accidentally ordered the wrong meal and asked the server to cancel it.",
    "At a restaurant, I thanked the server and immediately paid the bill before ordering."
  ],
  answer: "At a restaurant, when I was ready to place an order, I politely called the server and said, 'Excuse me, may I place an order?'",
  japanese: "飲食店で、注文しようと思い、店員さんに「すみません、注文をお願いできますか」と申し上げました。"
},






{
  id: "blackhole36",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole36.wav",
  choices: [
    "At a restaurant, when the other person's meal arrived before mine, I politely said, 'Please go ahead and eat before it gets cold.'",
    "At a restaurant, when my meal arrived first, I immediately started eating without saying anything.",
    "At a restaurant, I asked the other person to wait until both meals had arrived before eating."
  ],
  answer: "At a restaurant, when the other person's meal arrived before mine, I politely said, 'Please go ahead and eat before it gets cold.'",
  japanese: "飲食店で、相手の料理が先に来たので、「どうぞ、冷めないうちに召し上がってください」と申し上げました。"
},






{
  id: "blackhole37",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole37.wav",
  choices: [
    "At a restaurant, when my meal arrived before the other person's and they politely encouraged me to begin first, I respectfully said, 'Please excuse me, I'll start first.'",
    "At a restaurant, when my meal arrived first, I waited silently without responding until the other person's meal arrived.",
    "At a restaurant, when my meal arrived first, I insisted that neither of us should eat until both meals were served."
  ],
  answer: "At a restaurant, when my meal arrived before the other person's and they politely encouraged me to begin first, I respectfully said, 'Please excuse me, I'll start first.'",
  japanese: "飲食店で、自分の料理が先に運ばれて来て、相手から「先にどうぞ」と勧められた時は、「お先にいただきます」と申し上げます。"
},





{
  id: "blackhole38",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole38.wav",
  choices: [
    "At a drinking gathering, when I began to feel intoxicated, I politely said, 'I've already had enough, so I'll stop here.'",
    "At a drinking gathering, even after becoming intoxicated, I encouraged everyone to continue pouring me more drinks.",
    "At a drinking gathering, I left without saying anything after finishing my drink."
  ],
  answer: "At a drinking gathering, when I began to feel intoxicated, I politely said, 'I've already had enough, so I'll stop here.'",
  japanese: "飲み会で、酔ってきた時は、「もう十分いただきました。このくらいにしておきます」と申し上げます。"
},





{
  id: "blackhole39",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole39.wav",
  choices: [
    "When offering someone a drink, I politely said, 'Would you like one?'",
    "When offering someone a drink, I politely said, 'You must drink this immediately.'",
    "When offering someone a drink, I politely said, 'I will drink yours as well.'"
  ],
  answer: "When offering someone a drink, I politely said, 'Would you like one?'",
  japanese: "お酒を勧めるときは、「おひとついかがですか」と申し上げます。"
},





{
  id: "blackhole40",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole40.wav",
  choices: [
    "When I noticed the other person's glass was empty, I politely said, 'My apologies for not noticing. Would you like a refill?'",
    "When I noticed the other person's glass was empty, I immediately took their drink for myself.",
    "When I noticed the other person's glass was empty, I said nothing and left the table."
  ],
  answer: "When I noticed the other person's glass was empty, I politely said, 'My apologies for not noticing. Would you like a refill?'",
  japanese: "相手のグラスが空になっていたら、「気がつかず、失礼いたしました。おかわりはいかがですか」と申し上げます。"
},






{
  id: "blackhole41",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole41.wav",
  choices: [
    "When offered alcohol, I politely said, 'I am not much of a drinker.'",
    "When offered alcohol, I demanded the strongest drink available.",
    "When offered alcohol, I ignored the speaker and walked away."
  ],
  answer: "When offered alcohol, I politely said, 'I am not much of a drinker.'",
  japanese: "お酒を勧められた時は、「私は不調法な者ですから」と申し上げます。"
},






{
  id: "blackhole42",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole42.wav",
  choices: [
    "When inviting two people, I warmly said, 'If you'd like, please come.'",
    "When inviting two people, I ordered them to come immediately.",
    "When inviting two people, I told them not to attend."
  ],
  answer: "When inviting two people, I warmly said, 'If you'd like, please come.'",
  japanese: "心のこもった誘い方で、「お二人とも、よろしかったらいらっしゃってください」と申し上げました。"
},






{
  id: "blackhole43",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole43.wav",
  choices: [
    "When inviting three people, I warmly said, 'I cannot offer much hospitality, but please do come.'",
    "When inviting three people, I told them that the event had been cancelled.",
    "When inviting three people, I warned them not to visit my home."
  ],
  answer: "When inviting three people, I warmly said, 'I cannot offer much hospitality, but please do come.'",
  japanese: "心のこもった誘い方で、「お三人とも、大したおもてなしもできませんが、ぜひいらしてください」と申し上げました。"
},






{
  id: "blackhole44",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole44.wav",
  choices: [
    "When inviting others warmly, I said, 'Please do come. We are looking forward to seeing everyone.'",
    "When inviting others, I explained that I would not be attending.",
    "When inviting others, I asked them to postpone the gathering."
  ],
  answer: "When inviting others warmly, I said, 'Please do come. We are looking forward to seeing everyone.'",
  japanese: "こころのこもったさそいかたで、「ぜひいらしてください。みなさまにお会いできるのを楽しみにしております」と申し上げました。"
},






{
  id: "blackhole45",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole45.wav",
  choices: [
    "At the reception of a formal event, I said, 'Thank you very much for inviting me today.'",
    "At the reception of a formal event, I apologized for arriving late.",
    "At the reception of a formal event, I asked where my seat was located."
  ],
  answer: "At the reception of a formal event, I said, 'Thank you very much for inviting me today.'",
  japanese: "改まった席の受付で、「本日はお招きにあずかり、ありがとうございます」とごあいさつ申し上げました。"
},






{
  id: "blackhole46",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole46.wav",
  choices: [
    "When complimenting the flavor of a dish, I said, 'It has a rich depth of flavor and is very mellow.'",
    "When complimenting the appearance of a dish, I said, 'The presentation is very beautiful.'",
    "When complimenting a chef's skills, I said, 'Your knife technique is impressive.'"
  ],
  answer: "When complimenting the flavor of a dish, I said, 'It has a rich depth of flavor and is very mellow.'",
  japanese: "料理の味をほめるとき、「コクがあって、まろやかですね」と申し上げました。"
},






{
  id: "blackhole47",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole47.wav",
  choices: [
    "When complimenting someone's cooking, I said, 'This is so delicious. Would you mind telling me how to make it?'",
    "When complimenting someone's cooking, I said, 'Your knife skills are impressive.'",
    "When complimenting someone's cooking, I said, 'The presentation is very beautiful.'"
  ],
  answer: "When complimenting someone's cooking, I said, 'This is so delicious. Would you mind telling me how to make it?'",
  japanese: "てりょうりをほめるとき、「とてもおいしいので、作り方を教えていただけますか」と言いました。"
},






{
  id: "blackhole48",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole48.wav",
  choices: [
    "After we had already been talking for a while, I said, 'I should introduce myself. My name is Gomez. If you don't mind, may I ask your name?'",
    "After we had already been talking for a while, I said, 'What kind of work do you do?'",
    "After we had already been talking for a while, I said, 'How long have you lived here?'"
  ],
  answer: "After we had already been talking for a while, I said, 'I should introduce myself. My name is Gomez. If you don't mind, may I ask your name?'",
  japanese: "かいわをかわしてからじこしょうかいするばあいは、「もうしおくれました。わたしはごめずともうします。しつれいですが、おなまえをうかがってもよろしいでしょうか」といいました。"
},




{
  id: "blackhole49",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole49.wav",
  choices: [
    "When greeting someone I haven't seen in a long time, it is good to say, 'It's been a while. Have you been well?'",
    "When greeting someone I haven't seen in a long time, it is good to say, 'What kind of work do you do?'",
    "When greeting someone I haven't seen in a long time, it is good to say, 'How long have you lived here?'"
  ],
  answer: "When greeting someone I haven't seen in a long time, it is good to say, 'It's been a while. Have you been well?'",
  japanese: "ひさしぶりにあったひとにあいさつするときは、「おひさしぶりです。おげんきでしたか」というといいです。"
},



{
  id: "blackhole50",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole50.wav",
  choices: [
    "When introducing yourself, it is good to say, 'Nice to meet you. My name is Gomez.'",
    "When introducing yourself, it is good to say, 'How long have you lived here?'",
    "When introducing yourself, it is good to say, 'What kind of work do you do?'"
  ],
  answer: "When introducing yourself, it is good to say, 'Nice to meet you. My name is Gomez.'",
  japanese: "じこしょうかいするときは、「はじめまして。ゴメズともうします。」といいます。"
},


{
  id: "blackhole51",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole51.wav",
  choices: [
    "When guiding a guest at a company, it is appropriate to say, 'I will show you to the reception room. This way, please.'",
    "When guiding a guest at a company, it is appropriate to say, 'Please wait outside until the meeting begins.'",
    "When guiding a guest at a company, it is appropriate to say, 'Please find the room by yourself.'"
  ],
  answer: "When guiding a guest at a company, it is appropriate to say, 'I will show you to the reception room. This way, please.'",
  japanese: "かいしゃで おきゃくさま を ごあんない する ばあい は、おうせつしつ に ごあんない いたします。どうぞ こちらへ。"
},


{
  id: "blackhole52",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole52.wav",
  choices: [
    "When informing the person in charge that a visitor has arrived, it is appropriate to say, 'Mr. Gomez has arrived.'",
    "When informing the person in charge that a visitor has arrived, it is appropriate to say, 'Mr. Gomez came.'",
    "When informing the person in charge that a visitor has arrived, it is appropriate to say, 'I could see Mr. Gomez.'"
  ],
  answer: "When informing the person in charge that a visitor has arrived, it is appropriate to say, 'Mr. Gomez has arrived.'",
  japanese: "たんとうしゃ に らいきゃく を つたえる とき は、ゴメスさま が いらっしゃいました と もうしあげます。"
},



{
  id: "blackhole53",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole53.wav",
  choices: [
    "I understand you must be very busy with your wedding preparations, but please take good care of yourself.",
    "I understand you must be very busy with your wedding preparations, but please work harder.",
    "I understand you must be very busy with your wedding preparations, but please finish everything quickly."
  ],
  answer: "I understand you must be very busy with your wedding preparations, but please take good care of yourself.",
  japanese: "ごけっこん の ごじゅんび で なにかと ごたよう の ことと ぞんじます が、どうぞ おからだ を たいせつ に なさって ください。"
},




{
  id: "blackhole54",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole54.wav",
  choices: [
    "These are words to include in a reply message for a wedding invitation. I sincerely pray for the lifelong happiness of the couple who are getting married.",
    "These are words to include in a reply message for a wedding invitation. I hope the couple finishes their wedding preparations soon.",
    "These are words to include in a reply message for a wedding invitation. I look forward to attending the wedding ceremony."
  ],
  answer: "These are words to include in a reply message for a wedding invitation. I sincerely pray for the lifelong happiness of the couple who are getting married.",
  japanese: "けっこんしき の しょうたいじょう の へんしん メッセージ に そえる ことば です。ごけっこん なさる おふたり の すえながい おしあわせ を こころより おいのり もうしあげます。"
},




{
  id: "blackhole55",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole55.wav",
  choices: [
    "These are words to include in a reply message for a wedding invitation. Allow me to express my gratitude once again.",
    "These are words to include in a reply message for a wedding invitation. I look forward to meeting everyone at the reception.",
    "These are words to include in a reply message for a wedding invitation. I apologize for my late reply."
  ],
  answer: "These are words to include in a reply message for a wedding invitation. Allow me to express my gratitude once again.",
  japanese: "けっこんしき の しょうたいじょう の へんしん メッセージ に そえる ことば です。あらためて おれい もうしあげます。"
},




{
  id: "blackhole56",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole56.wav",
  choices: [
    "These are words to explain why you chose a thank-you gift. I wasn't sure what would be best, but after giving it a lot of thought, I decided on this.",
    "These are words to explain why you chose a thank-you gift. I didn't know what to buy, so I picked this without much thought.",
    "These are words to explain why you chose a thank-you gift. This was the cheapest option available."
  ],
  answer: "These are words to explain why you chose a thank-you gift. I wasn't sure what would be best, but after giving it a lot of thought, I decided on this.",
  japanese: "おれい の ひん を えらんだ りゆう を つたえる とき。なに が よいか まよった のですが、いろいろ かんがえて これ に きめました。"
},






{
  id: "blackhole57",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole57.wav",
  choices: [
    "These are words used when giving a practical gift as a thank-you present. I thought this was something you could use no matter how many you have.",
    "These are words used when giving a practical gift as a thank-you present. I chose this because it was inexpensive.",
    "These are words used when giving a practical gift as a thank-you present. I chose this because I happened to have extra ones at home."
  ],
  answer: "These are words used when giving a practical gift as a thank-you present. I thought this was something you could use no matter how many you have.",
  japanese: "おれい の ひん として じつようひん を おくる とき の ことば です。これなら、いくつ あっても つかって いただける と おもいまして。"
},




{
  id: "blackhole58",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole58.wav",
  choices: [
    "These are words used when handing someone a congratulatory gift. The speaker is giving a small celebratory present.",
    "These are words used when handing someone a thank-you gift. The speaker is apologizing because the gift is not very expensive.",
    "These are words used when returning a borrowed item. The speaker is explaining that the item belongs to someone else."
  ],
  answer: "These are words used when handing someone a congratulatory gift. The speaker is giving a small celebratory present.",
  japanese: "おいわい の しな を てわたしする とき の ことば です。おめでとうございます。ささやかですが、おいわい の しな です。"
},





{
  id: "blackhole59",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole59.wav",

  choices: [
    "These are words used when introducing yourself to someone for the first time at a wedding. The speaker says they attended university with the bride.",
    "These are words used when meeting a business client. The speaker says they currently work with the groom.",
    "These are words used when visiting a neighbor. The speaker apologizes for arriving without notice."
  ],

  answer: "These are words used when introducing yourself to someone for the first time at a wedding. The speaker says they attended university with the bride.",

  japanese: "けっこんしきで しょうたいめん を ひとに あいさつすることばです。はじめましてしんぷと だいがくで ごいっしょして おりました。ごめすと もうします。"
},


{
  id: "blackhole60",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole60.wav",
  choices: [
    "These are words written in a thank-you letter. The sender explains that they chose to send cash because they felt it was the best way to express their gratitude.",
    "These are words used when declining a gift. The speaker says accepting money would be inappropriate.",
    "These are words spoken at a business meeting. The speaker explains why a bank transfer was delayed."
  ],
  answer: "These are words written in a thank-you letter. The sender explains that they chose to send cash because they felt it was the best way to express their gratitude.",
  japanese: "お礼にお金をお送りするのは失礼かとも思ったのですが、感謝の気持ちを表すにはそれが一番よいかと思い、現金をお送りいたしました。"
},






{
  id: "blackhole61",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole61.wav",
  choices: [
    "These are words written when sending a thank-you gift. The sender says they hope the recipient will like the item that was chosen.",
    "These are words written in a complaint letter. The sender says the product did not meet expectations.",
    "These are words spoken at a store. The customer asks whether a different product can be exchanged."
  ],
  answer: "These are words written when sending a thank-you gift. The sender says they hope the recipient will like the item that was chosen.",
  japanese: "お礼の品には、このようなものを気に入っていただけるとうれしいのですが。"
},



{
  id: "blackhole62",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole62.wav",
  choices: [
    "These are words spoken to an acquaintance serving as a receptionist at a wedding. The guest thanks them for handling reception, acknowledges their effort, and says they will see them later.",
    "These are words spoken by the bride and groom. They thank all of the guests for attending the wedding ceremony.",
    "These are words spoken at a hotel front desk. The customer thanks the staff and asks for the room key."
  ],
  answer: "These are words spoken to an acquaintance serving as a receptionist at a wedding. The guest thanks them for handling reception, acknowledges their effort, and says they will see them later.",
  japanese: "けっこんしきのうけつけがかりがちじんのばあい、受付ありがとうございます。お疲れさまです。では、のちほど。といいます。"
},




{
  id: "blackhole63",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole63.wav",
  choices: [
    "These are words used when greeting the reception staff at a wedding ceremony. As a friend of the bride and groom, the speaker expresses their congratulations.",
    "These are words used by the wedding reception staff to explain where guests should sit during the ceremony.",
    "These are words spoken by the bride and groom to thank everyone for attending their wedding."
  ],
  answer: "These are words used when greeting the reception staff at a wedding ceremony. As a friend of the bride and groom, the speaker expresses their congratulations.",
  japanese: "けっこんしきの うけつけで、うけつけがかりに あいさつするときの ことばです。しんろうしんぷの ゆうじんとして、おいわいの きもちを つたえる ことばです。"
},






{
  id: "blackhole64",
  audio: "../audio/fun-awaseru-honyaku-miwakeru-boxing/blackhole64.wav",

  choices: [
    "These are words used when complimenting a bride at her wedding. The speaker tells her that her wedding dress suits her very well.",
    "These are words used when helping a bride choose a wedding dress at a bridal shop. The speaker recommends trying on another dress.",
    "These are words used when complimenting a wedding guest on her appearance. The speaker says her formal outfit looks very elegant."
  ],

  answer: "These are words used when complimenting a bride at her wedding. The speaker tells her that her wedding dress suits her very well.",

  japanese: "はなよめさん、ウェディングドレスが とても よく にあっていますね。"
},















];

BlackHole.dataset = blackHoleDataset;
