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

    speaker1: "おとうさん",
    line1: "ねえ、なんで べんきょうするように たのまれると、いつも たいざんめいどう みたいな さわぎを おこすの？",

    speaker2: "むすめ",
    line2: "まあ、からだを おしんでいる わけじゃないけど、こしを すえて とりくむのに てを やいているんだ。",

    question: "なぜ むすめは べんきょうするように たのまれると さわぎを おこしてしまいますか？",

    answer: "こしを すえて とりくむのに てを やいているから",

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

    speaker1: "おとこのこ",
    line1: "ねえ、なんで きみを みるたびに、うろうろして みちに まよっている みたいに みえるの？",

    speaker2: "おんなのこ",
    line2: "まあ、おおげさだなあ。バスを みのがさないように、めを ひからせているだけだよ。",

    question: "なぜ おんなのこは うろうろしているように みえましたか？",

    answer: "バスを みのがさないように、めを ひからせていたから",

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

    speaker1: "むすめ",
    line1: "ええ、なんで かくれんぼじゅう、さがしに こなかったの？",

    speaker2: "おとうさん",
    line2: "まあ、きみが ひとつの ところに ながいあいだ みをひそめていたら、あとで おもしろおかしい はなしに なると おもったんだ。",

    question: "なぜ おとうさんは さがしに いかなかったのですか？",

    answer: "あとで おもしろおかしい はなしに なると おもったから",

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

    speaker1: "むすめ",
    line1: "ねえ、きゅうに きえる ひかりを みたの？",

    speaker2: "おとうさん",
    line2: "ええ、あんな ひかり、みない わけが ないでしょう。",

    question: "なぜ おとうさんは その ひかりを みたと いいましたか？",

    answer: "あんな ひかりを みない わけが ないと おもったから",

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

    speaker1: "おんなのこ",
    line1: "ねえ、きみは はえみたいに つきまとってきて、ほんとうに しゃくにさわるんだけど。",

    speaker2: "おとこのこ",
    line2: "へえ。でも、じゅぎょうちゅうの きみの おならも ぼくには めにあまるよう。",

    question: "なぜ おとこのこは 「めに あまる」と いいましたか？",

    answer: "おんなのこの おならが がまんできないほど ひどいと おもったから",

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

    speaker1: "おとこのこ",
    line1: "くさい おならの においが きえて、ほっと むねを なでおろした。",

    speaker2: "おんなのこ",
    line2: "ねえ、むねが いっぱいに なるほどの ことじゃ ないよ。きを とりなおして。いつも きみは おおげさだよ。",

    question: "なぜ おんなのこは 「むねが いっぱいに なるほどの ことじゃ ない」と いいましたか？",

    answer: "おとこのこが おならの においが きえたことに おおげさに はんのうしていたと おもったから",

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

    speaker1: "つま",
    line1: "ねえ、なんで いそがしい ときって ぶさほうに なっちゃうの？",

    speaker2: "おっと",
    line2: "うーん、いいわけに なるかも しれないけど、なにかに むちゅうに なっていると、まわりへの きくばりにまで きを つかえなく なってしまうような きが するんだよ。",

    question: "なぜ おっとは ぶさほうに なってしまうことが あると いいましたか？",

    answer: "なにかに むちゅうに なると、まわりへの きくばりにまで きを つかえなく なってしまうと おもっているから",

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

    speaker1: "むすめ",
    line1: "おとうさん、なんで どうぶつみたいに じめんを コツンと たたいて、いつも わたしを こわがらせるのが すきなの？",

    speaker2: "ちち",
    line2: "うーん、その はんのうを みるのが おもしろおかしいと おもっちゃうんだよね。",

    question: "なぜ ちちは むすめを こわがらせるのが すきなのですか？",

    answer: "むすめの はんのうを みるのが おもしろおかしいと おもっているから",

    choices: [
        "むすめの はんのうを みるのが おもしろおかしいと おもっているから",
        "どうぶつの まねを する れんしゅうを しているから",
        "じめんが こわれていないか たしかめたいから",
        "むすめに もっと ゆうきを つけてほしいから",
        "コツンという おとが きらいだから"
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

    question:
        "なぜ おっとは 「みてみぬふりを しておいてよ」と いいましたか？",

    answer:
        "その はなしに くびを つっこむと、さらに ややこしく なるかも しれないと おもったから",

    choices: [
        "その はなしに くびを つっこむと、さらに ややこしく なるかも しれないと おもったから",
        "つまに もっと はやく おきてほしかったから",
        "よふかしを つづけることが たいせつだと おもったから",
        "うおうさおうすることが たのしいと おもったから",
        "ひに あぶらを そそぐことを すすめたかったから"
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

    question:
        "なぜ むすめは 「きたいを うらぎりたくない」と いいましたか？",

    answer:
        "やっとの おもいで べんきょうを はじめたので、その どりょくを むだに したくないと おもったから",

    choices: [
        "やっとの おもいで べんきょうを はじめたので、その どりょくを むだに したくないと おもったから",
        "よふけを することが いちばん たいせつだと おもったから",
        "おとうさんに おこられたかったから",
        "べんきょうを もう やめようと おもったから",
        "きたいを うらぎることが よいことだと おもったから"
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

    question:
        "なぜ おんなのこは 「それが どうしたの？」と いいましたか？",

    answer:
        "もんだいを とけないことを きにしていないから",

    choices: [
        "もんだいを とけないことを きにしていないから",
        "もんだいを かんたんに とけたから",
        "おとこのこに ほめられたと おもったから",
        "もんだいを みるのが はじめてだったから",
        "もんだいを とくのを あきらめたかったから"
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

    question:
        "なぜ おんなのこは 「ひとはだ ぬいでよ。じゃなきゃ、だまってて。」と いいましたか？",

    answer:
        "てつだえないなら くちを ださないで ほしいから",

    choices: [
        "てつだえないなら くちを ださないで ほしいから",
        "おとこのこに もっと しゅくだいを だして ほしいから",
        "おとこのこが しゅくだいを おわらせてくれたから",
        "しゅくだいが もう かんぺきに おわっているから",
        "おとこのこに しゅくだいを おしえて あげたいから"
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

    question:
        "なぜ おんなのこは 「すくなくとも、しあいには たずさわったよ。」と いいましたか？",

    answer:
        "まけるかもしれないけれど さんかしたことは たいせつだと おもっているから",

    choices: [
        "まけるかもしれないけれど さんかしたことは たいせつだと おもっているから",
        "しあいに まだ さんかしていないから",
        "しあいに かならず かてると おもっているから",
        "おとこのこが かわりに しあいに でるから",
        "しあいが もう ちゅうしに なったから"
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

    question:
        "なぜ むすめは 「けんこうに ひがいを こうむるまえに、なにか のみものを のんだほうが いいよ。」と いいましたか？",

    answer:
        "おとうさんが だっすいしょうじょうに なるかもしれないと おもったから",

    choices: [
        "おとうさんが だっすいしょうじょうに なるかもしれないと おもったから",
        "おとうさんが たくさん のみものを のんでいたから",
        "おとうさんが けんこうだったから",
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

  question:
    "なぜ むすめは 「まあ、そりゃ わかりませんよ。」と いいましたか？",

  answer:
    "じぶんでも なぜ いちぎょうを はみだすのか わからないから",

  choices: [
    "じぶんでも なぜ いちぎょうを はみだすのか わからないから",

    "えんぴつが わるいのかと おもったことは あったけれど ほんとうの りゆうは わからなかったから",

    "ノートの せんが みえにくかったことも あったけれど それだけが げんいんでは なかったから",

    "かくときに べつのことを かんがえていたことが あったので それが げんいんなのかも しれないから",

    "いちぎょうを はみださないように れんしゅうしていたけれど まだ うまく できていなかったから"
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

  question:
    "なぜ ちちは 「きみくらいの としなら、いりたまごくらい じぶんで つくれる はずだよ。」と いいましたか？",

  answer:
    "むすめなら もう じぶんで いりたまごを つくれる と おもったから",

  choices: [
    "むすめなら もう じぶんで いりたまごを つくれる と おもったから",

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

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa42.wav",

  speaker1: "むすめ",

  line1:
    "ちち、パンに バターを ぬって、サラダを ドレッシングで あえるのを てつだってくれませんか？",

  speaker2: "ちち",

  line2:
    "わるいけど、いまは ちょっと てが はなせないんだ。おかあさんに てつだってもらったほうが いいよ。",

  question:
    "なぜ ちちは 「おかあさんに てつだってもらったほうが いいよ。」と いいましたか？",

  answer:
    "いまは てが はなせないので、おかあさんに てつだってもらうことを すすめたから",

  choices: [
    "いまは てが はなせないので、おかあさんに てつだってもらうことを すすめたから",

    "おかあさんの りょうりの やりかたが きにいらないと おもっていたから",

    "むすめに ひとりで パンと サラダの じゅんびを させたかったから",

    "パンに バターを ぬったり サラダを あえたりする しかたを しらなかったから",

    "おかあさんが すでに しょくじの じゅんびを すべて おえていたから"
  ]
},




{
  id: "kaiwa43",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa43.wav",

  speaker1: "むすめ",

  line1:
    "ちち、なんで きがえているとき、カーテンで まどを すっぽり おおうの？",

  speaker2: "ちち",

  line2:
    "まあ、だれにも みえないように。",

  question:
    "なぜ ちちは カーテンで まどを すっぽり おおうと いいましたか？",

  answer:
    "きがえているところを だれにも みえないように するため",

  choices: [
    "きがえているところを だれにも みえないように するため",

    "へやの なかを もっと あかるく みせたいと おもったから",

    "まどの そとに ある けしきを よく みたかったから",

    "カーテンの あけしめを れんしゅうして みたかったから",

    "まどや カーテンを そうじしたあとで かわかしたかったから"
  ]
},




{
  id: "kaiwa44",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa44.wav",

  speaker1: "ちち",

  line1:
    "ねえ、いちいち おおげさに さわぐと はもんを よぶよ。",

  speaker2: "むすめ",

  line2:
    "そうですね。でも、やぶを つついて へびを だす つもりじゃなくて、なかなか こしを すえるのは ほねが おれるんですよ。",

  question:
    "なぜ むすめは おおげさに さわいでしまうと いいましたか？",

  answer:
    "やぶを つついて へびを だす つもりはなく、こしを すえて かんがえたり とりくんだりするのが むずかしいため",

  choices: [
    "やぶを つついて へびを だす つもりはなく、こしを すえて かんがえたり とりくんだりするのが むずかしいため",

    "おおげさに さわぐことで まわりの ちゅういを あつめたいから",

    "ちちを わざと こまらせて みたかったから",

    "はもんを よぶことが よいことだと おもっているから",

    "むずかしい ことは なにも かんがえずに すませたいから"
  ]
},





{
  id: "kaiwa45",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa45.wav",

  speaker1: "むすめ",
  line1:
    "ちち、ひとすじなわでは いかない ひとに あたまに こないように するには、どうすれば いいの？",

  speaker2: "ちち",
  line2:
    "そうだな。だれかに ひらてうちを みまいたくなる くらい はらが たっても、かんじょうに ながされないように じゅうまで かぞえて、そのばを はなれるんだよ。",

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
  ]
},






{
  id: "kaiwa46",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa46.wav",

  speaker1: "むすめ",
  line1:
    "ねえ、ちち、はらが たつことが あとを たたなくて、しんこきゅうを したり、じゅうまで かぞえたり、そのばを はなれたりしても、やくに たたなかったら、どうすれば いいの？",

  speaker2: "ちち",
  line2:
    "そうだな。そのばを はなれるだけじゃ だめなら、きを まぎらわせるために、すきなことに いっしんふらんに うちこんでみると いいよ。そうすれば、われに かえれるかもしれないね。",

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
  ]
},






{
  id: "kaiwa47",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa47.wav",

  speaker1: "むすめ",
  line1:
    "ねえ、ちち、どうすれば にんきが でるの？",

  speaker2: "ちち",
  line2:
    "そうだな。にんきなんて とるに たりないものだよ。それに たいして、しゃかいで ちほを かためて めいよを えるには、なんねんも かかるんだよ。",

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
  ]
},





{
  id: "kaiwa48",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa48.wav",

  speaker1: "ちち",
  line1:
    "ねえ、バスが いつ くるか、おかあさんに きいてくれる？",

  speaker2: "むすめ",
  line2:
    "うん、あと じゅっぷんで くるって いってたよ。",

  question:
    "なぜ むすめは 「あと じゅっぷんで くるって いってたよ。」と いいましたか？",

  answer:
    "おかあさんが バスは あと じゅっぷんで くると いっていたから",

  choices: [
    "おかあさんが バスは あと じゅっぷんで くると いっていたから",

    "おかあさんが バスは あと ごふんで くると いっていたから",

    "おかあさんが バスは あと にじゅっぷんで くると いっていたから",

    "おかあさんが バスは もう とうちゃくしたと いっていたから",

    "おかあさんが バスは きょう こないと いっていたから"
  ]
},



{
  id: "kaiwa49",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa49.wav",

  speaker1: "ちち",
  line1:
    "ねえ、ちょっと とおるから、わきに よってくれる？",

  speaker2: "むすめ",
  line2:
    "うん、さきに どうぞ。",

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
  ]
},






{
  id: "kaiwa50",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa50.wav",

  speaker1: "むすめ",
  line1:
    "ねえ、ちち、ひまなときに わたしと いっしょに ゲームしたい？",

  speaker2: "ちち",
  line2:
    "そりゃ もちろん！ぜひ あそびたいよ！",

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
  ]
},






{
  id: "kaiwa51",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa51.wav",

  speaker1: "おとこのこ",
  line1:
    "ねえ、かみのけ ぼさぼさだし、なんか だらしなく みえるよ。ひとめとか きにならないの？",

  speaker2: "おんなのこ",
  line2:
    "へえ、そういう あなたこそ、ほとんど まいにち おなじ ふく きてて、まるで ホームレスみたいじゃん。おまけに、なんねんも はを みがいてないんじゃない？わらうたびに はのあいだから たべかすが はみだしてるよ。",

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
  ]
},





{
  id: "kaiwa52",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa52.wav",

  speaker1: "おとこのこ",
  line1:
    "あのね、きみが ほとんど まいにち がっこうに おくれていることに きづいたよ。おまけに、がっこうの すぐ となりに すんでいるくせに、ずっと とおくに すんでいる ふりを しているんだね。",

  speaker2: "おんなのこ",
  line2:
    "へえ、そういう あなたこそ、じかんどおりに しゅくだいを おわらせるのは ほねが おれるんじゃないの？それに、せんせいに てつだって もらっちゃうんでしょ？",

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
  ]
},






{
  id: "kaiwa53",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa53.wav",

  speaker1: "おとうさん",
  line1:
    "ねえ、ふつうに してたら、いきなり どこからともなく きみが あらわれたんだよ。",

  speaker2: "むすめ",
  line2:
    "まあ、そんなに むがむちゅうに なってなかったら、わたしが きたことに きづいたんじゃない？",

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
  ]
},






