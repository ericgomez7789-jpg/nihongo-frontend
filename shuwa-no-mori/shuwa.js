/* ==========================================================
   SHUWA — DATASET (Aisatsu)
   ========================================================== */

const shuwaAisatsu = [
  {
  id: "ohayou",
  audio: "audio/ohayou.wav",
  choices: ["あさ", "ひる", "よる"],
  answer: "あさ",

  summary_hiragana:
    "て を ぎゅっと にぎって ちいさな まくら を つくり、\
こめかみ の よこ から すとん と さげます。\
あさ に め が さめる かんじ を あらわして います。\
これは どういう いみ に なります か。",

  summary_english:
    "Make a small pillow with your fist and lower it from the side of your temple.\
This gesture represents waking up in the morning.\
What meaning does this express?"
},

  {
    id: "konnichiwa",
    audio: "audio/konnichiwa.wav",
    choices: ["おはよう", "こんにちは", "こんばんは"],
    answer: "こんにちは",
    summary_hiragana:
      "みぎてのひとさしゆびとなかゆびをめとめのあいだにあてて、かおをとけいのばんのようにみたてます。そのあと、りょうほうのひとさしゆびをむねのまえですこしはなしてむかいあわせ、かるくまげてあいさつのうごきをあらわします。これはどういういみになりますか。",
    summary_english:
      "Place your right index and middle finger between your eyes to represent your face as a clock. Then hold both index fingers in front of your chest, slightly apart and facing each other, and curl them gently to show a greeting motion. What does this mean?"
  },

  {
    id: "konbanwa",
    audio: "audio/konbanwa.wav",
    choices: ["おはよう", "こんにちは", "こんばんは"],
    answer: "こんばんは",
    summary_hiragana:
      "よるのふんいきをあらわすように、てでそっとカーテンをしめるイメージをみたてます。そのあと、むねのまえでてをかすかにはなしてむかいあわせ、りょうほうのひとさしゆびをかるくまげて、やわらかいあいさつのきもちをしめします。このいちれんのしぐさが、どういういみになりますか。",
    summary_english:
      "You imagine gently closing a curtain to express the feeling of evening. Then you slightly separate your hands in front of your chest, facing each other, bend both index fingers softly, and show a gentle sense of greeting. What does this sequence of movements mean?"
  },

  {
    id: "oyasuminasai",
    audio: "audio/oyasuminasai.wav",
    choices: ["おはよう", "こんにちは", "おやすみなさい"],
    answer: "おやすみなさい",
    summary_hiragana:
      "こぶしでまくらのイメージをみたてて、こめかみのあたりにかるくそえます。ねむりにつくまえのしずかなようすをしめすうごきで、このいちれんのしぐさが、どういういみになりますか。",
    summary_english:
      "You form the image of a pillow with your fist and gently place it near your temple. This movement shows the quiet feeling before falling asleep. What does this sequence of gestures mean?"
  },

  {
    id: "gomennasai",
    audio: "audio/gomennasai.wav",
    choices: ["ごめんなさい", "ありがとう", "こんにちは"],
    answer: "ごめんなさい",
    summary_hiragana:
      "なやんでシワがよるようにみぎのひとさしゆびとなかゆびではなをつまみ、まるでしゅとうでうつようにみぎてをまえにそっとさしだし、さらにかすかにこしをかがめてあやまるきもちをしめします。このいちれんのしぐさが、どういういみになりますか。",
    summary_english:
      "As if troubled, you pinch your nose lightly with the right index and middle finger, then gently extend your right hand forward as if making a hand‑blade motion, and finally bend your waist slightly to show a sincere apology. What does this sequence of gestures mean?"
  },

  {
    id: "arigatou",
    audio: "audio/arigatou.wav",
    choices: ["ありがとう", "ごめんなさい", "こんばんは"],
    answer: "ありがとう",
    summary_hiragana:
      "まるでしゅとうでそっとうつようなきどうにみぎてをみたて、みぎてでかるくひだりてのこうにふれ、そのままじょうたいをほんのすこしまえへかたむけてかんしゃのきもちをしめします。このいちれんのしぐさが、どういういみになりますか。",
    summary_english:
      "You treat your right hand as if it were moving along a gentle hand‑blade path, touch the back of your left hand lightly with your right hand, and then lean your upper body forward just a little to express gratitude. What does this sequence of gestures mean?"
  },

  {
    id: "otsukaresama",
    audio: "audio/otsukaresama.wav",
    choices: ["おつかれさま", "ありがとう", "こんにちは"],
    answer: "おつかれさま",
    summary_hiragana:
      "まるであいてのかたをてのひらでたたくしぐさをなぞるように、みぎてでこぶしをつくり、ぎゅっとにぎったひだりてのこうをぽんぽんとたたきます。このいちれんのしぐさが、どういういみになりますか。",
    summary_english:
      "As if tracing the gesture of patting the other person's shoulder with your palm, you form a fist with your right hand and tap the back of your tightly closed left hand in a soft pon‑pon rhythm. What does this sequence of gestures mean?"
  },

  {
    id: "sayounara",
    audio: "audio/sayounara.wav",
    choices: ["さようなら", "ありがとう", "こんにちは"],
    answer: "さようなら",
    summary_hiragana:
      "みぎてのひらをあいてにむけてみせ、かるくさゆうにふることで、あいてにわかれをつげるしぐさをあらわします。このいちれんのしぐさが、どういういみになりますか。",
    summary_english:
      "You show your right palm toward the other person and gently move it side to side, expressing a friendly parting gesture. What does this sequence of movements mean?"
  },

  {
    id: "matane",
    audio: "audio/matane.wav",
    choices: ["またね", "ありがとう", "ごめんなさい"],
    answer: "またね",
    summary_hiragana:
      "みぎて の ひとさしゆび と なかゆび を さしだす ことで、ゆび で ちいさく「また」らしい かたち を つくり、そのまま むね の まえ で、はじめ に ひだりて が みぎて の まえ に おかれ、りょうて の ひとさしゆび を はなして むかいあわせ に し、くいっ と まえ に つなげる ことで、あいて に「また あおう」 という きもち を つたえる しぐさ を あらわします。この いちれん の しぐさ が、どういう いみ に なりますか。",
    summary_english:
      "By extending the right index and middle finger to form a small shape that suggests 'again,' then placing the left hand before the right in front of the chest, opening both index fingers and bringing them to face each other, you give a small kui‑t forward linking motion. This expresses the feeling of 'let’s meet again.' What does this sequence of gestures represent?"
  },

  {
    id: "hajimemashite",
    audio: "audio/hajimemashite.wav",
    choices: ["はじめまして", "こんにちは", "ありがとう"],
    answer: "はじめまして",
    summary_hiragana:
      "ふせた まま の みぎて の ひら で すべて の ゆび を のばして、みぎて を あげながら ひとさしゆび いがい の ゆび を ぎゅっと にぎり、さらに むね の まえ に ひだりて を みぎて の まえ に おいて、りょうほう の ひとさしゆび を はなして むかいあわせ に し、そのうえ ひとさしゆび を つなげます。この いちれん の しぐさ は どういう いみ に なりますか。",
    summary_english:
      "With the right hand held palm‑down and all fingers extended, you raise the hand and then close every finger except the index finger to show 'first time.' Placing the left hand in front of the right at chest level, you open both index fingers so they face each other, then connect them. What does this sequence of gestures represent?"
  },

  {
    id: "yoroshiku_onegaishimasu",
    audio: "audio/yoroshiku-onegaishimasu.wav",
    choices: ["よろしくおねがいします", "ありがとう", "ごめんなさい"],
    answer: "よろしくおねがいします",
    summary_hiragana:
      "まるで ぼくしんぐ の かまえ を とる ように、みぎて を ぎゅっと にぎり、そっと はな の まえ に つけて 「こん」 と かすか に ふれる。そのあと まるで すうっと はな から みぎて を はなれて、ぱたっと こぶし を あけて、かすか に あたま を さげて、ていねい な あいさつ の きもち を あらわします。この いちれん の しぐさ は どういう いみ に なりますか。",
    summary_english:
      "As if taking a boxing stance, you clench your right hand tightly, place it softly in front of your nose, and let it touch with a faint little “kon.” After that, you smoothly move your right hand away from your nose, open your fist with a light “pata,” and lower your head just a little, expressing a polite, sincere greeting. What does this sequence of gestures mean?"
  },

  {
  id: "omedetou",
  audio: "audio/omedetou.wav",
  choices: ["おめでとう", "ありがとう", "ごめんなさい"],
  answer: "おめでとう",

  summary_hiragana:
    "はじめに ぱつぱつ と りょうて の ゆびさき を つなげながら、はじけさせる よう に うごかし、さらに からだ の まえ で はなび が はじける みたい に ふわっと あげて、よろこび や いわい の きもち を あらわします。この いちれん の しぐさ は どういう いみ に なりますか。",

  summary_english:
    "First, with a lively *patsu‑patsu* motion, you connect the fingertips of both hands and move them as if making tiny sparks burst. Then, in front of your body, you lift your hands in a soft upward motion like a firework bursting open, expressing joy and celebration. What does this sequence of gestures mean?"
},


];



