const verbs=[{"n":1,"inf":"arise","past":"arose","part":"arisen","ru":"возникать","ipa":"ɜːraɪz","pastIpa":"ɜːroʊz","partIpa":"ɜːrɪzən"},{"n":2,"inf":"awake","past":"awoke","part":"awoken","ru":"просыпаться","ipa":"əweɪk","pastIpa":"əwoʊk","partIpa":""},{"n":3,"inf":"be","past":"was/were","part":"been","ru":"быть","ipa":"biː","pastIpa":"wɑːz / wɜːr","partIpa":"bɪn"},{"n":4,"inf":"bear","past":"bore","part":"borne/born","ru":"переносить, рожать","ipa":"ber","pastIpa":"bɔːr","partIpa":"bɔːrn / bɔːrn"},{"n":5,"inf":"beat","past":"beat","part":"beaten","ru":"бить","ipa":"biːt","pastIpa":"biːt","partIpa":"biːtən"},{"n":6,"inf":"become","past":"became","part":"become","ru":"становиться","ipa":"bɪkʌm","pastIpa":"bɪkeɪm","partIpa":"bɪkʌm"},{"n":7,"inf":"begin","past":"began","part":"begun","ru":"начинать","ipa":"bɪɡɪn","pastIpa":"bɪɡæn","partIpa":"bɪɡʌn"},{"n":8,"inf":"bend","past":"bent","part":"bent","ru":"сгибать","ipa":"bend","pastIpa":"bent","partIpa":"bent"},{"n":9,"inf":"bet","past":"bet","part":"bet","ru":"держать пари","ipa":"bet","pastIpa":"bet","partIpa":"bet"},{"n":10,"inf":"bind","past":"bound","part":"bound","ru":"связывать","ipa":"baɪnd","pastIpa":"baʊnd","partIpa":"baʊnd"},{"n":11,"inf":"bite","past":"bit","part":"bitten","ru":"кусать","ipa":"baɪt","pastIpa":"bɪt","partIpa":"bɪtən"},{"n":12,"inf":"bleed","past":"bled","part":"bled","ru":"кровоточить","ipa":"bliːd","pastIpa":"bled","partIpa":"bled"},{"n":13,"inf":"blow","past":"blew","part":"blown","ru":"дуть","ipa":"bloʊ","pastIpa":"bluː","partIpa":"bloʊn"},{"n":14,"inf":"break","past":"broke","part":"broken","ru":"ломать","ipa":"breɪk","pastIpa":"broʊk","partIpa":"broʊkən"},{"n":15,"inf":"breed","past":"bred","part":"bred","ru":"разводить","ipa":"briːd","pastIpa":"bred","partIpa":"bred"},{"n":16,"inf":"bring","past":"brought","part":"brought","ru":"приносить","ipa":"brɪŋ","pastIpa":"brɔːt","partIpa":"brɔːt"},{"n":17,"inf":"broadcast","past":"broadcast","part":"broadcast","ru":"транслировать","ipa":"brɔːdkæst","pastIpa":"brɔːdkæst","partIpa":"brɔːdkæst"},{"n":18,"inf":"build","past":"built","part":"built","ru":"строить","ipa":"bɪld","pastIpa":"bɪlt","partIpa":"bɪlt"},{"n":19,"inf":"burn","past":"burnt/burned","part":"burnt/burned","ru":"гореть, сжигать","ipa":"bɜːrn","pastIpa":"bɜːrnt / bɜːrnd","partIpa":"bɜːrnt / bɜːrnd"},{"n":20,"inf":"burst","past":"burst","part":"burst","ru":"лопаться","ipa":"bɜːrst","pastIpa":"bɜːrst","partIpa":"bɜːrst"},{"n":21,"inf":"buy","past":"bought","part":"bought","ru":"покупать","ipa":"baɪ","pastIpa":"bɑːt","partIpa":"bɑːt"},{"n":22,"inf":"catch","past":"caught","part":"caught","ru":"ловить","ipa":"kætʃ","pastIpa":"kɑːt","partIpa":"kɑːt"},{"n":23,"inf":"choose","past":"chose","part":"chosen","ru":"выбирать","ipa":"tʃuːz","pastIpa":"tʃoʊz","partIpa":"tʃoʊzən"},{"n":24,"inf":"come","past":"came","part":"come","ru":"приходить","ipa":"kʌm","pastIpa":"keɪm","partIpa":"kʌm"},{"n":25,"inf":"cost","past":"cost","part":"cost","ru":"стоить","ipa":"kɑːst","pastIpa":"kɑːst","partIpa":"kɑːst"},{"n":26,"inf":"creep","past":"crept","part":"crept","ru":"ползти","ipa":"kriːp","pastIpa":"krept","partIpa":"krept"},{"n":27,"inf":"cut","past":"cut","part":"cut","ru":"резать","ipa":"kʌt","pastIpa":"kʌt","partIpa":"kʌt"},{"n":28,"inf":"deal","past":"dealt","part":"dealt","ru":"иметь дело","ipa":"diːl","pastIpa":"delt","partIpa":"delt"},{"n":29,"inf":"dig","past":"dug","part":"dug","ru":"копать","ipa":"dɪɡ","pastIpa":"dʌɡ","partIpa":"dʌɡ"},{"n":30,"inf":"do","past":"did","part":"done","ru":"делать","ipa":"duː","pastIpa":"dɪd","partIpa":"dʌn"},{"n":31,"inf":"draw","past":"drew","part":"drawn","ru":"рисовать, тянуть","ipa":"drɔː","pastIpa":"druː","partIpa":"drɔːn"},{"n":32,"inf":"dream","past":"dreamt/dreamed","part":"dreamt/dreamed","ru":"мечтать","ipa":"driːm","pastIpa":"dremt / driːmd","partIpa":"dremt / driːmd"},{"n":33,"inf":"drink","past":"drank","part":"drunk","ru":"пить","ipa":"drɪŋk","pastIpa":"dræŋk","partIpa":"drʌŋk"},{"n":34,"inf":"drive","past":"drove","part":"driven","ru":"водить","ipa":"draɪv","pastIpa":"droʊv","partIpa":"drɪvən"},{"n":35,"inf":"eat","past":"ate","part":"eaten","ru":"есть","ipa":"iːt","pastIpa":"eɪt","partIpa":"iːtən"},{"n":36,"inf":"fall","past":"fell","part":"fallen","ru":"падать","ipa":"fɔːl","pastIpa":"fel","partIpa":"fɑːlən"},{"n":37,"inf":"feed","past":"fed","part":"fed","ru":"кормить","ipa":"fiːd","pastIpa":"fed","partIpa":"fed"},{"n":38,"inf":"feel","past":"felt","part":"felt","ru":"чувствовать","ipa":"fiːl","pastIpa":"felt","partIpa":"felt"},{"n":39,"inf":"fight","past":"fought","part":"fought","ru":"драться, бороться","ipa":"faɪt","pastIpa":"fɔːt","partIpa":"fɔːt"},{"n":40,"inf":"find","past":"found","part":"found","ru":"находить","ipa":"faɪnd","pastIpa":"faʊnd","partIpa":"faʊnd"},{"n":41,"inf":"flee","past":"fled","part":"fled","ru":"убегать","ipa":"fliː","pastIpa":"fled","partIpa":"fled"},{"n":42,"inf":"fly","past":"flew","part":"flown","ru":"летать","ipa":"flaɪ","pastIpa":"fluː","partIpa":"floʊn"},{"n":43,"inf":"forbid","past":"forbade","part":"forbidden","ru":"запрещать","ipa":"fɜːrbɪd","pastIpa":"fɜːrbeɪd","partIpa":"fɔːrbɪdən"},{"n":44,"inf":"forget","past":"forgot","part":"forgotten","ru":"забывать","ipa":"fɜːrɡet","pastIpa":"fɜːrɡɑːt","partIpa":"fɜːrɡɑːtən"},{"n":45,"inf":"forgive","past":"forgave","part":"forgiven","ru":"прощать","ipa":"fɜːrɡɪv","pastIpa":"fɜːrɡeɪv","partIpa":"fɜːrɡɪvən"},{"n":46,"inf":"freeze","past":"froze","part":"frozen","ru":"замерзать","ipa":"friːz","pastIpa":"froʊz","partIpa":"froʊzən"},{"n":47,"inf":"get","past":"got","part":"got/gotten","ru":"получать","ipa":"ɡet","pastIpa":"ɡɑːt","partIpa":"ɡɑːt / ɡɑːtən"},{"n":48,"inf":"give","past":"gave","part":"given","ru":"давать","ipa":"ɡɪv","pastIpa":"ɡeɪv","partIpa":"ɡɪvən"},{"n":49,"inf":"go","past":"went","part":"gone","ru":"идти, ехать","ipa":"ɡoʊ","pastIpa":"went","partIpa":"ɡɔːn"},{"n":50,"inf":"grow","past":"grew","part":"grown","ru":"расти","ipa":"ɡroʊ","pastIpa":"ɡruː","partIpa":"ɡroʊn"},{"n":51,"inf":"hang","past":"hung","part":"hung","ru":"висеть, вешать","ipa":"hæŋ","pastIpa":"hʌŋ","partIpa":"hʌŋ"},{"n":52,"inf":"have","past":"had","part":"had","ru":"иметь","ipa":"hæv","pastIpa":"hæd","partIpa":"hæd"},{"n":53,"inf":"hear","past":"heard","part":"heard","ru":"слышать","ipa":"hiːr","pastIpa":"hɜːrd","partIpa":"hɜːrd"},{"n":54,"inf":"hide","past":"hid","part":"hidden","ru":"прятать","ipa":"haɪd","pastIpa":"hɪd","partIpa":"hɪdən"},{"n":55,"inf":"hit","past":"hit","part":"hit","ru":"ударять","ipa":"hɪt","pastIpa":"hɪt","partIpa":"hɪt"},{"n":56,"inf":"hold","past":"held","part":"held","ru":"держать","ipa":"hoʊld","pastIpa":"held","partIpa":"held"},{"n":57,"inf":"hurt","past":"hurt","part":"hurt","ru":"причинять боль","ipa":"hɜːrt","pastIpa":"hɜːrt","partIpa":"hɜːrt"},{"n":58,"inf":"keep","past":"kept","part":"kept","ru":"хранить, держать","ipa":"kiːp","pastIpa":"kept","partIpa":"kept"},{"n":59,"inf":"kneel","past":"knelt/kneeled","part":"knelt/kneeled","ru":"становиться на колени","ipa":"niːl","pastIpa":"nelt / ","partIpa":"nelt / "},{"n":60,"inf":"know","past":"knew","part":"known","ru":"знать","ipa":"noʊ","pastIpa":"nuː","partIpa":"noʊn"},{"n":61,"inf":"lay","past":"laid","part":"laid","ru":"класть","ipa":"leɪ","pastIpa":"leɪd","partIpa":"leɪd"},{"n":62,"inf":"lead","past":"led","part":"led","ru":"вести","ipa":"led","pastIpa":"led","partIpa":"led"},{"n":63,"inf":"lean","past":"leant/leaned","part":"leant/leaned","ru":"наклоняться","ipa":"liːn","pastIpa":"liːənt / liːnd","partIpa":"liːənt / liːnd"},{"n":64,"inf":"leap","past":"leapt/leaped","part":"leapt/leaped","ru":"прыгать","ipa":"liːp","pastIpa":"lept / lept","partIpa":"lept / lept"},{"n":65,"inf":"learn","past":"learnt/learned","part":"learnt/learned","ru":"учить, узнавать","ipa":"lɜːrn","pastIpa":"lɜːrnt / lɜːrnd","partIpa":"lɜːrnt / lɜːrnd"},{"n":66,"inf":"leave","past":"left","part":"left","ru":"уходить, оставлять","ipa":"liːv","pastIpa":"left","partIpa":"left"},{"n":67,"inf":"lend","past":"lent","part":"lent","ru":"одалживать","ipa":"lend","pastIpa":"lent","partIpa":"lent"},{"n":68,"inf":"let","past":"let","part":"let","ru":"позволять","ipa":"let","pastIpa":"let","partIpa":"let"},{"n":69,"inf":"lie","past":"lay","part":"lain","ru":"лежать","ipa":"laɪ","pastIpa":"leɪ","partIpa":"leɪn"},{"n":70,"inf":"light","past":"lit/lighted","part":"lit/lighted","ru":"зажигать","ipa":"laɪt","pastIpa":"lɪt / laɪtəd","partIpa":"lɪt / laɪtəd"},{"n":71,"inf":"lose","past":"lost","part":"lost","ru":"терять","ipa":"luːz","pastIpa":"lɔːst","partIpa":"lɔːst"},{"n":72,"inf":"make","past":"made","part":"made","ru":"делать, создавать","ipa":"meɪk","pastIpa":"meɪd","partIpa":"meɪd"},{"n":73,"inf":"mean","past":"meant","part":"meant","ru":"означать, иметь в виду","ipa":"miːn","pastIpa":"ment","partIpa":"ment"},{"n":74,"inf":"meet","past":"met","part":"met","ru":"встречать","ipa":"miːt","pastIpa":"met","partIpa":"met"},{"n":75,"inf":"mistake","past":"mistook","part":"mistaken","ru":"ошибаться","ipa":"mɪsteɪk","pastIpa":"mɪstʊk","partIpa":"mɪsteɪkən"},{"n":76,"inf":"pay","past":"paid","part":"paid","ru":"платить","ipa":"peɪ","pastIpa":"peɪd","partIpa":"peɪd"},{"n":77,"inf":"prove","past":"proved","part":"proven/proved","ru":"доказывать","ipa":"pruːv","pastIpa":"pruːvd","partIpa":"pruːvən / pruːvd"},{"n":78,"inf":"put","past":"put","part":"put","ru":"класть","ipa":"pʊt","pastIpa":"pʊt","partIpa":"pʊt"},{"n":79,"inf":"quit","past":"quit/quitted","part":"quit/quitted","ru":"бросать, прекращать","ipa":"kwɪt","pastIpa":"kwɪt / ","partIpa":"kwɪt / "},{"n":80,"inf":"read","past":"read","part":"read","ru":"читать","ipa":"red","pastIpa":"red","partIpa":"red"},{"n":81,"inf":"ride","past":"rode","part":"ridden","ru":"ездить","ipa":"raɪd","pastIpa":"roʊd","partIpa":"rɪdən"},{"n":82,"inf":"ring","past":"rang","part":"rung","ru":"звонить","ipa":"rɪŋ","pastIpa":"ræŋ","partIpa":"rʌŋ"},{"n":83,"inf":"rise","past":"rose","part":"risen","ru":"подниматься","ipa":"raɪz","pastIpa":"roʊz","partIpa":"rɪzən"},{"n":84,"inf":"run","past":"ran","part":"run","ru":"бегать","ipa":"rʌn","pastIpa":"ræn","partIpa":"rʌn"},{"n":85,"inf":"say","past":"said","part":"said","ru":"говорить","ipa":"seɪ","pastIpa":"sed","partIpa":"sed"},{"n":86,"inf":"see","past":"saw","part":"seen","ru":"видеть","ipa":"siː","pastIpa":"sɔː","partIpa":"siːn"},{"n":87,"inf":"seek","past":"sought","part":"sought","ru":"искать","ipa":"siːk","pastIpa":"sɔːt","partIpa":"sɔːt"},{"n":88,"inf":"sell","past":"sold","part":"sold","ru":"продавать","ipa":"sel","pastIpa":"soʊld","partIpa":"soʊld"},{"n":89,"inf":"send","past":"sent","part":"sent","ru":"отправлять","ipa":"send","pastIpa":"sent","partIpa":"sent"},{"n":90,"inf":"set","past":"set","part":"set","ru":"устанавливать, ставить","ipa":"set","pastIpa":"set","partIpa":"set"},{"n":91,"inf":"shake","past":"shook","part":"shaken","ru":"трясти","ipa":"ʃeɪk","pastIpa":"ʃʊk","partIpa":"ʃeɪkən"},{"n":92,"inf":"shine","past":"shone/shined","part":"shone/shined","ru":"светить","ipa":"ʃaɪn","pastIpa":"ʃoʊn / ʃaɪnd","partIpa":"ʃoʊn / ʃaɪnd"},{"n":93,"inf":"shoot","past":"shot","part":"shot","ru":"стрелять","ipa":"ʃuːt","pastIpa":"ʃɑːt","partIpa":"ʃɑːt"},{"n":94,"inf":"show","past":"showed","part":"shown/showed","ru":"показывать","ipa":"ʃoʊ","pastIpa":"ʃoʊd","partIpa":"ʃoʊn / ʃoʊd"},{"n":95,"inf":"shut","past":"shut","part":"shut","ru":"закрывать","ipa":"ʃʌt","pastIpa":"ʃʌt","partIpa":"ʃʌt"},{"n":96,"inf":"sing","past":"sang","part":"sung","ru":"петь","ipa":"sɪŋ","pastIpa":"sæŋ","partIpa":"sʌŋ"},{"n":97,"inf":"sink","past":"sank/sunk","part":"sunk","ru":"тонуть","ipa":"sɪŋk","pastIpa":"sæŋk / sʌŋk","partIpa":"sʌŋk"},{"n":98,"inf":"sit","past":"sat","part":"sat","ru":"сидеть","ipa":"sɪt","pastIpa":"sæt","partIpa":"sæt"},{"n":99,"inf":"sleep","past":"slept","part":"slept","ru":"спать","ipa":"sliːp","pastIpa":"slept","partIpa":"slept"},{"n":100,"inf":"slide","past":"slid","part":"slid","ru":"скользить","ipa":"slaɪd","pastIpa":"slɪd","partIpa":"slɪd"},{"n":101,"inf":"smell","past":"smelt/smelled","part":"smelt/smelled","ru":"пахнуть","ipa":"smel","pastIpa":"smelt / smeld","partIpa":"smelt / smeld"},{"n":102,"inf":"speak","past":"spoke","part":"spoken","ru":"говорить","ipa":"spiːk","pastIpa":"spoʊk","partIpa":"spoʊkən"},{"n":103,"inf":"spell","past":"spelt/spelled","part":"spelt/spelled","ru":"писать по буквам","ipa":"spel","pastIpa":" / speld","partIpa":" / speld"},{"n":104,"inf":"spend","past":"spent","part":"spent","ru":"тратить, проводить","ipa":"spend","pastIpa":"spent","partIpa":"spent"},{"n":105,"inf":"spill","past":"spilt/spilled","part":"spilt/spilled","ru":"проливать","ipa":"spɪl","pastIpa":"spɪlt / spɪld","partIpa":"spɪlt / spɪld"},{"n":106,"inf":"spin","past":"spun","part":"spun","ru":"вращать","ipa":"spɪn","pastIpa":"spʌn","partIpa":"spʌn"},{"n":107,"inf":"spit","past":"spat/spit","part":"spat/spit","ru":"плевать","ipa":"spɪt","pastIpa":"spæt / spɪt","partIpa":"spæt / spɪt"},{"n":108,"inf":"split","past":"split","part":"split","ru":"разделять","ipa":"splɪt","pastIpa":"splɪt","partIpa":"splɪt"},{"n":109,"inf":"spoil","past":"spoilt/spoiled","part":"spoilt/spoiled","ru":"портить","ipa":"spɔɪl","pastIpa":" / spɔɪld","partIpa":" / spɔɪld"},{"n":110,"inf":"spread","past":"spread","part":"spread","ru":"распространять","ipa":"spred","pastIpa":"spred","partIpa":"spred"},{"n":111,"inf":"stand","past":"stood","part":"stood","ru":"стоять","ipa":"stænd","pastIpa":"stʊd","partIpa":"stʊd"},{"n":112,"inf":"steal","past":"stole","part":"stolen","ru":"красть","ipa":"stiːl","pastIpa":"stoʊl","partIpa":"stoʊlən"},{"n":113,"inf":"stick","past":"stuck","part":"stuck","ru":"приклеивать, застревать","ipa":"stɪk","pastIpa":"stʌk","partIpa":"stʌk"},{"n":114,"inf":"sting","past":"stung","part":"stung","ru":"жалить","ipa":"stɪŋ","pastIpa":"stʌŋ","partIpa":"stʌŋ"},{"n":115,"inf":"stink","past":"stank/stunk","part":"stunk","ru":"вонять","ipa":"stɪŋk","pastIpa":"stæŋk / stʌŋk","partIpa":"stʌŋk"},{"n":116,"inf":"strike","past":"struck","part":"struck/stricken","ru":"ударять","ipa":"straɪk","pastIpa":"strʌk","partIpa":"strʌk / strɪkən"},{"n":117,"inf":"swear","past":"swore","part":"sworn","ru":"клясться","ipa":"swer","pastIpa":"swɔːr","partIpa":"swɔːrn"},{"n":118,"inf":"sweep","past":"swept","part":"swept","ru":"подметать","ipa":"swiːp","pastIpa":"swept","partIpa":"swept"},{"n":119,"inf":"swim","past":"swam","part":"swum","ru":"плавать","ipa":"swɪm","pastIpa":"swæm","partIpa":"swʌm"},{"n":120,"inf":"swing","past":"swung","part":"swung","ru":"качаться","ipa":"swɪŋ","pastIpa":"swʌŋ","partIpa":"swʌŋ"},{"n":121,"inf":"take","past":"took","part":"taken","ru":"брать","ipa":"teɪk","pastIpa":"tʊk","partIpa":"teɪkən"},{"n":122,"inf":"teach","past":"taught","part":"taught","ru":"учить","ipa":"tiːtʃ","pastIpa":"tɔːt","partIpa":"tɔːt"},{"n":123,"inf":"tear","past":"tore","part":"torn","ru":"рвать","ipa":"ter","pastIpa":"tɔːr","partIpa":"tɔːrn"},{"n":124,"inf":"tell","past":"told","part":"told","ru":"рассказывать, говорить","ipa":"tel","pastIpa":"toʊld","partIpa":"toʊld"},{"n":125,"inf":"think","past":"thought","part":"thought","ru":"думать","ipa":"θɪŋk","pastIpa":"θɔːt","partIpa":"θɔːt"},{"n":126,"inf":"throw","past":"threw","part":"thrown","ru":"бросать","ipa":"θroʊ","pastIpa":"θruː","partIpa":"θroʊn"},{"n":127,"inf":"undergo","past":"underwent","part":"undergone","ru":"подвергаться","ipa":"ʌndɜːrɡoʊ","pastIpa":"ʌndɜːrwent","partIpa":"ʌndɜːrɡɔːn"},{"n":128,"inf":"understand","past":"understood","part":"understood","ru":"понимать","ipa":"ʌndɜːrstænd","pastIpa":"ʌndɜːrstʊd","partIpa":"ʌndɜːrstʊd"},{"n":129,"inf":"wake","past":"woke","part":"woken","ru":"просыпаться, будить","ipa":"weɪk","pastIpa":"woʊk","partIpa":"woʊkən"},{"n":130,"inf":"wear","past":"wore","part":"worn","ru":"носить","ipa":"wer","pastIpa":"wɔːr","partIpa":"wɔːrn"},{"n":131,"inf":"weep","past":"wept","part":"wept","ru":"плакать","ipa":"wiːp","pastIpa":"wept","partIpa":"wept"},{"n":132,"inf":"win","past":"won","part":"won","ru":"выигрывать","ipa":"wɪn","pastIpa":"wʌn","partIpa":"wʌn"},{"n":133,"inf":"wind","past":"wound","part":"wound","ru":"заводить, наматывать","ipa":"waɪnd","pastIpa":"waʊnd","partIpa":"waʊnd"},{"n":134,"inf":"withdraw","past":"withdrew","part":"withdrawn","ru":"забирать, снимать","ipa":"wɪðdrɔː","pastIpa":"wɪθdruː","partIpa":"wɪθdrɔːn"},{"n":135,"inf":"withstand","past":"withstood","part":"withstood","ru":"противостоять","ipa":"wɪθstænd","pastIpa":"wɪθstʊd","partIpa":"wɪθstʊd"},{"n":136,"inf":"wring","past":"wrung","part":"wrung","ru":"выкручивать","ipa":"rɪŋ","pastIpa":"rʌŋ","partIpa":"rʌŋ"},{"n":137,"inf":"write","past":"wrote","part":"written","ru":"писать","ipa":"raɪt","pastIpa":"roʊt","partIpa":"rɪtən"},{"n":138,"inf":"overcome","past":"overcame","part":"overcome","ru":"преодолевать","ipa":"oʊvɜːrkʌm","pastIpa":"oʊvɜːrkeɪm","partIpa":"oʊvɜːrkʌm"},{"n":139,"inf":"overtake","past":"overtook","part":"overtaken","ru":"обгонять","ipa":"oʊvɜːrteɪk","pastIpa":"oʊvɜːrtʊk","partIpa":"oʊvɜːrteɪkən"},{"n":140,"inf":"overthrow","past":"overthrew","part":"overthrown","ru":"свергать","ipa":"oʊvɜːrθroʊ","pastIpa":"oʊvɜːrθruː","partIpa":"oʊvɜːrθroʊn"},{"n":141,"inf":"overdo","past":"overdid","part":"overdone","ru":"перестараться","ipa":"oʊvɜːrduː","pastIpa":"oʊvɜːrdɪd","partIpa":"oʊvɜːrdʌn"},{"n":142,"inf":"redo","past":"redid","part":"redone","ru":"переделывать","ipa":"riːduː","pastIpa":"riːdɪd","partIpa":"riːdʌn"},{"n":143,"inf":"remake","past":"remade","part":"remade","ru":"переделывать, переснимать","ipa":"riːmeɪk","pastIpa":"riːmeɪd","partIpa":"riːmeɪd"},{"n":144,"inf":"retake","past":"retook","part":"retaken","ru":"пересдавать, переснимать","ipa":"riːteɪk","pastIpa":"riːtʊk","partIpa":"riːteɪkən"},{"n":145,"inf":"rewrite","past":"rewrote","part":"rewritten","ru":"переписывать","ipa":"riːraɪt","pastIpa":"riːroʊt","partIpa":"riːrɪtən"},{"n":146,"inf":"foresee","past":"foresaw","part":"foreseen","ru":"предвидеть","ipa":"fɔːrsiː","pastIpa":"fɔːrsɔː","partIpa":"fɔːrsiːn"},{"n":147,"inf":"forecast","past":"forecast","part":"forecast","ru":"прогнозировать","ipa":"fɔːrkæst","pastIpa":"fɔːrkæst","partIpa":"fɔːrkæst"},{"n":148,"inf":"misunderstand","past":"misunderstood","part":"misunderstood","ru":"неправильно понимать","ipa":"mɪsəndɜːrstænd","pastIpa":"mɪsəndɜːrstʊd","partIpa":"mɪsəndɜːrstʊd"},{"n":149,"inf":"undertake","past":"undertook","part":"undertaken","ru":"предпринимать","ipa":"ʌndɜːrteɪk","pastIpa":"ʌndɜːrtʊk","partIpa":"ʌndɜːrteɪkən"},{"n":150,"inf":"uphold","past":"upheld","part":"upheld","ru":"поддерживать, отстаивать","ipa":"əphoʊld","pastIpa":"əpheld","partIpa":"əpheld"},{"n":151,"inf":"upset","past":"upset","part":"upset","ru":"расстраивать","ipa":"əpset","pastIpa":"əpset","partIpa":"əpset"}];
const LEARNING_GROUPS=[
{id:'g1',name:'Блок 1',short:'Учебный блок',nums:[7,33,82,96,97,115,119,29,106,114,120,136,9,55,108,20]},
{id:'g2',name:'Блок 2',short:'Учебный блок',nums:[1,34,81,83,137,145,69,91,116,10,40,57,78,80,90,151]},
{id:'g3',name:'Блок 3',short:'Учебный блок',nums:[13,31,42,50,126,134,140,17,25,27,68,95,110,147,6,24]},
{id:'g4',name:'Блок 4',short:'Учебный блок',nums:[2,14,23,46,48,86,112,129,130,121,139,144,149,8,15,37]},
{id:'g5',name:'Блок 5',short:'Учебный блок',nums:[16,21,22,39,87,93,122,125,43,45,44,47,52,53,61,76]},
{id:'g6',name:'Блок 6',short:'Учебный блок',nums:[12,26,28,38,41,56,58,62,63,64,65,66,67,71,73,74,79,85,88,89,98]},
{id:'g7',name:'Блок 7',short:'Учебный блок',nums:[99,100,101,103,104,105,118,131,135,143,148,3,4,5,11,18,19,30,32,35]},
{id:'g8',name:'Блок 8',short:'Учебный блок',nums:[36,54,59,60,70,72,75,77,84,92,94,102,107,109,111,117,123,124,127,128,132,133,138,141,142,150,49,51,113,146]},
{id:'mixed',name:'Все вперемешку',short:'Все 151 слово без группировки',nums:verbs.map(v=>v.n),mixed:true}
]
const IPA_FIX={63:['lent / liːnd','lent / liːnd'],59:['nelt / niːld','nelt / niːld'],2:[null,'əwoʊkən'],103:['spelt / speld','spelt / speld'],109:['spɔɪlt / spɔɪld','spɔɪlt / spɔɪld'],79:['kwɪt / kwɪtəd','kwɪt / kwɪtəd'],64:['lept / liːpt','lept / liːpt'],43:[null,'fɜːrbɪdən']};
verbs.forEach(v=>{if(v.inf==='read')v.ipa='riːd';const f=IPA_FIX[v.n];if(f){if(f[0])v.pastIpa=f[0];if(f[1])v.partIpa=f[1]}for(const k of ['pastIpa','partIpa'])v[k]=String(v[k]||'').split('/').map(s=>s.trim()).filter(Boolean).filter((s,i,r)=>r.indexOf(s)===i).join(' / ')});
const KEY='irregular_trainer_v21';
function loadState(){let raw=null;try{raw=localStorage.getItem(KEY)||localStorage.getItem('irregular_trainer_v16')||localStorage.getItem('irregular_trainer_v15');const s=raw?JSON.parse(raw):{};return s&&typeof s==='object'&&!Array.isArray(s)?s:{}}catch(e){try{if(raw)localStorage.setItem(KEY+'_backup',raw)}catch(_){}return {}}}
let state=loadState();if(!state.version)state.version=1;
if(!state.v) state.v={};
if(!state.customFolders) state.customFolders={};
if(!state.customStats) state.customStats={};
if(!state.myWordsFolder) state.myWordsFolder='my';
if(!state.customFolders[state.myWordsFolder]) state.customFolders[state.myWordsFolder]={name:'Мои слова',words:[]};
let selectedGroup=state.selectedGroup||state.selectedBlock||1, selectedFolder=state.selectedFolder||'irregular';
let theme=state.theme||'light';
if(!LEARNING_GROUPS.some(g=>String(g.id)===String(selectedGroup)||LEARNING_GROUPS.indexOf(g)+1===Number(selectedGroup))) selectedGroup=1;
let currentView='home';
let session=null, soundOn=state.soundOn!==false, advanceTimer=null, legacyInputDispose=null;
window.TrainingSound=window.bindTrainingSound(document,()=>soundOn);
if(window.VocabularyImport&&window.VOCABULARY_READY){window.VocabularyImport.apply(state,verbs,window.VOCABULARY_READY);window.VerbVocabulary.apply(state,verbs);window.VocabularyCategories?.apply(state);if(selectedFolder==='irregular')selectedFolder=window.VerbVocabulary.defaultFolder(state);save();}
function save(){state.selectedGroup=selectedGroup;state.selectedFolder=selectedFolder;state.theme=theme;try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){const warning=document.getElementById('storage-warning');if(warning&&e?.code!=='CONFLICT')warning.hidden=false;}}
function normalize(x){return String(x||'').normalize('NFKC').trim().toLowerCase().replace(/ё/g,'е').replace(/[’‘`]/g,"'").replace(/\s+/g,' ').replace(/[.!?]+$/,'')}
function pluralizeRu(n,one,two,five){const x=Math.abs(Number(n))%100,y=x%10;if(x>=11&&x<=14)return five;if(y===1)return one;if(y>=2&&y<=4)return two;return five}
function countLabel(n){return `${n} ${pluralizeRu(n,'слово','слова','слов')}`}
function verbCountLabel(n){return `${n} ${pluralizeRu(n,'глагол','глагола','глаголов')}`}
function accepted(user,correct){const sl=s=>s.replace(/\s*\/\s*/g,'/'),u=sl(normalize(user)),c=String(correct);return sl(normalize(c))===u||c.split('/').some(x=>normalize(x)===u)}
function ruTokens(s){return String(s||'').split(/[,;]/).map(normalize).filter(Boolean)}
function sameMeaning(a,b){const t=ruTokens(b.ru);return ruTokens(a.ru).some(x=>t.includes(x))}
function pickOthers(v,kind='meaning'){
  const group=window.VerbVocabulary?.categoryFor?.(v);
  const family=verb=>[accepted(verb.inf,verb.past),accepted(verb.inf,verb.part),accepted(String(verb.past).split('/')[0],verb.part)];
  const shape=family(v),key=normalize(v.inf),ipa=normalize(v.ipa);
  const soundsSimilar=x=>{
    const a=normalize(x.inf);
    const fromEnds=(a,b,i)=>Number(a.slice(0,i)===b.slice(0,i))+Number(a.slice(-i)===b.slice(-i));
    const sound=normalize(x.ipa);
    const phonetic=kind==='listen'&&ipa&&sound?(fromEnds(ipa,sound,1)+2*fromEnds(ipa,sound,2))*1.5:0;
    return phonetic+fromEnds(a,key,1)+2*fromEnds(a,key,2)+3*fromEnds(a,key,3)-Math.abs(a.length-key.length)*.8;
  };
  const similarity=x=>{
    const sameGroup=group&&group!=='Действия'&&window.VerbVocabulary?.categoryFor?.(x)===group;
    const sameForms=family(x).reduce((n,item,i)=>n+Number(item===shape[i]),0);
    if(kind==='listen')return 3*soundsSimilar(x)+sameForms*.25;
    return Number(Boolean(sameGroup))*8+(kind==='forms'?sameForms*1.6:sameForms*.15)+soundsSimilar(x)*.25
      -Math.abs(phraseWordCount(x.ru)-phraseWordCount(v.ru))*.7;
  };
  const alternatives=shuffle(verbs.filter(x=>x.n!==v.n&&normalize(x.inf)!==key&&!sameMeaning(x,v)&&
    (kind!=='listen'||!ipa||normalize(x.ipa)!==ipa)))
    .map(x=>({x,score:similarity(x)})).sort((a,b)=>b.score-a.score);
  const current={word:v.inf,translation:v.ru,verbNumber:v.n},seen=new Set(),result=[];
  for(const {x} of alternatives){
    const option=kind==='meaning-ru'?normalize(x.ru):normalize(x.inf);
    const other={word:x.inf,translation:x.ru,verbNumber:x.n};
    if(seen.has(option)||(kind!=='listen'&&(acceptsWordMeaning(current,x.ru)||acceptsWordMeaning(other,v.ru))))continue;
    seen.add(option);result.push(x);
    if(result.length===3)break;
  }
  return result;
}
function acceptsInf(v,val){const t=normalize(val);return normalize(v.inf)===t||verbs.some(x=>sameMeaning(x,v)&&normalize(x.inf)===t)}
function shuffle(a){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
function groupMeta(n=selectedGroup){const idx=typeof n==='number'?n-1:LEARNING_GROUPS.findIndex(g=>String(g.id)===String(n));return LEARNING_GROUPS[idx]||LEARNING_GROUPS[0]}
function groupVerbs(n=selectedGroup){const g=groupMeta(n);return g.nums.map(id=>verbs.find(v=>v.n===id)).filter(Boolean)}
function groupCount(){return LEARNING_GROUPS.length}
function groupPercent(n=selectedGroup){return percentFor(groupVerbs(n))}
function groupKey(n){return typeof n==='number'&&n>=1&&n<=LEARNING_GROUPS.length?LEARNING_GROUPS[n-1].id:n}
function st(v){state.v=state.v||{};return state.v[v.n]||(state.v[v.n]={level:0,streak:0,wrong:0,attempts:0,due:0,today:0,skill:{}})}
function mastered(v){const x=st(v);return x.level>=3&&x.streak>=3}
function percentFor(vs){if(!vs.length)return 0;return Math.round(vs.reduce((sum,v)=>sum+Math.min(1,st(v).level/3),0)/vs.length*100)}
function legacyLearningStep(){return [...Object.values(state.v||{}),...Object.values(state.customStats||{})].reduce((sum,x)=>sum+(Number(x?.attempts)||0),0)}
function due(v){const x=st(v);return x.attempts>0&&(!Number.isFinite(x.dueStep)||x.dueStep<=legacyLearningStep())}
function todayCount(){const d=new Date().toDateString();if(state.todayDate!==d){Object.values(state.v||{}).forEach(x=>x.today=0);state.todayDate=d}return Object.values(state.v||{}).reduce((a,x)=>a+(x.today||0),0)}
function renderBlocks(targetId='blocks'){
  const box=document.getElementById(targetId);if(!box)return;
  if(targetId==='verb-blocks'){
    box.innerHTML=window.VerbSemanticGroups.groups.map(g=>{const words=visibleFolderWords(g.id),p=folderPercent(g.id);return `<button class="group-card" data-semantic-group="${htmlEscape(g.id)}"><div class="group-card-top"><div><div class="block-title">${htmlEscape(g.name)}</div><div class="block-meta">${countLabel(words.length)}</div></div><span class="badge">${p}%</span></div><div class="topic-word-art" aria-hidden="true">${words.slice(0,3).map(w=>`<span>${htmlEscape(w.word)}</span>`).join('')}</div><div class="progress"><div class="bar" style="width:${p}%"></div></div></button>`}).join('');
    box.querySelectorAll('[data-semantic-group]').forEach(card=>card.onclick=()=>{selectedFolder=card.dataset.semanticGroup;save();show('dictionary')});return;
  }
  const selected=groupKey(selectedGroup);
  box.innerHTML=LEARNING_GROUPS.map((g,i)=>{
    const n=i+1, key=g.id, vs=groupVerbs(key), p=groupPercent(key), sel=key===selected;
    return `<button class="group-card ${sel?'selected ':''}block-tone-${n%2?'odd':'even'}" data-group="${htmlEscape(String(key))}" data-art="${n}"><div class="group-card-top"><div><div class="block-title">${htmlEscape(g.name)}</div><div class="block-meta">${g.short} · ${countLabel(vs.length)}</div></div><span class="badge ${p>=100?'good':''}">${p}%</span></div><div class="group-art art-${n}"><i class="art-rope rope-a"></i><i class="art-rope rope-b"></i><i class="art-dot"></i><span class="art-word art-word-a"><b>${htmlEscape(vs[0]?.inf||'learn')}</b><small>${htmlEscape(vs[0]?.ru||'учить')}</small></span><span class="art-word art-word-b"><b>${htmlEscape(vs[1]?.inf||'remember')}</b><small>${htmlEscape(vs[1]?.ru||'помнить')}</small></span><span class="art-word art-word-c"><b>${htmlEscape(vs[2]?.inf||'repeat')}</b><small>${htmlEscape(vs[2]?.ru||'повторять')}</small></span><i class="art-spark">✦</i><i class="art-star">✦</i></div><div class="progress"><div class="bar ${p>=100?'good':''}" style="width:${p}%"></div></div></button>`;
  }).join('');
  document.querySelectorAll('[data-group]').forEach(card=>card.onclick=()=>{
    selectedGroup=card.dataset.group;save();if(targetId==='verb-blocks'){show('learn');return;}renderHome();
    const target=document.querySelector('.home-main');
    if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
  });
}
function renderHome(){
  if(window.englishPractice){window.englishPractice.renderDashboard();return;}
  const g=groupMeta(selectedGroup),vs=groupVerbs(selectedGroup),p=groupPercent(selectedGroup);
  document.getElementById('selected-title').textContent=g.name;
  document.getElementById('selected-sub').textContent=`${g.short} · ${countLabel(vs.length)} · ${p}% выучено`;
  document.getElementById('selected-bar').style.width=p+'%';
  document.getElementById('selected-bar').classList.toggle('good',p>=100);
  const sp=document.getElementById('selected-progress-percent'); if(sp)sp.textContent=p+'%';
  const sr=document.querySelector('.selected-progress-ring'); if(sr){sr.style.setProperty('--ring-progress',p+'%');sr.style.setProperty('--ring-mid',(p*0.45)+'%');sr.style.setProperty('--ring-end',(p*0.80)+'%');}
  document.getElementById('selected-note').textContent=`Закреплено: ${vs.filter(mastered).length} из ${vs.length}`;
  document.getElementById('continue-btn').textContent=p>=100?'Повторить блок':'Начать тренировку';
  renderBlocks();
  renderMotivation();
  const masteredCount=verbs.filter(mastered).length;
  const overall=Math.round(verbs.reduce((sum,v)=>sum+Math.min(1,st(v).level/3),0)/verbs.length*100);
  const hp=document.getElementById('home-progress-percent'); if(hp)hp.textContent=overall+'%';
  const homeRing=document.querySelector('.ring'); if(homeRing)homeRing.style.setProperty('--ring-progress',overall+'%');
  const hm=document.getElementById('home-mastered-count'); if(hm)hm.textContent=masteredCount;
}

function show(id){
  window.KokoraVoiceTraining?.dispose();
  window.KokoraVoiceTraining?.header(id==='dictionary'||(id==='quiz'&&!!session?.wordStudy));
  currentView=id;if(id!=='practice')window.PageState?.activate('legacy');
  legacyInputDispose?.();legacyInputDispose=null;
  if(id!=="quiz"&&session)session.answered=true;
  clearTimeout(advanceTimer);
  stopPronunciation();
  ['home','learn','quiz','result','dictionary','errors','cards','practice'].forEach(x=>document.getElementById(x)?.classList.toggle('hidden',x!==id));
  const body=document.body, header=document.querySelector('header'), actions=document.querySelector('.header-actions');
  body.classList.toggle('home-page',id==='home');
  if(header&&actions)header.appendChild(actions);

  if(id==='home')renderHome();if(id==='learn')renderLearn();if(id==='dictionary')renderDictionary();if(id==='errors')renderErrors();
  if(document.getElementById('modal-backdrop')?.classList.contains('hidden')===false)closeModal();
  window.dispatchEvent(new CustomEvent('trainer-view',{detail:id}));
  if(id==='dictionary'||(id==='quiz'&&session?.wordStudy))
    window.KokoraVoiceTraining?.warmWhenIdle(()=>currentView==='dictionary'||(currentView==='quiz'&&!!session?.wordStudy));

}
function ipaCell(word,ipa){return `<div class="learn-word"><b>${htmlEscape(word)}</b>${ipa?`<span class="learn-ipa">/${htmlEscape(ipa)}/</span>`:''}</div>`}
function renderLearn(){
  const g=groupMeta(selectedGroup),vs=groupVerbs(selectedGroup);
  document.getElementById('learn-title').textContent=g.name;
  document.getElementById('learn-note').textContent=`${countLabel(vs.length)} · посмотри формы, послушай произношение и потом проверь себя в тренировке.`;
  document.getElementById('learn-list').innerHTML=`<div class="learn-table-wrap"><table class="learn-table"><thead><tr><th>V1 · Infinitive</th><th>V2 · Past Simple</th><th>V3 · Past Participle</th><th>Перевод</th><th></th></tr></thead><tbody>${vs.map(v=>`<tr><td>${ipaCell(v.inf,v.ipa)}</td><td>${ipaCell(v.past,v.pastIpa===v.ipa?'':v.pastIpa)}</td><td>${ipaCell(v.part,v.partIpa===v.pastIpa?'':v.partIpa)}</td><td class="learn-translation">${htmlEscape(v.ru)}</td><td><button class="icon-btn listen-button" title="Прослушать" aria-label="Прослушать" data-speak="${v.n}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg></button></td></tr>`).join('')}</tbody></table></div>`;
  document.querySelectorAll('[data-speak]').forEach(b=>b.onclick=()=>speak(window.CardSpeech.formsParts(verbs.find(v=>v.n==b.dataset.speak)),true));
}
function startStudy(){show('learn')}
function makeItem(v,mode){return {v,mode,letterForm:Math.random()<.5?'past':'part',hintLevel:0}}
function chooseModes(vs){let pool=[];for(const v of vs){const x=st(v),wm=x.wrongModes||{};let modes=['write','letters','cloze','ruToEn','enToRu','listen'];if(Object.keys(wm).length){const ranked=Object.entries(wm).sort((a,b)=>b[1]-a[1]);const m=ranked[0][0];if(['write','letters','cloze','ruToEn','enToRu','listen'].includes(m))modes=[m,m,'letters','cloze','ruToEn','listen']}else if(x.wrongV2>x.wrongV3&&x.wrongV2>0)modes=['write','letters','cloze','write','ruToEn','listen'];else if(x.wrongV3>x.wrongV2&&x.wrongV3>0)modes=['write','letters','cloze','cloze','enToRu','listen'];pool.push(makeItem(v,modes[Math.floor(Math.random()*modes.length)]))}return shuffle(pool)}
function startMixed(kind='new',groupN=selectedGroup){
  let base, items=[];
  if(kind==='errors'){
    base=verbs.filter(v=>st(v).wrong>0);
    if(!base.length){renderErrors();return;}
    for(const v of base){
      const wm=st(v).wrongModes||{};
      const ranked=Object.entries(wm).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).filter(x=>['write','letters','cloze','ruToEn','enToRu','listen'].includes(x));
      const modes=[...ranked];
      const all=['write','letters','cloze','ruToEn','enToRu','listen'];
      for(const m of shuffle(all))if(modes.length<Math.min(3,all.length)&&!modes.includes(m))modes.push(m);
      for(const m of modes.slice(0,Math.max(2,Math.min(3,modes.length))))items.push(makeItem(v,m));
    }
  }else{
    selectedGroup=groupN;
    const vs=groupVerbs(groupN);
    const open=vs.filter(v=>!mastered(v));base=kind==='review'?vs.filter(due):kind==='groupRepeat'?vs:open.filter(v=>st(v).level===0||!st(v).attempts||due(v));
    if(!base.length)base=kind==='groupRepeat'?vs:(open.length?open:vs);
    items=chooseModes(base);
    if(items.length<10){
      const extra=chooseModes(shuffle(vs).slice(0,Math.min(10-items.length,vs.length)));
      items=items.concat(extra);
    }
    items=shuffle(items).slice(0,Math.max(10,Math.min(18,items.length)));
  }
  session={items:shuffle(items),index:0,score:0,kind,group:kind==='errors'?null:groupN,answered:false,folder:false,returnTo:'home'};
  save();show('quiz');renderQ();
}
function positionMobileQuestion(){if((window.matchMedia?.('(pointer: coarse)').matches||window.matchMedia?.('(max-width: 700px)').matches))window.requestAnimationFrame?.(()=>{
  if(!document.body.classList.contains('training-keyboard-scroll'))document.querySelector('#quiz .quiz-panel')?.scrollIntoView({block:'start',behavior:'instant'});
});}
function renderQ(playSpeech=true){legacyInputDispose?.();legacyInputDispose=null;stopPronunciation();setPracticeActions(false);const q=session.items[session.index],v=q.v;session.answered=false;document.getElementById('q-meta').innerHTML=`<div class="training-heading">${session.kind==='errors'?'Ошибки':session.kind==='review'?'Повторение':groupMeta(session.group).name}</div><div class="training-badges"><span class="badge">${session.index+1} / ${session.items.length}</span><span class="badge">${Math.round(st(v).level/3*100)}% у глагола</span></div>`;document.getElementById('q-bar').style.width=(session.index/session.items.length*100)+'%';document.getElementById('q-feedback').innerHTML='';document.getElementById('q-hint').textContent='';document.getElementById('q-word').textContent='';document.getElementById('q-ipa').textContent='';document.getElementById('q-ru').textContent='';document.getElementById('sound-btn').classList.add('hidden');let title='',body='';if(q.mode==='write'){title='Укажи 2-ю и 3-ю форму';document.getElementById('q-word').textContent=v.inf;document.getElementById('q-ipa').textContent='';document.getElementById('q-ru').textContent=v.ru;body=writeTask(v)}else if(q.mode==='letters'){title=`Собери ${q.letterForm==='past'?'2-ю':'3-ю'} форму из букв`;document.getElementById('q-word').textContent=v.inf;document.getElementById('q-ru').textContent=v.ru;body=letterTask(v,q.letterForm);document.getElementById('sound-btn').classList.remove('hidden')}else if(q.mode==='cloze'){title=`Вставь пропущенные буквы в ${q.letterForm==='past'?'2-ю':'3-ю'} форму`;document.getElementById('q-word').textContent=v.inf;document.getElementById('q-ru').textContent=v.ru;body=clozeTask(v,q.letterForm);document.getElementById('sound-btn').classList.remove('hidden')}else if(q.mode==='ruToEn'){title='Переведи на английский';document.getElementById('q-ru').innerHTML=`<div class="translation-word">${v.ru}</div>`;body=translationRuToEn(v)}else if(q.mode==='enToRu'){title='Переведи на русский';document.getElementById('q-word').textContent=v.inf;document.getElementById('q-ipa').textContent='';body=translationEnToRu(v);document.getElementById('sound-btn').classList.remove('hidden')}else{title='Послушай и выбери слово';body=listenTask(v);document.getElementById('sound-btn').classList.remove('hidden')}document.getElementById('q-mode').textContent=title;document.getElementById('q-body').innerHTML=body;bindLetters();bindOptions();bindInputs();const safeSound=['write','letters','cloze','enToRu','listen'].includes(q.mode);if(safeSound)document.getElementById('sound-btn').classList.remove('hidden');if(playSpeech)autoSpeakForQuestion(q);window.PageState?.activate('legacy');positionMobileQuestion();}
function writeTask(v){return `<div class="input-grid"><label>V2<input id="ans-v2" autocomplete="off" spellcheck="false"></label><label>V3<input id="ans-v3" autocomplete="off" spellcheck="false"></label></div>`}
function letterTask(v,form){
  const target=form==='past'?v.past:v.part,chars=target.split('/')[0].replace(/[^a-z]/gi,'').toLowerCase().split('');
  const pool=shuffle(chars.map((c,i)=>({c,i})));
  return '<div class="built" id="built" aria-label="Собранное слово"></div><div class="letters">'+pool.map(x=>'<button type="button" class="letter" data-char="'+x.c+'" data-i="'+x.i+'">'+x.c.toUpperCase()+'</button>').join('')+'</div><input type="hidden" id="letter-answer">';
}
function clozePattern(word,base=''){const w=String(word||'').split('/')[0].trim(),original=String(base||'').split('/')[0].trim().toLowerCase(),target=w.toLowerCase();if(w.length<2)return w;let start=0,end=target.length,sourceEnd=original.length;while(start<end&&start<sourceEnd&&target[start]===original[start])start++;while(end>start&&sourceEnd>start&&target[end-1]===original[sourceEnd-1]){end--;sourceEnd--}start=Math.max(1,start);if(start>=end){start=Math.max(1,Math.floor(w.length/2));end=start+1}return [...w].map((c,i)=>i>=start&&i<end&&/[a-z]/i.test(c)?'_':c).join('')}
function clozeTask(v,form){const target=form==='past'?v.past:v.part;return `<div class="translation-word cloze-pattern">${clozePattern(target,v.inf)}</div><div class="single-answer compact-answer"><input id="ans-cloze" autocomplete="off" spellcheck="false" aria-label="Ответ"></div>`}
function optionSet(correct,others){const seen=new Set();const all=[correct,...others].filter(x=>{const k=normalize(x);if(seen.has(k))return false;seen.add(k);return true});const target=normalize(correct);return shuffle(all).map(x=>`<button class="option" data-option="${htmlEscape(x)}" data-correct="${normalize(x)===target?'1':'0'}">${htmlEscape(x)}</button>`).join('')}
function htmlEscape(s){return String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')}
function translationRuToEn(v){const others=pickOthers(v,'forms').map(x=>`${x.inf} — ${x.past} — ${x.part}`);return `<div class="option-list">${optionSet(`${v.inf} — ${v.past} — ${v.part}`,others)}</div>`}
function translationRuToEnWord(v){const others=pickOthers(v).map(x=>x.inf);return `<div class="option-list">${optionSet(v.inf,others)}</div>`}
function translationEnToRu(v){const others=pickOthers(v,'meaning-ru').map(x=>x.ru);return `<div class="option-list">${optionSet(v.ru,others)}</div>`}
function listenTask(v){const others=pickOthers(v,'listen').map(x=>x.inf);return `<div class="listen-box"><button class="icon-btn listen-play" id="listen-play" title="Прослушать" aria-label="Прослушать"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg></button><div class="option-list">${optionSet(v.inf,others)}</div></div>`}
function currentAnswers(){const q=session.items[session.index];if(q.mode==='write'||q.mode==='verbForms')return {v2:document.getElementById('ans-v2').value,v3:document.getElementById('ans-v3').value};if(q.mode==='letters'||q.mode==='customLetters')return {letters:document.getElementById('letter-answer')?.value||''};if(q.mode==='cloze')return {cloze:document.getElementById('ans-cloze')?.value||''};if(['ruToEnWrite','enToRuWrite','customRuToEnWrite','customEnToRuWrite'].includes(q.mode))return {folder:document.getElementById('ans-folder')?.value||''};
if(q.mode==='customWrite'||q.mode==='customCloze')return {custom:document.getElementById('ans-custom')?.value||'',cloze:document.getElementById('ans-custom')?.value||''};return {option:document.getElementById('selected-option')?.value||''}}
function bindLetters(){
  const q=session.items[session.index],s=session,buttons=[...document.querySelectorAll('.letter')];
  if(!buttons.length)return;
  q.selectedTileIds=[];
  const input=document.getElementById('letter-answer'),built=document.getElementById('built');
  const target=(q.letterForm==='past'?q.v.past:q.v.part).split('/')[0].replace(/[^a-z]/gi,'');
  const ready=addReadyButton();
  legacyInputDispose=window.TrainingUI.bindReady([input],{button:ready,active:()=>session===s&&!s.answered&&q.selectedTileIds.length===target.length,commit:()=>checkCurrent()});
  function refresh(){
    input.value=q.selectedTileIds.map(id=>buttons.find(b=>b.dataset.i===id).dataset.char).join('');
    built.innerHTML='';
    for(const id of q.selectedTileIds){
      const source=buttons.find(b=>b.dataset.i===id),tile=document.createElement('button');
      tile.type='button';tile.className='built-letter';tile.textContent=source.dataset.char.toUpperCase();tile.dataset.i=id;
      tile.title='Убрать эту букву';tile.setAttribute('aria-label','Убрать букву '+tile.textContent);
      tile.onclick=()=>{if(s.answered)return;q.selectedTileIds=window.TrainingUI.removeTile(q.selectedTileIds,id);source.disabled=false;refresh();};
      built.appendChild(tile);
    }
    legacyInputDispose?.refresh();
  }
  for(const source of buttons)source.onclick=()=>{if(s.answered||source.disabled)return;q.selectedTileIds.push(source.dataset.i);source.disabled=true;refresh();};
}
function bindOptions(){const play=document.getElementById('listen-play');if(play)play.onclick=()=>{const v=session.items[session.index].v;speak(v.inf||v.word,true);};document.querySelectorAll('.option').forEach(btn=>btn.onclick=()=>{if(session.answered)return;document.querySelectorAll('.option').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');let hidden=document.getElementById('selected-option');if(!hidden){hidden=document.createElement('input');hidden.type='hidden';hidden.id='selected-option';document.getElementById('q-body').appendChild(hidden)}hidden.value=btn.dataset.option;if(session.folder)checkFolderCurrent();else checkCurrent()})}
function addReadyButton(){
  const ready=document.getElementById('complete-legacy-answer');ready.hidden=false;return ready;
}
function bindInputs(){
  const s=session,q=s.items[s.index],inputs=[...document.querySelectorAll('#q-body input:not([type="hidden"])')];
  if(!inputs.length)return;
  legacyInputDispose=window.TrainingUI.bindReady(inputs,{button:addReadyButton(),keyboardLanguage:['enToRuWrite','customEnToRuWrite'].includes(q.mode)?'ru':'en',active:()=>session===s&&!s.answered,commit:()=>s.folder?checkFolderCurrent():checkCurrent()});
  const first=inputs[0];
  // Kokora's touch keyboard suppresses the system keyboard via inputmode="none",
  // so its answer field can receive the caret as soon as the exercise appears.
  if(first.getAttribute('inputmode')==='none'||!window.matchMedia?.('(pointer: coarse)').matches)first.focus({preventScroll:true});
}
function setPracticeActions(answered){
  for(const id of ['dontknow','hint-btn'])document.getElementById(id)?.classList.toggle('hidden',answered);
  const ready=document.getElementById('complete-legacy-answer');if(ready)ready.hidden=true;
  const review=document.getElementById('review-controls');if(review){review.hidden=true;review.innerHTML='';}
  if(answered){document.getElementById('q-hint').textContent='';document.getElementById('sound-btn').classList.add('hidden');}
}
function markAttempt(v,ok,mode){const x=st(v),ready=due(v);x.attempts=(x.attempts||0)+1;logActivity();x.today=(x.today||0)+1;x.last=Date.now();x.wrongModes=x.wrongModes||{};const gate=!(session&&session.folder);if(ok){x.streak=(x.streak||0)+1;if(!gate||x.level===0||ready){x.level=Math.min(3,x.level+1);x.dueStep=legacyLearningStep()+[3,10,20][x.level-1]}}else{x.streak=0;x.level=Math.max(0,x.level-1);x.dueStep=legacyLearningStep()+3;x.wrong=(x.wrong||0)+1;x.wrongModes[mode]=(x.wrongModes[mode]||0)+1;if(mode==='write'){x.wrongV2=(x.wrongV2||0)+1;x.wrongV3=(x.wrongV3||0)+1}if(mode==='letters'){if(session.items[session.index].letterForm==='past')x.wrongV2=(x.wrongV2||0)+1;else x.wrongV3=(x.wrongV3||0)+1}if(mode==='cloze')x.spelling=(x.spelling||0)+1}save()}
function checkCurrent(force=false){
  const s=session;if(!s||s.answered)return;
  const q=s.items[s.index],v=q.v,a=currentAnswers();let ok=false;
  if(!force){
    if(q.mode==='write')ok=accepted(a.v2,v.past)&&accepted(a.v3,v.part);
    else if(q.mode==='letters')ok=accepted(a.letters,q.letterForm==='past'?v.past:v.part);
    else if(q.mode==='cloze')ok=accepted(a.cloze,q.letterForm==='past'?v.past:v.part);
    else ok=document.querySelector('.option.selected')?.dataset.correct==='1';
  }
  q.savedDraft=window.PageState?window.TrainingUI.captureDraft(document.getElementById('q-body')):null;s.response={ok};
  legacyInputDispose?.();legacyInputDispose=null;s.answered=true;setPracticeActions(true);
  markAttempt(v,ok,q.mode);
  if(!ok)s.items.splice(Math.min(s.items.length,s.index+3),0,makeItem(v,q.mode));else s.score++;
  presentLegacyAnswer(q,ok,nextQ,force);
}
function presentLegacyAnswer(q,ok,next,silent=false,suppressSpeech=false){
  const s=session;s.answered=true;setPracticeActions(true);
  const counter=document.querySelector('#q-meta .training-badges .badge');if(counter)counter.textContent=(s.index+1)+' / '+s.items.length;
  document.querySelectorAll('#q-body input,.option,.letter,.built-letter').forEach(el=>{el.disabled=true;if(el.matches('input'))el.classList.add(ok?'correct':'wrong');});
  document.querySelectorAll('.option').forEach(btn=>{if(btn.dataset.correct==='1')btn.classList.add('correct');else if(btn.classList.contains('selected'))btn.classList.add('wrong');});
  stopPronunciation();if(!silent)playFeedbackSound(ok);
  if(!ok){const semanticVerb=q.custom&&q.v.verbNumber?verbs.find(v=>v.n===q.v.verbNumber):null;const dictionaryRecord=semanticVerb&&q.mode!=='verbForms'&&!s.semanticFormsV1&&window.KokoraActionArtwork?.detailsFor(q.v)?q.v:null;showAnswerCard(semanticVerb||q.v,!!semanticVerb||!q.custom,next,suppressSpeech,silent?120:800,dictionaryRecord);window.PageState?.checkpoint();return;}
  document.getElementById('q-feedback').innerHTML='';window.TrainingUI.showCorrect(document.getElementById('q-body'));
  advanceTimer=setTimeout(()=>{if(session===s&&s.answered)next(true);},650);window.PageState?.checkpoint();
}
function dontKnow(){if(session.answered)return;if(session.folder){checkFolderCurrent(true);return}checkCurrent(true)}
function nextQ(playSpeech=true){if(!session||!session.answered)return;session.index++;if(session.index>=session.items.length)finishSession();else renderQ(playSpeech)}
function giveHint(){
  if(!session||!session.items[session.index])return;
  const q=session.items[session.index],v=q.v;q.hintLevel=(q.hintLevel||0)+1;
  const partial=(w,n)=>{w=String(w||'').split('/')[0].trim();return n>=w.length?w:w.slice(0,n)+'_'.repeat(Math.max(0,w.length-n))};
  let text='';
  if(q.custom){
    if(q.mode==='voiceSpeak'){window.KokoraVoiceTraining?.showHint(q.hintLevel);if(session.wordStudy)saveWordSession();return;}
    if(q.mode==='verbForms'){const verb=verbs.find(item=>item.n===v.verbNumber);if(verb)text=`V2: ${partial(verb.past,q.hintLevel)} · V3: ${partial(verb.part,q.hintLevel)}`;}
    else if(q.mode==='customRuToEn'||q.mode==='customRuToEnWrite')text=partial(v.word,q.hintLevel);
    else if(q.mode==='customEnToRu'||q.mode==='customEnToRuWrite')text=partial(v.translation,q.hintLevel);
    else text=v.word;
  }else if(q.mode==='write')text=`V2: ${partial(v.past,q.hintLevel)} · V3: ${partial(v.part,q.hintLevel)}`;
  else if(q.mode==='letters'||q.mode==='cloze')text=partial(q.letterForm==='past'?v.past:v.part,q.hintLevel);
  else if(q.mode==='ruToEn')text=partial(v.inf,q.hintLevel);
  else if(q.mode==='enToRu')text=partial(v.ru,q.hintLevel);
  else text=partial(v.inf||v.word,q.hintLevel);
  document.getElementById('q-hint').textContent='Подсказка: '+text;
}
let speechTimer=null;
let speechGeneration=0;
let activeUtterance=null;
let currentAudio=null;
let currentAudioKey='';
function cancelSpeechQueue(force=false){
  const synth=window.speechSynthesis;
  const wasActive=activeUtterance||synth?.speaking||synth?.pending;
  activeUtterance=null;
  try{if(force||wasActive)synth?.cancel();}catch{}
}
function stopPronunciation(){
  speechGeneration++;clearTimeout(speechTimer);currentAudioKey='';
  if(currentAudio){currentAudio.onerror=null;currentAudio.pause();currentAudio.currentTime=0;}
  cancelSpeechQueue(true);
}
// Populate browser voices early, but read the current list again for each utterance.
try{window.speechSynthesis?.getVoices();}catch{}
function findVerbNumber(text){const t=normalize(text);const v=verbs.find(x=>normalize(x.inf)===t);return v?.n||null}
function playLocalAudio(n,onFailure){
  const src=typeof AUDIO_DATA!=='undefined'&&AUDIO_DATA[n];if(!src)return false;
  const generation=speechGeneration,key=String(n);
  try{
    const audio=currentAudio||new Audio();currentAudio=audio;currentAudioKey=key;
    const failed=()=>{
      if(speechGeneration!==generation||currentAudioKey!==key||window.document?.hidden)return;
      currentAudioKey='';audio.onerror=null;onFailure();
    };
    audio.src=src;audio.preload='auto';audio.volume=1;audio.onerror=failed;
    const play=audio.play();if(play&&typeof play.catch==='function')play.catch(failed);
    return true;
  }catch{currentAudioKey='';return false}
}
function fallbackSpeak(text,{hint=false,onUnavailable}={}){
  const synth=window.speechSynthesis;
  if(!synth||typeof SpeechSynthesisUtterance!=='function'){onUnavailable?.();return;}
  const parts=(Array.isArray(text)?text:[text]).filter(Boolean),generation=++speechGeneration;
  clearTimeout(speechTimer);cancelSpeechQueue();
  try{if(synth.paused)synth.resume?.();}catch{}
  const current=()=>generation===speechGeneration&&!window.document?.hidden;
  const say=index=>{
    if(!current()||index>=parts.length)return;
    let voices=[];try{voices=synth.getVoices()||[];}catch{}
    const candidates=window.CardSpeech.voiceCandidates?.(voices,hint)||[window.CardSpeech.chooseVoice(voices)||null];
    const attemptVoice=attempt=>{
      if(!current())return;
      if(attempt>=candidates.length){onUnavailable?.();return;}
      const voice=candidates[attempt];let utterance,started=false;
      const failure=({error}={})=>{
        if(!current()||(utterance&&activeUtterance!==utterance))return;
        activeUtterance=null;
        if(error==='canceled'||error==='interrupted')return;
        if(started||error==='not-allowed'){onUnavailable?.();return;}
        attemptVoice(attempt+1);
      };
      try{
        utterance=new SpeechSynthesisUtterance(String(parts[index]));
        utterance.lang=voice?.lang?.replace(/_/g,'-')||'en-US';utterance.rate=.95;utterance.pitch=1;utterance.volume=1;
        activeUtterance=utterance;
        if(voice)utterance.voice=voice;
        utterance.onstart=()=>{started=true;};
        utterance.onerror=failure;
        utterance.onend=()=>{
          if(!current()||activeUtterance!==utterance)return;
          activeUtterance=null;
          if(index+1<parts.length)speechTimer=window.setTimeout(()=>say(index+1),500);
        };
        synth.speak(utterance);
      }catch{failure();}
    };
    attemptVoice(0);
  };
  say(0);
}
function speak(text,force=false,options={}){
  if(window.document?.hidden||(!soundOn&&!force)||!text)return;
  if(currentAudio){currentAudio.onerror=null;currentAudio.pause();currentAudio.currentTime=0;}
  currentAudioKey='';
  if(options.allowRecording&&typeof text==='string'){
    const n=findVerbNumber(text);
    if(n){speechGeneration++;clearTimeout(speechTimer);cancelSpeechQueue();if(playLocalAudio(n,()=>fallbackSpeak(text,options)))return;}
  }
  fallbackSpeak(text,options);
}
function autoSpeakCurrent(text,delay=120){clearTimeout(speechTimer);if(window.document?.hidden||!soundOn||!text)return;speechTimer=window.setTimeout(()=>speak(text,false),delay)}
window.document?.addEventListener('visibilitychange',()=>{if(window.document.hidden)stopPronunciation()});
window.addEventListener?.('pagehide',stopPronunciation);
function autoSpeakForQuestion(q){if(!soundOn||!q)return;const mode=q.mode;const english=q.v?.inf||q.v?.word;if(!english)return;const modes=['write','letters','cloze','enToRu','listen','enToRuWrite','customEnToRu','customEnToRuWrite','customListen'];if(modes.includes(mode))autoSpeakCurrent(english)}
function playFeedbackSound(ok){window.TrainingSound.result(ok);}
function finishSession(animate=true){
  const total=session.items.length,score=session.score,folderId=session.folderId;
  const current=folderId?folderPercent(folderId):(session.group?groupPercent(session.group):0), before=session.startedPercent||0;
  const diff=current-before;
  const uniqueDone=session.folder?(session.completedIds?.size||0):score;
  const initial=session.folder?(session.initialCount||total):total;
  const retryCount=session.folder?Math.max(0,initial-uniqueDone):Math.max(0,total-score);
  const complete=uniqueDone>=initial;
  document.getElementById('result-celebration').innerHTML=window.TrainingUI.celebration(animate&&complete&&initial>0);
  document.getElementById('result-title').textContent=complete?'Супер!':'Так держать!';
  document.getElementById('result-text').innerHTML=session.folder?`<strong>${uniqueDone} из ${initial}</strong> слов закреплено`:`<strong>${score} из ${total}</strong> правильных ответов`;
  document.getElementById('result-grid').innerHTML=`<div class="result-box result-main"><span>${session.folder?'Закреплено':'Правильно'}</span><b>${session.folder?uniqueDone:score}</b></div><div class="result-box"><span>Осталось</span><b>${retryCount}</b></div><div class="result-box"><span>Прогресс</span><b>${current}%</b></div><div class="result-box"><span>Изменение</span><b class="${diff>0?'result-up':''}">${diff>0?'+'+diff+'%':diff===0?'—':'0%'}</b></div>`;
  document.getElementById('result-again').textContent=session.folder?'Продолжить тренировку':(retryCount?'Повторить сложные слова':'Продолжить');
  const retryButton=document.getElementById('result-retry');
  retryButton.hidden=!session.wordStudy||!session.initialIds?.some(id=>!session.completedIds?.has(id));
  const resultHome=document.getElementById('result-home');
  resultHome.textContent=session.folder?'В словарь':'К блокам';resultHome.href=session.folder?'#dictionary':'#all';
  show('result');
}
function semanticGroup(id){return window.VerbSemanticGroups.groups.find(g=>g.id===id)}
function visibleFolderWords(id){
  const categories=window.VocabularyCategories;
  const parent=categories?.topicPhraseParent?.(state,id);
  if(parent){
    const ready=categories?.readyPhraseFolderId?.(state);
    const theme=state.customFolders[parent].sourceBlock;
    return ready?visibleFolderWords(ready).filter(w=>window.KokoraPhrasePracticeTopics?.[w.sourceCardId]===theme):[];
  }
  id=categories?.phraseFolderId?.(state,id)||id;
  const group=semanticGroup(id),folder=state.customFolders?.[id];
  let records=group?group.words.split(' ').map(word=>verbs.find(v=>v.inf===word)).filter(Boolean).map(v=>({id:window.VerbVocabulary.wordId(v.n),verbNumber:v.n,preset:true})):window.VocabularyImport.visibleWords(state,id);
  records=window.KokoraAirport?.folderRecords(state,id,records)||records;
  const words=records.map(record=>window.VerbVocabulary.resolve(record,verbs,window.VocabularyPronunciation)).filter(Boolean);
  if(!folder?.managed&&!folder?.sourceBlock)return words;
  const key=window.KokoraVocabQuick?.recordKey||(w=>[w.word,w.translation].map(x=>String(x??'').normalize('NFKC').toLowerCase().replace(/ё/g,'е').replace(/[’‘]/g,"'").trim().replace(/\s+/g,' ')).join('\n'));
  const added=new Set(words.filter(w=>w.personalVocab).map(key));
  return words.filter(w=>w.personalVocab||!added.has(key(w)));
}
function dictionaryCategoryEntries(){
  const myId=state.myWordsFolder;
  return Object.entries(state.customFolders||{}).filter(([id,f])=>id===myId||(id!=='irregular'&&normalize(f.name)!=='мои слова'&&!window.VocabularyImport.isExcludedFolder(f)&&!window.VocabularyCategories?.isRetiredFolder?.(f)&&(!f.managed||visibleFolderWords(id).length||state.wordStudyV1?.sessions?.[id])));
}
function vocabularyReview(){if(!state.vocabularyReviewV1||typeof state.vocabularyReviewV1!=='object')state.vocabularyReviewV1={};return state.vocabularyReviewV1;}
function vocabularyBank(folderId){return visibleFolderWords(folderId).flatMap(v=>folderModes(folderId).map(mode=>({id:v.id+'::'+mode,mode,source:{id:v.id},v})));}
function dictionaryActionIcon(kind){
  const paths={
    edit:'<path d="m15 5 4 4M4 20l4.5-1 11-11a1.5 1.5 0 0 0 0-2.1l-1.4-1.4a1.5 1.5 0 0 0-2.1 0l-11 11L4 20Z"/>',
    folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
    remove:'<path d="m7 7 10 10M17 7 7 17"/>'
  };
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths[kind]+'</svg>';
}
function dictionaryVerbNote(record){
  const info=window.VerbVocabulary?.irregularDescriptor?.(record,verbs);
  return info?'<small class="vquick-irregular-note" title="'+htmlEscape(info.forms)+'">'+htmlEscape(info.text)+'</small>':'';
}
function airportCardDetails(v,compact=false){
  // The shared dictionary details renderer supports both existing airport artwork and stable action card IDs.
  const action=window.KokoraActionArtwork?.detailsFor(v);
  const item=action||window.KokoraAirport?.detailsFor(v);
  if(!item)return '';
  const art=item.image?'<img class="airport-vocab-image" src="'+htmlEscape(item.image)+'" alt="'+htmlEscape(v.word)+'" loading="lazy" decoding="async"'+(action?' data-action-artwork width="1152" height="768"':' width="1536" height="1024"')+'>':'';
  const content=(item.example?'<p lang="en">'+htmlEscape(item.example)+'</p>':'')+(item.exampleRu?'<p>'+htmlEscape(item.exampleRu)+'</p>':'')+(item.aliases?.length?'<p class="airport-vocab-note">Также: '+htmlEscape(item.aliases.join(' / '))+'</p>':'')+(item.note?'<p class="airport-vocab-note">'+htmlEscape(item.note)+'</p>':'');
  const lines=content?'<div class="airport-vocab-examples">'+content+'</div>':'';
  if(compact)return lines?'<details class="airport-vocab-details"><summary>'+art+'<span>Пример</span></summary>'+lines+'</details>':art;
  return '<figure class="airport-vocab-card">'+art+lines+'</figure>';
}
function dictionaryPhraseNote(record){
  const tag=window.KokoraPhraseTags?.[record.sourceCardId];
  return tag?'<small class="vquick-irregular-note" data-phrase-topic>'+htmlEscape(tag)+'</small>':'';
}
function renderTopicPhraseSection(phrases,open=false){
  if(!phrases.length)return '';
  const rows=phrases.map(v=>'<li><div><b>'+htmlEscape(v.word)+'</b><span>'+htmlEscape(v.translation)+'</span>'+dictionaryPhraseNote(v)+airportCardDetails(v,true)+'</div><button type="button" class="icon-btn listen-button" title="Прослушать" aria-label="Прослушать '+htmlEscape(v.word)+'" data-dict-speak="'+htmlEscape(v.word)+'">'+window.TrainingUI.icon('sound')+'</button></li>').join('');
  return '<details class="topic-phrases"'+(open?' open':'')+'><summary>Фразы по теме · '+phrases.length+'</summary><ul>'+rows+'</ul><button type="button" id="train-topic-phrases">Тренировать фразы</button></details>';
}
function showLegacyPhraseEntry(id,folders){
  const sessions=state.wordStudyV1?.sessions||{};
  if([id,'review:'+id,'retry:'+id].some(key=>sessions[key]?.items?.length))return true;
  const categories=window.VocabularyCategories;
  if(categories?.legacyPhraseSession?.(state,id,false)||categories?.legacyPhraseSession?.(state,id,true))return true;
  const activeThemes=new Set(folders.filter(f=>f.id!==id&&categories?.topicPhrasePracticeId?.(state,f.id)).map(f=>state.customFolders[f.id]?.sourceBlock));
  return visibleFolderWords(id).some(w=>!activeThemes.has(window.KokoraPhrasePracticeTopics?.[w.sourceCardId]));
}
function renderDictionaryGroups(folders,custom,card){
  const grid=document.getElementById('folders');
  const opened=new Set([...grid.querySelectorAll('details.dictionary-group[open]')].map(e=>e.dataset.group));
  const model=window.KokoraDictionaryGroups;
  if(!model){grid.innerHTML=folders.map(card).join('');return;}
  const parents=new Map();
  const loose=[];
  for(const f of folders){
    const id=model.groupId(custom[f.id]);
    if(!id)loose.push(f);
    else {if(!parents.has(id))parents.set(id,[]);parents.get(id).push(f);}
  }
  const shelves=model.groups.flatMap(([id,name,order])=>{
    const members=parents.get(id);if(!members?.length)return [];
    members.sort((a,b)=>order.indexOf(custom[a.id].sourceBlock)-order.indexOf(custom[b.id].sourceBlock));
    const show=opened.has(id)||members.some(f=>f.id===selectedFolder);
    return '<details class="dictionary-group" data-group="'+id+'"'+(show?' open':'')+'><summary><span class="dictionary-group-icon" aria-hidden="true">'+model.icon(id)+'</span><span class="dictionary-group-title">'+htmlEscape(name)+'</span><span class="dictionary-group-count" aria-hidden="true">'+members.length+'</span><span class="dictionary-group-arrow" aria-hidden="true"></span></summary><div class="dictionary-group-items">'+members.map(card).join('')+'</div></details>';
  });
  const primary=loose.filter(f=>f.system);
  const phraseId=window.VocabularyCategories?.readyPhraseFolderId?.(state);
  const phrases=loose.find(f=>f.id===phraseId);
  const personalFolders=loose.filter(f=>!f.system&&f.id!==phraseId&&!custom[f.id]?.managed);
  const phraseLink=phrases&&showLegacyPhraseEntry(phrases.id,folders)?'<button type="button" class="dictionary-phrases-entry" data-folder-card="'+htmlEscape(phrases.id)+'">Сохранённые фразы</button>':'';
  grid.innerHTML=[...primary.map(card),...shelves,...personalFolders.map(card),phraseLink].join('');
}
function renderDictionary(){
  document.getElementById('dict-save-result').hidden=true;
  const moved=window.VocabularyCategories?.apply(state);
  const parent=window.VocabularyCategories?.topicPhraseParent?.(state,selectedFolder);
  const now=parent||window.VocabularyCategories?.phraseFolderId?.(state,selectedFolder)||selectedFolder;
  if(moved||now!==selectedFolder){selectedFolder=now;save();}
  const custom=state.customFolders||{}; const myId=state.myWordsFolder;
  const selectedSemantic=semanticGroup(selectedFolder);
  document.getElementById('dict-tools').classList.toggle('semantic-tools',!!selectedSemantic);
  document.getElementById('folders').closest('.panel').classList.toggle('hidden',!!selectedSemantic);
  const dictionaryBack=document.querySelector('#dictionary [data-home]');
  dictionaryBack.textContent=selectedSemantic?'К группам глаголов':'К блокам';
  dictionaryBack.href=selectedSemantic?'#verbs':'#all';
  dictionaryBack.onclick=e=>handleNav(e,()=>window.englishPractice.navigate(selectedSemantic?'verbs':'all'));
  const folders=selectedSemantic?[{id:selectedSemantic.id,name:selectedSemantic.name,count:visibleFolderWords(selectedSemantic.id).length,managed:true}]:[{id:myId,name:'Личный словарь',count:visibleFolderWords(myId).length,built:false,system:true},...dictionaryCategoryEntries().filter(([id])=>id!==myId).map(([id,f])=>({id,name:f.name,count:visibleFolderWords(id).length,built:false,managed:!!f.managed||!!f.sourceBlock}))];
  if(!folders.some(f=>f.id===selectedFolder))selectedFolder=window.VerbVocabulary.defaultFolder(state);
  renderDictionaryGroups(folders,custom,f=>{const fp=folderPercent(f.id);return `<div class="folder-card ${selectedFolder===f.id?'selected':''}" data-folder-card="${f.id}" role="button" tabindex="0"><div class="folder-card-head"><h3>📁 ${htmlEscape(f.name)}</h3><span class="badge ${fp>=100?'good':''}">${fp}%</span></div><div class="muted">${countLabel(f.count)}</div><div class="progress"><div class="bar ${fp>=100?'good':''}" style="width:${fp}%"></div></div>${window.VocabularyImport.canDeleteFolder(state,f.id)?'<button class="folder-delete" data-delete-folder="'+f.id+'" title="Удалить папку" aria-label="Удалить папку">×</button>':''}</div>`});
  document.querySelectorAll('[data-folder-card]').forEach(card=>card.onclick=()=>{selectedFolder=card.dataset.folderCard;save();renderDictionary();requestAnimationFrame(()=>{document.getElementById('dict-title')?.closest('.panel')?.scrollIntoView({behavior:window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});});});
  document.querySelectorAll('[data-folder-card]').forEach(card=>card.onkeydown=e=>{
    if(e.target===card&&(e.key==='Enter'||e.key===' ')){e.preventDefault();card.click();}
  });
  document.querySelectorAll('[data-delete-folder]').forEach(b=>b.onclick=e=>{e.stopPropagation();openModal('confirm','Удалить папку?','Папка будет удалена.','deleteFolder',b.dataset.deleteFolder)});
  const title=folders.find(f=>f.id===selectedFolder)||folders[0];
  const selectedProgress=folderPercent(title.id);
  const selectedWords=visibleFolderWords(title.id);
  const selectedMastered=selectedWords.filter(v=>customStat(v.id).level>=2).length;
  document.getElementById('dict-title').textContent=title.name;
  document.getElementById('dict-progress').innerHTML=`<div class="dict-progress-line"><span>Прогресс</span><b>${selectedProgress}%</b></div><div class="progress"><div class="bar ${selectedProgress>=100?'good':''}" style="width:${selectedProgress}%"></div></div><div class="muted">Закреплено: ${selectedMastered} из ${selectedWords.length}</div>`;
  const step=Number(state.wordStudyV1?.step)||0;
  const readyWords=dueFolderWords(selectedWords,state.customStats,step).length;
  const phrasePractice=window.VocabularyCategories?.topicPhrasePracticeId?.(state,title.id);
  const topicPhrases=phrasePractice?visibleFolderWords(phrasePractice):[];
  const trainLabel=title.id===window.VocabularyCategories?.readyPhraseFolderId?.(state)?'Тренировать все фразы':'Продолжить тренировку';
  document.getElementById('dict-tools').innerHTML=`<div class="dictionary-training"><button class="primary" id="train-folder">${trainLabel}</button>${selectedSemantic?'<button type="button" id="add-to-current" class="vquick-add" aria-label="Найти и добавить слово" title="Найти и добавить слово">+</button>':''}</div><div class="dictionary-review"><strong>Пора повторить</strong><p>${readyWords?`Слов к повторению: ${readyWords}`:'Пока нечего повторять'}</p><button id="review-folder" ${readyWords?'':'disabled'}>Повторить</button></div>`;
  document.getElementById('train-folder').onclick=()=>startFolderTraining(false,title.id);
  if(!selectedSemantic&&title.id!==window.VocabularyCategories?.readyPhraseFolderId?.(state)&&
     selectedWords.some(v=>/^[a-z]{3,24}(?:'[a-z]+)?$/i.test(v.word)))
    window.KokoraVoiceTraining?.mountEntry(document.querySelector('#dict-tools .dictionary-training'));

  document.getElementById('review-folder').onclick=()=>startVocabularyReview(title.id);
  const semanticAdd=document.getElementById('add-to-current');
  if(semanticAdd)semanticAdd.onclick=()=>window.KokoraVocabQuick?.openSearch(title.id);
  const words=visibleFolderWords(title.id);
  if(custom[title.id]?.managed&&custom[title.id].sourceBlock==='Готовые фразы'){
    const order=['Объяснения и инструкции','Сложные ситуации','Изменения','Привычки'];
    const rank=w=>{const i=order.indexOf(window.KokoraPhraseTags?.[w.sourceCardId]);return i<0?order.length:i;};
    words.sort((a,b)=>rank(a)-rank(b));
  }

    const personal=words.some(v=>window.VocabularyImport.canManageWord(state,v.id));
    document.getElementById('dict-list').innerHTML='<div class="learn-table-wrap"><table class="learn-table vocabulary-table'+(personal?' has-personal':'')+'"><thead><tr><th>Слово</th><th>Перевод</th><th><span class="sr-only">Действия</span></th></tr></thead><tbody>'+words.map(v=>'<tr><td>'+ipaCell(v.word,v.ipa||window.VocabularyPronunciation.get(v.word))+'<small class="muted">'+wordStudyStatus(customStat(v.id))+'</small>'+dictionaryVerbNote(v)+dictionaryPhraseNote(v)+airportCardDetails(v,true)+'</td><td class="learn-translation">'+htmlEscape(v.translation)+'</td><td><div class="word-actions"><button type="button" class="icon-btn listen-button" title="Прослушать" aria-label="Прослушать '+htmlEscape(v.word)+'" data-dict-speak="'+htmlEscape(v.word)+'">'+window.TrainingUI.icon('sound')+'</button>'+(window.VocabularyImport.canManageWord(state,v.id)?'<button class="icon-btn small-action" data-edit-word="'+v.id+'" title="Редактировать" aria-label="Редактировать">'+dictionaryActionIcon('edit')+'</button><button class="icon-btn small-action" data-manage-word="'+v.id+'" title="Изменить папку" aria-label="Изменить папку">'+dictionaryActionIcon('folder')+'</button><button class="icon-btn small-action" data-delete-word="'+v.id+'" title="Удалить" aria-label="Удалить">'+dictionaryActionIcon('remove')+'</button>':'')+'</div></td></tr>').join('')+'</tbody></table></div>';
  if(selectedSemantic){document.getElementById('dict-list').innerHTML='<div class="learn-table-wrap"><table class="learn-table"><thead><tr><th>V1</th><th>V2</th><th>V3</th><th>Перевод</th><th></th></tr></thead><tbody>'+words.map(w=>{const v=verbs.find(x=>x.n===w.verbNumber);return `<tr><td>${ipaCell(v.inf,v.ipa)}<small class="muted">${wordStudyStatus(customStat(w.id))}</small>${dictionaryVerbNote(w)}</td><td>${ipaCell(v.past,v.pastIpa)}</td><td>${ipaCell(v.part,v.partIpa)}</td><td class="learn-translation">${htmlEscape(v.ru)}</td><td><button type="button" class="icon-btn listen-button" title="Прослушать три формы" aria-label="Прослушать ${htmlEscape(v.inf)}" data-dict-speak="${htmlEscape(v.inf)}" data-dict-verb="${v.n}">${window.TrainingUI.icon('sound')}</button></td></tr>`}).join('')+'</tbody></table></div>';}
  const phraseSection=renderTopicPhraseSection(topicPhrases,!!parent);
  if(phraseSection){
    document.getElementById('dict-list').insertAdjacentHTML('afterbegin',phraseSection);
    document.getElementById('train-topic-phrases').onclick=()=>startFolderTraining(false,phrasePractice);
  }
  document.querySelectorAll('[data-dict-speak]').forEach(b=>b.onclick=()=>speak(b.dataset.dictVerb?window.CardSpeech.formsParts(verbs.find(v=>v.n==b.dataset.dictVerb)):b.dataset.dictSpeak,true));
  document.querySelectorAll('[data-delete-word]').forEach(b=>b.onclick=()=>openModal('confirm','Удалить слово?','Слово будет удалено из этой папки.','deleteWord',b.dataset.deleteWord,title.id));
  document.querySelectorAll('[data-edit-word]').forEach(b=>b.onclick=()=>openModal('editWord','Редактировать слово',null,'editWord',b.dataset.editWord));
  document.querySelectorAll('[data-manage-word]').forEach(b=>b.onclick=()=>openModal('move','Перенести слово',null,'manageWord',b.dataset.manageWord,title.id));
  if(window.KokoraVocabQuick){
    const byId=new Map(words.map(w=>[w.id,w]));
    document.querySelectorAll('[data-manage-word]').forEach(b=>{
      const w=byId.get(b.dataset.manageWord);if(!w)return;
      const label=window.KokoraVocabQuick.membershipLabel(w);
      b.title=label;b.setAttribute('aria-label',label);
      b.onclick=()=>window.KokoraVocabQuick.openCategories(w,{reveal:window.KokoraVocabBridge.reveal});
    });
  }
}

function renderErrors(){
  const es=verbs.filter(v=>st(v).wrong>0).sort((a,b)=>st(b).wrong-st(a).wrong);
  const box=document.getElementById('error-list');
  if(!es.length){box.innerHTML='<div class="section-note">Ошибок пока нет.</div>';return;}
  box.innerHTML=`<div class="errors-summary"><div><b>${es.length}</b> ${pluralizeRu(es.length,'слово с ошибкой','слова с ошибками','слов с ошибками')}</div><button class="primary" id="train-all-errors">Тренировать все ошибки</button></div><div class="learn-table-wrap"><table class="learn-table"><thead><tr><th>V1 · Infinitive</th><th>V2 · Past Simple</th><th>V3 · Past Participle</th><th>Перевод</th><th>Ошибок</th></tr></thead><tbody>${es.map(v=>`<tr><td>${ipaCell(v.inf,v.ipa)}</td><td>${ipaCell(v.past,v.pastIpa===v.ipa?'':v.pastIpa)}</td><td>${ipaCell(v.part,v.partIpa===v.pastIpa?'':v.partIpa)}</td><td class="learn-translation">${htmlEscape(v.ru)}</td><td><span class="badge bad">${st(v).wrong}</span></td></tr>`).join('')}</tbody></table></div>`;
  document.getElementById('train-all-errors').onclick=()=>startMixed('errors',selectedGroup);
}
function customStat(id){state.customStats=state.customStats||{};return state.customStats[id]||(state.customStats[id]={level:0,wrong:0})}
function wordStudyStatus(s){
  const level=Number(s?.level)||0;
  return level>=3?'Выучено':level>=2?'Закреплено':level>=1||s?.introduced?'Знакомое':'Новое';
}
function planWordBatch(words,stats,step){
  const level=w=>Number(stats[w.id]?.level)||0;
  const current=words.filter(w=>level(w)<2);
  const review=words.filter(w=>level(w)>=2&&(Number(stats[w.id]?.attempts)||0)>0&&(!Number.isFinite(stats[w.id]?.nextReviewStep)||stats[w.id].nextReviewStep<=step));
  if(!current.length)return (review.length?review:words.slice().sort((a,b)=>(stats[a.id]?.nextReviewStep||0)-(stats[b.id]?.nextReviewStep||0))).slice(0,10);
  const reserve=Math.min(Math.max(2,10-current.length),review.length);
  return [...current.slice(0,10-reserve),...review.slice(0,reserve)];
}
function makeCustomItem(v,mode){return {v,mode,custom:true,hintLevel:0,letterForm:Math.random()<.5?'word':'cloze'}}
function acceptsWordMeaning(v,value){
  const answer=normalize(value),translation=normalize(v.translation);
  if(!answer)return false;
  if(answer===translation)return true;
  const byId=window.KokoraRussianAnswerVariants||{};
  const word=normalize(v.word),pattern=/\s+[–—-]\s+/;
  const stripNote=value=>normalize(String(value).split(';').map(part=>part.split(pattern)[0].trim()).join('; '));
  const matches=entry=>entry&&normalize(entry.word)===word&&(
    normalize(entry.translation).replace(pattern,' — ')===translation.replace(pattern,' — ')||
    entry.answers.some(part=>normalize(part)===translation)||
    stripNote(entry.translation)===translation
  );
  // Saved copies may not carry a catalogue ID; require the same English word
  // and a known translation so a custom definition keeps its own meaning.
  const preferred=byId[v.sourceCardId];
  const variants=matches(preferred)?preferred:Object.values(byId).find(matches);
  const candidates=variants?variants.answers:String(v.translation).split(v.verbNumber?/[,;]\s*/:/;\s*/);
  const choices=new Set(candidates.map(normalize).filter(Boolean));
  if(choices.has(answer))return true;
  const parts=answer.split(/[,;\/]/).map(normalize);
  return parts.length>1&&parts.every(part=>choices.has(part));
}
function phraseWordCount(value){return normalize(value).split(/\s+/).filter(Boolean).length}
function phraseFitsChoice(target,candidate){
  const n=phraseWordCount(target),m=phraseWordCount(candidate),delta=n>=7?2:1;
  return n<2||(m>=Math.max(2,n-delta)&&m<=n+delta);
}
function customOptions(v,kind){
  const en=kind==='word', source=en?v.word:v.translation, sourceWords=phraseWordCount(source);
  const related=visibleFolderWords(selectedFolder).filter(x=>!v.id||x.id!==v.id);
  const matches=x=>en?(normalize(x.word)===normalize(v.word)||(x.translation&&acceptsWordMeaning(v,x.translation))):acceptsWordMeaning(v,x.translation);
  const seen=new Set([normalize(source)]),pool=[];
  function append(text){
    const key=normalize(text);
    if(!key||seen.has(key)||(!en&&acceptsWordMeaning(v,text)))return;
    if(!phraseFitsChoice(source,text))return;
    seen.add(key);pool.push(text);
  }
  if(sourceWords>=2){
    // Use real, similarly shaped alternatives to make the answer depend on meaning.
    const prompts={
      KPM01:[['go up','stay flat','fall behind'],[]],
      KPM02:[['go down','stay flat','level off'],[]],
      KPM03:[['look for a solution','get around a problem','make a small mistake'],['поискать решение проблемы','обойти эту проблему','допустить небольшую ошибку']],
      KPM04:[['slip out of someone’s hands','pass from hand to hand','get into the right hands'],['выскользнуть у кого-то из рук','переходить из рук в руки','попасть в нужные руки']],
      KPM05:[['help someone through a difficult period','look back on a difficult period','put off a difficult decision'],['помочь кому-то в трудный период','вспоминать трудный период','отложить трудное решение']],
      KPM06:[['go back to the first question','skip over the last question','read out the next question'],['вернуться к первому вопросу','пропустить последний вопрос','прочитать следующий вопрос вслух']],
      KPM07:[['fall into a routine','go back to a routine','stick to a routine'],['привыкнуть к распорядку','вернуться к рутине','придерживаться привычного распорядка']],
      KPM08:[['show someone around a place','ask someone to explain the process','go through the process alone'],['показать кому-то новое место','попросить объяснить этот процесс','пройти весь процесс самостоятельно']],
      KPM09:[['pass by','start in','come from'],['пройти мимо','возникнуть в','прийти из']],
      KPM10:[['worry about many things','get used to a lot','talk about many things'],['многое обсудить','ко многому привыкнуть','многое забыть']],
      KPM11:[['prepare for a difficult period','help someone through a difficult period','avoid a difficult conversation'],['подготовиться к трудному периоду','помочь кому-то в трудный период','избежать трудного разговора']],
      KPM12:[['read aloud','skim over','write down'],['читать вслух','быстро пробежать глазами','записать целиком']]
    };
    const catalogue=window.VOCABULARY_READY||[];
    const card=(window.KOKORA_MOVEMENT_PHRASES||[]).find(w=>normalize(w.english)===normalize(v.word)&&normalize(w.russian)===normalize(v.translation));
    for(const text of shuffle(prompts[card?.id]?.[en?0:1]||[]))append(text);
    const rank=(text,boost)=>Math.abs(phraseWordCount(text)-sourceWords)*12+Math.abs(String(text).length-String(source).length)*.2-boost;
    const candidate=(x,weight)=>{const text=en?x.word:x.translation;return {text,score:rank(text,weight)};};
    if(pool.length<3){
      const acceptableEnglish=new Set((card?.aliases||[]).map(normalize));
      const isPhrase=x=>phraseFitsChoice(source,en?x.word:x.translation)&&!matches(x);
      const any=[...related.filter(isPhrase).map(x=>candidate(x,5)),
        ...catalogue.map(x=>({word:x.english,translation:x.russian})).filter(isPhrase).map(x=>candidate(x,0))];
      for(const row of shuffle(any).sort((a,b)=>a.score-b.score)){
        if(en&&acceptableEnglish.has(normalize(row.text)))continue;
        append(row.text);if(pool.length>=3)break;
      }
    }
  }else{
    const catalogue=window.VOCABULARY_READY||[];
    const firstTranslation=text=>normalize(text).split(/[;,/]|\s[–—-]\s/)[0].trim();
    const glossTokens=text=>normalize(text).split(/[;,/]|\s[–—-]\s/).map(x=>x.trim()).filter(Boolean);
    const english=normalize(v.word),gloss=firstTranslation(v.translation);
    const sourceCard=catalogue.find(x=>x.id===v.sourceCardId)||
      catalogue.find(x=>normalize(x.english)===english&&firstTranslation(x.russian)===gloss);
    const sourceFolder=state.customFolders?.[selectedFolder]?.sourceBlock||sourceCard?.managedBlock||sourceCard?.block;
    const cardById=new Map(catalogue.map(x=>[x.id,x]));
    // Only classify strong signals. In particular English nouns and Russian
    // short forms can be ambiguous, so unknown words are not ruled out.
    const type=x=>{
      const en=normalize(x.word),ru=firstTranslation(x.translation);
      if(x.verbNumber||/^to [a-z]/.test(en)||(/^[а-яё-]+(?:ть(?:ся)?|ти(?:сь)?|чь(?:ся)?)(?: |$)/u.test(ru)&&
        !/^(?:мать|память|кровать|печать|часть|нефть|смерть|честь|плоть|треть|сеть|рать|плеть|гать|жуть|путь)(?: |$)/u.test(ru)&&!/ость(?: |$)/u.test(ru)))return 'verb';
      if(/^[а-яё-]*(?:ый|ий|ая|яя|ое|ее|ые|ие)(?: |$)/u.test(ru)||
        (/^[а-яё-]+ой(?: |$)/u.test(ru)&&/(?:ный|ной|ской|вой|дой|шой|хой|стой)(?: |$)/u.test(ru))||
        /(?:ful|less|able|ible|ous)$/.test(en))return 'adjective';
      if(/^[а-яё-]+(?:ость|ство|ция|чок|ёнок)(?: |$)/u.test(ru)||/(?:tion|sion|ment|ness|ship|ism|ance|ence)$/.test(en)||/^(?:a|an) [a-z]/.test(en))return 'noun';
      if(/(?:ally|ishly|ously|ently|ively)$/.test(en)||/^(?:очень|всегда|никогда|иногда|часто|редко|наименее|вместе|быстро|медленно)$/.test(ru))return 'adverb';
      return '';
    };
    const sourceType=type(v),sourceGlosses=new Set([...glossTokens(v.translation),...(sourceCard?.ruAliases||[]).map(normalize)]);
    const englishAliases=new Set([english,...(sourceCard?.aliases||[]).map(normalize)]);
    const byFolder=related.map(x=>({x,card:cardById.get(x.sourceCardId),near:16}));
    const fullCatalogue=catalogue.map(c=>({x:{word:c.english,translation:c.russian,sourceCardId:c.id},card:c,near:0}));
    const irregular=verbs.map(x=>({x:{word:x.inf,translation:x.ru,verbNumber:x.n},card:null,near:0}));
    const ranked=shuffle([...byFolder,...fullCatalogue,...irregular].filter(({x,card})=>{
      const word=normalize(x.word),key=normalize(en?x.word:x.translation);
      return key&&!seen.has(key)&&!englishAliases.has(word)&&!(card?.aliases||[]).some(a=>englishAliases.has(normalize(a)))&&
        ![...glossTokens(x.translation),...(card?.ruAliases||[]).map(normalize)].some(a=>sourceGlosses.has(a));
    })).map(({x,card,near})=>{
      const text=en?x.word:x.translation,wordCount=phraseWordCount(en?text:firstTranslation(text)),actualCount=phraseWordCount(en?source:firstTranslation(source));
      const candidateType=type(x);
      const group=card?.managedBlock||card?.block;
      const shapePenalty=Math.abs(actualCount-wordCount)*15;
      const kind=sourceType&&candidateType?(candidateType===sourceType?14:-36):0;
      const groupBonus=sourceFolder&&group===sourceFolder?12:0;
      const lengthPenalty=Math.abs(normalize(en?text:firstTranslation(text)).length-normalize(en?source:firstTranslation(source)).length)*.35;
      return {x,text,score:near+kind+groupBonus-shapePenalty-lengthPenalty};
    }).sort((a,b)=>b.score-a.score);
    for(const {x,text} of ranked){
      if(seen.has(normalize(text))||acceptsWordMeaning(v,x.translation)||acceptsWordMeaning(x,v.translation))continue;
      append(text);if(pool.length>=3)break;
    }
  }
  return [source,...pool.slice(0,3)];
}
function folderAchievementTarget(count){if(count<=5)return 4;if(count<=10)return 3;return 2}
function folderPercent(folderId){
  if(folderId==='irregular')return percentFor(verbs);
  const words=visibleFolderWords(folderId);
  if(!words.length)return 0;
  return Math.round(words.reduce((sum,w)=>sum+Math.min(1,(customStat(w.id).level||0)/3),0)/words.length*100);
}
function folderModes(folderId){
  if(String(folderId).startsWith('meaning-'))return ['customRuToEn','verbForms','customEnToRu'];
  return folderId==='irregular'
    ? ['ruToEn','enToRu','ruToEnWrite','enToRuWrite','listen']
    : ['customRuToEn','customEnToRu','customRuToEnWrite','customEnToRuWrite'];
}
function makeFolderItem(v,folderId,mode){
  const modes=folderModes(folderId);
  return {v,mode:mode||modes[Math.floor(Math.random()*modes.length)],custom:folderId!=='irregular',retries:0};
}
function buildFolderItems(base,folderId){
  const modes=folderModes(folderId), rounds=[];
  for(let round=0;round<3;round++){
    rounds.push(shuffle(base).map((v,i)=>makeFolderItem(v,folderId,modes[(i+round)%modes.length])));
  }
  return rounds.flat();
}
function dueFolderWords(words,stats,step){
  return words.filter(w=>{const x=stats?.[w.id];return x?.level>=2&&x.attempts>0&&(!Number.isFinite(x.nextReviewStep)||x.nextReviewStep<=step);});
}
function wordStudyStoreKey(folderId,review=false){return review==='retry'?'retry:'+folderId:review?'review:'+folderId:folderId;}
function saveWordSession(){
  if(!session?.wordStudy)return;
  state.wordStudyV1=state.wordStudyV1||{step:0,sessions:{}};
  state.wordStudyV1.sessions=state.wordStudyV1.sessions||{};
  state.wordStudyV1.sessions[wordStudyStoreKey(session.folderId,session.kind==='folder-retry'?'retry':session.kind==='folder-review')]=encodeStudySession(session);
  save();
}
function startFolderTraining(mix=false, folderId=selectedFolder, reviewWeak=false, retryIds=null){
  selectedFolder=folderId||selectedFolder||'irregular';
  selectedFolder=window.VocabularyCategories?.phraseFolderId?.(state,selectedFolder)||selectedFolder;
  if(selectedFolder!=='irregular'){
    const store=state.wordStudyV1||(state.wordStudyV1={step:0,sessions:{}});
    store.sessions=store.sessions||{};
    const saved=store.sessions[wordStudyStoreKey(selectedFolder,reviewWeak)]||
      window.VocabularyCategories?.legacyPhraseSession?.(state,selectedFolder,reviewWeak);
    const restored=retryIds?null:decodeStudySession(saved);
    if(restored?.wordStudy&&restored.items[restored.index]){
      const answered=!!restored.answered,response=restored.response;
      session=restored;show('quiz');renderQFolder(false,answered);
      if(answered&&session.items[session.index].mode!=='studyWord'){
        session.answered=true;session.response=response;presentLegacyAnswer(session.items[session.index],response?.ok===true,nextFolderQ,true,true);
      }
      return;
    }
    const words=visibleFolderWords(selectedFolder),stats=state.customStats||{};
    let base=planWordBatch(words,stats,Number(store.step)||0);
    if(retryIds){const selected=new Set(retryIds);base=words.filter(w=>selected.has(w.id));}
    else if(reviewWeak)base=dueFolderWords(words,stats,Number(store.step)||0).slice(0,10);
    if(!base.length){show('dictionary');return;}
    const modes=folderModes(selectedFolder);let items=[];
    base.forEach((v,i)=>{
      if(!stats[v.id]?.introduced&&!(Number(stats[v.id]?.level)>0))items.push(makeFolderItem(v,selectedFolder,'studyWord'));
      items.push(makeFolderItem(v,selectedFolder,modes[i%modes.length]));
    });
    const formsTraining=String(selectedFolder).startsWith('meaning-');
    for(let round=1;round<3;round++)base.forEach((v,i)=>items.push(makeFolderItem(v,selectedFolder,formsTraining&&v.verbNumber&&round===2?'verbForms':modes[(i+round)%modes.length])));
    const categories=window.VocabularyCategories;
    const phrases=categories?.topicPhraseParent?.(state,selectedFolder)||selectedFolder===categories?.readyPhraseFolderId?.(state);
    if(!formsTraining&&!phrases&&!retryIds){
      if(!reviewWeak){
        if(window.KokoraVoiceTraining?.enabledForReview?.())items=window.KokoraVoiceTraining?.plan(items,{newWords:true})||items;
        else items=window.KokoraVoiceTraining?.plan(items)||items;
      }
      else if(window.KokoraVoiceTraining?.enabledForReview?.())items=window.KokoraVoiceTraining?.plan(items,{review:true})||items;
    }
    session={items,index:0,score:0,kind:retryIds?'folder-retry':reviewWeak?'folder-review':'folder',wordStudy:true,semanticFormsV1:String(selectedFolder).startsWith('meaning-'),group:selectedGroup,answered:false,folder:true,returnTo:'dictionary',folderId:selectedFolder,startedPercent:folderPercent(selectedFolder),initialCount:base.length,initialIds:base.map(v=>v.id),completedIds:new Set()};
    saveWordSession();show('quiz');renderQFolder();return;
  }
  const custom=state.customFolders||{};
  let base=selectedFolder==='irregular'?shuffle(verbs).slice(0,15):shuffle(visibleFolderWords(selectedFolder));
  if(reviewWeak){base=selectedFolder==='irregular'?shuffle(verbs.filter(v=>st(v).level<3)).slice(0,15):shuffle(visibleFolderWords(selectedFolder).filter(w=>customStat(w.id).level<3));}
  if(!base.length){renderDictionary();return;}
  const eligible=new Set(base.map(v=>v.id));
  const planned=selectedFolder==='irregular'?null:window.ReviewSchedule.select(vocabularyBank(selectedFolder).filter(q=>eligible.has(q.v.id)),vocabularyReview(),Date.now(),false,{step:legacyLearningStep()});
  const items=planned?planned.map(q=>makeFolderItem(q.v,selectedFolder,q.mode)):buildFolderItems(base,selectedFolder);
  session={items,index:0,score:0,kind:'folder',group:selectedGroup,answered:false,folder:true,mix:false,returnTo:'dictionary',folderId:selectedFolder,startedPercent:folderPercent(selectedFolder),initialCount:base.length,initialIds:base.map(v=>v.id||v.n),completedIds:new Set(),pending:base.length,completed:0,reviewed:0};
  save();show('quiz');renderQFolder();
}
function startVocabularyReview(folderId){
  if(folderId!=='irregular'){startFolderTraining(false,folderId,true);return;}
  selectedFolder=folderId;const planned=window.ReviewSchedule.select(vocabularyBank(folderId),vocabularyReview(),Date.now(),true,{step:legacyLearningStep()});
  if(!planned.length){renderDictionary();return;}
  const items=planned.map(q=>makeFolderItem(q.v,folderId,q.mode)),ids=new Set(planned.map(q=>q.v.id));
  session={items,index:0,score:0,kind:'folder-review',group:selectedGroup,answered:false,folder:true,returnTo:'dictionary',folderId,startedPercent:folderPercent(folderId),initialCount:ids.size,initialIds:[...ids],completedIds:new Set(),pending:ids.size,completed:0,reviewed:0};
  save();show('quiz');renderQFolder();
}
function renderQFolder(playSpeech=true,preserveGradedChoice=false){
  window.KokoraVoiceTraining?.dispose();
  legacyInputDispose?.();legacyInputDispose=null;stopPronunciation();setPracticeActions(false);
  const current=session,q=current.items[current.index],v=q.v;
  if(q.mode==='voiceSpeak'&&!preserveGradedChoice&&!window.KokoraVoiceTraining?.readyForCard())
    q.mode=q.voiceFallback||'customRuToEnWrite';
  const choiceKind=q.mode==='customRuToEn'?'word':q.mode==='customEnToRu'?'translation':'';
  const choices=choiceKind?customOptions(v,choiceKind):null;
  // Very long learner-entered phrases sometimes have no comparable distractors.
  // Keep the same item and scoring, but test it in writing rather than give it away.
  if(!preserveGradedChoice&&choices&&phraseWordCount(choices[0])>=2&&choices.length<4)q.mode+='Write';
  session.answered=false;
  const parent=window.VocabularyCategories?.topicPhraseParent?.(state,session.folderId||selectedFolder);
  const folderName=parent?'Фразы по теме: '+state.customFolders[parent].name:
    semanticGroup(selectedFolder)?.name||state.customFolders?.[selectedFolder]?.name||(selectedFolder==='irregular'?'Неправильные глаголы':'Мои слова');
  document.getElementById('q-meta').innerHTML=`<div class="training-heading">${htmlEscape(folderName)}</div><div class="training-badges"><span class="badge">${session.index+1} / ${session.items.length}</span><span class="badge">${folderPercent(session.folderId)}% прогресс</span></div>`;
  document.getElementById('q-bar').style.width=(session.index/session.items.length*100)+'%';
  document.getElementById('q-feedback').innerHTML=''; document.getElementById('q-hint').textContent='';
  document.getElementById('q-word').textContent=''; document.getElementById('q-ipa').textContent=''; document.getElementById('q-ru').textContent='';
  document.getElementById('sound-btn').classList.add('hidden');
  if(q.mode==='studyWord'){
    document.getElementById('q-mode').textContent='Запомни слово';
    const verb=semanticGroup(session.folderId)&&v.verbNumber?verbs.find(item=>item.n===v.verbNumber):null;
    const speech=verb?window.CardSpeech.formsParts(verb):v.word;
    document.getElementById('q-body').innerHTML=answerCardHtml(verb||v,!!verb);
    setPracticeActions(true);
    const controls=document.getElementById('review-controls');controls.innerHTML=window.TrainingUI.reviewActions({soundId:'ac-sound',nextId:'ac-next'});controls.hidden=false;
    document.getElementById('ac-sound').onclick=()=>speak(speech,true);
    const next=document.getElementById('ac-next');next.onclick=()=>{customStat(v.id).introduced=true;session.index++;saveWordSession();renderQFolder();};next.focus({preventScroll:true});
    if(playSpeech)autoSpeakCurrent(speech);
    window.PageState?.activate('legacy');positionMobileQuestion();return;
  }
  let title='',body='';
  if(q.mode==='voiceSpeak'){
    document.getElementById('q-mode').textContent='Скажи по-английски';
    document.getElementById('q-word').textContent=v.translation;
    const voiceBody=document.getElementById('q-body');
    if(preserveGradedChoice){voiceBody.replaceChildren();return;}
    const valid=()=>session===current&&!current.answered&&current.items[current.index]===q&&currentView==='quiz';
    window.KokoraVoiceTraining.mount({body:voiceBody,word:v.word,hintLevel:q.hintLevel||0,beforeStart:stopPronunciation,
      onCorrect:()=>{if(valid())checkFolderCurrent(false,true);},
      onUnrecognized:()=>{if(valid()){current.answered=true;current.response={unrecognized:true};nextFolderQ(false);}},
      onFallback:()=>{if(valid()){q.mode=q.voiceFallback||'customRuToEnWrite';q.hintLevel=0;saveWordSession();renderQFolder(false);}}
    });
    window.PageState?.activate('legacy');positionMobileQuestion();return;
  }
  if(q.mode==='verbForms'){
    title='Укажи 2-ю и 3-ю форму'; document.getElementById('q-word').textContent=v.word; document.getElementById('q-ru').textContent=v.translation; body=writeTask(v);
  }else if(q.mode==='ruToEn'){
    title='Переведи на английский'; document.getElementById('q-ru').innerHTML=`<div class="translation-word">${htmlEscape(v.ru)}</div>`; body=translationRuToEnWord(v);
  }else if(q.mode==='enToRu'){
    title='Переведи на русский'; document.getElementById('q-word').textContent=v.inf; body=translationEnToRu(v); document.getElementById('sound-btn').classList.remove('hidden');
  }else if(q.mode==='ruToEnWrite'){
    title='Напиши по-английски'; document.getElementById('q-ru').innerHTML=`<div class="translation-word">${htmlEscape(v.ru)}</div>`; body=`<div class="single-answer compact-answer"><input id="ans-folder" autocomplete="off" spellcheck="false" aria-label="Ответ"></div>`;
  }else if(q.mode==='enToRuWrite'){
    title='Напиши перевод'; document.getElementById('q-word').textContent=v.inf; body=`<div class="single-answer compact-answer"><input id="ans-folder" autocomplete="off" spellcheck="false" aria-label="Ответ"></div>`; document.getElementById('sound-btn').classList.remove('hidden');
  }else if(q.mode==='listen'){
    title='Какое слово ты слышишь?'; body=`<div class="listen-box"><div class="listen-icon">🔊</div><div class="option-list">${optionSet(v.inf,pickOthers(v,'listen').map(x=>x.inf))}</div></div>`; document.getElementById('sound-btn').classList.remove('hidden');
  }else if(q.mode==='customRuToEn'){
    title='Переведи на английский'; document.getElementById('q-ru').innerHTML=`<div class="translation-word">${htmlEscape(v.translation)}</div>`; body=`<div class="option-list">${optionSet(v.word,choices.slice(1))}</div>`;
  }else if(q.mode==='customEnToRu'){
    title='Переведи на русский'; document.getElementById('q-word').textContent=v.word; body=`<div class="option-list">${optionSet(v.translation,choices.slice(1))}</div>`; document.getElementById('sound-btn').classList.remove('hidden');
  }else if(q.mode==='customRuToEnWrite'){
    title='Напиши по-английски'; document.getElementById('q-ru').innerHTML=`<div class="translation-word">${htmlEscape(v.translation)}</div>`; body=`<div class="single-answer compact-answer"><input id="ans-folder" autocomplete="off" spellcheck="false" aria-label="Ответ"></div>`;
  }else if(q.mode==='customEnToRuWrite'){
    title='Напиши перевод'; document.getElementById('q-word').textContent=v.word; body=`<div class="single-answer compact-answer"><input id="ans-folder" autocomplete="off" spellcheck="false" aria-label="Ответ"></div>`; document.getElementById('sound-btn').classList.remove('hidden');
  }else{
    title='Какое слово ты слышишь?'; body=`<div class="listen-box"><div class="listen-icon">🔊</div><div class="option-list">${optionSet(v.word,customOptions(v,'word').slice(1))}</div></div>`; document.getElementById('sound-btn').classList.remove('hidden');
  }
  document.getElementById('q-mode').textContent=title; document.getElementById('q-body').innerHTML=body; bindOptions(); bindInputs();
  if(playSpeech)autoSpeakForQuestion(q);window.PageState?.activate('legacy');positionMobileQuestion();
}
function checkFolderCurrent(force=false,spoken=false){
  const s=session;if(!s||s.answered)return;
  const q=s.items[s.index],v=q.v,a=currentAnswers();let ok=!force&&spoken&&q.mode==='voiceSpeak';
  if(q.mode==='voiceSpeak')window.KokoraVoiceTraining?.finish();
  if(!force){
    if(q.mode==='verbForms'){const verb=verbs.find(item=>item.n===v.verbNumber);ok=!!verb&&accepted(a.v2,verb.past)&&accepted(a.v3,verb.part);}
    else if(['customRuToEn','customEnToRu','customListen','ruToEn','enToRu','listen'].includes(q.mode))ok=document.querySelector('.option.selected')?.dataset.correct==='1';
    else if(q.mode==='customRuToEnWrite')ok=normalize(a.folder)===normalize(v.word)||window.KokoraAirport?.acceptsEnglish(v,a.folder)===true;
    else if(q.mode==='customEnToRuWrite')ok=acceptsWordMeaning(v,a.folder);
    else if(q.mode==='ruToEnWrite')ok=acceptsInf(v,a.folder);
    else if(q.mode==='enToRuWrite')ok=normalize(a.folder)===normalize(v.ru);
  }
  q.savedDraft=window.PageState?window.TrainingUI.captureDraft(document.getElementById('q-body')):null;s.response={ok};
  legacyInputDispose?.();legacyInputDispose=null;s.answered=true;setPracticeActions(true);
  if(ok)s.score++;
  if(q.custom){const cs=customStat(v.id);cs.attempts=(cs.attempts||0)+1;logActivity();if(ok){cs.level=Math.min(3,(cs.level||0)+1);cs.streak=(cs.streak||0)+1}else{cs.wrong=(cs.wrong||0)+1;cs.level=0;cs.streak=0}if(cs.level>=3)s.completedIds?.add(v.id);}
  else{markAttempt(v,ok,q.mode);if(mastered(v))s.completedIds?.add(v.n);}
  if(q.custom&&s.wordStudy){const store=state.wordStudyV1||(state.wordStudyV1={step:0,sessions:{}});store.step=(Number(store.step)||0)+1;const cs=customStat(v.id);cs.nextReviewStep=store.step+(ok&&cs.level>=3?15:3);}
  else if(q.custom){const key=v.id+'::'+q.mode;vocabularyReview()[key]=window.ReviewSchedule.record(vocabularyReview()[key],{now:Date.now(),step:legacyLearningStep(),ok,hint:!!q.hintLevel});}
  save();
  if(!ok && (s.wordStudy || !q.custom || s.items.length-s.index-1>=3)){q.retries=(q.retries||0)+1;const retry=makeFolderItem(v,s.folderId,q.custom?(q.mode==='voiceSpeak'?(q.voiceFallback||'customRuToEnWrite'):q.mode):undefined);retry.retries=q.retries;s.items.splice(Math.min(s.items.length,s.index+4+Math.floor(Math.random()*3)),0,retry);}
  if(s.wordStudy)saveWordSession();
  presentLegacyAnswer(q,ok,nextFolderQ,force);
}
function nextFolderQ(playSpeech=true){if(!session||!session.answered)return;session.index++;session.answered=false;if(session.wordStudy){if(session.index>=session.items.length){delete state.wordStudyV1.sessions[wordStudyStoreKey(session.folderId,session.kind==='folder-retry'?'retry':session.kind==='folder-review')];save();}else saveWordSession();}if(session.index>=session.items.length)finishSession();else renderQFolder(playSpeech)}

let disposeModalKeyboard;
function openModal(type,title,message,action,arg1,arg2){
  if((type==='editWord'||type==='move'||action==='deleteWord')&&!window.VocabularyImport.canManageWord(state,arg1))return;
  if(action==='deleteFolder'&&!window.VocabularyImport.canDeleteFolder(state,arg1))return;
  const back=document.getElementById('modal-backdrop'),content=document.getElementById('modal-content');
  document.getElementById('modal-title').textContent=title||'';
  back.dataset.type=type;back.dataset.action=action||'';back.dataset.arg1=arg1||'';back.dataset.arg2=arg2||'';
  if(type==='folder'){content.innerHTML='<label>Название папки<input id="modal-folder-name" autocomplete="off"></label>';document.getElementById('modal-ok').textContent='Создать';}
  else if(type==='word'){content.innerHTML='<label>Слово<input id="modal-word" autocomplete="off"></label><label style="margin-top:12px">Перевод<input id="modal-translation" autocomplete="off"></label>';document.getElementById('modal-ok').textContent='Добавить';}
  else if(type==='editWord'){const wordId=arg1,custom=state.customFolders||{};let word=null;for(const f of Object.values(custom)){const w=(f.words||[]).find(x=>x.id===wordId);if(w){word=w;break}}content.innerHTML=`<label>Слово<input id="modal-word" autocomplete="off" value="${htmlEscape(word?.word||'')}"></label><label style="margin-top:12px">Перевод<input id="modal-translation" autocomplete="off" value="${htmlEscape(word?.translation||'')}"></label>`;document.getElementById('modal-ok').textContent='Сохранить';back.dataset.wordId=wordId;}
  else if(type==='move'){
    const wordId=arg1,currentFolder=arg2,custom=state.customFolders||{};
    const word=(custom[currentFolder]?.words||[]).find(w=>w.id===wordId);
    const memberships=[];for(const [id,f] of Object.entries(custom)){if((f.words||[]).some(w=>w.id===wordId))memberships.push(id)}
    content.innerHTML=`<div class="modal-message">${htmlEscape(word?.word||'Слово')}<br><span class="muted">Выбери папки, в которых оно должно остаться.</span></div><div class="folder-checks">${Object.entries(custom).filter(([,f])=>!window.VocabularyImport.isExcludedFolder(f)).map(([id,f])=>`<label><input type="checkbox" data-move-folder="${id}" ${memberships.includes(id)?'checked':''}> ${htmlEscape(f.name)}</label>`).join('')}</div>`;
    document.getElementById('modal-ok').textContent='Сохранить';
    back.dataset.wordId=wordId;back.dataset.currentFolder=currentFolder;
  }
  else {content.innerHTML=`<div class="modal-message">${htmlEscape(message||'')}</div>`;document.getElementById('modal-ok').textContent='Удалить';}
  disposeModalKeyboard?.();disposeModalKeyboard=null;
  back.classList.remove('hidden');
  const fields=[...content.querySelectorAll('input:not([type]),input[type=text],textarea')];
  if(fields.length&&window.matchMedia?.('(pointer: coarse)').matches){
    const languageForField=field=>field.id==='modal-word'?'en':'ru';
    const ok=document.getElementById('modal-ok');
    disposeModalKeyboard=window.EnglishKeyboard?.attach(fields,ok,languageForField(fields[0]),{
      ...window.KokoraVocabQuick?.keyboardOptions,parent:back,autoScroll:false,languageForField,
      onDone:field=>{const next=fields[fields.indexOf(field)+1];if(next)next.focus();else ok.click();}
    });
    fields[0].focus({preventScroll:true});
  }
}
function closeModal(){disposeModalKeyboard?.();disposeModalKeyboard=null;document.getElementById('modal-backdrop').classList.add('hidden')}
function addFolder(){openModal('folder','Новая папка')}
function addWord(){if(selectedFolder==='irregular'||state.customFolders?.[selectedFolder]?.managed||state.customFolders?.[selectedFolder]?.sourceBlock){selectedFolder=state.myWordsFolder;save();renderDictionary()}openModal('word','Добавить слово')}
function modalConfirm(){
  const back=document.getElementById('modal-backdrop'),type=back.dataset.type,action=back.dataset.action;
  if((type==='editWord'||type==='move'||action==='deleteWord')&&!window.VocabularyImport.canManageWord(state,type==='editWord'||type==='move'?back.dataset.wordId:back.dataset.arg1)){closeModal();return;}
  if(type==='folder'){const name=(document.getElementById('modal-folder-name')?.value||'').trim().replace(/\s+/g,' ');if(!name)return;state.customFolders=state.customFolders||{};const id='f_'+Date.now();state.customFolders[id]={name,words:[]};selectedFolder=id;save();closeModal();renderDictionary();return}
  if(type==='word'){const word=document.getElementById('modal-word')?.value.trim(),translation=document.getElementById('modal-translation')?.value.trim();if(!word||!translation)return;state.customFolders=state.customFolders||{};const target=selectedFolder==='irregular'||state.customFolders?.[selectedFolder]?.managed||state.customFolders?.[selectedFolder]?.sourceBlock?state.myWordsFolder:selectedFolder;state.customFolders[target]=state.customFolders[target]||{name:'Мои слова',words:[]};state.customFolders[target].words.push({id:'w_'+Date.now(),word,translation});save();closeModal();renderDictionary();return}
  if(type==='editWord'){const wordId=back.dataset.wordId,word=document.getElementById('modal-word')?.value.trim(),translation=document.getElementById('modal-translation')?.value.trim();if(!word||!translation)return;const custom=state.customFolders||{};for(const f of Object.values(custom)){for(const w of (f.words||[])){if(w.id===wordId){w.word=word;w.translation=translation}}}state.customFolders=custom;save();closeModal();renderDictionary();return}
  if(type==='move'){const wordId=back.dataset.wordId,currentFolder=back.dataset.currentFolder,custom=state.customFolders||{};const selected=[...back.querySelectorAll('[data-move-folder]:checked')].map(x=>x.dataset.moveFolder);
    if(!selected.length){const m=back.querySelector('.modal-message .muted');if(m)m.textContent='Выбери хотя бы одну папку или удали слово корзиной.';return}
    let word=null;for(const f of Object.values(custom)){const w=(f.words||[]).find(x=>x.id===wordId);if(w){word=w;break}}
    if(word){for(const f of Object.values(custom))f.words=(f.words||[]).filter(x=>x.id!==wordId);for(const id of selected){if(!custom[id])continue;custom[id].words=custom[id].words||[];custom[id].words.push({...word})}}
    state.customFolders=custom;save();closeModal();renderDictionary();return}
  if(type==='confirm'){if(action==='deleteFolder'){if(!window.VocabularyImport.canDeleteFolder(state,back.dataset.arg1)){closeModal();return;}const custom=state.customFolders||{};delete custom[back.dataset.arg1];state.customFolders=custom;selectedFolder=state.myWordsFolder||'irregular';save();closeModal();renderDictionary()}else if(action==='deleteWord'){const custom=state.customFolders||{},folder=custom[back.dataset.arg2];if(folder)folder.words=(folder.words||[]).filter(w=>w.id!==back.dataset.arg1);state.customFolders=custom;save();closeModal();renderDictionary()}else closeModal()}
}

const nav=id=>document.getElementById(id);
function isPlainNavClick(e){return !e||(!e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey);}
function handleNav(e,action){if(!isPlainNavClick(e))return;e?.preventDefault();action();}

nav('nav-home').onclick=e=>handleNav(e,()=>{if(window.englishPractice)window.englishPractice.navigate('all');else show('home');window.scrollTo({top:0,behavior:'smooth'});});
nav('dontknow').onclick=dontKnow;
nav('hint-btn').onclick=giveHint;
nav('sound-btn').onclick=()=>speak(session.items[session.index].v.word||session.items[session.index].v.inf,true);
nav('add-folder').onclick=addFolder;
nav('add-word').onclick=addWord;
nav('result-again').onclick=()=>{if(session&&session.folder)startFolderTraining(false,session.folderId);else if(session&&session.kind==='review')startReview();else startMixed('new')};
nav('result-retry').onclick=()=>{if(session?.wordStudy)startFolderTraining(false,session.folderId,false,session.initialIds.filter(id=>!session.completedIds?.has(id)));};
nav('result-home').onclick=e=>handleNav(e,()=>{if(session&&session.folder){show('dictionary');window.scrollTo({top:0,behavior:'smooth'});}else{show('home');window.scrollTo({top:0,behavior:'smooth'});}});
nav('finish-training').onclick=()=>{if(session){session.answered=true;const target=session.folder?'dictionary':'home';show(target);window.scrollTo({top:0,behavior:'smooth'});}};
nav('scroll-top').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
window.addEventListener('scroll',()=>{const b=document.getElementById('scroll-top');if(b)b.classList.toggle('show',window.scrollY>650)},{passive:true});
nav('study-btn').onclick=e=>handleNav(e,startStudy);
nav('home-open-dict').onclick=e=>handleNav(e,()=>{if(semanticGroup(selectedFolder))selectedFolder=window.VerbVocabulary.defaultFolder(state);show('dictionary');window.scrollTo({top:0,behavior:'smooth'})});
nav('home-personal-dict').onclick=e=>handleNav(e,()=>{selectedFolder=state.myWordsFolder;show('dictionary');window.scrollTo({top:0,behavior:'smooth'})});
nav('continue-btn').onclick=()=>startMixed(groupPercent(selectedGroup)>=100?'groupRepeat':'new',selectedGroup);
nav('learn-start').onclick=()=>startMixed('new',selectedGroup);
nav('learn-finish').onclick=()=>{show('home');window.scrollTo({top:0,behavior:'smooth'});};
const soundToggle=document.getElementById('sound-toggle');
const themeToggle=document.getElementById('theme-toggle');
function renderThemeToggle(){const dark=theme==='dark';document.documentElement.dataset.theme=theme;themeToggle.setAttribute('aria-pressed',String(dark));themeToggle.title=dark?'Переключить на светлую тему':'Переключить на тёмную тему';themeToggle.classList.toggle('is-dark',dark);}
themeToggle.onclick=()=>{theme=theme==='dark'?'light':'dark';save();renderThemeToggle();};
renderThemeToggle();
function renderSoundToggle(){soundToggle.setAttribute('aria-pressed',String(soundOn));soundToggle.title=soundOn?'Выключить звуковые эффекты':'Включить звуковые эффекты';soundToggle.setAttribute('aria-label',soundToggle.title);soundToggle.classList.toggle('is-on',soundOn);}
soundToggle.onclick=()=>{soundOn=!soundOn;if(!soundOn)stopPronunciation();state.soundOn=soundOn;save();renderSoundToggle()};
renderSoundToggle();
nav('modal-cancel').onclick=closeModal;
nav('modal-ok').onclick=modalConfirm;
document.getElementById('modal-backdrop').onclick=e=>{if(e.target.id==='modal-backdrop')closeModal()};
show('home');
if('serviceWorker' in navigator && location.protocol!=='file:'){window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}))}
document.querySelectorAll('.mini-row').forEach(r=>{const b=r.querySelector('button'),w=r.querySelector('b');if(b&&w)b.onclick=()=>speak(w.textContent,true)});
document.addEventListener('keydown',e=>{const c=e.target;if(c&&c.matches&&c.matches('[data-folder-card]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(!e.repeat){window.TrainingSound.click();c.click()}}});
let cardS=null;
function cardWords(type,id){
  if(type==='group')return groupVerbs(selectedGroup).map(v=>({irr:true,v}));
  if(id==='irregular'){const open=verbs.filter(v=>!mastered(v));return shuffle(open.length?open:verbs).slice(0,15).map(v=>({irr:true,v}))}
  return visibleFolderWords(id).map(v=>({irr:false,v}));
}
function formsBlock(v){const c=(w,i,l)=>`<div class="card-form"><small>${l}</small><b>${htmlEscape(w)}</b>${i?`<i>/${htmlEscape(i)}/</i>`:''}</div>`;return `<div class="card-forms">${c(v.inf,v.ipa,'V1')}${c(v.past,v.pastIpa||(v.past===v.inf?v.ipa:''),'V2')}${c(v.part,v.partIpa||(v.part===v.past?v.pastIpa:v.part===v.inf?v.ipa:''),'V3')}</div>`}
function answerCardHtml(v,irr){const ru=irr?v.ru:v.translation,en=irr?v.inf:v.word,ipa=irr?'':v.ipa||window.VocabularyPronunciation.get(v.word);return `<div class="flashcard static"><div class="card-main">${htmlEscape(irr?ru:en)}</div>${irr?formsBlock(v):`<div class="card-sub">${htmlEscape(ru)}</div>${ipa?`<div class="learn-ipa">/${htmlEscape(ipa)}/</div>`:''}${airportCardDetails(v)}`}</div>`}
function showAnswerCard(v,irr,next,suppressSpeech=false,delay=800,dictionaryRecord=null){
  clearTimeout(advanceTimer);legacyInputDispose?.();legacyInputDispose=null;stopPronunciation();setPracticeActions(true);
  for(const id of ['q-word','q-ipa','q-ru','q-feedback','q-hint'])document.getElementById(id).innerHTML='';
  document.getElementById('q-mode').textContent='Запомни слово';
  document.getElementById('q-body').innerHTML=window.TrainingUI.reviewCard({material:irr?v.ru:v.word,language:irr?'ru':'en',translation:irr?'':v.translation,detailsHTML:irr?formsBlock(v)+(dictionaryRecord?airportCardDetails(dictionaryRecord):''):airportCardDetails(v),explanation:irr?'Вторая форма используется в Past Simple; третья — в конструкциях Perfect и пассивном залоге.':'',soundId:'ac-sound',nextId:'ac-next',neutral:true,actions:false});
  const controls=document.getElementById('review-controls');controls.innerHTML=window.TrainingUI.reviewActions({soundId:'ac-sound',nextId:'ac-next'});controls.hidden=false;
  const text=irr?window.CardSpeech.formsParts(v):v.word;
  document.getElementById('ac-sound').onclick=()=>speak(text,true);
  const advance=document.getElementById('ac-next');advance.onclick=()=>{stopPronunciation();next();};advance.focus({preventScroll:true});
  document.getElementById('sound-btn').classList.add('hidden');if(!suppressSpeech)autoSpeakCurrent(text,delay);
}
function startCards(type,id){const items=cardWords(type,id);if(!items.length){show('dictionary');return}cardS={type,id,items,i:0,back:type==='group'?'learn':'dictionary'};show('cards');renderCard();window.scrollTo({top:0})}
function renderCard(playSpeech=true){
  stopPronunciation();
  const s=cardS;if(!s)return;const n=s.items.length;
  const box=document.getElementById('cards-body'),act=document.getElementById('cards-actions');act.classList.add('training-footer');const on=(id,f)=>{const e=document.getElementById(id);if(e)e.onclick=f},exit=()=>{show(s.back);window.scrollTo({top:0})};
  document.getElementById('cards-bar').style.width=(Math.min(s.i,n)/n*100)+'%';
  document.getElementById('cards-meta').innerHTML=`<div class="training-heading">Карточки</div><div class="training-badges"><span class="badge">${Math.min(s.i+1,n)} / ${n}</span></div>`;
  if(s.i>=n){
    box.innerHTML='<div class="card-done"><div class="result-mark">✓</div><h2>Все карточки просмотрены</h2><div class="muted">Теперь проверь себя в тренировке.</div></div>';
    act.innerHTML='<button class="exit-training" id="card-exit">Назад</button><div class="answer-controls"><button class="primary" id="card-test">Проверить себя</button></div>';
    on('card-test',()=>s.type==='group'?startMixed('new',selectedGroup):startFolderTraining(false,s.id));on('card-exit',exit);return;
  }
  const it=s.items[s.i],en=it.irr?window.CardSpeech.formsParts(it.v):it.v.word;
  box.innerHTML=answerCardHtml(it.v,it.irr);
  act.innerHTML=`<button id="card-exit" class="exit-training">Закончить</button><div class="answer-controls">${s.i?'<button id="card-prev" class="small-action">Назад</button>':''}<button class="icon-btn" id="card-sound" title="Прослушать" aria-label="Прослушать"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg></button><button class="primary" id="card-next" type="button">Продолжить</button></div>`;
  on('card-prev',()=>{s.i--;renderCard()});on('card-next',()=>{s.i++;renderCard()});on('card-sound',()=>speak(en,true));on('card-exit',exit);
  if(playSpeech)autoSpeakCurrent(en);document.getElementById('card-next').focus({preventScroll:true});
}
nav('learn-cards').onclick=()=>startCards('group');
function dayKey(d=new Date()){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function logActivity(){state.activity=state.activity||{};const k=dayKey();state.activity[k]=(state.activity[k]||0)+1;const ks=Object.keys(state.activity).sort();while(ks.length>90)delete state.activity[ks.shift()]}
function streakDays(){const act=state.activity||{};const d=new Date();let n=0;if(!act[dayKey(d)])d.setDate(d.getDate()-1);while(act[dayKey(d)]){n++;d.setDate(d.getDate()-1)}return n}
function dueWords(){return verbs.filter(due)}
function ringSvg(p){
  const progress=Math.max(0,Math.min(100,Number(p)||0));
  const angle=progress*3.6, cap=Math.min(20,(360-angle)/2), circumference=2*Math.PI*42;
  const mask=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="42" fill="none" stroke="white" stroke-width="10" stroke-linecap="round" stroke-dasharray="${circumference*progress/100} ${circumference}" transform="rotate(-90 50 50)"/></svg>`;
  const url=`url('data:image/svg+xml,${encodeURIComponent(mask)}')`;
  const fill=progress?`<div class="gring-fill" style="background:conic-gradient(from -${cap}deg,#ffc857 0deg,#ffc857 ${cap}deg,#7957ff ${cap+angle/2}deg,#ff5fa2 ${cap+angle}deg,#ff5fa2 ${2*cap+angle}deg,#ffc857 360deg);-webkit-mask-image:${url};mask-image:${url}"></div>`:'';
  return `<svg viewBox="0 0 100 100" class="gring-svg" aria-hidden="true"><circle class="gring-track" cx="50" cy="50" r="42"/></svg>${fill}`;
}
function paintRing(id,p){const e=document.querySelector('#'+id+' .gring-mount');if(e)e.innerHTML=ringSvg(p)}
function renderMotivation(){
  const set=(id,f)=>{const e=document.getElementById(id);if(e)f(e)};
  paintRing('ring-selected',groupPercent(selectedGroup));paintRing('ring-total',percentFor(verbs));
  const act=state.activity||{},today=act[dayKey()]||0,goal=state.dailyGoal||20,sd=streakDays(),left=Math.max(0,goal-today);
  set('streak-days',e=>e.textContent=`${sd} ${pluralizeRu(sd,'день','дня','дней')}`);
  set('streak-dots',e=>{const nm=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];let h='';for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);h+=`<span class="sdot ${act[dayKey(d)]?'on':''} ${i===0?'today':''}"><i></i>${nm[d.getDay()]}</span>`}e.innerHTML=h});
  set('goal-text',e=>e.textContent=`${Math.min(today,goal)} / ${goal}`);
  set('goal-bar',e=>{e.style.width=Math.min(100,today/goal*100)+'%';e.classList.toggle('good',today>=goal)});
  set('goal-note',e=>e.textContent=left?`Ещё ${left} ${pluralizeRu(left,'ответ','ответа','ответов')} до цели`:'Цель выполнена — отличная работа!');
  const due=dueWords().length;set('due-count',e=>e.textContent=due);
  set('review-btn',e=>{e.disabled=!due;e.textContent=due?'Повторить':'Всё повторено'});
}
function startReview(){
  const base=dueWords();if(!base.length)return;
  const items=chooseModes(shuffle(base).slice(0,18));
  session={items,index:0,score:0,kind:'review',group:null,answered:false,folder:false,returnTo:'home'};
  save();show('quiz');renderQ();
}
if(nav('review-btn'))nav('review-btn').onclick=startReview;
if(nav('goal-edit'))nav('goal-edit').onclick=()=>{const g=[10,20,30,50],cur=state.dailyGoal||20;state.dailyGoal=g[(g.indexOf(cur)+1)%g.length];save();renderMotivation()};
renderMotivation();

