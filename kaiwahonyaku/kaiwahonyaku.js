/* ==========================================================
   DATASET
========================================================== */

const kaiwaSentences = [

{
    id: "kaiwa1",

   audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa1.wav",

    speaker1:
        "おかあさん",

    line1:
        "おはよう。よく ねむれましたか？",

    speaker2:
        "むすめ",

    line2:
        "おはよう。えっと、しけんの せいで よどおし そわそわして、あまり ねむれなかった。",

    translation:
        "Mother: Good morning. Did you sleep well?\n\nDaughter: Good morning. Well, I was so worried about the exam that I felt restless all night and couldn't sleep very much.",

    translationChoices: [

        "Mother: Good morning. Did you sleep well?\n\nDaughter: Good morning. Well, I was so worried about the exam that I felt restless all night and couldn't sleep very much.",

        "Mother: Good morning. Did you finish your homework?\n\nDaughter: Yes, I finished everything before breakfast.",

        "Mother: Why are you crying?\n\nDaughter: Because I lost my favorite toy yesterday.",

        "Mother: Are you hungry?\n\nDaughter: Yes, I haven't eaten anything all day.",

        "Mother: How was school?\n\nDaughter: It was great. I played with my friends all afternoon."

    ],

    question:
        "むすめは なぜ あまり ねむれませんでしたか？",

    answer:
        "しけんが しんぱいだったから",

    choices: [

        "しけんが しんぱいだったから",

        "あさ はやく おきたから",

        "おなかが すいていたから",

        "びょうきだったから",

        "ともだちと はなしていたから"

    ]

},

// kaiwa2 starts here
{
    id: "kaiwa2",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa2.wav",

    speaker1:
        "むすめ",

    line1:
        "おかあさん、あのね。きょうは べんきょうしなくても いいですか？ べんきょうする きに なれないから。",

    speaker2:
        "おかあさん",

    line2:
        "ううん。にちようび いがいは、まいにち べんきょうしなければ なりませんよ。",

    translation:
        "Daughter: Mom, um... is it okay if I don't study today? I just can't get myself in the mood to study.\n\nMother: No. Except for Sundays, you must study every day.",

    translationChoices: [

        "Daughter: Mom, um... is it okay if I don't study today? I just can't get myself in the mood to study.\n\nMother: No. Except for Sundays, you must study every day.",

        "Daughter: Mom, can I go shopping today?\n\nMother: Yes, but don't come home late.",

        "Daughter: Mom, where is my school bag?\n\nMother: It's next to the front door.",

        "Daughter: Mom, can I sleep a little longer?\n\nMother: Okay, but don't miss breakfast.",

        "Daughter: Mom, I finished all my homework.\n\nMother: Great. You worked very hard."
    ],

    question:
        "むすめは なぜ べんきょうしたくないですか？",

    answer:
        "べんきょうする きに なれないから",

    choices: [

        "べんきょうする きに なれないから",

        "ともだちと あそびたいから",

        "おなかが すいているから",

        "もう しゅくだいを おえたから",

        "がっこうが やすみだから"
    ]
},




{
    id: "kaiwa3",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa3.wav",

    speaker1:
        "おんなのこ",

    line1:
        "しまった。スマホの でんちが きれちゃった。",

    speaker2:
        "おとこのこ",

    line2:
        "そうか。じゅうでんするのを わすれたんだろうね。",

    translation:
        "Girl: Oh no. My phone's battery died.\n\nBoy: I see. You probably forgot to charge it.",

    translationChoices: [

        "Girl: Oh no. My phone's battery died.\n\nBoy: I see. You probably forgot to charge it.",

        "Girl: I lost my phone.\n\nBoy: Then let's go look for it together.",

        "Girl: My phone is brand new.\n\nBoy: That's great. It looks very nice.",

        "Girl: Someone called me earlier.\n\nBoy: Did you answer the call?",

        "Girl: I bought a new charger.\n\nBoy: Good idea. Your old one was broken."
    ],

    question:
        "どうして おんなのこは こまっていましたか？",

    answer:
        "スマホの でんちが きれたから",

    choices: [

        "スマホの でんちが きれたから",

        "スマホを なくしたから",

        "ともだちから でんわが あったから",

        "じゅうでんきを かったから",

        "スマホが あたらしかったから"
    ]
},


{
    id: "kaiwa4",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa4.wav",

    speaker1:
        "おとうさん",

    line1:
        "ひとつ おねがいが あるんだけど。だいどころの かたづけを てつだってくれない？",

    speaker2:
        "むすめ",

    line2:
        "うん、ぜひ！",

    translation:
        "Father: I have a favor to ask. Could you help me clean up the kitchen?\n\nDaughter: Sure, I'd love to!",

    translationChoices: [

        "Father: I have a favor to ask. Could you help me clean up the kitchen?\n\nDaughter: Sure, I'd love to!",

        "Father: Could you help me with my homework?\n\nDaughter: Sorry, I'm busy right now.",

        "Father: Let's go shopping this afternoon.\n\nDaughter: Great idea. Let's leave soon.",

        "Father: What would you like for dinner?\n\nDaughter: I'd like curry and rice.",

        "Father: Do you want to watch TV with me?\n\nDaughter: Maybe later. I'm studying now."
    ],

    question:
        "おとうさんは なぜ おねがいを しましたか？",

    answer:
        "だいどころの かたづけを てつだってほしかったから",

    choices: [

        "だいどころの かたづけを てつだってほしかったから",

        "むすめと べんきょうしたかったから",

        "ばんごはんを たべたかったから",

        "かいものに いきたかったから",

        "テレビを みたかったから"
    ]
},




{
    id: "kaiwa5",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa5.wav",

    speaker1:
        "おとうさん",

    line1:
        "きょう がっこうは どうだった？",

    speaker2:
        "むすめ",

    line2:
        "えっと、ひどかったよ。おとこのこと けんかしていて、せんせいに しかられたから。",

    translation:
        "Father: How was school today?\n\nDaughter: Well, it was awful. I got into a fight with a boy and the teacher scolded me.",

    translationChoices: [

        "Father: How was school today?\n\nDaughter: Well, it was awful. I got into a fight with a boy and the teacher scolded me.",

        "Father: How was school today?\n\nDaughter: It was great. We played games all day.",

        "Father: Did you finish your homework?\n\nDaughter: Yes, I finished everything before class.",

        "Father: Why are you tired?\n\nDaughter: Because I stayed up late watching movies.",

        "Father: Did you make any friends?\n\nDaughter: Yes, I met many new classmates."
    ],

    question:
        "どうして むすめは がっこうが ひどかったと おもいましたか？",

    answer:
        "せんせいに しかられたから",

    choices: [

        "せんせいに しかられたから",

        "しゅくだいを わすれたから",

        "ともだちが やすんだから",

        "テストが むずかしかったから",

        "がっこうに おくれたから"
    ]
},




{
    id: "kaiwa6",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa6.wav",

    speaker1:
        "おっと",

    line1:
        "あの、どうして そんなに ゆっくり あるいているの？",

    speaker2:
        "つま",

    line2:
        "まあ、きのう たいへん な うんどうを したから。",

    translation:
        "Husband: Um, why are you walking so slowly?\n\nWife: Well, because I did some very intense exercise yesterday.",

    translationChoices: [

        "Husband: Um, why are you walking so slowly?\n\nWife: Well, because I did some very intense exercise yesterday.",

        "Husband: Why are you running so fast?\n\nWife: Because I'm late for work.",

        "Husband: Did you hurt your leg?\n\nWife: Yes, I fell down this morning.",

        "Husband: Where are you going?\n\nWife: I'm going to visit a friend.",

        "Husband: Why are you smiling?\n\nWife: Because I received good news."
    ],

    question:
        "なぜ つまは ゆっくり あるいていましたか？",

    answer:
        "きのう たいへん な うんどうを したから",

    choices: [

        "きのう たいへん な うんどうを したから",

        "あしを けがしたから",

        "みちに まよったから",

        "ともだちを まっていたから",

        "つかれなかったから"
    ]
},

{
    id: "kaiwa7",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa7.wav",

    speaker1:
        "むすめ",

    line1:
        "なんで まいにち うんどうするの？",

    speaker2:
        "おとうと",

    line2:
        "えっと、けんこうのためだよ。",

    translation:
        "Daughter: Why do you exercise every day?\n\nYounger Brother: Well, it's for my health.",

    translationChoices: [

        "Daughter: Why do you exercise every day?\n\nYounger Brother: Well, it's for my health.",

        "Daughter: Why do you study every day?\n\nYounger Brother: Because I want good grades.",

        "Daughter: Why do you work every day?\n\nYounger Brother: Because I need money.",

        "Daughter: Why do you call your friends every day?\n\nYounger Brother: Because I'm lonely.",

        "Daughter: Why do you stay home every day?\n\nYounger Brother: Because I'm tired."
    ],

    question:
        "なぜ おとうとは まいにち うんどうしますか？",

    answer:
        "けんこうのため",

    choices: [

        "けんこうのため",

        "テストのため",

        "おかねを かせぐため",

        "ともだちに あうため",

        "ひまだから"
    ]
},




{
    id: "kaiwa8",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa8.wav",

    speaker1:
        "むすめ",

    line1:
        "ねえ、となりから おんがくが きこえるの。",

    speaker2:
        "おかあさん",

    line2:
        "えっ？ あんなに おおきな おとが きこえない わけが ないでしょう。",

    translation:
        "Daughter: Hey, I can hear music coming from next door.\n\nMother: Huh? There's no way you couldn't hear a sound that loud.",

    translationChoices: [

        "Daughter: Hey, I can hear music coming from next door.\n\nMother: Huh? There's no way you couldn't hear a sound that loud.",

        "Daughter: I can't hear anything from next door.\n\nMother: That's because it's very quiet today.",

        "Daughter: The neighbors are sleeping.\n\nMother: Then let's be quiet too.",

        "Daughter: I want to listen to music.\n\nMother: Okay, let's turn on the radio.",

        "Daughter: My ears hurt.\n\nMother: Then we should go to the doctor."
    ],

    question:
        "なぜ おかあさんは 「きこえない わけが ない」と いいましたか？",

    answer:
        "おんがくの おとが とても おおきいから",

    choices: [

        "おんがくの おとが とても おおきいから",

        "おんがくが とても しずかだから",

        "となりの ひとが ねているから",

        "おかあさんが おんがくを きらいだから",

        "むすめが みみを ふさいでいたから"
    ]
},





{
    id: "kaiwa9",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa9.wav",

    speaker1:
        "おかあさん",

    line1:
        "ねえ、しゅくだいを おえたの？",

    speaker2:
        "むすめ",

    line2:
        "えっと、ううん。ともだちと はなしていて、つい きが まぎれていたの。",

    translation:
        "Mother: Hey, have you finished your homework?\n\nDaughter: Um, no. I was talking with a friend and got distracted.",

    translationChoices: [

        "Mother: Hey, have you finished your homework?\n\nDaughter: Um, no. I was talking with a friend and got distracted.",

        "Mother: Did you finish cleaning your room?\n\nDaughter: Yes, I finished it this morning.",

        "Mother: Are you going to meet your friend?\n\nDaughter: Yes, we're meeting after school.",

        "Mother: Why are you studying so hard?\n\nDaughter: Because I have a test tomorrow.",

        "Mother: Did your teacher give homework?\n\nDaughter: No, there wasn't any today."
    ],

    question:
        "なぜ むすめは しゅくだいを おえませんでしたか？",

    answer:
        "ともだちと はなしていて きが まぎれていたから",

    choices: [

        "ともだちと はなしていて きが まぎれていたから",

        "しゅくだいを もう おえていたから",

        "せんせいが やすみだったから",

        "しゅくだいが なかったから",

        "ともだちが しゅくだいを やってくれたから"
    ]
},




{
    id: "kaiwa10",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa10.wav",

    speaker1:
        "むすめ",

    line1:
        "ちち、しけんに ごうかくしたよ。",

    speaker2:
        "おとうさん",

    line2:
        "へえ、おめでとう。どうりで よろこんでいる わけだ。",

    translation:
        "Daughter: Dad, I passed the exam.\n\nFather: Wow, congratulations. No wonder you're so happy.",

    translationChoices: [

        "Daughter: Dad, I passed the exam.\n\nFather: Wow, congratulations. No wonder you're so happy.",

        "Daughter: Dad, I failed the exam.\n\nFather: That's okay. Better luck next time.",

        "Daughter: Dad, I met my friend today.\n\nFather: That's nice. Did you have fun?",

        "Daughter: Dad, I bought a new book.\n\nFather: Great. I hope you enjoy reading it.",

        "Daughter: Dad, school is closed tomorrow.\n\nFather: Really? That's surprising."
    ],

    question:
        "なぜ むすめは よろこんでいますか？",

    answer:
        "しけんに ごうかくしたから",

    choices: [

        "しけんに ごうかくしたから",

        "ともだちに あったから",

        "おこづかいを もらったから",

        "がっこうが やすみだから",

        "あたらしい ほんを かったから"
    ]
},





{
    id: "kaiwa11",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa11.wav",

    speaker1:
        "おとうさん",

    line1:
        "ねえ、なんで そんなに いそいでるの？",

    speaker2:
        "むすめ",

    line2:
        "えっと、バスに まにあうためだよ。",

    translation:
        "Father: Hey, why are you in such a hurry?\n\nDaughter: Well, it's so I can catch the bus.",

    translationChoices: [

        "Father: Hey, why are you in such a hurry?\n\nDaughter: Well, it's so I can catch the bus.",

        "Father: Why are you waiting here?\n\nDaughter: I'm waiting for my friend.",

        "Father: Why are you studying so hard?\n\nDaughter: Because I have a test tomorrow.",

        "Father: Why are you carrying that bag?\n\nDaughter: Because I'm going shopping.",

        "Father: Why are you running every day?\n\nDaughter: Because I want to stay healthy."
    ],

    question:
        "なぜ むすめは いそいでいますか？",

    answer:
        "バスに まにあうため",

    choices: [

        "バスに まにあうため",

        "ともだちと あそぶため",

        "がっこうを やすむため",

        "ほんを かうため",

        "うんどうするため"
    ]
},


{
    id: "kaiwa12",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa12.wav",

    speaker1:
        "つま",

    line1:
        "ねえ、どうやって もりで みちに まよったの？",

    speaker2:
        "おっと",

    line2:
        "まあ、くらくなってきて みちを まちがえたんだ。",

    translation:
        "Wife: Hey, how did you get lost in the forest?\n\nHusband: Well, it started getting dark and I took the wrong path.",

    translationChoices: [

        "Wife: Hey, how did you get lost in the forest?\n\nHusband: Well, it started getting dark and I took the wrong path.",

        "Wife: How did you find your way through the forest?\n\nHusband: I followed a map the whole time.",

        "Wife: Did you go to the forest yesterday?\n\nHusband: No, I stayed home all day.",

        "Wife: Why were you running in the forest?\n\nHusband: Because I was exercising.",

        "Wife: Did your friend show you the way?\n\nHusband: Yes, he guided me through the forest."
    ],

    question:
        "なぜ おっとは もりで みちに まよいましたか？",

    answer:
        "くらくなってきて みちを まちがえたため",

    choices: [

        "くらくなってきて みちを まちがえたため",

        "ちずを みながら あるいていたため",

        "ともだちに あんないしてもらったため",

        "もりに いかなかったため",

        "みちを よく しっていたため"
    ]
},




{
    id: "kaiwa13",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa13.wav",

    speaker1:
        "つま",

    line1:
        "ねえ、もりで みちに まよったんだし、あちらへ いったら どう？",

    speaker2:
        "おっと",

    line2:
        "まあ、ちずを みなおしましょうか。",

    translation:
        "Wife: Hey, since we're lost in the forest, why don't we go that way?\n\nHusband: Well, shall we look at the map again?",

    translationChoices: [

        "Wife: Hey, since we're lost in the forest, why don't we go that way?\n\nHusband: Well, shall we look at the map again?",

        "Wife: Let's run through the forest.\n\nHusband: Great idea. Let's go faster.",

        "Wife: Do you want to take a break?\n\nHusband: Yes, let's sit down for a while.",

        "Wife: Should we call our friends?\n\nHusband: No, they're already here.",

        "Wife: Do you know this road?\n\nHusband: Yes, I've walked it many times."
    ],

    question:
        "おっとは なにを ていあんしていますか？",

    answer:
        "ちずを みなおすこと",

    choices: [

        "ちずを みなおすこと",

        "あちらへ いくこと",

        "もりを はしること",

        "ともだちを さがすこと",

        "きゅうけいすること"
    ]
},




{
    id: "kaiwa14",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa14.wav",

    speaker1:
        "おとうさん",

    line1:
        "ねえ、なんで ないているの？",

    speaker2:
        "むすめ",

    line2:
        "えっと、おかあさんの いうことを きかなかったから しかられたの。",

    translation:
        "Father: Hey, why are you crying?\n\nDaughter: Well, I got scolded because I didn't listen to what Mom said.",

    translationChoices: [

        "Father: Hey, why are you crying?\n\nDaughter: Well, I got scolded because I didn't listen to what Mom said.",

        "Father: Why are you laughing?\n\nDaughter: Because my friend told a funny joke.",

        "Father: Why are you studying?\n\nDaughter: Because I have an exam tomorrow.",

        "Father: Why are you upset?\n\nDaughter: Because I lost my favorite toy.",

        "Father: Why are you tired?\n\nDaughter: Because I played sports all day."
    ],

    question:
        "なぜ むすめは ないていましたか？",

    answer:
        "おかあさんの いうことを きかなかったから しかられた",

    choices: [

        "おかあさんの いうことを きかなかったから しかられた",

        "ともだちと けんかしたから",

        "しけんに おちたから",

        "おもちゃを なくしたから",

        "ころんで けがを したから"
    ]
},




{
    id: "kaiwa15",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa15.wav",

    speaker1:
        "おとうさん",

    line1:
        "ねえ、なんで そんなに わくわくしているの？",

    speaker2:
        "むすめ",

    line2:
        "まあ、もうすぐ すばらしい もよおしに いくのが たのしみなの。",

    translation:
        "Father: Hey, why are you so excited?\n\nDaughter: Well, I'm looking forward to going to a wonderful event soon.",

    translationChoices: [

        "Father: Hey, why are you so excited?\n\nDaughter: Well, I'm looking forward to going to a wonderful event soon.",

        "Father: Why are you crying?\n\nDaughter: Because I lost my favorite toy.",

        "Father: Why are you studying so hard?\n\nDaughter: Because I have an important exam tomorrow.",

        "Father: Why are you upset?\n\nDaughter: Because I argued with my friend.",

        "Father: Why are you staying home today?\n\nDaughter: Because I caught a cold."
    ],

    question:
        "なぜ むすめは こうふんしていましたか？",

    answer:
        "もうすぐ すばらしい もよおしに いくのが たのしみだから",

    choices: [

        "もうすぐ すばらしい もよおしに いくのが たのしみだから",

        "ともだちと けんかしたから",

        "しけんに ごうかくしたから",

        "おもちゃを なくしたから",

        "かぜを ひいたから"
    ]
},




{
    id: "kaiwa16",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa16.wav",

    speaker1:
        "おとこのこ",

    line1:
        "はは！きみの かみのけ、ぼさぼさだし、すっかり みだれているね。ひとめを きにしていないんだろう？",

    speaker2:
        "おんなのこ",

    line2:
        "まあ、きみだって わらうと まえばが めだつし、かみのけの ながさも ふぞろいで、いっぽんだけ ぴょんと たっているよ。",

    translation:
        "Boy: Ha ha! Your hair is all messy and completely disheveled. You don't care what people think, do you?\n\nGirl: Well, when you laugh, your front teeth stand out, your hair isn't even, and there's one strand sticking straight up.",

    translationChoices: [

        "Boy: Ha ha! Your hair is all messy and completely disheveled. You don't care what people think, do you?\n\nGirl: Well, when you laugh, your front teeth stand out, your hair isn't even, and there's one strand sticking straight up.",

        "Boy: Your test score was amazing.\n\nGirl: Thanks! I studied very hard for it.",

        "Boy: Why are you crying?\n\nGirl: Because I lost my favorite book.",

        "Boy: Your new haircut looks nice.\n\nGirl: Thank you. I like it too.",

        "Boy: Do you want to play outside?\n\nGirl: Sure, let's go to the park."
    ],

    question:
        "なぜ おとこのこは おんなのこを からかいましたか？",

    answer:
        "かみのけが ぼさぼさで、みだれていたから",

    choices: [

        "かみのけが ぼさぼさで、みだれていたから",

        "まえばが めだったから",

        "しけんに おちたから",

        "かぜを ひいていたから",

        "おもちゃを なくしたから"
    ]
},




{
    id: "kaiwa17",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa17.wav",

    speaker1:
        "おとこのこ",

    line1:
        "はは！きみ、ねむりながら いびきを かくし、あかんぼうみたいに よだれを だらだら たらすんだね。ひとめなんて きにしていないのかもね？",

    speaker2:
        "おんなのこ",

    line2:
        "まあ、きみだって えがおが そんなに ぶきみで ほかの こどもを こわがらせるし、あまつさえ つかいを たのまれても いつも きたいを うらぎるよ。",

    translation:
        "Boy: Ha ha! You snore while you sleep and drool like a baby. Maybe you don't care what other people think at all, huh?\n\nGirl: Well, your smile is so creepy that it scares other children, and on top of that, whenever you're asked to run an errand, you always let people down.",

    translationChoices: [

        "Boy: Ha ha! You snore while you sleep and drool like a baby. Maybe you don't care what other people think at all, huh?\n\nGirl: Well, your smile is so creepy that it scares other children, and on top of that, whenever you're asked to run an errand, you always let people down.",

        "Boy: You study harder than everyone else.\n\nGirl: Well, I want to get a perfect score on the test.",

        "Boy: Why are you carrying so many books?\n\nGirl: Because I have several classes today.",

        "Boy: Do you want to play soccer after school?\n\nGirl: Sure, let's invite everyone.",

        "Boy: Your new haircut looks great.\n\nGirl: Thanks, I just got it yesterday."
    ],

    question:
        "なぜ おとこのこは おんなのこを からかいましたか？",

    answer:
        "ねむりながら いびきを かき、よだれを だらだら たらしていたから",

    choices: [

        "ねむりながら いびきを かき、よだれを だらだら たらしていたから",

        "えがおが ぶきみだったから",

        "つかいを たのまれていたから",

        "しけんに おちたから",

        "おもちゃを なくしたから"
    ]
},




{
    id: "kaiwa18",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa18.wav",

    speaker1:
        "おとうさん",

    line1:
        "ねえ、あぶらをうるくらいなら、ひとはだぬいでくれるとうれしいな。",

    speaker2:
        "むすめ",

    line2:
        "うん、じかんを むだにしないで、きたいを うらぎらないように するよ。",

    translation:
        "Father: Hey, if you're going to put effort into something, I'd be happy if you gave it your all.\n\nDaughter: Okay. I'll try not to waste time and not to disappoint anyone's expectations.",

    translationChoices: [

        "Father: Hey, if you're going to put effort into something, I'd be happy if you gave it your all.\n\nDaughter: Okay. I'll try not to waste time and not to disappoint anyone's expectations.",

        "Father: Why don't you sell more oil?\n\nDaughter: Okay. I'll open a bigger store tomorrow.",

        "Father: Are you tired today?\n\nDaughter: Yes. I think I'll go to bed early.",

        "Father: Did you finish your homework?\n\nDaughter: Yes. I finished it before dinner.",

        "Father: Do you want to go shopping?\n\nDaughter: Sure. Let's go after lunch."
    ],

    question:
        "なぜ むすめは ひとはだを ぬぐことに しましたか？",

    answer:
        "じかんを むだにせず、きたいを うらぎらないように したかったから",

    choices: [

        "じかんを むだにせず、きたいを うらぎらないように したかったから",

        "もっと あぶらを うりたかったから",

        "ともだちと あそびたかったから",

        "ねむかったから",

        "しゅくだいが おわったから"
    ]
},




{
    id: "kaiwa19",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa19.wav",

    speaker1:
        "おとうさん",

    line1:
        "ねえ、なんで べんきょうするように たのまれると、いつも たいざんめいどう みたいな さわぎを おこすの？",

    speaker2:
        "むすめ",

    line2:
        "まあ、からだを おしんでいる わけじゃないけど、こしを すえて とりくむのに てを やいているんだ。",

    translation:
        "Father: Hey, why is it that whenever you're asked to study, you always make a huge fuss about it?\n\nDaughter: Well, it's not that I'm trying to spare myself the effort. I just have trouble settling down and sticking with it.",

    translationChoices: [

        "Father: Hey, why is it that whenever you're asked to study, you always make a huge fuss about it?\n\nDaughter: Well, it's not that I'm trying to spare myself the effort. I just have trouble settling down and sticking with it.",

        "Father: Why do you study so hard every day?\n\nDaughter: Because I enjoy studying more than anything.",

        "Father: Why are you exercising every morning?\n\nDaughter: Because my coach told me to.",

        "Father: Did you finish cleaning your room?\n\nDaughter: Yes, I finished it already.",

        "Father: Why are you going to school early?\n\nDaughter: Because I have a club activity."
    ],

    question:
        "なぜ むすめは べんきょうするように たのまれると さわぎを おこしてしまいますか？",

    answer:
        "こしを すえて とりくむのに てを やいているから",

    choices: [

        "こしを すえて とりくむのに てを やいているから",

        "からだを おしみたかったから",

        "べんきょうが だいすきだから",

        "ともだちと あそびたかったから",

        "もう べんきょうが おわっていたから"
    ]
},




{
    id: "kaiwa20",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa20.wav",

    speaker1:
        "おとこのこ",

    line1:
        "ねえ、なんで きみを みるたびに、うろうろして みちに まよっている みたいに みえるの？",

    speaker2:
        "おんなのこ",

    line2:
        "まあ、おおげさだなあ。バスを みのがさないように、めを ひからせているだけだよ。",

    translation:
        "Boy: Hey, why is it that every time I see you, you look like you're wandering around and completely lost?\n\nGirl: Come on, you're exaggerating. I'm just keeping a sharp eye out so I don't miss the bus.",

    translationChoices: [

        "Boy: Hey, why is it that every time I see you, you look like you're wandering around and completely lost?\n\nGirl: Come on, you're exaggerating. I'm just keeping a sharp eye out so I don't miss the bus.",

        "Boy: Why are you running so fast?\n\nGirl: Because I'm late for school.",

        "Boy: Are you looking for your friend?\n\nGirl: Yes, I haven't seen her all day.",

        "Boy: Why are you standing still?\n\nGirl: I'm waiting for the traffic light to change.",

        "Boy: Did you get lost?\n\nGirl: Yes, I have no idea where I am."
    ],

    question:
        "なぜ おんなのこは うろうろしているように みえましたか？",

    answer:
        "バスを みのがさないように、めを ひからせていたから",

    choices: [

        "バスを みのがさないように、めを ひからせていたから",

        "ほんとうに みちに まよっていたから",

        "ともだちを さがしていたから",

        "うんどうを していたから",

        "かいものに いく ところだったから"
    ]
},





{
    id: "kaiwa21",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa21.wav",

    speaker1:
        "むすめ",

    line1:
        "ええ、なんで かくれんぼじゅう、さがしに こなかったの？",

    speaker2:
        "おとうさん",

    line2:
        "まあ、きみが ひとつの ところに ながいあいだ みをひそめていたら、あとで おもしろおかしい はなしに なると おもったんだ。",

    translation:
        "Daughter: Hey, why didn't you come look for me during hide-and-seek?\n\nFather: Well, I thought that if you stayed hidden in one place for a long time, it would make a funny story later.",

    translationChoices: [

        "Daughter: Hey, why didn't you come look for me during hide-and-seek?\n\nFather: Well, I thought that if you stayed hidden in one place for a long time, it would make a funny story later.",

        "Daughter: Why did you find me so quickly?\n\nFather: Because I saw where you were hiding.",

        "Daughter: Why didn't you play hide-and-seek?\n\nFather: Because I was busy studying.",

        "Daughter: Why were you laughing?\n\nFather: Because someone told me a joke.",

        "Daughter: Why didn't you come outside?\n\nFather: Because it was raining heavily."
    ],

    question:
        "なぜ おとうさんは さがしに いかなかったのですか？",

    answer:
        "あとで おもしろおかしい はなしに なると おもったから",

    choices: [

        "あとで おもしろおかしい はなしに なると おもったから",

        "むすめが すぐに みつかると おもったから",

        "かくれんぼを やめたと おもったから",

        "べつの あそびを していたから",

        "むすめが さがしに くると おもったから"
    ]
},




{
    id: "kaiwa22",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa22.wav",

    speaker1:
        "むすめ",

    line1:
        "ねえ、きゅうに きえる ひかりを みたの？",

    speaker2:
        "おとうさん",

    line2:
        "ええ、あんな ひかり、みない わけが ないでしょう。",

    translation:
        "Daughter: Hey, did you see that light that suddenly disappeared?\n\nFather: Yeah. There's no way someone could miss a light like that.",

    translationChoices: [

        "Daughter: Hey, did you see that light that suddenly disappeared?\n\nFather: Yeah. There's no way someone could miss a light like that.",

        "Daughter: Did you take a picture of the light?\n\nFather: Yes, I took several pictures.",

        "Daughter: Was the light difficult to see?\n\nFather: Yes, it was too dark to see clearly.",

        "Daughter: Did someone tell you about the light?\n\nFather: Yes, my friend explained it to me.",

        "Daughter: Were you far away from the light?\n\nFather: Yes, it was too far away to see."
    ],

    question:
        "なぜ おとうさんは その ひかりを みたと いいましたか？",

    answer:
        "あんな ひかりを みない わけが ないと おもったから",

    choices: [

        "あんな ひかりを みない わけが ないと おもったから",

        "くらくて よく みえなかったから",

        "だれかに おしえて もらったから",

        "しゃしんで みたから",

        "とおくに いて みえなかったから"
    ]
},




{
    id: "kaiwa23",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa23.wav",

    speaker1:
        "おんなのこ",

    line1:
        "ねえ、きみは はえみたいに つきまとってきて、ほんとうに しゃくにさわるんだけど。",

    speaker2:
        "おとこのこ",

    line2:
        "へえ。でも、じゅぎょうちゅうの きみの おならも ぼくには めにあまるよう。",

    translation:
        "Girl: Hey, you keep following me around like a fly. It's really irritating.\n\nBoy: Huh. But your farting during class is more than I can tolerate.",

    translationChoices: [

        "Girl: Hey, you keep following me around like a fly. It's really irritating.\n\nBoy: Huh. But your farting during class is more than I can tolerate.",

        "Girl: You're always helping me with my homework. Thanks.\n\nBoy: You're welcome. I'm happy to help.",

        "Girl: Why don't you talk to me anymore?\n\nBoy: Because I've been busy studying.",

        "Girl: Let's go to the park after school.\n\nBoy: Good idea. I'll bring a ball.",

        "Girl: Did you hear that noise?\n\nBoy: No, I didn't hear anything."
    ],

    question:
        "なぜ おとこのこは 「めに あまる」と いいましたか？",

    answer:
        "おんなのこの おならが がまんできないほど ひどいと おもったから",

    choices: [

        "おんなのこの おならが がまんできないほど ひどいと おもったから",

        "おならを きいて うれしかったから",

        "おならに きづかなかったから",

        "おならの おとか すくなかったから",

        "おならを ほめたかったから"
    ]
},




{
    id: "kaiwa24",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa24.wav",

    speaker1:
        "おとこのこ",

    line1:
        "くさい おならの においが きえて、ほっと むねを なでおろした。",

    speaker2:
        "おんなのこ",

    line2:
        "ねえ、むねが いっぱいに なるほどの ことじゃ ないよ。きを とりなおして。いつも きみは おおげさだよ。",

    translation:
        "Boy: The smell of the stinky fart finally disappeared, and I felt a huge sense of relief.\n\nGirl: Hey, it's not something to get that emotional about. Pull yourself together. You're always exaggerating.",

    translationChoices: [

        "Boy: The smell of the stinky fart finally disappeared, and I felt a huge sense of relief.\n\nGirl: Hey, it's not something to get that emotional about. Pull yourself together. You're always exaggerating.",

        "Boy: The smell keeps getting stronger.\n\nGirl: You're right. Let's open a window.",

        "Boy: I can't smell anything.\n\nGirl: That's strange. The smell is very strong.",

        "Boy: I found a new toy.\n\nGirl: That's wonderful. Let's play with it.",

        "Boy: I'm excited about tomorrow's trip.\n\nGirl: Me too. I can't wait."
    ],

    question:
        "なぜ おんなのこは 「むねが いっぱいに なるほどの ことじゃ ない」と いいましたか？",

    answer:
        "おとこのこが おならの においが きえたことに おおげさに はんのうしていたと おもったから",

    choices: [

        "おとこのこが おならの においが きえたことに おおげさに はんのうしていたと おもったから",

        "おんなのこも おならの においに かんどうしたから",

        "おとこのこが おならの においを もっと たのしんでほしかったから",

        "おとこのこが おならの においに きづかなかったから",

        "おんなのこが おならの においを ほめたかったから"
    ]
},




{
    id: "kaiwa25",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa25.wav",

    speaker1:
        "つま",

    line1:
        "ねえ、なんで いそがしい ときって ぶさほうに なっちゃうの？",

    speaker2:
        "おっと",

    line2:
        "うーん、いいわけに なるかも しれないけど、なにかに むちゅうに なっていると、まわりへの きくばりにまで きを つかえなく なってしまうような きが するんだよ。",

    translation:
        "Wife: Hey, why do you become inconsiderate when you're busy?\n\nHusband: Hmm, this might sound like an excuse, but when I become completely absorbed in something, I feel like I stop having enough attention left to be considerate of the people around me.",

    translationChoices: [

        "Wife: Hey, why do you become inconsiderate when you're busy?\n\nHusband: Hmm, this might sound like an excuse, but when I become completely absorbed in something, I feel like I stop having enough attention left to be considerate of the people around me.",

        "Wife: Why are you always so polite when you're busy?\n\nHusband: Because I enjoy helping everybody.",

        "Wife: Why don't you finish your work earlier?\n\nHusband: Because I usually arrive late.",

        "Wife: Why are you taking a day off tomorrow?\n\nHusband: Because I want to go sightseeing.",

        "Wife: Why are you talking to your friends so much?\n\nHusband: Because they need my advice."
    ],

    question:
        "なぜ おっとは ぶさほうに なってしまうことが あると いいましたか？",

    answer:
        "なにかに むちゅうに なると、まわりへの きくばりにまで きを つかえなく なってしまうと おもっているから",

    choices: [

        "なにかに むちゅうに なると、まわりへの きくばりにまで きを つかえなく なってしまうと おもっているから",

        "わざと まわりの ひとに しつれいな たいどを とりたいから",

        "いそがしい ときほど ひとに やさしく したいと おもっているから",

        "まわりの ひとが じぶんを たすけて くれないから",

        "ぶさほうでいるほうが しごとが はやく おわると おもっているから"
    ]
},


{
    id: "kaiwa26",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa26.wav",

    speaker1:
        "むすめ",

    line1:
        "おとうさん、なんで どうぶつみたいに じめんを コツンと たたいて、いつも わたしを こわがらせるのが すきなの？",

    speaker2:
        "ちち",

    line2:
        "うーん、その はんのうを みるのが おもしろおかしいと おもっちゃうんだよね。",

    translation:
        "Daughter: Dad, why do you like tapping the ground with a little knock like an animal and always scaring me?\n\nFather: Hmm, I guess it's because I end up finding your reaction funny and amusing to watch.",

    translationChoices: [

        "Daughter: Dad, why do you like tapping the ground with a little knock like an animal and always scaring me?\n\nFather: Hmm, I guess it's because I end up finding your reaction funny and amusing to watch.",

        "Daughter: Dad, why do you always feed animals in the park?\n\nFather: Because I want them to become my friends.",

        "Daughter: Dad, why do you sleep outside every night?\n\nFather: Because the fresh air helps me relax.",

        "Daughter: Dad, why are you teaching animals new tricks?\n\nFather: Because I want to enter a competition.",

        "Daughter: Dad, why do you make loud noises when you work?\n\nFather: Because it helps me concentrate."
    ],

    question:
        "なぜ ちちは むすめを こわがらせることが あるのですか？",

    answer:
        "むすめの はんのうを みるのが おもしろおかしいと おもっているから",

    choices: [

        "むすめの はんのうを みるのが おもしろおかしいと おもっているから",

        "どうぶつの まねを じょうずに なりたいから",

        "むすめを ほんとうに おこらせたいから",

        "じめんを たたかないと あるけないから",

        "どうぶつと はなせるように なりたいから"
    ]
},





{
    id: "kaiwa27",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa27.wav",

    speaker1: "つま",

    line1:
        "ねえ、きのう よふかししていたせいで、だいじな かいぎに まにあわないかもって、あさから うおうさおうしていたじゃない。おまけに、あわてていて ひに あぶらを そそぐような ことまで していたわよ。",

    speaker2: "おっと",

    line2:
        "うーん、その はなしには くびを つっこまないで、みてみぬふりを しておいてよ。つまり、しらぬぞんぜぬで いるってこと。",

    translation:
        "Wife: Hey, because you stayed up late last night, you were panicking all morning thinking you might not make it to your important meeting. On top of that, you were so flustered that you even made the situation worse.\n\nHusband: Hmm, don't stick your nose into that story. Just pretend you didn't see it. In other words, act like you know nothing about it.",

    translationChoices: [

        "Wife: Hey, because you stayed up late last night, you were panicking all morning thinking you might not make it to your important meeting. On top of that, you were so flustered that you even made the situation worse.\n\nHusband: Hmm, don't stick your nose into that story. Just pretend you didn't see it. In other words, act like you know nothing about it.",

        "Wife: You got up early and arrived at your meeting with plenty of time to spare.\n\nHusband: That's right. Everything went exactly as planned.",

        "Wife: You spent all morning reading a book before your meeting.\n\nHusband: Yes, it was very relaxing and productive.",

        "Wife: You stayed home all day and didn't have any responsibilities.\n\nHusband: It was a peaceful day without any problems.",

        "Wife: You were excited to go shopping and bought many things.\n\nHusband: Yes, it was a wonderful experience."
    ],

    question:
        "なぜ おっとは 「みてみぬふりを しておいてよ」と いいましたか？",

    answer:
        "その はなしに くびを つっこまず、しらぬぞんぜぬで いてほしいと おもったから",

    choices: [
        "その はなしに くびを つっこまず、しらぬぞんぜぬで いてほしいと おもったから",
        "もっと ひに あぶらを そそいでほしいと おもったから",
        "つまに もっと うおうさおうしてほしいと おもったから",
        "よふかしを つづけることを すすめたかったから",
        "つまが あさまで ねないことを ほめたかったから"
    ]
},






{
    id: "kaiwa28",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa28.wav",

    speaker1: "おとうさん",

    line1:
        "まさか、よふけまで おもいがけず べんきょうしているとはね！",

    speaker2: "むすめ",

    line2:
        "まあ、やっとの おもいで べんきょうするために おもいこしを あげたんだから、きたいを うらぎりたくないよ。",

    translation:
        "Father: Well, this is unexpected. I can't believe you're studying late into the night!\n\nDaughter: Well, I finally managed to get myself motivated to study after a lot of effort, so I don't want to let anyone's expectations down.",

    translationChoices: [

        "Father: Well, this is unexpected. I can't believe you're studying late into the night!\n\nDaughter: Well, I finally managed to get myself motivated to study after a lot of effort, so I don't want to let anyone's expectations down.",

        "Father: You seem tired because you slept all day.\n\nDaughter: That's right. I have no interest in studying anymore.",

        "Father: I see you're getting ready to play games all night.\n\nDaughter: Yes, I don't care about anyone's expectations.",

        "Father: I can't believe you finished all your homework weeks ago.\n\nDaughter: That's because I never need to make any effort.",

        "Father: You should stop studying immediately.\n\nDaughter: You're right. I'll give up before I even begin."
    ],

    question:
        "なぜ むすめは 「きたいを うらぎりたくない」と いいましたか？",

    answer:
        "やっとの おもいで べんきょうする きになったので、その どりょくを むだに したくないと おもったから",

    choices: [
        "やっとの おもいで べんきょうする きになったので、その どりょくを むだに したくないと おもったから",
        "よふけを つづけることが もくてきだったから",
        "べんきょうを すぐに やめたかったから",
        "おとうさんに おこられたかったから",
        "きたいを うらぎることが たいせつだと おもったから"
    ]
},




{
    id: "kaiwa29",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa29.wav",

    speaker1: "おとこのこ",

    line1:
        "あや、もんだいを とけないとはね。",

    speaker2: "おんなのこ",

    line2:
        "ううん、それが どうしたの？",

    translation:
        "Boy: Well, well. To think you can't solve the problem.\n\nGirl: Hmm? So what?",

    translationChoices: [

        "Boy: Well, well. To think you can't solve the problem.\n\nGirl: Hmm? So what?",

        "Boy: Amazing! You solved the problem perfectly.\n\nGirl: Yes, it was very easy.",

        "Boy: I think this problem is impossible for anyone.\n\nGirl: Then let's stop studying forever.",

        "Boy: To think you finished every problem already.\n\nGirl: That's because I practiced all month.",

        "Boy: You should be worried about the problem.\n\nGirl: You're right. I'm very scared."
    ],

    question:
        "なぜ おんなのこは 「それが どうしたの？」と いいましたか？",

    answer:
        "もんだいを とけないことを それほど きにしていないから",

    choices: [
        "もんだいを とけないことを それほど きにしていないから",
        "もんだいを もう とけたと おもっているから",
        "おとこのこに ほめられたと おもったから",
        "もんだいが なくなったと おもったから",
        "べんきょうを やめることに きめたから"
    ]
},




{
    id: "kaiwa30",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa30.wav",

    speaker1: "おとこのこ",

    line1:
        "ねえ、きみ、なんで しゅくだいが おわってないの？ どういうこと？ なんで そんなに やるきが ないの？",

    speaker2: "おんなのこ",

    line2:
        "ていうか、なんで いつも きみが くびを つっこむの？ できるなら、ひとはだ ぬいでよ。 じゃなきゃ、だまってて。",

    translation:
        "Boy: Hey, why isn't your homework finished? What's going on? Why are you so unmotivated?\n\nGirl: More importantly, why do you always stick your nose into my business? If you can help, then lend a hand. Otherwise, be quiet.",

    translationChoices: [

        "Boy: Hey, why isn't your homework finished? What's going on? Why are you so unmotivated?\n\nGirl: More importantly, why do you always stick your nose into my business? If you can help, then lend a hand. Otherwise, be quiet.",

        "Boy: Great job finishing your homework so quickly.\n\nGirl: Thanks. It was very easy for me.",

        "Boy: Do you want me to help you with your homework?\n\nGirl: No thanks. I've already finished everything.",

        "Boy: Why don't we go play outside together?\n\nGirl: That's a good idea. Let's go right away.",

        "Boy: Your homework looks perfect.\n\nGirl: I spent all night working on it."
    ],

    question:
        "なぜ おんなのこは 「ひとはだ ぬいでよ。じゃなきゃ、だまってて。」と いいましたか？",

    answer:
        "てつだえないなら よけいな くちだしを してほしくないから",

    choices: [
        "てつだえないなら よけいな くちだしを してほしくないから",
        "おとこのこに しゅくだいを ぜんぶ やってもらいたいから",
        "しゅくだいが もう おわっているから",
        "おとこのこに おこっていないから",
        "これから いっしょに あそびに いくから"
    ]
},





{
    id: "kaiwa31",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa31.wav",

    speaker1: "おとこのこ",

    line1:
        "ねえ、このままじゃ しあいに まけて ひとまえで かおむけできないよ。",

    speaker2: "おんなのこ",

    line2:
        "ていうか、すくなくとも、しあいには たずさわったよ。",

    translation:
        "Boy: At this rate, you'll lose the match and won't be able to show your face in front of others.\n\nGirl: More importantly, at least I took part in the match.",

    translationChoices: [

        "Boy: At this rate, you'll lose the match and won't be able to show your face in front of others.\n\nGirl: More importantly, at least I took part in the match.",

        "Boy: You're definitely going to win the match.\n\nGirl: Yes, I'm completely confident.",

        "Boy: Why didn't you join the match?\n\nGirl: Because I wasn't interested in participating.",

        "Boy: Everyone was impressed by your performance.\n\nGirl: I know. It was an easy victory.",

        "Boy: Let's watch the match together.\n\nGirl: No thanks. I'd rather stay home."
    ],

    question:
        "なぜ おんなのこは 「すくなくとも、しあいには たずさわったよ。」と いいましたか？",

    answer:
        "かてなくても さんかしたことには いみが あると おもっているから",

    choices: [
        "かてなくても さんかしたことには いみが あると おもっているから",
        "しあいに さんかしていないから",
        "しあいに かならず かてると おもっているから",
        "しあいが ちゅうしに なったから",
        "おとこのこに かわりに でてもらうから"
    ]
},





{
    id: "kaiwa32",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa32.wav",

    speaker1: "おとうさん",

    line1:
        "ねえ、けさから なにも たべても のんでも いないから、だっすいしょうじょうに なりそうだよ。",

    speaker2: "むすめ",

    line2:
        "それじゃ、けんこうに ひがいを こうむるまえに、なにか のみものを のんだほうが いいよ。",

    translation:
        "Father: Hey, I haven't eaten or drunk anything since this morning, so I feel like I might become dehydrated.\n\nDaughter: Well then, before your health suffers any harm, you'd better drink something.",

    translationChoices: [

        "Father: Hey, I haven't eaten or drunk anything since this morning, so I feel like I might become dehydrated.\n\nDaughter: Well then, before your health suffers any harm, you'd better drink something.",

        "Father: I've been drinking water all morning and feel great.\n\nDaughter: Then keep drinking even more.",

        "Father: I just finished a big meal.\n\nDaughter: You should eat another one right away.",

        "Father: I went to the doctor because I was sick.\n\nDaughter: The doctor told you not to drink anything.",

        "Father: I'm going to take a nap after lunch.\n\nDaughter: Good idea, you look well rested already."
    ],

    question:
        "なぜ むすめは 「けんこうに ひがいを こうむるまえに、なにか のみものを のんだほうが いいよ。」と いいましたか？",

    answer:
        "おとうさんが だっすいしょうじょうに なるかもしれないと おもったから",

    choices: [
        "おとうさんが だっすいしょうじょうに なるかもしれないと おもったから",
        "おとうさんが たくさん のみものを のんでいたから",
        "おとうさんが とても けんこうだったから",
        "おとうさんが もう びょういんに いったから",
        "おとうさんが たべすぎていたから"
    ]
},




{
    id: "kaiwa33",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa33.wav",

    speaker1: "おとうさん",

    line1:
        "ねえ、ねこが どこにいるか しっている？",

    speaker2: "むすめ",

    line2:
        "そりゃ わかりませんよ。",

    translation:
        "Father: Hey, do you know where the cat is?\n\nDaughter: How should I know?",

    translationChoices: [

        "Father: Hey, do you know where the cat is?\n\nDaughter: How should I know?",

        "Father: The cat is sleeping over there.\n\nDaughter: Yes, I can see it too.",

        "Father: Did you feed the cat already?\n\nDaughter: Yes, I fed it this morning.",

        "Father: Let's go buy a cat.\n\nDaughter: That's a wonderful idea.",

        "Father: The cat is outside in the garden.\n\nDaughter: I'll go bring it inside."
    ],

    question:
        "なぜ むすめは 「そりゃ わかりませんよ。」と いいましたか？",

    answer:
        "ねこが どこにいるか しらないから",

    choices: [
        "ねこが どこにいるか しらないから",
        "ねこが いえに いることを しっているから",
        "ねこを さがしたくないから",
        "ねこが そとに いると きめつけているから",
        "おとうさんが もう ねこを みつけたから"
    ]
},


{
    id: "kaiwa34",

    audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa34.wav",

    speaker1: "おとうさん",

    line1:
        "ねえ、げきじょうで しんせきと たのしい じかんを すごせた？",

    speaker2: "むすめ",

    line2:
        "ううん、そりゃ とても たのしかったよ。",

    translation:
        "Father: Hey, were you able to spend a good time with your relatives at the theater?\n\nDaughter: Yeah, of course, it was really fun.",

    translationChoices: [

        "Father: Hey, were you able to spend a good time with your relatives at the theater?\n\nDaughter: Yeah, of course, it was really fun.",

        "Father: Did your relatives cancel the theater trip?\n\nDaughter: Yes, so I stayed home all day.",

        "Father: Did you get bored at the theater?\n\nDaughter: Absolutely. It was a terrible experience.",

        "Father: Did you go to the theater alone?\n\nDaughter: Yes, I didn't meet any relatives there.",

        "Father: Are you planning to visit your relatives tomorrow?\n\nDaughter: No, I'm going to the library instead."
    ],

    question:
        "なぜ むすめは 「そりゃ とても たのしかったよ。」と いいましたか？",

    answer:
        "しんせきと げきじょうで たのしい じかんを すごしたから",

    choices: [
        "しんせきと げきじょうで たのしい じかんを すごしたから",
        "げきじょうに いかなかったから",
        "しんせきと けんかを したから",
        "げきじょうが しまっていたから",
        "えんげきを みるまえに かえったから"
    ]
},





{
  id: "kaiwa35",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa35.wav",

  speaker1: "むすめ",

  line1:
    "ねえ、せいかいを えらぶ ばんだよ。",

  speaker2: "おとうさん",

  line2:
    "いや、そんなに あたるなんて、おおめにみても カンニングしているとしか おもえないよ。",

  translation:
    "Daughter: Hey, it's your turn to choose the correct answer.\n\nFather: Come on, getting that many right? Even giving you the benefit of the doubt, I can only think you're cheating.",

  translationChoices: [

    "Daughter: Hey, it's your turn to choose the correct answer.\n\nFather: Come on, getting that many right? Even giving you the benefit of the doubt, I can only think you're cheating.",

    "Daughter: Hey, it's my turn to skip the question.\n\nFather: That's fine, let's stop playing.",

    "Daughter: Hey, it's time to go to sleep.\n\nFather: You're right, I'm getting tired too.",

    "Daughter: Hey, let's go shopping.\n\nFather: Sure, let's leave right away.",

    "Daughter: Hey, you got every answer wrong.\n\nFather: I know, I need more practice."
  ],

  question:
    "なぜ おとうさんは 「カンニングしているとしか おもえないよ。」と いいましたか？",

  answer:
    "むすめが たくさん せいかいしていたから",

  choices: [
    "むすめが たくさん せいかいしていたから",
    "むすめが まったく せいかいできなかったから",
    "おとうさんが カンニングしていたから",
    "ゲームが こわれていたから",
    "むすめが ねむっていたから"
  ]
},





{
  id: "kaiwa36",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa36.wav",

  speaker1: "おとうさん",

  line1:
    "ねえ、きみが えんぴつで かくと、いちぎょうを はみだすことが あとをたたないね。どうしてなの？",

  speaker2: "むすめ",

  line2:
    "まあ、そりゃ わかりませんよ。",

  translation:
    "Father: Hey, when you write with a pencil, going outside the lines just keeps happening. Why is that?\n\nDaughter: Well, how should I know?",

  translationChoices: [

    "Father: Hey, when you write with a pencil, going outside the lines just keeps happening. Why is that?\n\nDaughter: Well, how should I know?",

    "Father: Hey, when you write with a pencil, your handwriting has improved a lot recently. How did you do that?\n\nDaughter: I practiced every day until I got better.",

    "Father: Hey, when you write with a pencil, you never go outside the lines anymore. What's your secret?\n\nDaughter: I carefully follow every line with great attention.",

    "Father: Hey, when you draw pictures with colored pencils, everyone says they look amazing. Where did you learn that?\n\nDaughter: My teacher showed me many different drawing techniques.",

    "Father: Hey, whenever you use a pencil, you seem to finish your homework very quickly. How do you manage that?\n\nDaughter: I usually start early and focus until everything is finished."
  ],

  question:
    "なぜ むすめは 「まあ、そりゃ わかりませんよ。」と いいましたか？",

  answer:
    "じぶんでも なぜ いちぎょうを はみだすのか わからないから",

  choices: [
    "じぶんでも なぜ いちぎょうを はみだすのか わからないから",

    "えんぴつの つかいかたを れんしゅうしていたので りゆうを かんがえていなかったから",

    "いちぎょうを はみださないように がんばっていたけれど まだ うまくできなかったから",

    "ノートの せんが みえにくかったので どこを かけばいいのか わからなかったから",

    "かくことに むちゅうになっていて どうして はみだすのか きにしたことが なかったから"
  ]
},





{
  id: "kaiwa37",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa37.wav",

  speaker1: "おとうさん",

  line1:
    "ねえ、なんで がっこうに じかんどおりに まにあわなかったの？",

  speaker2: "むすめ",

  line2:
    "まあ、バスが おくれたのだよ。",

  translation:
    "Father: Hey, why didn't you make it to school on time?\n\nDaughter: Well, the bus was delayed.",

  translationChoices: [

    "Father: Hey, why didn't you make it to school on time?\n\nDaughter: Well, the bus was delayed.",

    "Father: Hey, why did you arrive at school so early today?\n\nDaughter: Well, the bus came earlier than usual.",

    "Father: Hey, why didn't you take the bus to school today?\n\nDaughter: Well, I decided to walk instead.",

    "Father: Hey, why were you waiting so long at the bus stop?\n\nDaughter: Well, I was talking with a friend.",

    "Father: Hey, why did you miss the bus this morning?\n\nDaughter: Well, I woke up too late."
  ],

  question:
    "なぜ むすめは 「まあ、バスが おくれたのだよ。」と いいましたか？",

  answer:
    "バスが おくれたので がっこうに じかんどおりに まにあわなかったから",

  choices: [
    "バスが おくれたので がっこうに じかんどおりに まにあわなかったから",

    "はやく いえを でたけれど とちゅうで みちに まよってしまったから",

    "がっこうへ いくまえに ともだちと はなしていて おそくなったから",

    "じてんしゃで いこうと おもったけれど こわれていたから",

    "じかんどおりに つくつもりだったけれど とちゅうで わすれものに きづいて もどったから"
  ]
},





{
  id: "kaiwa38",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa38.wav",

  speaker1: "おとうさん",

  line1:
    "ねえ、なんで がっこうに いく きに なれないの？",

  speaker2: "むすめ",

  line2:
    "まあ、いじわるな おとこのこが いて、いやなんだよ。それに、そのこの いうことが きにさわるんだよ。",

  translation:
    "Father: Hey, why can't you bring yourself to go to school?\n\nDaughter: Well, there's a mean boy there, and I don't like it. On top of that, the things he says get on my nerves.",

  translationChoices: [

    "Father: Hey, why can't you bring yourself to go to school?\n\nDaughter: Well, there's a mean boy there, and I don't like it. On top of that, the things he says get on my nerves.",

    "Father: Hey, why do you enjoy going to school so much?\n\nDaughter: Well, everyone is kind to me and I have lots of friends.",

    "Father: Hey, why didn't you finish your homework?\n\nDaughter: Well, I forgot my notebook at school.",

    "Father: Hey, why don't you want to ride the bus anymore?\n\nDaughter: Well, it takes too long to arrive.",

    "Father: Hey, why are you studying so hard lately?\n\nDaughter: Well, I want to get better grades."
  ],

  question:
    "なぜ むすめは 「まあ、いじわるな おとこのこが いて、いやなんだよ。それに、そのこの いうことが きにさわるんだよ。」と いいましたか？",

  answer:
    "いじわるな おとこのこが いて、そのこの いうことが きにさわるので がっこうに いきたくないから",

  choices: [
    "いじわるな おとこのこが いて、そのこの いうことが きにさわるので がっこうに いきたくないから",

    "がっこうの べんきょうが むずかしすぎて ついていけないと おもったから",

    "あした テストが あるので しんぱいに なっているから",

    "ともだちと けんかをしてしまい はずかしい きもちに なったから",

    "あさ おきるのが おそくなって がっこうへ いく じゅんびが できなかったから"
  ]
},







{
  id: "kaiwa39",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa39.wav",

  speaker1: "おとうさん",

  line1:
    "ねえ、かったばかりの あめだま、どこに あるか しっているの？",

  speaker2: "むすめ",

  line2:
    "えっと、しらないよ。",

  speaker3: "おとうさん",

  line3:
    "へえ、また しらをきってるでしょう。",

  translation:
    "Father: Hey, do you know where the candy we just bought is?\n\nDaughter: Um, I don't know.\n\nFather: Huh, you're playing dumb again, aren't you?",

  translationChoices: [

    "Father: Hey, do you know where the candy we just bought is?\n\nDaughter: Um, I don't know.\n\nFather: Huh, you're playing dumb again, aren't you?",

    "Father: Hey, did you buy some candy today?\n\nDaughter: Yes, I bought a lot.\n\nFather: Great, let's eat it together.",

    "Father: Hey, where did you put your homework?\n\nDaughter: I left it at school.\n\nFather: Then go get it tomorrow.",

    "Father: Hey, do you know where my keys are?\n\nDaughter: They're on the table.\n\nFather: Thanks for helping me find them.",

    "Father: Hey, why didn't you buy any candy?\n\nDaughter: I forgot.\n\nFather: That's too bad."
  ],

  question:
    "なぜ おとうさんは 「へえ、また しらをきってるでしょう。」と いいましたか？",

  answer:
    "むすめが あめだまの ありかを しっているのに しらないふりを していると おもったから",

  choices: [
    "むすめが あめだまの ありかを しっているのに しらないふりを していると おもったから",

    "むすめが あめだまを かってきてほしいと いったから",

    "むすめが あめだまを ともだちに あげたと いったから",

    "むすめが あめだまを たべたことを しょうじきに はなしたから",

    "むすめが あめだまの ありかを しらないので さがすのを てつだったから"
  ]
},





{
  id: "kaiwa40",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa40.wav",

  speaker1: "むすめ",

  line1:
    "ちち、いりたまごを つくってくれませんか？",

  speaker2: "ちち",

  line2:
    "まあ、きみくらいの としなら、いりたまごくらい じぶんで つくれる はずだよ。",

  translation:
    "Daughter: Dad, could you make some scrambled eggs for me?\n\nFather: Well, if you're about my age, you should be able to make scrambled eggs yourself.",

  translationChoices: [

    "Daughter: Dad, could you make some scrambled eggs for me?\n\nFather: Well, if you're about my age, you should be able to make scrambled eggs yourself.",

    "Daughter: Dad, could you buy some eggs for me?\n\nFather: Sure, I'll go to the store right now.",

    "Daughter: Dad, can we have fried rice tonight?\n\nFather: That's a good idea.",

    "Daughter: Dad, I don't know how to cook.\n\nFather: Then I'll teach you tomorrow.",

    "Daughter: Dad, did you make breakfast?\n\nFather: No, I forgot to cook today."
  ],

  question:
    "なぜ ちちは 「きみくらいの としなら、いりたまごくらい じぶんで つくれる はずだよ。」と いいましたか？",

  answer:
    "むすめなら もう じぶんで いりたまごを つくれると おもったから",

  choices: [
    "むすめなら もう じぶんで いりたまごを つくれると おもったから",

    "ちちが いりたまごの つくりかたを しらなかったから",

    "ちちが いりたまごを たべたく なかったから",

    "むすめが いりたまごを たべては いけなかったから",

    "むすめが いりたまごを かいに いきたいと いったから"
  ]
},





{
  id: "kaiwa41",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa41.wav",

  speaker1: "むすめ",

  line1:
    "ちち、なんで フライパンに あぶらを ひくの？",

  speaker2: "ちち",

  line2:
    "えっと、たまごが フライパンに くっつかないように。",

  translation:
    "Daughter: Dad, why do you put oil in the frying pan?\n\nFather: Um, so the egg won't stick to the frying pan.",

  translationChoices: [

    "Daughter: Dad, why do you put oil in the frying pan?\n\nFather: Um, so the egg won't stick to the frying pan.",

    "Daughter: Dad, why are you washing the frying pan?\n\nFather: Um, because the egg is already cooked.",

    "Daughter: Dad, why are you buying eggs?\n\nFather: Um, because we don't have any at home.",

    "Daughter: Dad, why is the frying pan hot?\n\nFather: Um, because I forgot to turn off the stove.",

    "Daughter: Dad, why are you making soup?\n\nFather: Um, because everyone is hungry."
  ],

  question:
    "なぜ ちちは フライパンに あぶらを ひくと いいましたか？",

  answer:
    "たまごが フライパンに くっつかないように するため",

  choices: [
    "たまごが フライパンに くっつかないように するため",

    "たまごを あつく するため",

    "フライパンを あらうため",

    "たまごの いろを かえるため",

    "フライパンを つめたく するため"
  ]
},






{
  id: "kaiwa42",

  summary:
    "A daughter asks her father to help butter bread and toss a salad, but he is busy and suggests asking her mother instead.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa42.wav",

  speaker1: "むすめ",

  line1:
    "ちち、パンに バターを ぬって、サラダを ドレッシングで あえるのを てつだってくれませんか？",

  speaker2: "ちち",

  line2:
    "わるいけど、いまは ちょっと てが はなせないんだ。おかあさんに てつだってもらったほうが いいよ。",

  translation:
    "Daughter: Dad, could you help me spread butter on the bread and toss the salad with dressing?\n\nFather: Sorry, but my hands are full right now. It would be better to have Mom help you.",

  question:
    "なぜ ちちは 「おかあさんに てつだってもらったほうが いいよ。」と いいましたか？",

  answer:
    "いまは てが はなせないので、おかあさんに てつだってもらうことを すすめたから",

  choices: [
    "いまは てが はなせないので、おかあさんに てつだってもらうことを すすめたから",

    "おかあさんの りょうりの やりかたが きにいらないと おもっていたから",

    "むすめに ひとりで パンと サラダの じゅんびを させたかったから",

    "パンに バターを ぬったり サラダを あえたり するほうほうを しらなかったから",

    "おかあさんが すでに しょくじの じゅんびを すべて おえていたから"
  ],

  translationChoices: [

    "Daughter: Dad, could you help me spread butter on the bread and toss the salad with dressing?\n\nFather: Sorry, but my hands are full right now. It would be better to have Mom help you.",

    "Daughter: Dad, could you prepare breakfast for everyone and set the table too?\n\nFather: Certainly. I'll finish everything for the family right away.",

    "Daughter: Dad, where is Mom? I wanted to ask her something about lunch.\n\nFather: She went shopping a little while ago and should be back soon.",

    "Daughter: Dad, how do I make salad dressing and prepare the vegetables correctly?\n\nFather: Let me explain the recipe and show you each step carefully.",

    "Daughter: Dad, can we start eating now, or do we still need to wait?\n\nFather: Everything has already been prepared, so let's sit down and eat."
  ]
},







{
  id: "kaiwa43",

  summary:
    "A daughter asks why her father completely covers the window with a curtain while changing clothes, and he explains that it is so nobody can see him.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa43.wav",

  speaker1: "むすめ",

  line1:
    "ちち、なんで きがえているとき、カーテンで まどを すっぽり おおうの？",

  speaker2: "ちち",

  line2:
    "まあ、だれにも みえないように。",

  translation:
    "Daughter: Dad, why do you completely cover the window with a curtain when you're changing clothes?\n\nFather: Well, so that nobody can see me.",

  question:
    "なぜ ちちは カーテンで まどを すっぽり おおうと いいましたか？",

  answer:
    "きがえているところを だれにも みえないように するため",

  choices: [
    "きがえているところを だれにも みえないように するため",

    "へやの なかを もっと あかるく みせるために カーテンを つかったから",

    "まどの そとに ある けしきを もっと よく みたかったから",

    "カーテンの あけしめを れんしゅうして みたかったから",

    "まどや カーテンを そうじしたあとで かわかしたかったから"
  ],

  translationChoices: [

    "Daughter: Dad, why do you completely cover the window with a curtain when you're changing clothes?\n\nFather: Well, so that nobody can see me.",

    "Daughter: Dad, why do you open all the curtains when you're changing clothes?\n\nFather: Well, so that more sunlight can come into the room.",

    "Daughter: Dad, why are you looking out the window while getting dressed?\n\nFather: Well, I want to see what the weather is like outside.",

    "Daughter: Dad, why are you cleaning the curtains and the window today?\n\nFather: Well, they were both very dirty and needed attention.",

    "Daughter: Dad, why are you standing near the window with the curtain closed?\n\nFather: Well, I'm waiting for someone to arrive at the house."
  ]
},




{
  id: "kaiwa44",

  summary:
    "A father warns his daughter that making a big fuss over everything can create unnecessary ripples of trouble, and she explains that she is not trying to stir up problems but struggles to settle down and focus.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa44.wav",

  speaker1: "ちち",

  line1:
    "ねえ、いちいち おおげさに さわぐと はもんを よぶよ。",

  speaker2: "むすめ",

  line2:
    "そうですね。でも、やぶを つついて へびを だす つもりじゃなくて、なかなか こしを すえるのは ほねが おれるんですよ。",

  translation:
    "Father: Hey, if you make a big fuss over every little thing, you'll create ripples of trouble.\n\nDaughter: That's true. But I don't mean to stir up trouble. It's quite difficult for me to settle down and focus.",

  question:
    "なぜ むすめは おおげさに さわいでしまうと いいましたか？",

  answer:
    "やぶを つついて へびを だす つもりはなく、こしを すえて かんがえたり とりくんだりするのが むずかしいため",

  choices: [
    "やぶを つついて へびを だす つもりはなく、こしを すえて かんがえたり とりくんだりするのが むずかしいため",

    "まわりに わざと めいわくを かけて みたかったため",

    "はもんを よぶことが よいことだと おもっているため",

    "ちちの いうことに わざと はんたいしたかったため",

    "なんでも すぐに わすれてしまうため"
  ],

  translationChoices: [
    "Father: Hey, if you make a big fuss over every little thing, you'll create ripples of trouble.\n\nDaughter: That's true. But I don't mean to stir up trouble. It's quite difficult for me to settle down and focus.",

    "Father: Hey, you should make every problem seem bigger than it really is.\n\nDaughter: You're right. That's exactly what I want to do.",

    "Father: Hey, you should always look for trouble whenever possible.\n\nDaughter: I agree. Causing problems is fun.",

    "Father: Hey, why don't you ignore everything that happens around you?\n\nDaughter: That's true. I never pay attention to anything.",

    "Father: Hey, let's go looking for snakes in the bushes.\n\nDaughter: That's true. I think that would be exciting."
  ]
},




{
  id: "kaiwa45",

  summary:
    "A daughter asks her father how to avoid losing her temper with people who are difficult to deal with. He advises her that even when she feels angry enough to slap someone, she should avoid being carried away by her emotions, count to ten, and walk away.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa45.wav",

  speaker1: "むすめ",
  line1:
    "ちち、ひとすじなわでは いかない ひとに あたまに こないように するには、どうすれば いいの？",

  speaker2: "ちち",
  line2:
    "そうだな。だれかに ひらてうちを みまいたくなる くらい はらが たっても、かんじょうに ながされないように じゅうまで かぞえて、そのばを はなれるんだよ。",

  translation:
    "Daughter: Dad, what should I do to avoid losing my temper with people who are difficult to deal with?\n\nFather: Well, even if you're so angry that you feel like slapping someone, count to ten and walk away so you don't get carried away by your emotions.",

  question:
    "ちちは かんじょうに ながされないために、どうすれば いいと いいましたか？",

  answer:
    "はらが たっても、じゅうまで かぞえて そのばを はなれること",

  choices: [
    "はらが たっても、じゅうまで かぞえて そのばを はなれること",

    "あいてに ひらてうちを みまって、いかりを しずめること",

    "かんじょうに まかせて、おもったことを すべて いうこと",

    "あいてが あやまるまで、そのばを はなれないこと",

    "はらが たったら、あいてと いいあいを つづけること"
  ],

  translationChoices: [
    "Daughter: Dad, what should I do to avoid losing my temper with people who are difficult to deal with?\n\nFather: Well, even if you're so angry that you feel like slapping someone, count to ten and walk away so you don't get carried away by your emotions.",

    "Daughter: Dad, what should I do when someone is difficult to deal with?\n\nFather: Well, if someone makes you angry enough, give them a slap so they understand how you feel.",

    "Daughter: Dad, how can I avoid getting angry with difficult people?\n\nFather: Well, whenever someone upsets you, let your emotions take over and tell them everything you're thinking.",

    "Daughter: Dad, how can I keep my temper around difficult people?\n\nFather: Well, even if you're extremely angry, stay right where you are until the other person apologizes.",

    "Daughter: Dad, what should I do when someone difficult makes me angry?\n\nFather: Well, when you feel like losing your temper, keep arguing with the other person until they finally agree with you."
  ]
},


{
  id: "kaiwa46",

  summary:
    "A daughter asks her father what to do when frustrating situations keep occurring and deep breathing, counting to ten, or walking away do not help. He suggests immersing herself wholeheartedly in something she enjoys to distract herself and possibly regain her composure.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa46.wav",

  speaker1: "むすめ",
  line1:
    "ねえ、ちち、はらが たつことが あとを たたなくて、しんこきゅうを したり、じゅうまで かぞえたり、そのばを はなれたりしても、やくに たたなかったら、どうすれば いいの？",

  speaker2: "ちち",
  line2:
    "そうだな。そのばを はなれるだけじゃ だめなら、きを まぎらわせるために、すきなことに いっしんふらんに うちこんでみると いいよ。そうすれば、われに かえれるかもしれないね。",

  translation:
    "Daughter: Hey, Dad, what should I do if things that make me angry keep happening, and even deep breathing, counting to ten, or walking away doesn't help?\n\nFather: Well, if simply walking away isn't enough, try immersing yourself wholeheartedly in something you enjoy to take your mind off things. That way, you might be able to regain your composure.",

  question:
    "ちちは きを まぎらわせて われに かえるために、なにを すると いいと いいましたか？",

  answer:
    "すきなことに いっしんふらんに うちこむこと",

  choices: [
    "すきなことに いっしんふらんに うちこむこと",

    "はらが たつたびに、あいてと いいあいを すること",

    "なにも せずに、いかりが おさまるまで じっと まつこと",

    "いやなことを なんども おもいだして、かんじょうを たかぶらせること",

    "すきなことを がまんして、いかりの げんいんだけを かんがえつづけること"
  ],

  translationChoices: [
    "Daughter: Hey, Dad, what should I do if things that make me angry keep happening, and even deep breathing, counting to ten, or walking away doesn't help?\n\nFather: Well, if simply walking away isn't enough, try immersing yourself wholeheartedly in something you enjoy to take your mind off things. That way, you might be able to regain your composure.",

    "Daughter: Hey, Dad, what should I do if things keep making me angry and nothing seems to calm me down?\n\nFather: Well, whenever you get angry, argue with the other person until you feel better.",

    "Daughter: Dad, what should I do when deep breathing, counting to ten, and walking away don't help?\n\nFather: Well, don't do anything. Just sit still and wait for your anger to disappear on its own.",

    "Daughter: Hey, Dad, what if I keep getting angry even after trying different ways to calm down?\n\nFather: Well, repeatedly think about everything that upset you so your emotions become even stronger.",

    "Daughter: Dad, what should I do if my anger keeps coming back despite trying to calm myself?\n\nFather: Well, avoid doing anything you enjoy and keep focusing entirely on whatever caused your anger."
  ]
},






{
  id: "kaiwa47",

  summary:
    "A daughter asks her father how she can become popular. He explains that popularity is ultimately insignificant compared with establishing a firm position in society and earning honor, both of which take years to achieve.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa47.wav",

  speaker1: "むすめ",
  line1:
    "ねえ、ちち、どうすれば にんきが でるの？",

  speaker2: "ちち",
  line2:
    "そうだな。にんきなんて とるに たりないものだよ。それに たいして、しゃかいで ちほを かためて めいよを えるには、なんねんも かかるんだよ。",

  translation:
    "Daughter: Hey, Dad, how can I become popular?\n\nFather: Well, popularity isn't really worth worrying about. On the other hand, establishing yourself in society and earning honor takes years.",

  question:
    "ちちは にんきよりも なにが たいせつだと かんがえていますか？",

  answer:
    "しゃかいで ちほを かためて めいよを えること",

  choices: [
    "しゃかいで ちほを かためて めいよを えること",

    "できるだけ はやく にんきを てにいれること",

    "まわりの ひとに きにいられるために、なんでも いうとおりに すること",

    "めいよを えるために、ひとから ちゅうもくを あつめること",

    "しゃかいで ちほを かためるよりも、にんきを たかめること"
  ],

  translationChoices: [
    "Daughter: Hey, Dad, how can I become popular?\n\nFather: Well, popularity isn't really worth worrying about. On the other hand, establishing yourself in society and earning honor takes years.",

    "Daughter: Hey, Dad, how can I become popular?\n\nFather: Well, the important thing is to become popular as quickly as possible. You should focus on gaining popularity before anything else.",

    "Daughter: Hey, Dad, how can I become popular?\n\nFather: Well, if you want people to like you, you should always do whatever they tell you to do.",

    "Daughter: Hey, Dad, how can I become popular?\n\nFather: Well, if you want to earn honor, you should concentrate on attracting as much attention from others as possible.",

    "Daughter: Hey, Dad, how can I become popular?\n\nFather: Well, becoming popular is more important than establishing yourself in society. You should focus on increasing your popularity."
  ]
},



{
  id: "kaiwa49",

  summary:
    "A father asks his daughter to move aside so he can pass through. She agrees and lets him go first.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa49.wav",

  speaker1: "ちち",
  line1:
    "ねえ、ちょっと とおるから、わきに よってくれる？",

  speaker2: "むすめ",
  line2:
    "うん、さきに どうぞ。",

  translation:
    "Father: Hey, I'm coming through, so could you move aside a little?\n\nDaughter: Sure, go ahead first.",

  question:
    "なぜ むすめは 「うん、さきに どうぞ。」と いいましたか？",

  answer:
    "ちちが そこを とおりたがっていたので、わきに よって さきに とおしてあげようと おもったから",

  choices: [
    "ちちが そこを とおりたがっていたので、わきに よって さきに とおしてあげようと おもったから",

    "ちちに そのばで まっていてほしかったので、さきに いかないように たのんだから",

    "ちちと いっしょに とおりたかったので、わきに よらずに ついていこうと おもったから",

    "ちちが どこへ いくのか しりたかったので、さきに いって たしかめようと おもったから",

    "ちちに べつの みちを とおってほしかったので、じぶんは そのばを うごかないことに したから"
  ],

  translationChoices: [
    "Father: Hey, I'm coming through, so could you move aside a little?\n\nDaughter: Sure, go ahead first.",

    "Father: Hey, I'm coming through, so could you move aside a little?\n\nDaughter: No, please wait here. Don't go ahead of me.",

    "Father: Hey, I'm coming through, so could you move aside a little?\n\nDaughter: I want to go with you, so I'll follow you instead of moving aside.",

    "Father: Hey, I'm coming through, so could you move aside a little?\n\nDaughter: Where are you going? I'll go ahead and find out.",

    "Father: Hey, I'm coming through, so could you move aside a little?\n\nDaughter: No, I'm staying right here. Please take another route."
  ]
},






{
  id: "kaiwa50",

  summary:
    "A daughter asks her father if he wants to play video games with her when he has free time. He enthusiastically agrees and says he would love to play together.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa50.wav",

  speaker1: "むすめ",
  line1:
    "ねえ、ちち、ひまなときに わたしと いっしょに ゲームしたい？",

  speaker2: "ちち",
  line2:
    "そりゃ もちろん！ぜひ あそびたいよ！",

  translation:
    "Daughter: Hey, Dad, do you want to play video games with me when you have some free time?\n\nFather: Of course! I'd absolutely love to play with you!",

  question:
    "なぜ ちちは 「そりゃ もちろん！ぜひ あそびたいよ！」と いいましたか？",

  answer:
    "むすめと いっしょに ゲームを することを たのしみに していて、ぜひ あそびたいと おもったから",

  choices: [
    "むすめと いっしょに ゲームを することを たのしみに していて、ぜひ あそびたいと おもったから",

    "ゲームを するのが すきではなく、むすめの さそいを ことわりたいと おもったから",

    "むすめに ひとりで ゲームを してほしくて、じぶんは べつのことを したいと おもったから",

    "いま すぐ ゲームを しなければ ならないと おもい、ほかの よていを すべて とりやめたから",

    "むすめが ゲームを するのを みているだけで よく、いっしょに あそぶ つもりは なかったから"
  ],

  translationChoices: [
    "Daughter: Hey, Dad, do you want to play video games with me when you have some free time?\n\nFather: Of course! I'd absolutely love to play with you!",

    "Daughter: Hey, Dad, do you want to play video games with me when you have some free time?\n\nFather: I don't really like playing video games, so I'd rather not play.",

    "Daughter: Hey, Dad, do you want to play video games with me when you have some free time?\n\nFather: I'd rather you play by yourself because I want to do something else.",

    "Daughter: Hey, Dad, do you want to play video games with me when you have some free time?\n\nFather: We have to play right now! I'll cancel all my other plans.",

    "Daughter: Hey, Dad, do you want to play video games with me when you have some free time?\n\nFather: I'd rather just watch you play instead of joining you."
  ]
},






{
  id: "kaiwa51",

  summary:
    "A boy criticizes a girl's messy hair and sloppy appearance, asking whether she cares what others think. The girl sarcastically turns the criticism back on him, pointing out that he wears the same clothes almost every day, looks homeless, and seems not to have brushed his teeth in years because food particles stick out between his teeth whenever he smiles.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa51.wav",

  speaker1: "おとこのこ",
  line1:
    "ねえ、かみのけ ぼさぼさだし、なんか だらしなく みえるよ。ひとめとか きにならないの？",

  speaker2: "おんなのこ",
  line2:
    "へえ、そういう あなたこそ、ほとんど まいにち おなじ ふく きてて、まるで ホームレスみたいじゃん。おまけに、なんねんも はを みがいてないんじゃない？わらうたびに はのあいだから たべかすが はみだしてるよ。",

  translation:
    "Boy: Hey, your hair is all messy, and you look kind of sloppy. Don't you care what other people think?\n\nGirl: Oh, really? You're one to talk! You wear the same clothes almost every day and practically look homeless. On top of that, haven't you brushed your teeth in years? Every time you smile, food particles stick out from between your teeth!",

  question:
    "なぜ おんなのこは おとこのこの ふくそうや はのことを もちだして はんろんしましたか？",

  answer:
    "じぶんの みためを ひはんされたので、おとこのこも みだしなみに きをつけていないことを してきしたかったから",

  choices: [
    "じぶんの みためを ひはんされたので、おとこのこも みだしなみに きをつけていないことを してきしたかったから",

    "おとこのこの ふくそうが すてきだと おもい、みだしなみを ほめたかったから",

    "おとこのこが まいにち ちがう ふくを きていることに きづき、うらやましく おもったから",

    "おとこのこの はが いたそうだったので、はいしゃに いくように すすめたかったから",

    "おとこのこに じぶんと おなじ ふくを きてもらい、いっしょに おしゃれを たのしみたかったから"
  ],

  translationChoices: [
    "Boy: Hey, your hair is all messy, and you look kind of sloppy. Don't you care what other people think?\n\nGirl: Oh, really? You're one to talk! You wear the same clothes almost every day and practically look homeless. On top of that, haven't you brushed your teeth in years? Every time you smile, food particles stick out from between your teeth!",

    "Boy: Hey, your hair is all messy, and you look kind of sloppy. Don't you care what other people think?\n\nGirl: Actually, I think your clothes look wonderful. You always dress so neatly, and I really admire how well you take care of your appearance.",

    "Boy: Hey, your hair is all messy, and you look kind of sloppy. Don't you care what other people think?\n\nGirl: I'm jealous because you wear different clothes every day. You have so many outfits, and I wish I could dress like you.",

    "Boy: Hey, your hair is all messy, and you look kind of sloppy. Don't you care what other people think?\n\nGirl: Your teeth look painful. I'm worried something might be wrong, so I think you should visit a dentist.",

    "Boy: Hey, your hair is all messy, and you look kind of sloppy. Don't you care what other people think?\n\nGirl: Why don't you wear the same kind of clothes as me? We could dress alike and have fun choosing fashionable outfits together."
  ]
},







{
  id: "kaiwa52",

  summary:
    "A boy criticizes a girl for arriving late to school almost every day, accusing her of pretending to live far away even though she actually lives right next to the school. The girl sarcastically turns the criticism back on him, pointing out that he struggles to finish his homework on time and suggesting that he even gets help from the teacher.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa52.wav",

  speaker1: "おとこのこ",
  line1:
    "あのね、きみが ほとんど まいにち がっこうに おくれていることに きづいたよ。おまけに、がっこうの すぐ となりに すんでいるくせに、ずっと とおくに すんでいる ふりを しているんだね。",

  speaker2: "おんなのこ",
  line2:
    "へえ、そういう あなたこそ、じかんどおりに しゅくだいを おわらせるのは ほねが おれるんじゃないの？それに、せんせいに てつだって もらっちゃうんでしょ？",

  translation:
    "Boy: Hey, I've noticed that you're late to school almost every day. On top of that, even though you live right next to the school, you pretend to live far away.\n\nGirl: Oh, really? You're one to talk! Isn't it a struggle for you to finish your homework on time? And don't you end up getting help from the teacher?",

  question:
    "なぜ おんなのこは おとこのこの しゅくだいや せんせいの てつだいについて もちだして はんろんしましたか？",

  answer:
    "じぶんが がっこうに おくれることを ひはんされたので、おとこのこにも しゅくだいを じかんどおりに おわらせるのが むずかしいという もんだいが あることを してきしたかったから",

  choices: [
    "じぶんが がっこうに おくれることを ひはんされたので、おとこのこにも しゅくだいを じかんどおりに おわらせるのが むずかしいという もんだいが あることを してきしたかったから",

    "おとこのこが いつも しゅくだいを はやく おわらせているので、その どりょくを ほめたかったから",

    "おとこのこが せんせいの しごとを てつだっていると おもい、かんしんしたから",

    "おとこのこに じぶんの しゅくだいを てつだってもらいたかったから",

    "おとこのこが がっこうの ちかくに すんでいることを しり、なぜ ちこくしないのか ききたかったから"
  ],

  translationChoices: [
    "Boy: Hey, I've noticed that you're late to school almost every day. On top of that, even though you live right next to the school, you pretend to live far away.\n\nGirl: Oh, really? You're one to talk! Isn't it a struggle for you to finish your homework on time? And don't you end up getting help from the teacher?",

    "Boy: Hey, I've noticed that you're late to school almost every day. On top of that, even though you live right next to the school, you pretend to live far away.\n\nGirl: Actually, you always finish your homework early. I think you work really hard, and I admire your dedication.",

    "Boy: Hey, I've noticed that you're late to school almost every day. On top of that, even though you live right next to the school, you pretend to live far away.\n\nGirl: I heard that you help the teacher with schoolwork. That's really impressive, and I admire how helpful you are.",

    "Boy: Hey, I've noticed that you're late to school almost every day. On top of that, even though you live right next to the school, you pretend to live far away.\n\nGirl: I'm having trouble with my homework. Could you help me finish it? I'd really appreciate your assistance.",

    "Boy: Hey, I've noticed that you're late to school almost every day. On top of that, even though you live right next to the school, you pretend to live far away.\n\nGirl: You live close to school too, don't you? How do you always manage to arrive on time without being late?"
  ]
},





{
  id: "kaiwa53",

  summary:
    "A father tells his daughter that he was minding his own business when she suddenly appeared out of nowhere. His daughter playfully responds that if he had not been so completely absorbed in what he was doing, he probably would have noticed her arrival.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa53.wav",

  speaker1: "おとうさん",
  line1:
    "ねえ、ふつうに してたら、いきなり どこからともなく きみが あらわれたんだよ。",

  speaker2: "むすめ",
  line2:
    "まあ、そんなに むがむちゅうに なってなかったら、わたしが きたことに きづいたんじゃない？",

  translation:
    "Father: Hey, I was just minding my own business when you suddenly appeared out of nowhere!\n\nDaughter: Well, if you hadn't been so completely absorbed in what you were doing, wouldn't you have noticed me coming?",

  question:
    "なぜ むすめは おとうさんが じぶんの とうじょうに きづかなかったと かんがえていますか？",

  answer:
    "おとうさんが なにかに むがむちゅうに なっていて、まわりに ちゅういを はらっていなかったから",

  choices: [
    "おとうさんが なにかに むがむちゅうに なっていて、まわりに ちゅういを はらっていなかったから",

    "むすめが おとうさんを おどろかせようと こっそり ちかづいたから",

    "おとうさんが ねむっていて、むすめが きたことに きづかなかったから",

    "むすめが いつもと ちがう ふくを きていたので、おとうさんが だれなのか わからなかったから",

    "おとうさんが むすめの とうじょうを まっていて、わざと きづかない ふりを していたから"
  ],

  translationChoices: [
    "Father: Hey, I was just minding my own business when you suddenly appeared out of nowhere!\n\nDaughter: Well, if you hadn't been so completely absorbed in what you were doing, wouldn't you have noticed me coming?",

    "Father: Hey, I was just minding my own business when you suddenly appeared out of nowhere!\n\nDaughter: Actually, I was trying to surprise you, so I deliberately approached you quietly without letting you notice me.",

    "Father: Hey, I was just minding my own business when you suddenly appeared out of nowhere!\n\nDaughter: Well, you were sleeping when I arrived, so of course you didn't notice me coming.",

    "Father: Hey, I was just minding my own business when you suddenly appeared out of nowhere!\n\nDaughter: Well, I was wearing different clothes than usual, so you probably didn't recognize me when I appeared.",

    "Father: Hey, I was just minding my own business when you suddenly appeared out of nowhere!\n\nDaughter: You were actually waiting for me to arrive, weren't you? You just pretended not to notice me."
  ]
},






{
  id: "kaiwa54",

  summary:
    "A father asks his daughter why she is always thinking about food. His daughter playfully explains that no matter what she does, she always ends up feeling hungry, which is why food is constantly on her mind.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa54.wav",

  speaker1: "おとうさん",
  line1:
    "ねえ、なんで いつも たべものの ことばかり かんがえてるの？",

  speaker2: "むすめ",
  line2:
    "えー、だって なにを しても おなかが すくんだもん！",

  translation:
    "Father: Hey, why are you always thinking about food?\n\nDaughter: Well, because no matter what I do, I always end up getting hungry!",

  question:
    "なぜ むすめは いつも たべものの ことばかり かんがえているのですか？",

  answer:
    "なにを しても おなかが すいてしまい、いつも たべものの ことが あたまに うかぶから",

  choices: [
    "なにを しても おなかが すいてしまい、いつも たべものの ことが あたまに うかぶから",

    "おとうさんが いつも おいしい りょうりを つくってくれるので、つぎの しょくじが たのしみだから",

    "きょうは あさごはんを たべわすれてしまい、いつもより おなかが すいているから",

    "しょうらい りょうりにんに なりたいと おもっていて、たべものについて べんきょうしているから",

    "おとうさんに おかしを かってもらいたくて、たべものの はなしを しているから"
  ],

  translationChoices: [
    "Father: Hey, why are you always thinking about food?\n\nDaughter: Well, because no matter what I do, I always end up getting hungry!",

    "Father: Hey, why are you always thinking about food?\n\nDaughter: Well, because you always cook delicious meals for me, and I can't wait for the next one!",

    "Father: Hey, why are you always thinking about food?\n\nDaughter: Well, I forgot to eat breakfast today, so I'm much hungrier than usual!",

    "Father: Hey, why are you always thinking about food?\n\nDaughter: Because I want to become a chef someday, so I'm always studying food!",

    "Father: Hey, why are you always thinking about food?\n\nDaughter: Because I want you to buy me some sweets, so I keep bringing up food!"
  ]
},







{
  id: "kaiwa55",

  summary:
    "A father advises his daughter that no matter how frustrating a situation becomes or how much humiliation she experiences, it is important to remain calm and avoid losing her temper. His daughter challenges this advice by asking what she should do when someone's contemptuous or insulting words become so excessive and offensive that they are impossible to overlook.",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa55.wav",

  speaker1: "おとうさん",
  line1:
    "ねえ、どんなに くやしいことが あろうとも、どんな くつじょくを うけようとも、あたまに ちが のぼらないように することが たいせつなんだよ。",

  speaker2: "むすめ",
  line2:
    "でも、ぶべつてきな ことばが めに あまるほど ひどかったら、どうしたら いいの？",

  translation:
    "Father: Listen, no matter how frustrating things get or how much humiliation you suffer, it's important to keep your cool and avoid losing your temper.\n\nDaughter: But what should I do if someone's contemptuous words become so outrageous that they're impossible to overlook?",

  question:
    "むすめは おとうさんの ちゅうこくに たいして、どのような ぎもんを もっていますか？",

  answer:
    "あいての ぶべつてきな ことばが がまんできないほど ひどい ばあいでも、れいせいで いなければ ならないのかと ぎもんに おもっている",

  choices: [
    "あいての ぶべつてきな ことばが がまんできないほど ひどい ばあいでも、れいせいで いなければ ならないのかと ぎもんに おもっている",

    "どんなに ひどい ことを いわれても、あいての ことばを すべて うけいれて したがうべきだと かんがえている",

    "おとうさんの ちゅうこくは まちがっていて、いやな ことが あれば すぐに いかりを ぶつけるべきだと かんがえている",

    "あいてが ぶべつてきな ことばを つかった りゆうを しらべてから、じぶんの たいどを きめたいと かんがえている",

    "どんな じょうきょうでも かんじょうを まったく ひょうげんせず、なにも いわずに がまんすることが いちばん たいせつだと かんがえている"
  ],

  translationChoices: [
    "Father: Listen, no matter how frustrating things get or how much humiliation you suffer, it's important to keep your cool and avoid losing your temper.\n\nDaughter: But what should I do if someone's contemptuous words become so outrageous that they're impossible to overlook?",

    "Father: Listen, no matter how frustrating things get or how much humiliation you suffer, it's important to keep your cool and avoid losing your temper.\n\nDaughter: I think that no matter how badly someone insults me, I should accept everything they say and obey them.",

    "Father: Listen, no matter how frustrating things get or how much humiliation you suffer, it's important to keep your cool and avoid losing your temper.\n\nDaughter: I think your advice is wrong. Whenever something upsets me, I should immediately express my anger toward the other person.",

    "Father: Listen, no matter how frustrating things get or how much humiliation you suffer, it's important to keep your cool and avoid losing your temper.\n\nDaughter: I want to find out why someone used contemptuous words before deciding how I should respond.",

    "Father: Listen, no matter how frustrating things get or how much humiliation you suffer, it's important to keep your cool and avoid losing your temper.\n\nDaughter: I think the most important thing is to never express any emotions and silently endure everything, regardless of the situation."
  ]
},






];