/*----------------------------------------------------------------------------------
Weekdays
-------------------------------------------------------------------------------------*/





const shuwaWeekdays = [
 {
  id: "getsuyoubi",
  audio: "audio/getsuyoubi.wav",
  choices: ["げつようび", "かようび", "すいようび"],
  answer: "げつようび",

  summary_hiragana:
    "おやゆび と ひとさしゆび を そっと ひらいて、まるで ちいさな つき を えがく よう に、くるり と かたち を なぞります。て の うごき が ふわっと まるく ひろがって、つき の イメージ を あらわします。この いちれん の しぐさ は なん の いみ に なる のでしょうか。",

  summary_english:
    "You softly open your thumb and index finger, tracing a small circular motion as if drawing a tiny moon. The movement spreads gently in a rounded shape, expressing the image of the moon. What does this sequence of gestures represent?"
},



{
  id: "kayoubi",
  audio: "audio/kayoubi.wav",
  choices: ["かようび", "すいようび", "もくようび"],
  answer: "かようび",

  summary_hiragana:
    "はじめに くちびる の ひだりがわ に みぎて の ひとさしゆび を そっと あて、みぎて の ひとさしゆび で あか の いみ を あらわす よう に くちびる を なぞり、さらに ひ の いみ を あらわす よう に みぎ の てくび を ひらひら して ひらり と ひねりながら あげます。この いちれん の しぐさ は なん の いみ に なりますか。",

  summary_english:
    "First, you gently touch the left side of your lips with your right index finger. Then, using the same finger, you trace your lips to express the idea of red. After that, you twist your right wrist upward with a fluttering, light *hirahira–hirari* motion to represent fire rising. What does this sequence of gestures mean?"
},




{
  id: "suiyoubi",
  audio: "audio/suiyoubi.wav",
  choices: ["すいようび", "げつようび", "かようび"],
  answer: "すいようび",

  summary_hiragana:
    "みぎてのひら を あおむけ に して、からだ の むかいがわ から、まるで ふね が でこぼこ な なみ に とおりかかる よう に、あおむけ な みぎて の まま で みぎがわ に もどします。この いちれん の しぐさ は なん の いみ に なる のでしょう。",

  summary_english:
    "With your right palm turned upward, you begin from the opposite side of your body. Then, keeping your palm facing upward, you move your hand back toward the right as if a small boat were passing over uneven, bumpy waves. What does this sequence of gestures represent?"
},




{
  id: "mokuyoubi",
  audio: "audio/mokuyoubi.wav",
  choices: ["もくようび", "すいようび", "かようび"],
  answer: "もくようび",

  summary_hiragana:
    "レンチ の よう に りょうて の おやゆびさき と ひとさしゆびさき を はなれて むかいあわせ に し、レンチ の かたち を たもった まま で りょうて を ひねりながら うえ に むかいます。この いちれん の しぐさ は なん の いみ に なる の でしょう。",

  summary_english:
    "Like forming the shape of a wrench, you separate the tips of both thumbs and index fingers so they face each other. Then, keeping that wrench‑like shape, you twist both hands upward. What does this sequence of gestures represent?"
},


{
  id: "kinyoubi",
  audio: "audio/kinyoubi.wav",
  choices: ["きんようび", "もくようび", "すいようび"],
  answer: "きんようび",

  summary_hiragana:
    "みぎて の ひとさしゆび と おやゆび を つなげ まる を つくり、まるで ゆき が ひらひら と まいおちる よう に みぎて を ぐるぐる と かわりがわり さゆう に まわします。この いちれん の しぐさ は なん の いみ に なる の でしょう。",

  summary_english:
    "You connect your right index finger and thumb to form a small circle. Then, as if snow were fluttering softly downward, you rotate your right hand in alternating left‑right motions. What does this sequence of gestures represent?"
},





{
  id: "doyoubi",
  audio: "audio/doyoubi.wav",
  choices: ["どようび", "きんようび", "にちようび"],
  answer: "どようび",

  summary_hiragana:
    "まるで みぎて で しお を ぱらぱら と ふりまく よう に、みぎて の すべて の ゆびさき を そっと こすりあわせて つち を あらわします。この いちれん の しぐさ は なん の いみ に なる の でしょう。",

  summary_english:
    "As if lightly sprinkling salt with your right hand, you gently rub all the fingertips of your right hand together to represent soil. What does this sequence of gestures mean?"
},





{
  id: "nichiyoubi",
  audio: "audio/nichiyoubi.wav",
  choices: ["にちようび", "どようび", "きんようび"],
  answer: "にちようび",

  summary_hiragana:
    "はじめに みぎて の ひとさしゆび で くちびる の ひだりがわ を あて、まるで せん を ひく よう に ひとさしゆび で くちびる を なぞります。そのうえで、りょうて の ひら を した に むけた まま で、むね の まえ に りょうて を かすか に はなして つなげます。この いちれん の しぐさ は なん の いみ に なる の でしょう。",

  summary_english:
    "First, you touch the left side of your lips with your right index finger and trace across as if drawing a line. Then, with both palms facing downward, you gently bring your hands together in front of your chest with a slight separation. What does this sequence of gestures represent?"
},


];




/*----------------------------------------------------------------------------------
Months and seasons
-------------------------------------------------------------------------------------*/