// Общая главная использует прежние разделы и их хранилище без миграции данных.
window.legacyTrainer = {
  open: show,
  pronounce:text=>speak(text,true),
  renderGroups:()=>renderBlocks('verb-blocks'),
  start:()=>startMixed(groupPercent('mixed')>=100?'groupRepeat':'new','mixed'),
  review:startReview,
  dashboard:renderMotivation,
  paint:paintRing,
  recordGrammarActivity:()=>{logActivity();save();},
  summary: () => ({
    progressSum:verbs.reduce((sum,v)=>sum+Math.min(1,st(v).level/3),0),
    due:dueWords().length,
    total: verbs.length,
    mastered: verbs.filter(mastered).length,
    progress: percentFor(verbs),
    words: new Set(Object.keys(state.customFolders || {}).flatMap(id=>visibleFolderWords(id).map(v=>v.id))).size,
    groups: LEARNING_GROUPS.length
  })
};


function encodeStudySession(s){
  if(!s)return null;
  const {items,completedIds,...other}=s;
  return {...other,items:items.map(q=>({...q,v:q.custom?{id:q.v.id}:{n:q.v.n}})),completedIds:completedIds?[...completedIds]:undefined};
}
function decodeStudySession(saved){
  if(!saved||!Array.isArray(saved.items)||!saved.items.length||saved.items.length>20000||!Number.isInteger(saved.index)||saved.index<0||saved.index>saved.items.length)return null;
  if(typeof window!=='undefined')saved=window.VocabularyCategories?.reconcileSavedSession?.(state,saved)||saved;
  const custom=new Map([...new Set([...Object.keys(state.customFolders||{}),...(saved.folderId?[saved.folderId]:[])])].flatMap(visibleFolderWords).map(w=>[w.id,w]));
  const modes=new Set(['write','letters','cloze','ruToEn','enToRu','listen','ruToEnWrite','enToRuWrite','customRuToEn','customEnToRu','customRuToEnWrite','customEnToRuWrite','customListen','studyWord','verbForms','voiceSpeak']);
  const dedicated=saved.folderId==='irregular'||String(saved.folderId||'').startsWith('meaning-');
  const items=saved.items.map((q,i)=>{
    const pending=i>saved.index||(i===saved.index&&!saved.answered);
    // Voice is paused. Keep answered state and convert only the card format on restore.
    const voiceFallback=['customRuToEn','customEnToRu','customRuToEnWrite','customEnToRuWrite'].includes(q.voiceFallback)?q.voiceFallback:'customRuToEnWrite';
    const mode=q.mode==='voiceSpeak'?voiceFallback:
      pending&&q.mode==='customListen'?'customEnToRu':
      pending&&!dedicated&&q.mode==='verbForms'?'customRuToEnWrite':q.mode;
    return {...q,mode,v:q.custom?custom.get(q.v?.id):verbs.find(v=>v.n===q.v?.n)};
  });
  if(items.some(q=>!q.v||!modes.has(q.mode)))return null;
  let semanticFormsV1=saved.semanticFormsV1;
  if(saved.wordStudy&&String(saved.folderId||'').startsWith('meaning-')&&!semanticFormsV1){const pending=new Map(items.slice(saved.index).filter(q=>q.custom&&q.v.verbNumber).map(q=>[q.v.id,q.v]));for(const v of pending.values())items.push({v,mode:'verbForms',custom:true,hintLevel:0,retries:0});semanticFormsV1=true;}
  return {...saved,semanticFormsV1,items,completedIds:Array.isArray(saved.completedIds)?new Set(saved.completedIds):undefined};
}
function captureLegacyPage(){
  const data={view:currentView,group:selectedGroup,folder:selectedFolder};
  if(currentView==='quiz'||currentView==='result'){
    data.session=encodeStudySession(session);
    if(currentView==='quiz'){const q=session?.items[session.index];data.draft=session?.answered?q?.savedDraft:window.TrainingUI.captureDraft(document.getElementById('q-body'));data.hint=document.getElementById('q-hint').textContent;}
  }
  if(currentView==='cards'&&cardS)data.cards={...cardS,items:cardS.items.map(it=>({irr:it.irr,id:it.irr?it.v.n:it.v.id}))};
  return data;
}
function restoreLegacyPage(data){
  if(!data||!['home','learn','dictionary','errors','cards','quiz','result'].includes(data.view))return false;
  if(data.view==='errors'){show('home');return true;}
  if(data.group!==undefined)selectedGroup=data.group;
  if(data.folder&&(state.customFolders[data.folder]||semanticGroup(data.folder)||window.VocabularyCategories?.topicPhraseParent?.(state,data.folder)))selectedFolder=window.VocabularyCategories?.phraseFolderId?.(state,data.folder)||data.folder;
  if(data.view==='quiz'||data.view==='result'){
    const restored=decodeStudySession(data.session);if(!restored||data.view==='quiz'&&!restored.items[restored.index])return false;
    session=restored;
    if(data.view==='result'){finishSession(false);return true;}
    const answered=!!restored.answered,response=restored.response;
    show('quiz');if(session.folder)renderQFolder(false,answered);else renderQ(false);
    const body=document.getElementById('q-body');
    const oldQuestion=data.session.items[data.session.index], currentQuestion=restored.items[restored.index];
    const sameQuestion=oldQuestion?.mode===currentQuestion?.mode&&
      (oldQuestion?.v?.id??oldQuestion?.v?.n)===(currentQuestion?.v?.id??currentQuestion?.v?.n);
    if(sameQuestion){
      let draft=data.draft;
      const source=currentQuestion.mode==='customRuToEn'?currentQuestion.v.word:currentQuestion.mode==='customEnToRu'?currentQuestion.v.translation:'';
      if(!answered&&source&&phraseWordCount(source)>=2&&draft?.options?.some(option=>!phraseFitsChoice(source,option.value))){
        // An unfinished question saved before phrase options were balanced should use the new choices.
        const {options,selected,...other}=draft;draft=other;
      }
      window.TrainingUI.restoreDraft(body,draft);
    }
    const field=document.activeElement;
    if(!answered&&body.contains(field)&&field.getAttribute('inputmode')==='none'&&document.readyState!=='complete'){
      // Initial hash navigation can clear focus after restoring the draft.
      // Keep that draft's caret, without taking focus from another control.
      window.addEventListener('load',()=>window.requestAnimationFrame(()=>{
        if(session===restored&&!restored.answered&&field.isConnected&&document.activeElement===document.body)field.focus({preventScroll:true});
      }),{once:true});
    }
    bindOptions();
    const q=session.items[session.index];
    if(sameQuestion&&q.mode==='letters')for(const id of data.draft?.selectedLetters||[]){const b=[...document.querySelectorAll('.letters .letter')].find(b=>b.dataset.i===id);if(b&&!b.disabled)b.onclick();}
    document.getElementById('q-hint').textContent=sameQuestion?data.hint||'':'';
    stopPronunciation();
    if(answered){session.response=response;q.savedDraft=data.draft;session.answered=true;presentLegacyAnswer(q,response?.ok===true,session.folder?nextFolderQ:nextQ,true,true);}
    return true;
  }
  if(data.view==='cards'){
    const saved=data.cards;if(!saved||!Array.isArray(saved.items)||!Number.isInteger(saved.i)||saved.i<0||saved.i>saved.items.length)return false;
    const custom=new Map([...new Set([...Object.keys(state.customFolders||{}),...(saved.folderId?[saved.folderId]:[])])].flatMap(visibleFolderWords).map(w=>[w.id,w]));
    const items=saved.items.map(it=>({irr:!!it.irr,v:it.irr?verbs.find(v=>v.n===it.id):custom.get(it.id)}));
    if(items.some(it=>!it.v))return false;
    cardS={...saved,items};show('cards');renderCard(false);return true;
  }
  show(data.view);return true;
}
window.PageState?.register('legacy',{capture:captureLegacyPage,restore:restoreLegacyPage});