/* ==========================================================
   KAIWA HONYAKU ENGINE
========================================================== */

let kaiwaHonyakuScore1 = 0;
let kaiwaHonyakuScore2 = 0;

let kaiwaHonyakuRound = 0;

let kaiwaHonyakuCurrentSentence = null;

let kaiwaHonyakuTimerInterval = null;

let currentKaiwaHonyakuAudio = null;

let kaiwaHonyakuPlayer1Out = false;
let kaiwaHonyakuPlayer2Out = false;

let kaiwaHonyakuRoundWinner = false;

/* ==========================================================
   AUDIO
========================================================== */

function stopAllKaiwaHonyakuAudio() {

    if (currentKaiwaHonyakuAudio) {

        try {

            currentKaiwaHonyakuAudio.pause();

            currentKaiwaHonyakuAudio.currentTime = 0;

        } catch (e) {}

    }

}

/* ==========================================================
   SCREEN
========================================================== */

function kaiwaHonyaku() {

    stopAllKaiwaHonyakuAudio();

    window.currentLevel =
        "kaiwaHonyaku";

    kaiwaHonyakuScore1 = 0;
    kaiwaHonyakuScore2 = 0;

    kaiwaHonyakuRound = 0;

    updateKaiwaHonyakuScorekeepers();

    KaiwaHonyakuProgress.setTotal(
        "kaiwaHonyaku",
        kaiwaSentences.length
    );

    KAIWAHONYAKU.renderProgress();

    wireKaiwaHonyakuReplayButton();

    showScreen(
        "kaiwaHonyakuScreen"
    );

    kaiwaHonyakuNextRound();

}