const shuwaMonths = [
{
  id: "haru",
  audio: "audio/haru.wav",
  choices: ["はる", "あき", "なつ"],
  answer: "はる",

  summary_hiragana:
    "まず むね の まえ に りょうて が かすか に はなれて いて \
りょうて の ひら が あおむき に して、\
それから りょうて の ひら が あおむき に した ままで、\
まるで あたたかい くうき が ふわっと わきあがったり \
じゅうりょうあげ を したり する よう に、\
かた に むかって にど そっと りょうて が ちかづく。\
この いちれん の しぐさ が なん の いみ に なる の でしょうか。",

  summary_english:
    "First, your hands rest slightly apart in front of your chest with both palms facing upward.\
Then, keeping your palms facing upward, you move your hands as if warm air is rising softly or as if gently lifting a bit of weight.\
With that soft, floating motion, your hands approach your shoulders twice.\
What does this sequence of gestures represent?"
},



{
  id: "natsu",
  audio: "audio/natsu.wav",
  choices: ["なつ", "あき", "ふゆ"],
  answer: "なつ",

  summary_hiragana:
    "まず みぎて を かるく まえ に だし、\
まるで おうぎ を つかって あおぐ よう に、\
みぎて を さゆう に ゆらゆら と うごかします。\
その やわらかい うごき で、あつさ を あらわします。\
この いちれん の しぐさ は なん の いみ に なる の でしょうか。",

  summary_english:
    "First, you extend your right hand gently forward.\
Then you sway your right hand side to side, as if fanning yourself with a folding fan.\
This soft, airy motion expresses the feeling of summer heat.\
What does this sequence of gestures represent?"
},





{
  id: "aki",
  audio: "audio/aki.wav",
  choices: ["あき", "はる", "ふゆ"],
  answer: "あき",

  summary_hiragana:
    "まず かお の まえ に りょうて を あげて、\
それから りょうて を ひらいて さしだして、\
りょうて の ひら を みて、\
まるで だれか を はいる と さそう よう に\
りょうて を ぜんこう そっと うごかす。\
この いちれん の しぐさ が なん の いみ に なる んだろうか。",

  summary_english:
    "First, you raise both hands in front of your face.\
Then you open your hands, extend them forward, and look at your palms.\
After that, you gently move your hands forward as if inviting someone to come in.\
What does this sequence of gestures represent?"
},






{
  id: "fuyu",
  audio: "audio/fuyu.wav",
  choices: ["ふゆ", "あき", "なつ"],
  answer: "ふゆ",

  summary_hiragana:
    "まるで こがらし では からだ が ぶるぶる と ふるえる よう に、\
りょうこぶし を わきした の まえ に おいて、\
りょうて を さゆう に ゆらゆら と ゆらす。\
この いちれん の しぐさ が なん の いみ に なる んだろうか。",

  summary_english:
    "As if your body shivers in a cold winter wind, you place both fists in front of your underarms.\
Then you gently sway your hands side to side.\
What does this sequence of gestures represent?"
},




{
  id: "ichigatsu",
  audio: "audio/ichigatsu.wav",
  choices: ["いちがつ", "しがつ", "みかづき"],
  answer: "いちがつ",

  summary_hiragana:
    "はじめに、まるで みぎがわ を さししめす よう に ひだりて を ぎゅっと にぎり、\
ひだりて の ひとさしゆび を のばして「１」 を つくった まま で、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうき で みかづき の かたち を つくって から、\
ふたたび おやゆび と ひとさしゆび を つなげる。\
この いちれん の しぐさ は なん の いみ に なる の だろう か。",

  summary_english:
    "First, as if pointing toward the right side, you tightly close your left hand and extend the index finger to form “1.”\
Then, keeping your right thumb and index finger connected, you gently open them and shape a crescent moon in the air.\
Finally, you connect the thumb and index finger again.\
What does this sequence of gestures represent?"
},






{
  id: "nigatsu",
  audio: "audio/nigatsu.wav",
  choices: ["にがつ", "さんがつ", "みかづき"],
  answer: "にがつ",

  summary_hiragana:
    "みぎがわ を さししめす よう に、はじめに ひだりて を ぎゅっと にぎり、\
ひだりて の ひとさしゆび と なかゆび を のばして「2」 の かたち を つくった まま で、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうき に みかづき の かたち を えがく よう に うごかし、\
さいご に ふたたび おやゆび と ひとさしゆび を つなげる。\
この いちれん の しぐさ は、なん の いみ に なる の だろう か。",

  summary_english:
    "As if indicating the right side, you first close your left hand tightly and extend the index and middle fingers to form the number “2.”\
Keeping your right thumb and index finger connected, you gently open them and trace the shape of a crescent moon in the air.\
Finally, the thumb and index finger connect once again.\
What does this sequence of gestures represent?"
},





{
  id: "sangatsu",
  audio: "audio/sangatsu.wav",
  choices: ["さんがつ", "にがつ", "みかづき"],
  answer: "さんがつ",

  summary_hiragana:
    "みぎがわ を さししめす よう に、はじめに ひだりて を ぎゅっと にぎり、\
ひだりて の ひとさしゆび と なかゆび と くすりゆび を のばして「3」 の かたち を つくった まま で、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうき に みかづき の かたち を えがく よう に うごかし、\
さいご に ふたたび おやゆび と ひとさしゆび を つなげる。\
この いちれん の しぐさ は、なん の いみ に なる の だろう か。",

  summary_english:
    "As if indicating the right side, you first close your left hand tightly and extend the index, middle, and ring fingers to form the number “3.”\
Keeping your right thumb and index finger connected, you gently open them and trace the shape of a crescent moon in the air.\
Finally, the thumb and index finger connect once again.\
What does this sequence of gestures represent?"
},




{
  id: "shigatsu",
  audio: "audio/shigatsu.wav",
  choices: ["しがつ", "さんがつ", "みかづき"],
  answer: "しがつ",

  summary_hiragana:
    "みぎがわ を さししめす よう に、はじめに ひだりて を ぎゅっと にぎり、\
ひだりて の ひとさしゆび と なかゆび と くすりゆび と こゆび を のばして「4」 の かたち を つくった まま で、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうき に みかづき の かたち を えがく よう に うごかし、\
さいご に ふたたび おやゆび と ひとさしゆび を つなげる。\
この いちれん の しぐさ は、なん の いみ に なる の だろう か。",

  summary_english:
    "As if indicating the right side, you first close your left hand tightly and extend the index, middle, ring, and little fingers to form the number “4.”\
Keeping your right thumb and index finger connected, you gently open them and trace the shape of a crescent moon in the air.\
Finally, the thumb and index finger connect once again.\
What does this sequence of gestures represent?"
},





{
  id: "gogatsu",
  audio: "audio/gogatsu.wav",
  choices: ["ごがつ", "しがつ", "みかづき"],
  answer: "ごがつ",

  summary_hiragana:
    "みぎがわ を さししめす よう に、\
はじめに ひだりて を ぎゅっと にぎり、\
あいて に てのひら を むけた まま、\
おやゆび だけ を のばして「5」 の かたち を つくった まま で、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうき に みかづき の かたち を えがく よう に うごかし、\
さいご に ふたたび おやゆび と ひとさしゆび を つなげる。\
この いちれん の しぐさ は、なん の いみ に なる の だろう か。",

  summary_english:
    "As if indicating the right side, you first close your left hand tightly.\
With your palm facing the other person, you extend only the thumb to form the number “5.”\
Keeping your right thumb and index finger connected, you gently open them and trace the shape of a crescent moon in the air.\
Finally, the thumb and index finger connect once again.\
What does this sequence of gestures represent?"
},






{
  id: "rokugatsu",
  audio: "audio/rokugatsu.wav",
  choices: ["ろくがつ", "ごがつ", "みかづき"],
  answer: "ろくがつ",

  summary_hiragana:
    "はじめに、まるで みぎがわ を さししめす よう に ひだりて を ぎゅっと にぎり、\
ひだりて の ひら を みて、\
ひだりて の ひとさしゆび と おやゆび を のばして「6」 の かたち を つくった まま、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうちゅう で みかづき の かたち を つくって から、\
ふたたび おやゆび と ひとさしゆび を くっつける。\
この いちれん の しぐさ には、どんな いみ が ある の だろう か。",

  summary_english:
    "First, clench your left hand tightly as if pointing to the right.\
Look at the palm of your left hand, then extend your left index finger and thumb to form the number “6.”\
Keeping your right thumb and index finger connected, gently open them.\
Then make a crescent moon shape in the air before bringing your thumb and index finger together again.\
What does this sequence of gestures mean?"
},





{
  id: "shichigatsu",
  audio: "audio/shichigatsu.wav",
  choices: ["しちがつ", "ろくがつ", "みかづき"],
  answer: "しちがつ",

  summary_hiragana:
    "はじめに、まるで みぎがわ を さししめす よう に ひだりて を ぎゅっと にぎり、\
ひだりて の ひら を みて、\
ひだりて の ひとさしゆび と なかゆび を のばして「7」 の かたち を つくった まま、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうちゅう で みかづき の かたち を つくって から、\
ふたたび おやゆび と ひとさしゆび を くっつける。\
この いちれん の しぐさ には、どんな いみ が ある の だろう か。",

  summary_english:
    "First, clench your left hand tightly as if pointing to the right.\
Look at the palm of your left hand, then extend your left index and middle fingers to form the number “7.”\
Keeping your right thumb and index finger connected, gently open them.\
Then make a crescent moon shape in the air before bringing your thumb and index finger together again.\
What does this sequence of gestures mean?"
},






{
  id: "hachigatsu",
  audio: "audio/hachigatsu.wav",
  choices: ["はちがつ", "しちがつ", "みかづき"],
  answer: "はちがつ",

  summary_hiragana:
    "はじめに、まるで みぎがわ を さししめす よう に ひだりて を ぎゅっと にぎり、\
ひだりて の ひら を みて、\
ひだりて の ひとさしゆび と なかゆび と くすりゆび を のばして「8」 の かたち を つくった まま、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうちゅう で みかづき の かたち を つくって から、\
ふたたび おやゆび と ひとさしゆび を くっつける。\
この いちれん の しぐさ には、どんな いみ が ある の だろう か。",

  summary_english:
    "First, clench your left hand tightly as if pointing to the right.\
Look at the palm of your left hand, then extend your left index, middle, and ring fingers to form the number “8.”\
Keeping your right thumb and index finger connected, gently open them.\
Then make a crescent moon shape in the air before bringing your thumb and index finger together again.\
What does this sequence of gestures mean?"
},





{
  id: "kugatsu",
  audio: "audio/kugatsu.wav",
  choices: ["くがつ", "はちがつ", "みかづき"],
  answer: "くがつ",

  summary_hiragana:
    "はじめに、まるで みぎがわ を さししめす よう に ひだりて を ぎゅっと にぎり、\
ひだりて の ひら を みて、\
ひだりて の ひとさしゆび と なかゆび と くすりゆび と こゆび を のばして「9」 の かたち を つくった まま、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうちゅう で みかづき の かたち を つくって から、\
ふたたび おやゆび と ひとさしゆび を くっつける。\
この いちれん の しぐさ には、どんな いみ が ある の だろう か。",

  summary_english:
    "First, clench your left hand tightly as if pointing to the right.\
Look at the palm of your left hand, then extend your left index, middle, ring, and little fingers to form the number “9.”\
Keeping your right thumb and index finger connected, gently open them.\
Then make a crescent moon shape in the air before bringing your thumb and index finger together again.\
What does this sequence of gestures mean?"
},





{
  "id": "juugatsu",
  "audio": "audio/juugatsu.wav",
  "choices": ["じゅうがつ", "くがつ", "みかづき"],
  "answer": "じゅうがつ",

  "summary_hiragana":
    "はじめに、ひだりて を ぎゅっと にぎり、\
ひだりて の ひら を あいて に みせた まま、\
ひだりて の こう を みて、\
ひとさしゆび を うえ に むけて のばし、すこし まげて「10」 の かたち を つくった まま、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうちゅう に みかづき の かたち を えがく よう に うごかし、\
さいご に ふたたび おやゆび と ひとさしゆび を くっつける。\
この いちれん の しぐさ は、どんな いみ を あらわして いる の だろう か。",

  "summary_english":
    "First, tightly close your left hand into a fist.\
Keeping your left palm facing the other person, turn your left hand so you can see the back of it.\
Extend your index finger upward and bend it slightly to form the shape of “10.”\
Keeping your right thumb and index finger connected, gently open them.\
Then draw a crescent moon shape in the air before bringing your thumb and index finger together again.\
What might this sequence of gestures be expressing?"
},





{
  "id": "juuichigatsu",
  "audio": "audio/juuichigatsu.wav",
  "choices": ["じゅういちがつ", "じゅうがつ", "みかづき"],
  "answer": "じゅういちがつ",

  "summary_hiragana":
    "はじめに、ひだりて を ぎゅっと にぎり、\
ひだりて の ひら を あいて に みせた まま、\
ひだりて の こう を みて、\
ひとさしゆび を うえ に むけて のばし、すこし まげて もういちど のばして「11」 の かたち を つくった まま、\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうちゅう に みかづき の かたち を えがく よう に うごかし、\
さいご に ふたたび おやゆび と ひとさしゆび を くっつける。\
この いちれん の しぐさ は、どんな いみ を あらわして いる の だろう か。",

  "summary_english":
    "First, tightly close your left hand into a fist.\
Keeping your left palm facing the other person, turn your left hand so you can see the back of it.\
Extend your index finger upward, bend it slightly, and then straighten it again to form the shape of '11.'\
Keeping your right thumb and index finger connected, gently open them.\
Then draw a crescent moon shape in the air before bringing your thumb and index finger together again.\
What might this sequence of gestures be expressing?"
},







{
  "id": "juunigatsu",
  "audio": "audio/juunigatsu.wav",
  "choices": ["じゅうにがつ", "じゅういちがつ", "みかづき"],
  "answer": "じゅうにがつ",

  "summary_hiragana":
    "はじめに、ひだりてを ぎゅっと にぎり、\
てのひらを あいてに みせたまま、\
てのこうを みる。\
つぎに、ひとさしゆびを うえにむけて のばし、\
すこし まげてから、\
ふたたび ひとさしゆびと なかゆびを のばして\
「12」の かたちを つくる。\
そのまま、みぎての おやゆびと ひとさしゆびを\
かるく ひらいた じょうたいにし、\
それから くうちゅうに みかづきの かたちを えがくように うごかす。\
さいごに、ふたたび おやゆびと ひとさしゆびを くっつける。\
この いちれんの しぐさは、どんな いみを あらわしているのだろうか。",

  "summary_english":
    "First, tightly close your left hand into a fist.\
Keeping your palm facing the other person, look at the back of your hand.\
Next, extend your index finger upward.\
After bending it slightly, extend both your index and middle fingers to form the shape of '12.'\
Keeping your right thumb and index finger in a lightly opened position, move them through the air as if drawing the shape of a crescent moon.\
Finally, bring your thumb and index finger together again.\
What might this sequence of gestures be expressing?"
},









{
  "id": "kisetsu",
  "audio": "audio/kisetsu.wav",
  "choices": ["きせつ", "しぜん", "てんき"],
  "answer": "きせつ",

  "summary_hiragana":
    "まるで、みぎがわを さししめすように、はじめに ひだりてを ぎゅっと にぎる。\
つぎに、ひだりての ひとさしゆびと なかゆびと くすりゆびと こゆびを のばして、\
「4」の かたちを つくったままにする。\
そのあと、みぎてを ぎゅっと にぎり、\
ひとさしゆびと なかゆびを のばす。\
そして、その 2ほんの ゆびを こうごに ひらひらと うらがえしながら、\
てくびを かわりがわりに ひねりつつ、したへ うごかしていく。\
この いちれんの しぐさは、いったい どのような いみを あらわしているのだろうか。",

  "summary_english":
    "As if pointing toward the right side, first tightly clench your left hand into a fist.\
Next, extend the index, middle, ring, and little fingers of your left hand and keep them in the shape of '4.'\
Then, tightly clench your right hand into a fist and extend the index and middle fingers.\
Alternately flutter and turn over these two fingers while twisting the wrist back and forth, gradually moving the hand downward.\
What meaning might this sequence of gestures be expressing?"
},

];



