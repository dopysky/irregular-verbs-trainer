/* Категории согласованы по таблице: идентификаторы слов сохраняются. */
(function(root){
  'use strict';
  const mapping={
  "vocabulary_VOC0073": "Вещи и предметы",
  "vocabulary_VOC0429": "Вещи и предметы",
  "verb_vocabulary_53": "Общие действия",
  "verb_vocabulary_86": "Общие действия",
  "verb_vocabulary_101": "Свойства и описание",
  "verb_vocabulary_115": "Свойства и описание",
  "vocabulary_VOC0317": "Время и частота",
  "vocabulary_VOC0135": "Время и частота",
  "vocabulary_VOC0127": "Время и частота",
  "vocabulary_VOC0134": "Время и частота",
  "vocabulary_VOC0099": "Время и частота",
  "vocabulary_VOC0313": "Время и частота",
  "vocabulary_VOC0248": "Время и частота",
  "vocabulary_VOC0312": "Время и частота",
  "vocabulary_VOC0414": "Время и частота",
  "vocabulary_VOC0194": "Время и частота",
  "vocabulary_VOC0201": "Готовые фразы",
  "vocabulary_VOC0202": "Готовые фразы",
  "vocabulary_VOC0203": "Готовые фразы",
  "vocabulary_VOC0307": "Готовые фразы",
  "vocabulary_VOC0306": "Готовые фразы",
  "vocabulary_VOC0002": "Готовые фразы",
  "vocabulary_VOC0197": "Готовые фразы",
  "vocabulary_VOC0199": "Готовые фразы",
  "vocabulary_VOC0353": "Готовые фразы",
  "vocabulary_VOC0196": "Готовые фразы",
  "vocabulary_VOC0204": "Готовые фразы",
  "vocabulary_VOC0205": "Готовые фразы",
  "vocabulary_VOC0304": "Готовые фразы",
  "vocabulary_VOC0303": "Готовые фразы",
  "vocabulary_VOC0302": "Готовые фразы",
  "vocabulary_VOC0125": "Движение и транспорт",
  "verb_vocabulary_16": "Движение и транспорт",
  "vocabulary_VOC0157": "Движение и транспорт",
  "verb_vocabulary_24": "Движение и транспорт",
  "verb_vocabulary_26": "Движение и транспорт",
  "verb_vocabulary_34": "Движение и транспорт",
  "verb_vocabulary_36": "Движение и транспорт",
  "verb_vocabulary_41": "Движение и транспорт",
  "verb_vocabulary_42": "Движение и транспорт",
  "verb_vocabulary_49": "Движение и транспорт",
  "vocabulary_VOC0161": "Движение и транспорт",
  "verb_vocabulary_59": "Движение и транспорт",
  "verb_vocabulary_61": "Движение и транспорт",
  "verb_vocabulary_62": "Движение и транспорт",
  "verb_vocabulary_63": "Движение и транспорт",
  "verb_vocabulary_64": "Движение и транспорт",
  "verb_vocabulary_66": "Движение и транспорт",
  "verb_vocabulary_69": "Движение и транспорт",
  "verb_vocabulary_139": "Движение и транспорт",
  "vocabulary_VOC0264": "Движение и транспорт",
  "vocabulary_VOC0029": "Движение и транспорт",
  "verb_vocabulary_78": "Движение и транспорт",
  "verb_vocabulary_81": "Движение и транспорт",
  "verb_vocabulary_83": "Движение и транспорт",
  "verb_vocabulary_84": "Движение и транспорт",
  "verb_vocabulary_90": "Движение и транспорт",
  "verb_vocabulary_98": "Движение и транспорт",
  "verb_vocabulary_100": "Движение и транспорт",
  "vocabulary_VOC0188": "Движение и транспорт",
  "verb_vocabulary_111": "Движение и транспорт",
  "vocabulary_VOC0256": "Движение и транспорт",
  "verb_vocabulary_119": "Движение и транспорт",
  "verb_vocabulary_120": "Движение и транспорт",
  "verb_vocabulary_121": "Движение и транспорт",
  "verb_vocabulary_126": "Движение и транспорт",
  "vocabulary_VOC0320": "Движение и транспорт",
  "verb_vocabulary_5": "Общие действия",
  "vocabulary_VOC0146": "Техника и интернет",
  "vocabulary_VOC0147": "Техника и интернет",
  "verb_vocabulary_9": "Деньги и покупки",
  "verb_vocabulary_21": "Деньги и покупки",
  "vocabulary_VOC0326": "Деньги и покупки",
  "vocabulary_VOC0272": "Деньги и покупки",
  "verb_vocabulary_25": "Деньги и покупки",
  "vocabulary_VOC0319": "Деньги и покупки",
  "verb_vocabulary_67": "Деньги и покупки",
  "verb_vocabulary_76": "Деньги и покупки",
  "verb_vocabulary_88": "Деньги и покупки",
  "verb_vocabulary_104": "Деньги и покупки",
  "verb_vocabulary_112": "Деньги и покупки",
  "verb_vocabulary_134": "Деньги и покупки",
  "vocabulary_VOC0003": "Количество и сравнение",
  "vocabulary_VOC0356": "Семья и люди",
  "vocabulary_VOC0043": "Учёба и язык",
  "vocabulary_VOC0263": "Свойства и описание",
  "vocabulary_VOC0310": "Общение и отношения",
  "vocabulary_VOC0378": "Учёба и язык",
  "vocabulary_VOC0339": "Дом и бытовые дела",
  "vocabulary_VOC0244": "Дом и бытовые дела",
  "vocabulary_VOC0340": "Дом и бытовые дела",
  "vocabulary_VOC0346": "Дом и бытовые дела",
  "vocabulary_VOC0335": "Дом и бытовые дела",
  "vocabulary_VOC0337": "Дом и бытовые дела",
  "vocabulary_VOC0348": "Дом и бытовые дела",
  "vocabulary_VOC0334": "Дом и бытовые дела",
  "vocabulary_VOC0240": "Дом и бытовые дела",
  "vocabulary_VOC0232": "Дом и бытовые дела",
  "vocabulary_VOC0344": "Дом и бытовые дела",
  "vocabulary_VOC0350": "Дом и бытовые дела",
  "vocabulary_VOC0021": "Дом и бытовые дела",
  "vocabulary_VOC0137": "Дом и бытовые дела",
  "vocabulary_VOC0323": "Дом и бытовые дела",
  "vocabulary_VOC0211": "Дом и бытовые дела",
  "vocabulary_VOC0014": "Дом и бытовые дела",
  "vocabulary_VOC0008": "Дом и бытовые дела",
  "vocabulary_VOC0345": "Дом и бытовые дела",
  "vocabulary_VOC0330": "Дом и бытовые дела",
  "vocabulary_VOC0231": "Дом и бытовые дела",
  "vocabulary_VOC0018": "Дом и бытовые дела",
  "vocabulary_VOC0343": "Дом и бытовые дела",
  "vocabulary_VOC0351": "Дом и бытовые дела",
  "vocabulary_VOC0338": "Дом и бытовые дела",
  "vocabulary_VOC0332": "Дом и бытовые дела",
  "verb_vocabulary_51": "Дом и бытовые дела",
  "vocabulary_VOC0349": "Дом и бытовые дела",
  "vocabulary_VOC0236": "Дом и бытовые дела",
  "vocabulary_VOC0336": "Дом и бытовые дела",
  "vocabulary_VOC0341": "Дом и бытовые дела",
  "vocabulary_VOC0229": "Дом и бытовые дела",
  "vocabulary_VOC0331": "Дом и бытовые дела",
  "vocabulary_VOC0233": "Дом и бытовые дела",
  "vocabulary_VOC0247": "Дом и бытовые дела",
  "vocabulary_VOC0037": "Дом и бытовые дела",
  "vocabulary_VOC0010": "Дом и бытовые дела",
  "verb_vocabulary_97": "Дом и бытовые дела",
  "vocabulary_VOC0234": "Дом и бытовые дела",
  "verb_vocabulary_118": "Дом и бытовые дела",
  "vocabulary_VOC0347": "Дом и бытовые дела",
  "vocabulary_VOC0342": "Дом и бытовые дела",
  "vocabulary_VOC0228": "Дом и бытовые дела",
  "vocabulary_VOC0139": "Дом и бытовые дела",
  "vocabulary_VOC0333": "Дом и бытовые дела",
  "verb_vocabulary_136": "Дом и бытовые дела",
  "verb_vocabulary_11": "Еда и готовка",
  "vocabulary_VOC0158": "Еда и готовка",
  "vocabulary_VOC0011": "Еда и готовка",
  "vocabulary_VOC0305": "Еда и готовка",
  "vocabulary_VOC0357": "Еда и готовка",
  "verb_vocabulary_33": "Еда и готовка",
  "verb_vocabulary_35": "Еда и готовка",
  "verb_vocabulary_37": "Еда и готовка",
  "vocabulary_VOC0132": "Еда и готовка",
  "vocabulary_VOC0130": "Еда и готовка",
  "vocabulary_VOC0131": "Еда и готовка",
  "vocabulary_VOC0086": "Еда и готовка",
  "vocabulary_VOC0013": "Еда и готовка",
  "vocabulary_VOC0154": "Еда и готовка",
  "vocabulary_VOC0012": "Еда и готовка",
  "verb_vocabulary_15": "Животные",
  "vocabulary_VOC0238": "Животные",
  "verb_vocabulary_114": "Животные",
  "vocabulary_VOC0007": "Здоровье и самочувствие",
  "verb_vocabulary_2": "Здоровье и самочувствие",
  "verb_vocabulary_4": "Здоровье и самочувствие",
  "verb_vocabulary_12": "Здоровье и самочувствие",
  "vocabulary_VOC0046": "Здоровье и самочувствие",
  "verb_vocabulary_57": "Здоровье и самочувствие",
  "vocabulary_VOC0216": "Здоровье и самочувствие",
  "vocabulary_VOC0359": "Здоровье и самочувствие",
  "vocabulary_VOC0006": "Здоровье и самочувствие",
  "verb_vocabulary_99": "Здоровье и самочувствие",
  "verb_vocabulary_127": "Здоровье и самочувствие",
  "verb_vocabulary_129": "Здоровье и самочувствие",
  "vocabulary_VOC0142": "Здоровье и самочувствие",
  "vocabulary_VOC0025": "Количество и сравнение",
  "vocabulary_VOC0022": "Количество и сравнение",
  "vocabulary_VOC0166": "Количество и сравнение",
  "vocabulary_VOC0177": "Количество и сравнение",
  "vocabulary_VOC0171": "Количество и сравнение",
  "vocabulary_VOC0170": "Количество и сравнение",
  "vocabulary_VOC0001": "Количество и сравнение",
  "vocabulary_VOC0019": "Количество и сравнение",
  "vocabulary_VOC0168": "Количество и сравнение",
  "vocabulary_VOC0413": "Количество и сравнение",
  "vocabulary_VOC0169": "Количество и сравнение",
  "vocabulary_VOC0328": "Количество и сравнение",
  "vocabulary_VOC0143": "Количество и сравнение",
  "vocabulary_VOC0172": "Количество и сравнение",
  "vocabulary_VOC0178": "Количество и сравнение",
  "vocabulary_VOC0187": "Количество и сравнение",
  "vocabulary_VOC0016": "Место и направление",
  "vocabulary_VOC0321": "Место и направление",
  "vocabulary_VOC0376": "Место и направление",
  "vocabulary_VOC0182": "Место и направление",
  "vocabulary_VOC0226": "Место и направление",
  "vocabulary_VOC0208": "Место и направление",
  "vocabulary_VOC0221": "Место и направление",
  "vocabulary_VOC0325": "Место и направление",
  "verb_vocabulary_23": "Мысли и решения",
  "vocabulary_VOC0174": "Мысли и решения",
  "vocabulary_VOC0047": "Мысли и решения",
  "verb_vocabulary_147": "Мысли и решения",
  "verb_vocabulary_146": "Мысли и решения",
  "verb_vocabulary_44": "Мысли и решения",
  "vocabulary_VOC0075": "Мысли и решения",
  "verb_vocabulary_60": "Мысли и решения",
  "verb_vocabulary_148": "Мысли и решения",
  "vocabulary_VOC0224": "Мысли и решения",
  "vocabulary_VOC0072": "Мысли и решения",
  "verb_vocabulary_125": "Мысли и решения",
  "vocabulary_VOC0091": "Общение и отношения",
  "verb_vocabulary_128": "Мысли и решения",
  "vocabulary_VOC0057": "Общение и отношения",
  "vocabulary_VOC0067": "Общение и отношения",
  "vocabulary_VOC0186": "Общение и отношения",
  "verb_vocabulary_43": "Общение и отношения",
  "verb_vocabulary_45": "Общение и отношения",
  "vocabulary_VOC0102": "Общение и отношения",
  "vocabulary_VOC0406": "Общение и отношения",
  "vocabulary_VOC0065": "Общение и отношения",
  "verb_vocabulary_68": "Общение и отношения",
  "verb_vocabulary_74": "Общение и отношения",
  "vocabulary_VOC0050": "Общение и отношения",
  "verb_vocabulary_82": "Общение и отношения",
  "verb_vocabulary_85": "Общение и отношения",
  "verb_vocabulary_94": "Общение и отношения",
  "verb_vocabulary_102": "Общение и отношения",
  "vocabulary_VOC0181": "Общение и отношения",
  "verb_vocabulary_117": "Общение и отношения",
  "vocabulary_VOC0150": "Общение и отношения",
  "verb_vocabulary_124": "Общение и отношения",
  "vocabulary_VOC0069": "Общение и отношения",
  "vocabulary_VOC0118": "Общение и отношения",
  "verb_vocabulary_150": "Общение и отношения",
  "vocabulary_VOC0362": "Общие действия",
  "verb_vocabulary_3": "Общие действия",
  "verb_vocabulary_7": "Общие действия",
  "vocabulary_VOC0225": "Общие действия",
  "verb_vocabulary_8": "Общие действия",
  "verb_vocabulary_10": "Общие действия",
  "verb_vocabulary_14": "Общие действия",
  "verb_vocabulary_22": "Общие действия",
  "verb_vocabulary_27": "Общие действия",
  "verb_vocabulary_28": "Общие действия",
  "verb_vocabulary_29": "Общие действия",
  "verb_vocabulary_30": "Общие действия",
  "vocabulary_VOC0212": "Общие действия",
  "verb_vocabulary_39": "Общие действия",
  "verb_vocabulary_40": "Общие действия",
  "verb_vocabulary_47": "Общие действия",
  "verb_vocabulary_48": "Общие действия",
  "verb_vocabulary_52": "Общие действия",
  "verb_vocabulary_54": "Общие действия",
  "verb_vocabulary_55": "Общие действия",
  "verb_vocabulary_56": "Общие действия",
  "verb_vocabulary_58": "Общие действия",
  "verb_vocabulary_70": "Общие действия",
  "verb_vocabulary_71": "Общие действия",
  "verb_vocabulary_72": "Общие действия",
  "verb_vocabulary_138": "Общие действия",
  "verb_vocabulary_141": "Общие действия",
  "verb_vocabulary_140": "Общие действия",
  "verb_vocabulary_79": "Общие действия",
  "vocabulary_VOC0241": "Общие действия",
  "verb_vocabulary_142": "Общие действия",
  "verb_vocabulary_143": "Общие действия",
  "verb_vocabulary_87": "Общие действия",
  "verb_vocabulary_89": "Общие действия",
  "verb_vocabulary_91": "Общие действия",
  "verb_vocabulary_93": "Общие действия",
  "verb_vocabulary_95": "Общие действия",
  "verb_vocabulary_105": "Общие действия",
  "verb_vocabulary_106": "Общие действия",
  "verb_vocabulary_107": "Общие действия",
  "verb_vocabulary_108": "Общие действия",
  "verb_vocabulary_109": "Общие действия",
  "verb_vocabulary_110": "Общие действия",
  "vocabulary_VOC0140": "Общие действия",
  "verb_vocabulary_113": "Общие действия",
  "verb_vocabulary_116": "Общие действия",
  "verb_vocabulary_123": "Общие действия",
  "verb_vocabulary_149": "Общие действия",
  "verb_vocabulary_132": "Общие действия",
  "verb_vocabulary_133": "Общие действия",
  "verb_vocabulary_135": "Общие действия",
  "vocabulary_VOC0114": "Одежда и аксессуары",
  "vocabulary_VOC0079": "Одежда и аксессуары",
  "vocabulary_VOC0235": "Одежда и аксессуары",
  "vocabulary_VOC0122": "Одежда и аксессуары",
  "vocabulary_VOC0237": "Одежда и аксессуары",
  "vocabulary_VOC0230": "Одежда и аксессуары",
  "vocabulary_VOC0239": "Одежда и аксессуары",
  "verb_vocabulary_130": "Одежда и аксессуары",
  "vocabulary_VOC0136": "Отдых и увлечения",
  "vocabulary_VOC0051": "Отдых и увлечения",
  "vocabulary_VOC0217": "Отдых и увлечения",
  "verb_vocabulary_31": "Отдых и увлечения",
  "vocabulary_VOC0149": "Отдых и увлечения",
  "vocabulary_VOC0152": "Отдых и увлечения",
  "vocabulary_VOC0129": "Отдых и увлечения",
  "vocabulary_VOC0167": "Отдых и увлечения",
  "vocabulary_VOC0361": "Отдых и увлечения",
  "verb_vocabulary_96": "Отдых и увлечения",
  "vocabulary_VOC0227": "Отдых и увлечения",
  "vocabulary_VOC0056": "Отдых и увлечения",
  "vocabulary_VOC0138": "Отдых и увлечения",
  "vocabulary_VOC0128": "Отдых и увлечения",
  "vocabulary_VOC0148": "Отдых и увлечения",
  "vocabulary_VOC0380": "Праздники и отпуск",
  "vocabulary_VOC0298": "Праздники и отпуск",
  "vocabulary_VOC0299": "Праздники и отпуск",
  "vocabulary_VOC0078": "События и обстоятельства",
  "vocabulary_VOC0209": "Предлоги",
  "vocabulary_VOC0015": "Предлоги",
  "vocabulary_VOC0383": "Предлоги",
  "vocabulary_VOC0173": "Предлоги",
  "vocabulary_VOC0261": "Предлоги",
  "vocabulary_VOC0258": "Предлоги",
  "vocabulary_VOC0251": "Предлоги",
  "vocabulary_VOC0214": "Предлоги",
  "vocabulary_VOC0254": "Предлоги",
  "vocabulary_VOC0262": "Предлоги",
  "vocabulary_VOC0184": "Предлоги",
  "vocabulary_VOC0259": "Предлоги",
  "vocabulary_VOC0255": "Предлоги",
  "vocabulary_VOC0028": "Предлоги",
  "vocabulary_VOC0253": "Предлоги",
  "vocabulary_VOC0301": "Предлоги",
  "vocabulary_VOC0249": "Предлоги",
  "vocabulary_VOC0260": "Предлоги",
  "vocabulary_VOC0252": "Предлоги",
  "vocabulary_VOC0250": "Предлоги",
  "vocabulary_VOC0126": "Предлоги",
  "verb_vocabulary_1": "Природа и окружающий мир",
  "verb_vocabulary_6": "Природа и окружающий мир",
  "verb_vocabulary_13": "Природа и окружающий мир",
  "verb_vocabulary_19": "Природа и окружающий мир",
  "verb_vocabulary_20": "Природа и окружающий мир",
  "vocabulary_VOC0308": "Природа и окружающий мир",
  "vocabulary_VOC0276": "Природа и окружающий мир",
  "vocabulary_VOC0141": "Природа и окружающий мир",
  "verb_vocabulary_46": "Природа и окружающий мир",
  "vocabulary_VOC0017": "Природа и окружающий мир",
  "vocabulary_VOC0309": "Природа и окружающий мир",
  "verb_vocabulary_50": "Природа и окружающий мир",
  "verb_vocabulary_92": "Природа и окружающий мир",
  "vocabulary_VOC0210": "Природа и окружающий мир",
  "vocabulary_VOC0433": "Природа и окружающий мир",
  "vocabulary_VOC0428": "Работа и профессии",
  "vocabulary_VOC0417": "Работа и профессии",
  "vocabulary_VOC0426": "Работа и профессии",
  "verb_vocabulary_17": "Работа и профессии",
  "verb_vocabulary_18": "Работа и профессии",
  "vocabulary_VOC0409": "Работа и профессии",
  "vocabulary_VOC0424": "Работа и профессии",
  "vocabulary_VOC0425": "Работа и профессии",
  "vocabulary_VOC0418": "Работа и профессии",
  "vocabulary_VOC0420": "Работа и профессии",
  "vocabulary_VOC0423": "Работа и профессии",
  "vocabulary_VOC0415": "Работа и профессии",
  "vocabulary_VOC0427": "Работа и профессии",
  "vocabulary_VOC0419": "Работа и профессии",
  "vocabulary_VOC0421": "Работа и профессии",
  "vocabulary_VOC0416": "Работа и профессии",
  "vocabulary_VOC0422": "Работа и профессии",
  "vocabulary_VOC0153": "Работа и профессии",
  "vocabulary_VOC0009": "Работа и профессии",
  "vocabulary_VOC0066": "Свойства и описание",
  "vocabulary_VOC0327": "Свойства и описание",
  "vocabulary_VOC0311": "Свойства и описание",
  "vocabulary_VOC0324": "Свойства и описание",
  "vocabulary_VOC0274": "Свойства и описание",
  "vocabulary_VOC0411": "Свойства и описание",
  "vocabulary_VOC0410": "Свойства и описание",
  "vocabulary_VOC0300": "Свойства и описание",
  "vocabulary_VOC0431": "Свойства и описание",
  "vocabulary_VOC0270": "Свойства и описание",
  "vocabulary_VOC0206": "Свойства и описание",
  "vocabulary_VOC0005": "Свойства и описание",
  "vocabulary_VOC0218": "Свойства и описание",
  "vocabulary_VOC0004": "Свойства и описание",
  "vocabulary_VOC0190": "Свойства и описание",
  "vocabulary_VOC0434": "Свойства и описание",
  "vocabulary_VOC0387": "Свойства и описание",
  "vocabulary_VOC0024": "Свойства и описание",
  "vocabulary_VOC0318": "Свойства и описание",
  "vocabulary_VOC0355": "Свойства и описание",
  "vocabulary_VOC0322": "Свойства и описание",
  "vocabulary_VOC0329": "Свойства и описание",
  "vocabulary_VOC0048": "Семья и люди",
  "vocabulary_VOC0296": "Семья и люди",
  "vocabulary_VOC0358": "Семья и люди",
  "vocabulary_VOC0288": "Семья и люди",
  "vocabulary_VOC0222": "Семья и люди",
  "vocabulary_VOC0294": "Семья и люди",
  "vocabulary_VOC0278": "Семья и люди",
  "vocabulary_VOC0281": "Семья и люди",
  "vocabulary_VOC0283": "Семья и люди",
  "vocabulary_VOC0285": "Семья и люди",
  "vocabulary_VOC0280": "Семья и люди",
  "vocabulary_VOC0279": "Семья и люди",
  "vocabulary_VOC0286": "Семья и люди",
  "vocabulary_VOC0287": "Семья и люди",
  "vocabulary_VOC0290": "Семья и люди",
  "vocabulary_VOC0360": "Семья и люди",
  "vocabulary_VOC0185": "Семья и люди",
  "vocabulary_VOC0293": "Семья и люди",
  "vocabulary_VOC0295": "Семья и люди",
  "vocabulary_VOC0291": "Семья и люди",
  "vocabulary_VOC0284": "Семья и люди",
  "vocabulary_VOC0282": "Семья и люди",
  "vocabulary_VOC0289": "Семья и люди",
  "vocabulary_VOC0292": "Семья и люди",
  "vocabulary_VOC0219": "Семья и люди",
  "vocabulary_VOC0384": "Служебные слова и связки",
  "vocabulary_VOC0245": "Служебные слова и связки",
  "vocabulary_VOC0044": "Служебные слова и связки",
  "vocabulary_VOC0192": "Служебные слова и связки",
  "vocabulary_VOC0381": "Служебные слова и связки",
  "vocabulary_VOC0315": "Служебные слова и связки",
  "vocabulary_VOC0059": "Служебные слова и связки",
  "vocabulary_VOC0316": "Служебные слова и связки",
  "vocabulary_VOC0023": "Служебные слова и связки",
  "vocabulary_VOC0045": "Служебные слова и связки",
  "vocabulary_VOC0246": "Служебные слова и связки",
  "vocabulary_VOC0061": "Служебные слова и связки",
  "vocabulary_VOC0215": "Служебные слова и связки",
  "vocabulary_VOC0297": "Служебные слова и связки",
  "vocabulary_VOC0165": "Служебные слова и связки",
  "vocabulary_VOC0220": "Служебные слова и связки",
  "vocabulary_VOC0058": "Служебные слова и связки",
  "vocabulary_VOC0207": "Служебные слова и связки",
  "vocabulary_VOC0189": "Служебные слова и связки",
  "vocabulary_VOC0195": "Служебные слова и связки",
  "vocabulary_VOC0223": "Служебные слова и связки",
  "vocabulary_VOC0144": "Служебные слова и связки",
  "vocabulary_VOC0055": "Служебные слова и связки",
  "vocabulary_VOC0076": "События и обстоятельства",
  "vocabulary_VOC0432": "Учёба и язык",
  "vocabulary_VOC0193": "Учёба и язык",
  "vocabulary_VOC0179": "Учёба и язык",
  "vocabulary_VOC0408": "Учёба и язык",
  "vocabulary_VOC0385": "Учёба и язык",
  "vocabulary_VOC0133": "Учёба и язык",
  "vocabulary_VOC0176": "Учёба и язык",
  "verb_vocabulary_65": "Учёба и язык",
  "verb_vocabulary_73": "Учёба и язык",
  "vocabulary_VOC0063": "Учёба и язык",
  "verb_vocabulary_75": "Учёба и язык",
  "vocabulary_VOC0020": "Учёба и язык",
  "verb_vocabulary_77": "Учёба и язык",
  "verb_vocabulary_80": "Учёба и язык",
  "verb_vocabulary_144": "Учёба и язык",
  "verb_vocabulary_145": "Учёба и язык",
  "vocabulary_VOC0175": "Учёба и язык",
  "vocabulary_VOC0191": "Учёба и язык",
  "vocabulary_VOC0412": "Учёба и язык",
  "verb_vocabulary_103": "Учёба и язык",
  "vocabulary_VOC0151": "Учёба и язык",
  "verb_vocabulary_122": "Учёба и язык",
  "vocabulary_VOC0145": "Учёба и язык",
  "verb_vocabulary_137": "Учёба и язык",
  "vocabulary_VOC0395": "Характер и поведение",
  "vocabulary_VOC0389": "Характер и поведение",
  "vocabulary_VOC0393": "Характер и поведение",
  "vocabulary_VOC0402": "Характер и поведение",
  "vocabulary_VOC0077": "Характер и поведение",
  "vocabulary_VOC0407": "Характер и поведение",
  "vocabulary_VOC0401": "Характер и поведение",
  "vocabulary_VOC0400": "Характер и поведение",
  "vocabulary_VOC0397": "Характер и поведение",
  "vocabulary_VOC0396": "Характер и поведение",
  "vocabulary_VOC0404": "Характер и поведение",
  "vocabulary_VOC0379": "Характер и поведение",
  "vocabulary_VOC0399": "Характер и поведение",
  "vocabulary_VOC0405": "Характер и поведение",
  "vocabulary_VOC0394": "Характер и поведение",
  "vocabulary_VOC0092": "Характер и поведение",
  "vocabulary_VOC0392": "Характер и поведение",
  "vocabulary_VOC0398": "Характер и поведение",
  "vocabulary_VOC0403": "Характер и поведение",
  "vocabulary_VOC0391": "Характер и поведение",
  "vocabulary_VOC0390": "Характер и поведение",
  "vocabulary_VOC0213": "Характер и поведение",
  "vocabulary_VOC0052": "Чувства и эмоции",
  "vocabulary_VOC0062": "Чувства и эмоции",
  "vocabulary_VOC0027": "Чувства и эмоции",
  "verb_vocabulary_32": "Чувства и эмоции",
  "vocabulary_VOC0242": "Чувства и эмоции",
  "vocabulary_VOC0352": "Чувства и эмоции",
  "verb_vocabulary_38": "Чувства и эмоции",
  "vocabulary_VOC0265": "Чувства и эмоции",
  "vocabulary_VOC0060": "Чувства и эмоции",
  "vocabulary_VOC0080": "Чувства и эмоции",
  "vocabulary_VOC0354": "Чувства и эмоции",
  "vocabulary_VOC0155": "Чувства и эмоции",
  "vocabulary_VOC0093": "Чувства и эмоции",
  "vocabulary_VOC0064": "Чувства и эмоции",
  "vocabulary_VOC0107": "Чувства и эмоции",
  "vocabulary_VOC0026": "Чувства и эмоции",
  "vocabulary_VOC0386": "Чувства и эмоции",
  "vocabulary_VOC0068": "Чувства и эмоции",
  "verb_vocabulary_151": "Чувства и эмоции",
  "verb_vocabulary_131": "Чувства и эмоции"
};
  // Unambiguous editorial placements only. Keep multi-sense/specially
  // selected user words and old active session contents where they are.
  const taxonomyPlacements={
    'Качества человека':['VOC0213','VOC0379','VOC0389','VOC0390','VOC0391','VOC0392','VOC0393','VOC0394','VOC0395','VOC0396','VOC0397','VOC0398','VOC0399','VOC0400','VOC0401','VOC0402','VOC0403','VOC0404','VOC0405','VOC0407'],
    'Передать и получить':['VOC0212','VOC0241',47,48,89],
    'Действия с вещами':['KSENSE01',14,27,40,54,56,58,71,95,105,109,113,123,121,142],
    'Базовые глаголы':[3,30,52,72],
    'Порядок событий':['VOC0059','VOC0127','VOC0414'],
    'Место и направление':['VOC0015','VOC0028','VOC0184','VOC0209','VOC0258','VOC0259','VOC0260','VOC0261','VOC0262'],
    'Время и частота':['VOC0251','VOC0252','VOC0253','VOC0254',7],
    'Движение и транспорт':[8,91,106],
    'Природа и окружающий мир':[29,97],
  };
  for(const [category,ids] of Object.entries(taxonomyPlacements))for(const id of ids){
    mapping[(typeof id==='number'?'verb_vocabulary_':'vocabulary_')+id]=category;
  }
  // The old catch-all folders are kept compatible for saved personal records.
  // Assign only these previously reviewed built-in senses.
  const finalPlacements={
    'Место и направление':['VOC0140'],
    'Вещи и предметы':['VOC0225'],
    'Общение и отношения':['VOC0362','VOC0311'],
    'Действия с вещами':[10,22,70,87,108,133,143],
    'Характер и поведение':[5,39,55,93,116,141],
    'Мысли и решения':[28,79,135,138,'VOC0066','VOC0190','VOC0218','VOC0318','VOC0322','VOC0324','VOC0387','VOC0410','VOC0411'],
    'Описание вещей и мест':[53,86,101,115,'VOC0005','VOC0206','VOC0263','VOC0274','VOC0327','VOC0434'],
    'Здоровье и самочувствие':[107],
    'Отдых и увлечения':[132],
    'События и обстоятельства':[110,140],
    'Работа и профессии':[149],
    'Качества человека':['VOC0004','VOC0431'],
    'Количество и сравнение':['VOC0024','VOC0300','VOC0329','VOC0355'],
    'Одежда и аксессуары':['VOC0270'],
  };
  for(const [category,ids] of Object.entries(finalPlacements))for(const id of ids){
    mapping[(typeof id==='number'?'verb_vocabulary_':'vocabulary_')+id]=category;
  }
  // New managed vocabulary follows the existing approved folder IDs,
  // even on a fresh install (avoid one extra folder with the same title).
  const decemberVocabularyPlacements={
  "Мысли и решения": [
    "KDEC2301",
    "KDEC2320",
    "KDEC2322",
    "KDEC2332"
  ],
  "Еда и готовка": [
    "KDEC2302",
    "KDEC2303",
    "KDEC2304",
    "KDEC2305",
    "KDEC2306",
    "KDEC2307",
    "KDEC2308",
    "KDEC2309",
    "KDEC2310",
    "KDEC2311",
    "KDEC2312",
    "KDEC2313",
    "KDEC2317",
    "KDEC2318",
    "KDEC2321",
    "KDEC2324",
    "KDEC2355",
    "KDEC2356",
    "KDEC2357",
    "KDEC2358",
    "KDEC2363",
    "KDEC2364"
  ],
  "Служебные слова и связки": [
    "KDEC2314",
    "KDEC2333",
    "KDEC2354"
  ],
  "Готовые фразы": [
    "KDEC2315"
  ],
  "Здоровье и самочувствие": [
    "KDEC2316",
    "KDEC2349",
    "KDEC2360",
    "KDEC2361"
  ],
  "Качества человека": [
    "KDEC2319",
    "KDEC2335",
    "KDEC2338"
  ],
  "Базовые глаголы": [
    "KDEC2323",
    "KDEC2352"
  ],
  "Работа и профессии": [
    "KDEC2325"
  ],
  "Дом и бытовые дела": [
    "KDEC2326"
  ],
  "События и обстоятельства": [
    "KDEC2327"
  ],
  "Количество и сравнение": [
    "KDEC2328"
  ],
  "Описание вещей и мест": [
    "KDEC2329",
    "KDEC2330",
    "KDEC2348",
    "KDEC2359",
    "KDEC2362"
  ],
  "Передать и получить": [
    "KDEC2331"
  ],
  "Отдых и увлечения": [
    "KDEC2334",
    "KDEC2336",
    "KDEC2337",
    "KDEC2340",
    "KDEC2341",
    "KDEC2342",
    "KDEC2343",
    "KDEC2344",
    "KDEC2346"
  ],
  "Учёба и язык": [
    "KDEC2339"
  ],
  "Общение и отношения": [
    "KDEC2345"
  ],
  "Семья и люди": [
    "KDEC2347"
  ],
  "Время и частота": [
    "KDEC2350"
  ],
  "Порядок событий": [
    "KDEC2351"
  ],
  "Вещи и предметы": [
    "KDEC2353"
  ]
};
  for(const [category,ids] of Object.entries(decemberVocabularyPlacements))for(const id of ids){
    mapping['vocabulary_'+id]=category;
  }
  // The earlier café additions share these approved semantic categories.
  for(const [category,ids] of Object.entries({
    'Работа и профессии':['KCAFE02','KCAFE09'],
    'Еда и готовка':['KCAFE03','KCAFE04','KCAFE06'],
    'Деньги и покупки':['KCAFE05','KCAFE08'],
  }))for(const id of ids)mapping['vocabulary_'+id]=category;
  const Import=typeof module!=='undefined'&&module.exports?require('./vocabulary-import'):root.VocabularyImport;
  const actions='Общие действия', legacyFeelings='Чувства и характер';
  const retiredCategories=new Set(['Для обсуждения','Восприятие и чувства']);
  const readyPhrases='Готовые фразы';
  const legacyPhraseFolder=f=>f?.sourceBlock==='Выражения движения'||f?.sourceBlock==='Переносные выражения';
  const isRetiredFolder=f=>legacyPhraseFolder(f)||retiredCategories.has(f?.sourceBlock);
  const editorialPhraseIds=Array.from({length:12},(_,i)=>'vocabulary_KPM'+String(i+1).padStart(2,'0'));
  for(const id of editorialPhraseIds)mapping[id]=readyPhrases;
  const topicPhrasePrefix='topic-phrases:';
  function readyPhraseFolderId(state){
    const folders=state.customFolders||{};
    return Object.keys(folders).find(id=>folders[id]?.managed&&folders[id].sourceBlock===readyPhrases)||null;
  }
  function topicPhrasePracticeId(state,id){
    const f=state.customFolders?.[id];
    return f?.managed&&f.sourceBlock&&f.sourceBlock!==readyPhrases&&!isRetiredFolder(f)?topicPhrasePrefix+id:null;
  }
  function topicPhraseParent(state,id){
    if(typeof id!=='string'||!id.startsWith(topicPhrasePrefix))return null;
    const parent=id.slice(topicPhrasePrefix.length);
    return topicPhrasePracticeId(state,parent)===id?parent:null;
  }
  function phraseFolderId(state,id){
    const folders=state.customFolders||{};
    if(!legacyPhraseFolder(folders[id]))return id;
    return readyPhraseFolderId(state)||id;
  }
  function legacyPhraseSession(state,current,review){
    const sessions=state.wordStudyV1?.sessions||{}, prefix=review==='retry'?'retry:':review?'review:':'';
    for(const [id,f] of Object.entries(state.customFolders||{})){
      if(legacyPhraseFolder(f)&&phraseFolderId(state,id)===current&&sessions[prefix+id]?.items?.length)return sessions[prefix+id];
    }
    return null;
  }
  const corrected=new Set(["vocabulary_VOC0007", "vocabulary_VOC0072", "vocabulary_VOC0091", "vocabulary_VOC0076", "vocabulary_VOC0078", "vocabulary_VOC0003", "vocabulary_VOC0356", "vocabulary_VOC0043", "vocabulary_VOC0263", "vocabulary_VOC0310", "vocabulary_VOC0378", "verb_vocabulary_53", "verb_vocabulary_86", "verb_vocabulary_101", "verb_vocabulary_115", "vocabulary_VOC0146", "vocabulary_VOC0147"]);
  const correctedDestinations=new Set([readyPhrases,'Чувства и эмоции','Действия с вещами',...[...corrected].map(id=>mapping[id])]);
  function reconcileSavedSession(state,saved){
    const source=state.customFolders?.[saved?.folderId];
    if(!saved?.wordStudy||legacyPhraseFolder(source)||(!isRetiredFolder(source)&&source?.sourceBlock!==legacyFeelings))return saved;
    const folders=state.customFolders, old=folders[saved.folderId];
    const retired=isRetiredFolder(source);
    const candidates=retired?saved.items.filter(q=>q.custom).map(q=>q.v?.id):[...corrected];
    const moved=new Set(candidates.filter(id=>id&&!old.words?.some(w=>w.id===id)&&Object.values(folders).some(f=>(retired||f.sourceBlock===mapping[id])&&f.words?.some(w=>w.id===id))));
    if(!moved.size)return saved;
    const items=saved.items.filter((q,i)=>i<saved.index||(i===saved.index&&saved.answered)||!q.custom||!moved.has(q.v?.id));
    const completed=new Set(saved.completedIds||[]);
    const initialIds=saved.initialIds?.filter(id=>!moved.has(id)||completed.has(id));
    if(items.length===saved.items.length&&initialIds?.length===saved.initialIds?.length)return saved;
    return {...saved,items,initialIds,initialCount:initialIds?.length??saved.initialCount};
  }
  function apply(state){
    Object.assign(mapping,root.KokoraAirport?.placements||{});
    const folders=state.customFolders||{}, sessions=state.wordStudyV1?.sessions||{};
    const hasSession=id=>!!(sessions[id]||sessions['review:'+id]||sessions['retry:'+id]);
    const curated=(id,f)=>id!==state.myWordsFolder&&(f.managed||f.sourceBlock);
    let changed=false, actionsId;
    function target(name){
      if(name===actions&&actionsId)return actionsId;
      // Keep corrected source imports and old records in one managed folder.
      if(correctedDestinations.has(name)){
        const id=Object.keys(folders).find(id=>curated(id,folders[id])&&folders[id].sourceBlock===name);
        if(id)return id;
      }
      const base='approved_'+Import.blockId(name);let id=base,n=1;
      while(folders[id]&&!(folders[id].managed&&folders[id].sourceBlock===name))id=base+'_'+n++;
      if(!folders[id])folders[id]={name,sourceBlock:name,managed:true,words:[]};
      return id;
    }
    function move(word,dest){
      const words=folders[dest].words||(folders[dest].words=[]);
      if(!words.some(w=>w.id===word.id))words.push(word);
      const entry=state.vocabularyImport?.entries?.[word.sourceCardId];if(entry?.targetId===word.id)entry.folderId=dest;
      const verb=state.verbVocabulary?.entries?.[word.verbNumber];if(verb?.targetId===word.id)verb.folderId=dest;
    }
    // The old default verb group and the curated action group mean the same thing.
    // Prefer a folder with a saved session, so its ID and study queue stay valid.
    const actionIds=Object.keys(folders).filter(id=>curated(id,folders[id])&&[actions,'Действия'].includes(folders[id].sourceBlock));
    if(actionIds.length){
      const canonical=actionIds.filter(id=>folders[id].sourceBlock===actions);
      actionsId=canonical.find(hasSession)||actionIds.find(hasSession)||canonical[0]||actionIds[0];
      const main=folders[actionsId];
      if(main.sourceBlock!==actions){main.sourceBlock=actions;main.name=actions;changed=true;}
      for(const id of actionIds){
        if(id===actionsId||hasSession(id))continue;
        for(const word of folders[id].words||[]){
          const name=(word.sourceCardId||word.verbNumber)&&mapping[word.id];
          move(word,name&&name!==actions?target(name):actionsId);
        }
        for(const entry of Object.values(state.vocabularyImport?.entries||{}))if(entry.folderId===id)entry.folderId=actionsId;
        if(state.selectedFolder===id)state.selectedFolder=actionsId;
        delete folders[id];changed=true;
      }
    }
    for(const [id,folder] of Object.entries(folders)){
      if(!curated(id,folder))continue;
      const active=hasSession(id), keep=[], retired=isRetiredFolder(folder), legacyPhrases=legacyPhraseFolder(folder);
      // A removed built-in category may also hold words saved by the learner.
      // Keep those records and their IDs in the personal dictionary.
      if(retired&&!folders[state.myWordsFolder])state.myWordsFolder=state.myWordsFolder||'my';
      if(retired&&!folders[state.myWordsFolder])folders[state.myWordsFolder]={name:'Мои слова',words:[]};
      for(const word of folder.words||[]){
        const name=mapping[word.id];
        // Keep the original gloss in an in-progress word set; the separate
        // editorial sense never alters the irregular-verb trainer.
        if(word.verbNumber===66&&!active&&word.editorialTranslation!=='уходить'){word.editorialTranslation='уходить';changed=true;}
        // An existing study queue references word IDs across all folders, so this
        // editorial correction needn't wait for the learner to finish a session.
        const preset=word.sourceCardId||word.verbNumber;
        if(!retired&&(!name||!preset||(active&&!corrected.has(word.id)&&!editorialPhraseIds.includes(word.id)))){keep.push(word);continue;}
        const dest=name&&preset?target(name):state.myWordsFolder;
        if(dest===id){keep.push(word);continue;}
        changed=true;
        move(word,dest);
      }
      folder.words=keep;
      // The hidden folder ID remains a bridge to older saved sessions and routes.
      if(!keep.length&&!active&&!legacyPhrases&&id!==actionsId&&!String(id).startsWith('approved_')){delete folders[id];changed=true;}
    }
    return changed;
  }
  const dictionaryVerbTranslation=verb=>verb.n===66?'уходить':verb.ru;
  const api={apply,mapping,dictionaryVerbTranslation,reconcileSavedSession,isRetiredFolder,phraseFolderId,legacyPhraseSession,readyPhraseFolderId,topicPhrasePracticeId,topicPhraseParent};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.VocabularyCategories=api;
})(typeof window!=='undefined'?window:globalThis);