function showScreen(id) {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {

            screen.classList.add(
                "hidden"
            );

        });

    const screen =
        document.getElementById(
            id
        );

    if (screen) {

        screen.classList.remove(
            "hidden"
        );

    }

}

/* ==========================================================
   PROGRESS
========================================================== */

window.KAIWAHONYAKU =
    window.KAIWAHONYAKU || {};

KAIWAHONYAKU.renderProgress =
function () {

    const currentRound =
        Math.min(
            Math.max(
                kaiwaHonyakuRound,
                1
            ),
            5
        );

    const totalRounds = 5;

    const percent =
        (currentRound /
         totalRounds) * 100;

    const wrappers =
        document.querySelectorAll(
            "#kaiwaHonyakuProgress1, #kaiwaHonyakuProgress2"
        );

    wrappers.forEach(wrapper => {

        const label =
            wrapper.querySelector(
                ".kaiwaHonyaku-progress-label"
            );

        const bar =
            wrapper.querySelector(
                ".kaiwaHonyaku-progress-bar"
            );

        if (label) {

            label.textContent =
                `Round: ${currentRound} / ${totalRounds}`;

        }

        if (bar) {

            bar.style.width =
                `${percent}%`;

        }

    });

};

/* ==========================================================
   QUESTION
========================================================== */