/*----------------------------------------------------------------------------------
Days
-------------------------------------------------------------------------------------*/

const shuwaIchinichi = [
{
  id: "ichinichi",
  audio: "audio/mainichi.wav",
  choices: ["いちにち", "まいにち", "しゅうかん"],
  answer: "まいにち",

  summary_hiragana:
    "むね の ぜんぽう に りょうて を さしだして ぎゅっと にぎる。\
そのあと、ひとさしゆび と おやゆび を のばし、\
にど ぐるぐる と まわす。\
この いちれん の しぐさ は、どのような いみ を あらわして いる のだろうか。",

  summary_english:
    "Extend both hands in front of your chest and tightly clench them into fists.\
Then, extend the index finger and thumb, and rotate them in a circular motion twice.\
What meaning might this sequence of gestures be expressing?"
},





{
  id: "kyou",
  audio: "audio/kyou.wav",
  choices: ["きょう", "きのう", "あした"],
  answer: "きょう",

  summary_hiragana:
    "まるで だれか に「おちついて」 と つたえる ように、\
りょうて の てのひら を したむき にして、\
ぐっと おさえます。\
この しぐさ は、どのような いみ を あらわして いる のだろうか。",

  summary_english:
    "As if telling someone, 'Calm down,' turn both palms downward and press firmly.\
What meaning might this gesture be expressing?"
},






{
  id: "ashita",
  audio: "audio/ashita.wav",
  choices: ["あした", "きょう", "きのう"],
  answer: "あした",

  summary_hiragana:
    "まるで これから やってくる とき を さししめす ように、\
みぎて を ぎゅっと にぎり、\
かた の いち で ひとさしゆび を うえ に たてます。\
そして、その ゆび を たてたまま ぜんぽう へ すっと のばします。\
さて、この いちれん の しぐさ は、どのような いみ を あらわして いる のでしょうか。",

  summary_english:
    "As if pointing toward a time that is yet to come, make a firm fist with your right hand and raise your index finger at shoulder level.\
Then, keeping the finger extended, smoothly move your hand forward.\
What meaning might this series of gestures be expressing?"
},








{
  id: "asatte",
  audio: "audio/asatte.wav",
  choices: ["あさって", "あした", "きのう"],
  answer: "あさって",

  summary_hiragana:
    "まるで これから さき の とき を さししめす ように、\
みぎて を ぎゅっと にぎり、\
かた の いち で ひとさしゆび と なかゆび を うえ に たてます。\
そして、その ゆび を たてたまま ぜんぽう へ すっと のばします。\
さて、この いちれん の しぐさ は、どのような いみ を あらわして いる のでしょうか。",

  summary_english:
    "As if indicating a point further ahead in time, make a firm fist with your right hand and raise your index and middle fingers at shoulder level.\
Then, keeping those fingers extended, smoothly move your hand forward.\
What meaning might this series of gestures be expressing?"
},







{
  id: "kinou",
  audio: "audio/kinou.wav",
  choices: ["きのう", "あした", "あさって"],
  answer: "きのう",

  summary_hiragana:
    "まるで すぎさった とき を さししめす ように、\
みぎて を ぎゅっと にぎり、\
かた の いち で ひとさしゆび を うえ に たてます。\
そして、その ゆび を たてたまま、\
うしろ の ほうへ むけて さししめします。\
さて、この いちれん の しぐさ は、どのような いみ を あらわして いる のでしょうか。",

  summary_english:
    "As if indicating a point in time that has already passed, make a firm fist with your right hand and raise your index finger at shoulder level.\
Then, keeping that finger extended, point it toward the space behind you.\
What meaning might this series of gestures be expressing?"
},





{
  id: "ototsui",
  audio: "audio/ototsui.wav",
  choices: ["おととい", "きのう", "あさって"],
  answer: "おととい",

  summary_hiragana:
    "まるで すでに すぎさった とき を さししめす ように、\
みぎて を ぎゅっと にぎり、\
かた の いち で ひとさしゆび と なかゆび を うえ に たてます。\
そして、その ゆび を たてたまま、\
うしろ の ほうへ すっと のばします。\
さて、この いちれん の しぐさ は、どのような いみ を あらわして いる のでしょうか。",

  summary_english:
    "As if indicating a point in time that has already passed, make a firm fist with your right hand and raise your index and middle fingers at shoulder level.\
Then, keeping those fingers extended, gently stretch them toward the space behind you.\
What meaning might this series of gestures be expressing?"
},






{
  id: "kyuujitsu",
  audio: "audio/kyuujitsu.wav",
  choices: ["きゅうじつ", "へいじつ", "しゅっきん"],
  answer: "きゅうじつ",

  summary_hiragana:
    "はじめ に、むね の まえ で ひじ を すこし まげた まま、りょうて を のばします。\
そして、りょうて の てのひら を した に むけ、すべて の ゆび が まえ を さししめします。\
それから、りょうて を あわせます。\
まるで のんびり と すごす とくべつな ひ を あらわす ような、この いちれん の しぐさ。\
さて、どのような ことば を いみ して いる のでしょうか。",

  summary_english:
    "First, extend both hands in front of your chest while keeping your elbows slightly bent.\
Turn both palms downward so that all of your fingers point straight ahead.\
Then, bring both hands together.\
This series of gestures seems almost as if it were expressing a special day spent relaxing and taking it easy.\
What word might this gesture be representing?"
},






{
  id: "hi",
  audio: "audio/hi.wav",
  choices: ["ひ", "つき", "とし"],
  answer: "ひ",

  summary_hiragana:
    "はじめ に、ひだり の ひじ を すこし まげた まま、むね の まえ で ひだりて を ぎゅっと にぎり、ひとさしゆび を うえ に むけて たてます。\
それから、みぎて を ぎゅっと にぎり、ひとさしゆび と なかゆび と くすりゆび を たてます。\
そして、まるで ひだりて の ひとさしゆび を おおう ように、ひだりて の ひとさしゆび に、みぎて の さんぼん の ゆびさき を あわせます。\
さて、この いちれん の しぐさ は、どのような いみ を あらわして いる のでしょうか？",

  summary_english:
    "First, while keeping your left elbow slightly bent, make a firm fist with your left hand in front of your chest and raise your index finger upward.\
Then, make a firm fist with your right hand and extend your index, middle, and ring fingers.\
Next, as if covering the left index finger, bring the three fingertips of your right hand into contact with the left index finger.\
What meaning might this series of gestures be expressing?"
},

];
