{
  id: "kaiwa54",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa54.wav",

  speaker1: "おとうさん",
  line1:
    "ねえ、なんで いつも たべものの ことばかり かんがえてるの？",

  speaker2: "むすめ",
  line2:
    "えー、だって なにを しても おなかが すくんだもん！",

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
  ]
},





{
  id: "kaiwa55",

  audio: "../audio/kaiwa-seiku-bokushingu-kaiwahonyaku/kaiwa55.wav",

  speaker1: "おとうさん",
  line1:
    "ねえ、どんなに くやしいことが あろうとも、どんな くつじょくを うけようとも、あたまに ちが のぼらないように することが たいせつなんだよ。",

  speaker2: "むすめ",
  line2:
    "でも、ぶべつてきな ことばが めに あまるほど ひどかったら、どうしたら いいの？",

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
  ]
},







];


/* ==========================================================
   GLOBAL VARIABLES
========================================================== */

let kaiwaScore1 = 0;
let kaiwaScore2 = 0;

let kaiwaRound = 0;

let kaiwaCurrentSentence = null;

let kaiwaTimerInterval = null;

let currentKaiwaAudio = null;
let kaiwaPlayer1Out = false;
let kaiwaPlayer2Out = false;

let kaiwaRoundWinner = false;

/* ==========================================================
   AUDIO
========================================================== */