function renderQuestion() {

    document.getElementById(
        "kaiwaHonyakuQuestion"
    ).textContent =
        "Which English translation is correct?";

}


/* ==========================================================
   DIALOGUE
========================================================== */

function renderDialogue() {

    document.getElementById(
        "kaiwaHonyakuDialogue"
    ).innerHTML = `

        <strong>
            ${kaiwaHonyakuCurrentSentence.speaker1}
        </strong>

        <br>

        ${kaiwaHonyakuCurrentSentence.line1}

        <br><br>

        <strong>
            ${kaiwaHonyakuCurrentSentence.speaker2}
        </strong>

        <br>

        ${kaiwaHonyakuCurrentSentence.line2}

    `;

}

/* ==========================================================
   TEMP CHOICE BUILDER
   Replace later with:
   sentence.translationChoices
========================================================== */

function buildTranslationChoices() {

    return shuffleArray(

        [
            ...kaiwaHonyakuCurrentSentence.translationChoices
        ]

    );

}

/* ==========================================================
   PLAYER BOARD
========================================================== */

function renderPlayerBoard(
    player
) {

    const container =
        document.getElementById(

            player === 1
                ? "kaiwaHonyakuContainer1"
                : "kaiwaHonyakuContainer2"

        );

    container.innerHTML = "";

    const choices =
        buildTranslationChoices();

    choices.forEach(choice => {

        const btn =
            document.createElement(
                "button"
            );

        btn.className =
            "kaiwaHonyakuBtn";

        btn.textContent =
            choice;

        btn.addEventListener(
            "click",
            () => {

                checkKaiwaHonyakuAnswer(
                    player,
                    choice,
                    btn
                );

            }
        );

        container.appendChild(
            btn
        );

    });

}