const shuwaJikan = [

{
  id: "asa",
  audio: "audio/asa.wav",
  choices: ["あさ", "ひる", "よる"],
  answer: "あさ",

  summary_hiragana:
    "て を ぎゅっと にぎって ちいさな まくら を つくり、\
こめかみ の よこ から すとん と さげます。\
あさ に め が さめる かんじ を あらわして います。\
これは どういう いみ に なります か。",

  summary_english:
    "Make a small pillow with your fist and lower it from the side of your temple.\
This gesture represents waking up in the morning.\
What meaning does this express?"
},





{
  id: "hiru",
  audio: "audio/hiru.wav",
  choices: ["あさ", "ひる", "よる"],
  answer: "ひる",

  summary_hiragana:
    "はじめ に、みぎて を ぎゅっと にぎり、ひとさしゆび と なかゆび を たてます。\
それから、まるで かお を とけい の ばん に みたてる ように、その にほん の ゆび を め と め の あいだ に おきます。\
この いちれん の しぐさ は、なに を あらわして いる のでしょう か。",

  summary_english:
    "First, make a fist with your right hand and raise your index and middle fingers.\
Then, as if your face were the dial of a clock, place those two fingers between your eyes.\
What meaning does this gesture express?"
},





{
  id: "yoru",
  audio: "audio/yoru.wav",
  choices: ["あさ", "ひる", "よる"],
  answer: "よる",

  summary_hiragana:
    "よる の ふんいき を あらわす ように、りょうて を つかって そっと カーテン を しめる ような しぐさ を します。\
まるで へや の あかり を さえぎって、だんだん くらく なって いく ようす を あらわして います。\
この いちれん の しぐさ は、どういう いみ に なります か。",

  summary_english:
    "To represent the atmosphere of night, make a gesture as if gently closing a curtain with both hands.\
The movement suggests blocking out the light as the surroundings gradually become dark.\
What meaning does this gesture express?"
},






{
  id: "gozen",
  audio: "audio/gozen.wav",
  choices: ["ごぜん", "ごご", "よる"],
  answer: "ごぜん",

  summary_hiragana:
    "はじめ に、みぎて を ぎゅっと にぎり、ひとさしゆび と なかゆび を たてます。\
それから、まるで かお を とけい の ばん に みたてる ように、その にほん の ゆび を め と め の あいだ に おきます。\
おわり に、ひとさしゆび と なかゆび を たてた まま、みぎて を みぎ に かたむけます。\
この いちれん の しぐさ は、なに を あらわして いる のでしょう か。",

  summary_english:
    "First, make a fist with your right hand and extend your index and middle fingers.\
Then, imagine your face as the face of a clock and place those two fingers between your eyes.\
Finally, keep the two fingers extended and tilt your right hand to the right.\
What does this sequence of gestures represent?"
},









{
  id: "gogo",
  audio: "audio/gogo.wav",
  choices: ["ごぜん", "ごご", "よる"],
  answer: "ごご",

  summary_hiragana:
    "はじめ に、みぎて を ぎゅっと にぎり、ひとさしゆび と なかゆび を たてます。\
それから、まるで かお を とけい の ばん に みたてる ように、その にほん の ゆび を かお に ふれない ようにしながら、め と め の あいだ に そえます。\
おわり に、ひとさしゆび と なかゆび を たてた まま、みぎて を ひだり に かたむけます。\
この いちれん の しぐさ は、なに を あらわして いる のでしょう か。",

  summary_english:
    "First, make a fist with your right hand and extend your index and middle fingers.\
Then, imagine your face as the face of a clock and position those two fingers between your eyes without touching your face.\
Finally, keep the two fingers extended and tilt your right hand to the left.\
What does this sequence of gestures represent?"
},





{
  id: "kotoshi",
  audio: "audio/kotoshi.wav",
  choices: ["ことし", "らいねん", "せんげつ"],
  answer: "ことし",

  summary_hiragana:
    "はじめ に、まるで だれか に「おちついて」 と いいきかせる ように、りょうて で むね の まえ から した へ おします。\
それから、ひだりて で ぎゅっと こぶし を つくります。\
おわり に、みぎて でも ぎゅっと こぶし を つくり、ひとさしゆび を たてて、ひだりて の こぶし の うえ を とん と たたきます。\
この いちれん の しぐさ は、なに を あらわして いる のでしょう か。",

  summary_english:
    "First, as if telling someone to calm down, push both hands downward from in front of your chest.\
Then, make a tight fist with your left hand.\
Finally, make a tight fist with your right hand as well, extend your index finger, and tap the top of your left fist.\
What does this sequence of gestures represent?"
},





{
  id: "rainen",
  audio: "audio/rainen.wav",
  choices: ["らいねん", "ことし", "せんげつ"],
  answer: "らいねん",

  summary_hiragana:
    "はじめ に、ひだりて で ぎゅっと こぶし を つくります。\
それから、みぎて でも ぎゅっと こぶし を つくり、ひとさしゆび を たてて、ひだりて の こぶし の うえ を とん と たたきます。\
おわり に、みぎて の ひとさしゆび で まえ を さししめします。\
この いちれん の しぐさ は、なに を あらわして いる のでしょう か。",

  summary_english:
    "First, make a tight fist with your left hand.\
Then, make a tight fist with your right hand as well, extend your index finger, and tap the top of your left fist.\
Finally, point forward with your right index finger.\
What does this sequence of gestures represent?"
},



{
  id: "kyonen",
  audio: "audio/kyonen.wav",
  choices: ["きょねん", "らいねん", "ことし"],
  answer: "きょねん",

  summary_hiragana:
    "はじめ に、ひだりて で ぎゅっと こぶし を つくります。\
それから、みぎて でも ぎゅっと こぶし を つくり、ひとさしゆび を たてて、ひだりて の こぶし の うえ を とん と たたきます。\
おわり に、みぎて の ひとさしゆび で うしろ を ゆびさします。\
この いちれん の しぐさ は、なに を あらわして いる のでしょう か。",

  summary_english:
    "First, make a tight fist with your left hand.\
Then, make a tight fist with your right hand as well, extend your index finger, and tap the top of your left fist.\
Finally, point behind you with your right index finger.\
What does this sequence of gestures represent?"
},



{
  id: "konshuu",
  audio: "audio/konshuu.wav",
  choices: ["こんしゅう", "らいしゅう", "せんしゅう"],
  answer: "こんしゅう",

  summary_hiragana:
    "はじめ に、まるで だれか に「おちついて」と いいきかせる ように、りょうて で むね の まえ から した へ おします。\
それから、みぎて を ぎゅっと にぎり、ひとさしゆび と おやゆび と なかゆび を たてて、まえ で 一回転 させます。\
この いちれん の しぐさ は、なに を あらわして いる の でしょう か。",

  summary_english:
    "First, push both hands downward from in front of your chest, as if calmly telling someone to relax.\
Then, make a tight fist with your right hand, extend your index finger, thumb, and middle finger, and rotate them once in front of you.\
What does this sequence of gestures represent?"
},



{
  id: "raishuu",
  audio: "audio/raishuu.wav",
  choices: ["こんしゅう", "らいしゅう", "せんしゅう"],
  answer: "らいしゅう",

  summary_hiragana:
    "みぎて を ぎゅっと にぎり、ひとさしゆび と なかゆび と おやゆび を たてます。\
それから、て を まえ に やまなり に 一回 うごかします。\
この しぐさ は、なに を あらわして いる の でしょう か。",

  summary_english:
    "Make a tight fist with your right hand and extend your index finger, middle finger, and thumb.\
Then, move your hand forward once in an arching motion.\
What does this gesture represent?"
},



{
  id: "senshuu",
  audio: "audio/senshuu.wav",
  choices: ["こんしゅう", "らいしゅう", "せんしゅう"],
  answer: "せんしゅう",

  summary_hiragana:
    "はじめに、てまえで みぎてを ぎゅっと にぎり、ひとさしゆびと なかゆびと おやゆびを たてます。\
それから、まるで かたごしに なにかを おくるように、みぎてを かたへ むかって うごかします。\
この いちれんの しぐさは、どのような いみを あらわしているのでしょうか。",

  summary_english:
    "First, make a tight fist with your right hand and extend your index finger, middle finger, and thumb in front of you.\
Then, as if sending something over your shoulder, move your right hand toward your shoulder.\
What meaning does this sequence of gestures represent?"
},





{
  id: "kongetsu",
  audio: "audio/kongetsu.wav",
  choices: ["こんげつ", "せんげつ", "らいげつ"],
  answer: "こんげつ",

  summary_hiragana:
    "はじめ に、まるで だれか に「おちついて」と いいきかせる ように、りょうて で むね の まえ から した へ おします。\
みぎて の おやゆび と ひとさしゆび を つないだ まま かるく ひらき、\
それから くうちゅう に みかづき の かたち を えがく よう に うごかし、\
さいご に ふたたび おやゆび と ひとさしゆび を くっつけます。\
この いちれん の しぐさ は、どんな いみ を あらわして いる の だろう か。",

  summary_english:
    "First, as if gently telling someone to 'calm down,' push both hands downward from in front of your chest.\
Then, keeping your thumb and index finger connected, slightly open them.\
Next, move your hand as though drawing the shape of a crescent moon in the air.\
Finally, bring your thumb and index finger back together.\
What meaning does this sequence of gestures represent?"
},

{
  id: "raigetsu",
  audio: "audio/raigetsu.wav",
  choices: ["こんげつ", "せんげつ", "らいげつ"],
  answer: "らいげつ",

  summary_hiragana:
    "はじめに、まるで みぎてで だれかを おしている ように、みぎの うでを まえに のばします。\
そして、みぎての おやゆびと ひとさしゆびを つないだまま かるく ひらきます。\
それから、くうちゅうに みかづきの かたちを えがくように うごかし、\
さいごに、ふたたび おやゆびと ひとさしゆびを くっつけます。\
この いちれんの しぐさは、どんな いみを あらわしているのでしょうか。",

  summary_english:
    "First, extend your right arm forward as if pushing someone away with your right hand.\
Then, keeping your thumb and index finger connected, slightly open them.\
Next, move your hand as though drawing the shape of a crescent moon in the air.\
Finally, bring your thumb and index finger back together.\
What meaning does this sequence of gestures represent?"
},








{
  id: "sengetsu",
  audio: "audio/sengetsu.wav",
  choices: ["こんげつ", "せんげつ", "らいげつ"],
  answer: "せんげつ",

  summary_hiragana:
    "はじめに、かこの ことを あらわすために、みぎてを かたの あたりから うしろへ うごかします。\
それから、みぎての おやゆびと ひとさしゆびを つないだまま、かるく ひらいて つきの かたちを つくります。\
そして、くうちゅうに みかづきを えがくように ゆっくりと うごかします。\
さいごに、その かたちを しっかりと みせます。\
この いちれんの しぐさは、どのような いみを あらわしているのでしょうか。",

  summary_english:
    "First, move your right hand backward from around your shoulder to express something in the past.\
Then, keeping your thumb and index finger connected, slightly open them to form the shape of a moon.\
Next, slowly move your hand as though drawing a crescent moon in the air.\
Finally, clearly show that shape.\
What meaning does this sequence of gestures represent?"
},






{
  id: "ima",
  audio: "audio/ima.wav",
  choices: ["いま", "きのう", "あした"],
  answer: "いま",

  summary_hiragana:
    "はじめに、だれかに「おちついて」と つたえるように、りょうての てのひらを したむきにします。\
それから、そのまま ぐっと したへ おしさげるように うごかします。\
この しぐさは、いま このしゅんかんを あらわしているようにも みえます。\
さいごに、りょうてを しっかりと そのままにして しぐさを おえます。\
この いちれんの しぐさは、どのような いみを あらわしているのでしょうか。",

  summary_english:
    "First, turn both palms downward as if telling someone to 'calm down.'\
Then, keeping that shape, press them firmly downward.\
This gesture may look like it is expressing the present moment, right here and now.\
Finally, keep both hands steady in that position and finish the gesture.\
What meaning does this sequence of gestures represent?"
},






{
  id: "toki",
  audio: "audio/toki.wav",
  choices: ["とき", "きのう", "あした"],
  answer: "とき",

  summary_hiragana:
    "はじめに、ひだりてを てまえで ひらき、てのひらを みぎに むけます。\
それから、みぎてを かるく にぎり、おやゆびと ひとさしゆびを のばします。\
つぎに、ひだりての てのひらに みぎての おやゆびの さきを あてます。\
そして、とけいの はりが うごくように、ひとさしゆびを したへ うごかします。\
この しぐさは、とけいが すすみ、じかんが ながれていく ようすを あらわしているようにも みえます。\
さいごに、その かたちのまま しぐさを おえます。\
この いちれんの しぐさは、どのような いみを あらわしているのでしょうか。",

  summary_english:
    "First, open your left hand in front of you with the palm facing to the right.\
Then, lightly close your right hand and extend the thumb and index finger.\
Next, place the tip of your right thumb against the palm of your left hand.\
Then, move the index finger downward as if a clock hand were moving.\
This gesture may look like time passing as a clock continues to move forward.\
Finally, keep the position and finish the gesture.\
What meaning does this sequence of gestures represent?"
},

];