function stopAllKaiwaAudio() {

    if (currentKaiwaAudio) {

        try {

            currentKaiwaAudio.pause();

            currentKaiwaAudio.currentTime = 0;

        } catch (e) {}

    }

}


/* ==========================================================
   SCREEN
========================================================== */

function kaiwa() {

    stopAllKaiwaAudio();

    window.currentLevel = "kaiwa";

    kaiwaScore1 = 0;
    kaiwaScore2 = 0;

    kaiwaRound = 0;

    updateKaiwaScorekeepers();

    KaiwaProgress.setTotal(
        "kaiwa",
        kaiwaSentences.length
    );

    KAIWA.renderProgress();

    wireKaiwaReplayButton();

    showScreen(
        "kaiwaScreen"
    );

    kaiwaNextRound();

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

window.KAIWA =
    window.KAIWA || {};

KAIWA.renderProgress =
function () {

    const currentRound =
        Math.min(
            Math.max(
                kaiwaRound,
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
            "#kaiwaProgress1, #kaiwaProgress2"
        );

    wrappers.forEach(wrapper => {

        const label =
            wrapper.querySelector(
                ".kaiwa-progress-label"
            );

        const bar =
            wrapper.querySelector(
                ".kaiwa-progress-bar"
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
        "kaiwaQuestion"
    ).textContent =
        kaiwaCurrentSentence.question;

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
                ? "kaiwaContainer1"
                : "kaiwaContainer2"

        );

    container.innerHTML = "";

    const choices =
        shuffleArray(
            [...kaiwaCurrentSentence.choices]
        );

    choices.forEach(choice => {

        const btn =
            document.createElement(
                "button"
            );

        btn.className =
            "kaiwaBtn";

        btn.textContent =
            choice;

        btn.addEventListener(
            "click",
            () => {

                checkKaiwaAnswer(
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

function checkKaiwaAnswer(
    player,
    selectedChoice,
    button
) {

    if (kaiwaRoundWinner) {
        return;
    }

    if (
        selectedChoice ===
        kaiwaCurrentSentence.answer
    ) {

        kaiwaRoundWinner = true;

        button.classList.add(
            "correct"
        );

        kaiwaPlayerWins(
            player
        );

    }
    else {

        button.classList.add(
            "wrong"
        );

        button.disabled = true;

        if (player === 1) {
            kaiwaPlayer1Out = true;
        } else {
            kaiwaPlayer2Out = true;
        }

        // Disable all buttons for that player
        const container =
            document.getElementById(
                player === 1
                    ? "kaiwaContainer1"
                    : "kaiwaContainer2"
            );

        container
            .querySelectorAll("button")
            .forEach(btn => {
                btn.disabled = true;
            });

        // If both players are out, nobody wins
        if (
            kaiwaPlayer1Out &&
            kaiwaPlayer2Out
        ) {

            clearInterval(
                kaiwaTimerInterval
            );

            setTimeout(() => {
                kaiwaNextRound();
            }, 2000);

        }

    }

}


/* ==========================================================
   PLAYER WIN
========================================================== */

function kaiwaPlayerWins(
    player
) {

    clearInterval(
        kaiwaTimerInterval
    );

    document
        .querySelectorAll(
            ".kaiwaBtn"
        )
        .forEach(btn => {
            btn.disabled = true;
        });

    if (player === 1) {

        kaiwaScore1++;

    }
    else {

        kaiwaScore2++;

    }

    updateKaiwaScorekeepers();

    KaiwaProgress.markSentenceComplete(
        "kaiwa",
        kaiwaCurrentSentence.id
    );

    KAIWA.renderProgress();

    const reveal =
        document.getElementById(
            "kaiwaReveal"
        );

    reveal.innerHTML = `
        <div>
            ${kaiwaCurrentSentence.answer}
        </div>
    `;

    reveal.style.display =
        "block";

    setTimeout(() => {

        reveal.style.display =
            "none";

        kaiwaNextRound();

    }, 5000);

}


/* ==========================================================
   SCOREKEEPERS
========================================================== */

function updateKaiwaScorekeepers() {

    document.getElementById(
        "kaiwaScore1"
    ).textContent =
        kaiwaScore1;

    document.getElementById(
        "kaiwaScore2"
    ).textContent =
        kaiwaScore2;

}


/* ==========================================================
   TIMER
========================================================== */

function startKaiwaTimer(
    onExpire
) {

    let timeLeft = 60;

    const timer =
        document.getElementById(
            "kaiwaTimer"
        );

    timer.textContent =
        timeLeft;

    clearInterval(
        kaiwaTimerInterval
    );

    kaiwaTimerInterval =
        setInterval(() => {

            timeLeft--;

            timer.textContent =
                timeLeft;

            if (timeLeft <= 0) {

                clearInterval(
                    kaiwaTimerInterval
                );

                onExpire();

            }

        }, 1000);

}


/* ==========================================================
   REPLAY BUTTON
========================================================== */

function wireKaiwaReplayButton() {

    const btn =
        document.getElementById(
            "kaiwaReplayBtn"
        );

    if (!btn) return;

    btn.onclick = () => {

        playKaiwaSentence(
            kaiwaCurrentSentence
        );

    };

}


/* ==========================================================
   AUDIO
========================================================== */

function playKaiwaSentence(sentence)
{
    console.log(
        "Loading:",
        sentence.audio
    );

    stopAllKaiwaAudio();

    currentKaiwaAudio =
        new Audio(sentence.audio);

    currentKaiwaAudio.play();
}


/* ==========================================================
   SHUFFLE
========================================================== */

function shuffleArray(arr) {

    const copy =
        [...arr];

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

function kaiwaNextRound() {

    kaiwaRoundWinner = false;

    kaiwaRound++;

    KAIWA.renderProgress();

    if (kaiwaRound > 5) {

        clearInterval(
            kaiwaTimerInterval
        );

        alert(`Game Over!

Player 1: ${kaiwaScore1}

Player 2: ${kaiwaScore2}`);

        kaiwa();

        return;

    }

    kaiwaCurrentSentence =
        kaiwaSentences[
            Math.floor(
                Math.random() *
                kaiwaSentences.length
            )
        ];

    // RESET PLAYER STATUS
    kaiwaPlayer1Out = false;
    kaiwaPlayer2Out = false;

    renderQuestion();

    renderPlayerBoard(1);

    renderPlayerBoard(2);

    playKaiwaSentence(
        kaiwaCurrentSentence
    );

    startKaiwaTimer(
        kaiwaNextRound
    );

}


/* ==========================================================
   AUTO START
========================================================== */

window.addEventListener(
    "load",
    () => {

        setTimeout(() => {

            kaiwa();

        }, 500);

    }
);