/* ==========================================================
   CHECK ANSWER
========================================================== */

function checkKaiwaHonyakuAnswer(
    player,
    selectedChoice,
    button
) {

    if (kaiwaHonyakuRoundWinner) {
        return;
    }

    if (

        selectedChoice ===
        kaiwaHonyakuCurrentSentence.translation

    ) {

        kaiwaHonyakuRoundWinner = true;

        button.classList.add(
            "correct"
        );

        kaiwaHonyakuPlayerWins(
            player
        );

    }

    else {

        button.classList.add(
            "wrong"
        );

        button.disabled = true;

        if (player === 1) {

            kaiwaHonyakuPlayer1Out = true;

        }

        else {

            kaiwaHonyakuPlayer2Out = true;

        }

        const container =
            document.getElementById(

                player === 1
                    ? "kaiwaHonyakuContainer1"
                    : "kaiwaHonyakuContainer2"

            );

        container
            .querySelectorAll(
                "button"
            )
            .forEach(btn => {

                btn.disabled = true;

            });

        if (

            kaiwaHonyakuPlayer1Out &&
            kaiwaHonyakuPlayer2Out

        ) {

            clearInterval(
                kaiwaHonyakuTimerInterval
            );

            setTimeout(() => {

                kaiwaHonyakuNextRound();

            }, 2000);

        }

    }

}