window.KokoraVocabBridge={
  root:()=>state.myWordsFolder,
  folders:()=>state.customFolders,
  destinations:dictionaryCategoryEntries,
  verbs:()=>verbs,
  speak:(word,options)=>speak(word,true,options),
  save:()=>save(),
  refresh:()=>{if(!document.querySelector('#dictionary').classList.contains('hidden'))renderDictionary();},
  reveal:(record,folder,editing)=>{
    if(document.getElementById('dictionary').classList.contains('hidden'))return;
    selectedFolder=folder;save();renderDictionary();window.PageState?.checkpoint();
    const status=document.getElementById('dict-save-result');
    status.textContent='«'+record.word+'» '+(editing?'сохранено в':'добавлено в')+' «'+document.getElementById('dict-title').textContent+'».';
    status.hidden=false;
    const words=visibleFolderWords(selectedFolder),index=words.findIndex(w=>w.id===record.id||(w.word===record.word&&w.translation===record.translation));
    const row=index<0?null:document.querySelectorAll('#dict-list tbody tr')[index];
    if(row)row.classList.add('vquick-new-word');
    const target=row?.querySelector('[data-dict-speak]')||document.getElementById('dict-title');
    if(!row)target.tabIndex=-1;
    target.focus({preventScroll:true});
    requestAnimationFrame(()=>(row||status).scrollIntoView?.({block:'center',behavior:'instant'}));
  },
  openDictionary:()=>window.englishPractice.navigate('dictionary'),
  selected:()=>selectedFolder
};