const shuwaTenki = [

{
  id: "hare",
  audio: "audio/hare.wav",
  choices: ["はれ", "あめ", "くもり"],
  answer: "はれ",

  summary_hiragana:
    "はじめに、むねの まえで うでを くみます。\
それから、ゆっくり うでを はなして ひろげます。\
その うごきは、くもが ひらいて そらが あかるくなる ようすのようにも みえます。\
さいごに、その かたちのまま しぐさを おえます。\
この いちれんの しぐさは、どのような いみを あらわしているのでしょうか。",

  summary_english:
    "First, cross your arms in front of your chest.\
Then, slowly release your arms and spread them outward.\
This movement may look like clouds parting and the sky becoming bright.\
Finally, finish the gesture while keeping the position.\
What meaning does this sequence of gestures represent?"
},





{
  id: "ame",
  audio: "audio/ame.wav",
  choices: ["はれ", "あめ", "くもり"],
  answer: "あめ",

  summary_hiragana:
    "むねの まえで てのひらを したに むけます。\
それから、かたから おなかまで、りょうてを うえしたに うごかします。\
その うごきは、そらから あめが ふってくる ようすのようにも みえます。\
さいごまで、りょうてを くりかえし うごかします。\
この いちれんの しぐさは、どのような いみを あらわしているのでしょうか。",

  summary_english:
    "Face both palms downward in front of your chest.\
Then, move both hands up and down from shoulder level to your stomach.\
This movement may look like rain falling from the sky.\
Continue moving both hands repeatedly until the gesture is complete.\
What meaning does this sequence of gestures represent?"
},





{
  id: "yuki",
  audio: "audio/yuki.wav",
  choices: ["ゆき", "あめ", "くもり"],
  answer: "ゆき",

  summary_hiragana:
    "はじめに、かおの まえで ひじを まげ、りょうてを のばします。\
それから、すべての ゆびを たてたまま、りょうての おやゆびと ひとさしゆびで まるを つくります。\
そうしたら、まるで このはが ひらひらと おちるように、てを したへ むけながら、りょうてを かわりがわり こうごに くるくると まげます。\
さいごまで、りょうてを くりかえし うごかします。\
この いちれんの しぐさは、どのような いみを あらわしているのでしょうか。",

  summary_english:
    "First, bend your elbows and extend both hands in front of your face.\
Then, keeping all fingers raised, form circles with the thumb and index finger on each hand.\
Next, turn your hands downward and alternately curl them in a rotating motion, as if leaves were fluttering down from above.\
Continue repeating the movement until the gesture is complete.\
What meaning does this sequence of gestures represent?"
},



{
  id: "kumori",
  audio: "audio/kumori.wav",
  choices: ["くもり", "ゆき", "たいふう"],
  answer: "くもり",

  summary_hiragana:
    "はじめに、りょうてを あたまの うえに のばします。\
それから、ひじを まげて、まるで パックマンが なにかを たべようと しているように、りょうての ゆびで みかづきの かたちを つくり、むかいあわせに ちかづけます。\
おわりに、りょうての ゆびさきで やまなりの かたちを つくったまま、むかいあわせに した りょうてを どうじに ひらいたり とじたり しながら、はなして ひろげます。\
この いちれんの しぐさは、どのような いみを あらわしているのでしょうか。",

  summary_english:
    "First, stretch both hands above your head.\
Then, bend your elbows and form crescent shapes with your fingers, bringing both hands toward each other as if Pac-Man is about to eat something.\
Next, while keeping your fingertips arched like a mountain and facing each other, simultaneously open and close both hands as you move them apart and spread them outward.\
What meaning does this sequence of gestures represent?"
},




{
  id: "kaze",
  audio: "audio/kaze.wav",
  choices: ["かぜ", "あめ", "たいよう"],
  answer: "かぜ",

  summary_hiragana:
    "はじめに、むねの まえに りょうてを のばします。\
それから、りょうての ひらを まえに みせながら、ひじを まげて、みぎの かたへ むけて りょうてを うごかします。\
おわりに、そのまま ななめ したへ、りょうてを にど うごかします。\
この いちれんの しぐさは、どのような いみを あらわしているのでしょうか。",

  summary_english:
    "First, stretch both hands out in front of your chest.\
Then, while showing your palms forward, bend your elbows and move both hands toward your right shoulder.\
Finally, keeping that position, move both hands diagonally downward twice.\
What meaning does this sequence of gestures represent?"
},





{
  id: "atsui",
  audio: "audio/atsui.wav",
  choices: ["あつい", "さむい", "あき"],
  answer: "あつい",

  summary_hiragana:
    "はじめに、みぎてを あごの そばに もちあげます。\
それから、まるで うちわを もつように、みぎてを かわりがわり こうごに ふります。\
この いちれんの しぐさは、どのような いみを あらわしているのでしょうか。",

  summary_english:
    "First, raise your right hand beside your chin.\
Then, as if holding a fan, wave your right hand back and forth repeatedly.\
What meaning does this sequence of gestures represent?"
},








  
];