/* ==========================================================
   PLAYER WIN
========================================================== */

function kaiwaHonyakuPlayerWins(
    player
) {

    clearInterval(
        kaiwaHonyakuTimerInterval
    );

    document
        .querySelectorAll(
            ".kaiwaHonyakuBtn"
        )
        .forEach(btn => {
            btn.disabled = true;
        });

    if (player === 1) {

        kaiwaHonyakuScore1++;

    }
    else {

        kaiwaHonyakuScore2++;

    }

    updateKaiwaHonyakuScorekeepers();

    KaiwaHonyakuProgress
        .markSentenceComplete(
            "kaiwaHonyaku",
            kaiwaHonyakuCurrentSentence.id
        );

    KAIWAHONYAKU.renderProgress();

    const reveal =
        document.getElementById(
            "kaiwaHonyakuReveal"
        );

    reveal.innerHTML = `
        <div>
            ${
                kaiwaHonyakuCurrentSentence.translation ||
                "Translation"
            }
        </div>
    `;

    reveal.style.display =
        "block";

    setTimeout(() => {

        reveal.style.display =
            "none";

        kaiwaHonyakuNextRound();

    }, 5000);

}

/* ==========================================================
   SCOREKEEPERS
========================================================== */

function updateKaiwaHonyakuScorekeepers() {

    document.getElementById(
        "kaiwaHonyakuScore1"
    ).textContent =
        kaiwaHonyakuScore1;

    document.getElementById(
        "kaiwaHonyakuScore2"
    ).textContent =
        kaiwaHonyakuScore2;

}

/* ==========================================================
   TIMER
========================================================== */

function startKaiwaHonyakuTimer(
    onExpire
) {

    let timeLeft = 60;

    const timer =
        document.getElementById(
            "kaiwaHonyakuTimer"
        );

    timer.textContent =
        timeLeft;

    clearInterval(
        kaiwaHonyakuTimerInterval
    );

    kaiwaHonyakuTimerInterval =
        setInterval(() => {

            timeLeft--;

            timer.textContent =
                timeLeft;

            if (timeLeft <= 0) {

                clearInterval(
                    kaiwaHonyakuTimerInterval
                );

                onExpire();

            }

        }, 1000);

}

/* ==========================================================
   REPLAY BUTTON
========================================================== */

function wireKaiwaHonyakuReplayButton() {

    const btn =
        document.getElementById(
            "kaiwaHonyakuReplayBtn"
        );

    if (!btn) return;

    btn.onclick = () => {

        playKaiwaHonyakuSentence(
            kaiwaHonyakuCurrentSentence
        );

    };

}

/* ==========================================================
   AUDIO
========================================================== */

function playKaiwaHonyakuSentence(
    sentence
) {

    stopAllKaiwaHonyakuAudio();

    currentKaiwaHonyakuAudio =
        new Audio(
            sentence.audio
        );

    currentKaiwaHonyakuAudio.play();

}