/* ==========================================================
   SHUWA — CORE ENGINE (mobile‑safe, no auto‑advance)
   ========================================================== */

const SHUWA = {
  round: 0,
  TOTAL_ROUNDS: 3,
  mcqLocked: false,
  activeScreen: null,

  dataset: shuwaAisatsu,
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

SHUWA.stopAllAudio = function () {
  SHUWA.audio.cancelToken.cancel = true;
  SHUWA.audio.generation++;

  if (SHUWA.audio.current) {
    try {
      SHUWA.audio.current.pause();
      SHUWA.audio.current.currentTime = 0;
    } catch (e) {}
  }
};

SHUWA.generationGuards = function () {
  SHUWA.audio.cancelToken.cancel = false;
  SHUWA.audio.generation++;
  SHUWA.audio.current = null;
};

SHUWA.playAudio = function (file) {
  if (!file) return;

  SHUWA.stopAllAudio();
  SHUWA.generationGuards();

  const audio = SHUWA.audio.current || new Audio();
  SHUWA.audio.current = audio;
  audio.src = file;

  audio.play().catch(() => {
    // Mobile autoplay blocked — do nothing
  });
};

/* ==========================================================
   SCREEN SWITCHER
   ========================================================== */

SHUWA.show = function (id) {
  document.querySelectorAll(".shuwa-screen")
    .forEach(el => el.classList.remove("show"));

  document.getElementById(id)?.classList.add("show");
  SHUWA.activeScreen = id;
};

/* ==========================================================
   RANDOM PICK
   ========================================================== */

SHUWA.pickRandom = function () {
  const arr = SHUWA.dataset;
  const item = arr[Math.floor(Math.random() * arr.length)];
  SHUWA.currentItem = item;
  return item;
};

/* ==========================================================
   START + ROUND
   ========================================================== */

SHUWA.start = function () {
  SHUWA.round = 0;
  SHUWA.mcqLocked = false;
  SHUWA.currentItem = null;

  SHUWA.stopAllAudio();
  SHUWA.audio.cancelToken.cancel = false;
  SHUWA.audio.generation++;

  SHUWA.startRound();
};

SHUWA.startRound = function () {
  SHUWA.stopAllAudio();
  SHUWA.audio.cancelToken.cancel = false;
  SHUWA.audio.generation++;

  SHUWA.mcqLocked = false;

  SHUWA.screen1();
};

/* ==========================================================
   SCREEN 1 — AUDIO ONLY (NO AUTO‑ADVANCE)
   ========================================================== */

SHUWA.screen1 = function () {
  SHUWA.show("shuwaScreen1");

  const item = SHUWA.pickRandom();
  if (!item.audio) return;

  SHUWA.playAudio(item.audio);
};

/* ==========================================================
   SCREEN 2 — MCQ
   ========================================================== */

SHUWA.screen2 = function () {
  SHUWA.show("shuwaScreen2");
  SHUWA.mcqLocked = false;

  const item = SHUWA.currentItem;
  const mcqBox = document.getElementById("shuwaMcqContainer");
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

    btn.onclick = () => SHUWA.handleMCQ(opt);
    mcqBox.appendChild(btn);
  });

  const replayBtn = document.getElementById("shuwaReplayBtn");
  if (replayBtn) {
    replayBtn.onclick = () => {
      if (SHUWA.mcqLocked) return;
      SHUWA.playAudio(item.audio);
    };
  }
};

/* ==========================================================
   HANDLE MCQ
   ========================================================== */

SHUWA.handleMCQ = function (choice) {
  if (SHUWA.mcqLocked) return;
  SHUWA.mcqLocked = true;

  const item = SHUWA.currentItem;
  const correct = item.answer;

  const buttons = document.querySelectorAll("#shuwaMcqContainer .mcqBtn");

  buttons.forEach(btn => {
    btn.disabled = true;
    const val = btn.textContent.trim();
    if (val === correct) btn.classList.add("correct");
    else btn.classList.add("wrong");
  });

  SHUWA.round++;

  setTimeout(() => {
    SHUWA.screen3();
  }, 900);
};

/* ==========================================================
   SCREEN 3 — SUMMARY
   ========================================================== */

SHUWA.screen3 = function () {
  SHUWA.show("shuwaScreen3");

  const item = SHUWA.currentItem;

  const correctBox = document.getElementById("shuwaCorrectAnswer");
  const hiraBox = document.getElementById("shuwaSummaryTextHiragana");
  const engBox = document.getElementById("shuwaSummaryTextEnglish");

  if (correctBox) {
    correctBox.textContent = "正解： " + item.answer;
  }

  if (hiraBox) hiraBox.textContent = item.summary_hiragana;
  if (engBox) engBox.textContent = item.summary_english;

  const nextBtn = document.getElementById("shuwaNextBtn");
  if (nextBtn) {
    nextBtn.onclick = () => {
      SHUWA.startRound();
    };
  }
};


/* ==========================================================
   GLOBAL FIX — REMOVE INLINE onclick FROM SCREEN1 BUTTON
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector("#shuwaScreen1 .next-btn");
  if (btn) {
    btn.onclick = null; // remove inline handler
    btn.addEventListener("click", () => SHUWA.screen2());
  }

  SHUWA.start();
});