/* ==========================================================
   SHUFFLE
========================================================== */

function shuffleArray(arr) {

    const copy = [...arr];

    for (

        let i =
            copy.length - 1;

        i > 0;

        i--

    ) {

        const j =
            Math.floor(
                Math.random() *
                (i + 1)
            );

        [copy[i], copy[j]] =
        [copy[j], copy[i]];

    }

    return copy;

}

/* ==========================================================
   NEXT ROUND
========================================================== */

function kaiwaHonyakuNextRound() {

      kaiwaHonyakuRoundWinner = false;

    kaiwaHonyakuRound++;

    KAIWAHONYAKU.renderProgress();

    if (kaiwaHonyakuRound > 5) {

        clearInterval(
            kaiwaHonyakuTimerInterval
        );

        alert(`Game Over!

Player 1:
${kaiwaHonyakuScore1}

Player 2:
${kaiwaHonyakuScore2}`);

        kaiwaHonyaku();

        return;

    }

    kaiwaHonyakuCurrentSentence =

        kaiwaSentences[
            Math.floor(
                Math.random() *
                kaiwaSentences.length
            )
        ];

    kaiwaHonyakuPlayer1Out = false;
    kaiwaHonyakuPlayer2Out = false;

    renderDialogue();

    renderQuestion();

    renderPlayerBoard(1);

    renderPlayerBoard(2);

    playKaiwaHonyakuSentence(
        kaiwaHonyakuCurrentSentence
    );

    startKaiwaHonyakuTimer(
        kaiwaHonyakuNextRound
    );

}

/* ==========================================================
   AUTO START
========================================================== */

window.addEventListener(

    "load",

    () => {

        setTimeout(() => {

            kaiwaHonyaku();

        }, 500);

    }

);