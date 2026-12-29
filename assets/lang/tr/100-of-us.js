/* Logicers: the tr words of 100-of-us, one entry per puzzle (by its id), laid under every day number that plays it up to day 1000
   (build_lang.py, from assets/lang/src/puzzles-100-of-us-tr.md). Day d plays puzzles[(d - 1) % stock], as in the game's own script, so a
   puzzle that comes round again keeps its words. Do not edit by hand: change the doc, rebuild. */
window.LG_PUZZLES = window.LG_PUZZLES || {};
(function () {
  var byId = {
 "live-india": {
  "q": "Dünyadaki 100 kişiden kaçı Hindistan'da yaşıyor?",
  "sentence": "Hiçbir ülkenin nüfusu Hindistan'dan fazla değil.",
  "stamp": "Hindistan'da yaşıyor"
 },
 "live-high-income": {
  "q": "Dünyadaki 100 kişiden kaçı yüksek gelirli bir ülkede yaşıyor?",
  "sentence": "Yüksek gelirli, Dünya Bankası'nın en zengin ülke grubudur.",
  "stamp": "yüksek gelirli bir ülkede yaşıyor"
 },
 "live-africa": {
  "q": "Dünyadaki 100 kişiden kaçı Afrika'da yaşıyor?",
  "sentence": "Bu, Fas'tan Güney Afrika'ya kadar kıtanın tamamıdır.",
  "stamp": "Afrika'da yaşıyor"
 },
 "live-eu": {
  "q": "Dünyadaki 100 kişiden kaçı Avrupa Birliği'nde yaşıyor?",
  "sentence": "Bu, 27 üye ülkenin hepsinin toplamıdır.",
  "stamp": "Avrupa Birliği'nde yaşıyor"
 },
 "live-asia": {
  "q": "Dünyadaki 100 kişiden kaçı Asya'da yaşıyor?",
  "sentence": "Asya'da, diğer bütün kıtalarda yaşayanların toplamından daha fazla insan yaşıyor.",
  "stamp": "Asya'da yaşıyor"
 },
 "live-india-china": {
  "q": "Dünyadaki 100 kişiden kaçı Hindistan'da ya da Çin'de yaşıyor?",
  "sentence": "Her üç kişiden birinden fazlası yalnızca bu iki ülkede yaşıyor.",
  "stamp": "Hindistan'da ya da Çin'de yaşıyor"
 },
 "live-americas": {
  "q": "Dünyadaki 100 kişiden kaçı Amerika kıtalarında yaşıyor?",
  "sentence": "Bu, Karayipler'le birlikte Kuzey, Orta ve Güney Amerika'dır.",
  "stamp": "Amerika kıtalarında yaşıyor"
 },
 "live-low-income": {
  "q": "Dünyadaki 100 kişiden kaçı düşük gelirli bir ülkede yaşıyor?",
  "sentence": "Düşük gelirli, Dünya Bankası'nın en yoksul ülke grubudur.",
  "stamp": "düşük gelirli bir ülkede yaşıyor"
 },
 "live-europe": {
  "q": "Dünyadaki 100 kişiden kaçı Avrupa'da yaşıyor?",
  "sentence": "Burada Rusya da Avrupa'nın bir parçası sayılıyor.",
  "stamp": "Avrupa'da yaşıyor"
 },
 "live-china": {
  "q": "Dünyadaki 100 kişiden kaçı Çin'de yaşıyor?",
  "sentence": "Yalnızca Hindistan'ın nüfusu daha fazla.",
  "stamp": "Çin'de yaşıyor"
 },
 "live-middle-income": {
  "q": "Dünyadaki 100 kişiden kaçı orta gelirli bir ülkede yaşıyor?",
  "sentence": "Çoğu insan ne zengin ne de yoksul olan ülkelerde yaşıyor.",
  "stamp": "orta gelirli bir ülkede yaşıyor"
 },
 "live-ten-biggest": {
  "q": "Dünyadaki 100 kişiden kaçı nüfusu en kalabalık on ülkede yaşıyor?",
  "sentence": "Diğer 43 kişi, 200'den fazla ülke ve bölgeye dağılmış durumda.",
  "stamp": "en kalabalık on ülkede yaşıyor"
 },
 "home-electricity": {
  "q": "Dünyadaki 100 kişiden kaçının evinde elektrik var?",
  "sentence": "Yani 100 kişiden yaklaşık 8'i hâlâ elektriksiz yaşıyor.",
  "stamp": "evinde elektrik var"
 },
 "people-children": {
  "q": "Dünyadaki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "15 yaşından küçük çocuk"
 },
 "home-internet": {
  "q": "Dünyadaki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 26 kişi son üç ayda internete hiç girmedi.",
  "stamp": "internet kullanıyor"
 },
 "work-farming": {
  "q": "Dünyadaki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "tarımda çalışıyor"
 },
 "school-read": {
  "q": "Dünyadaki 100 yetişkinden kaçı okuyup yazabiliyor?",
  "sentence": "Burada yetişkin, 15 yaşında ya da daha büyük herkes demektir.",
  "stamp": "yetişkinler okuyup yazabiliyor"
 },
 "people-parliament": {
  "q": "Dünyadaki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani her 100 sandalyenin yaklaşık 73'ünü erkekler tutuyor.",
  "stamp": "milletvekilleri kadın"
 },
 "home-city": {
  "q": "Dünyadaki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 42 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "kasabada ya da şehirde yaşıyor"
 },
 "health-measles": {
  "q": "Dünyadaki bir yaşındaki 100 çocuktan kaçı kızamığa karşı aşılı?",
  "sentence": "Yani 100 çocuktan yaklaşık 16'sı hayata bu koruma olmadan başlıyor.",
  "stamp": "bir yaşındakiler kızamığa karşı aşılı"
 },
 "home-water": {
  "q": "Dünyadaki 100 kişiden kaçının evinde güvenli içme suyu var?",
  "sentence": "Güvenli su; evde olan, ihtiyaç duyulduğunda hazır bulunan ve kirlenmemiş sudur.",
  "stamp": "evinde güvenli içme suyu var"
 },
 "money-poverty": {
  "q": "Dünyadaki 100 kişiden kaçı günde 3 dolardan az parayla yaşıyor?",
  "sentence": "Bu 3 dolar, her ülkede paranın satın alabildiği şeye göre ayarlanmıştır.",
  "stamp": "günde 3 dolardan azla yaşıyor"
 },
 "people-65": {
  "q": "Dünyadaki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 90 kişi 65 yaşından küçük.",
  "stamp": "65 yaş ve üzeri"
 },
 "work-women": {
  "q": "Dünyanın çalışan nüfusundaki 100 kişiden kaçı kadın?",
  "sentence": "Çalışan nüfus, işi olan ya da iş arayan herkesi sayar.",
  "stamp": "çalışanlar kadın"
 },
 "home-toilet": {
  "q": "Dünyadaki 100 kişiden kaçının evinde güvenli bir tuvalet var?",
  "sentence": "Güvenli tuvalet, başka evlerle paylaşılmayan ve atığı güvenle uzaklaştırılan ya da arıtılan tuvalettir.",
  "stamp": "evinde güvenli tuvalet var"
 },
 "money-account": {
  "q": "Dünyadaki 100 yetişkinden kaçının bir banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "banka ya da mobil para hesabı var"
 },
 "health-hunger": {
  "q": "Dünyadaki 100 kişiden kaçı yeterli yiyeceğe ulaşamıyor?",
  "sentence": "Yeterli yiyecek, normal ve hareketli bir yaşam için gereken kalori demektir.",
  "stamp": "yeterli yiyeceğe ulaşamıyor"
 },
 "work-services": {
  "q": "Dünyadaki 100 çalışandan kaçı mağaza, okul ve ofis gibi hizmet işlerinde çalışıyor?",
  "sentence": "Hizmetler; ticareti, ulaşımı, otelleri, öğretmenliği, sağlık hizmetini ve ofis işlerini kapsar.",
  "stamp": "hizmet işlerinde çalışıyor"
 },
 "home-cooking": {
  "q": "Dünyadaki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 26 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "temiz yakıtla yemek pişiriyor"
 },
 "people-women": {
  "q": "Dünyadaki 100 kişiden kaçı kadın ya da kız çocuğu?",
  "sentence": "Yani yaklaşık 50 kişi erkek ya da erkek çocuğu.",
  "stamp": "kadın ya da kız çocuğu"
 },
 "health-births": {
  "q": "Dünyadaki 100 doğumdan kaçında eğitimli bir sağlık çalışanı yardımcı oluyor?",
  "sentence": "Eğitimli; doktor, hemşire ya da ebe demektir.",
  "stamp": "doğumda eğitimli sağlık çalışanı var"
 },
 "work-industry": {
  "q": "Dünyadaki 100 çalışandan kaçı fabrika ve inşaat gibi sanayi işlerinde çalışıyor?",
  "sentence": "Sanayi; madenciliği, fabrikaları, inşaatı, enerji ve su sağlamayı kapsar.",
  "stamp": "sanayide çalışıyor"
 },
 "home-slum": {
  "q": "Dünyadaki kasaba ve şehirlerde yaşayan 100 kişiden kaçı gecekondu koşullarında yaşıyor?",
  "sentence": "Bir gecekondu evinde temiz su, tuvalet, yeterli alan ya da sağlam duvarlar gibi temel şeylerden en az biri eksiktir.",
  "stamp": "şehirde gecekondu koşullarında yaşıyor"
 },
 "health-tobacco": {
  "q": "Dünyadaki 100 yetişkinden kaçı tütün kullanıyor?",
  "sentence": "Burada yetişkin, 15 yaşında ya da daha büyük herkes demektir. Tütün, sigaradan fazlasıdır.",
  "stamp": "tütün kullanıyor"
 },
 "work-self": {
  "q": "Dünyadaki 100 çalışandan kaçı kendi hesabına çalışıyor?",
  "sentence": "Maaş almadan aile işinde ya da çiftlikte yardım edenler de buna dahildir.",
  "stamp": "kendi hesabına çalışıyor"
 },
 "people-parliament-fra": {
  "q": "Fransa'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 64'ünü erkekler tutuyor.",
  "stamp": "Fransa'da milletvekilleri kadın"
 },
 "home-internet-bra": {
  "q": "Brezilya'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 16 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Brezilya'da internet kullanıyor"
 },
 "people-65-rus": {
  "q": "Rusya'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 82 kişi 65 yaşından küçük.",
  "stamp": "Rusya'da 65 yaş ve üzeri"
 },
 "home-city-jpn": {
  "q": "Japonya'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 8 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Japonya'da kasabada ya da şehirde yaşıyor"
 },
 "money-account-tur": {
  "q": "Türkiye'deki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Türkiye'de banka ya da mobil para hesabı var"
 },
 "people-children-ken": {
  "q": "Kenya'daki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Kenya'da 15 yaşından küçük çocuk"
 },
 "work-farming-chn": {
  "q": "Çin'deki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Çin'de tarımda çalışıyor"
 },
 "home-cooking-ind": {
  "q": "Hindistan'daki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 23 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Hindistan'da temiz yakıtla yemek pişiriyor"
 },
 "health-measles-phl": {
  "q": "Filipinler'deki bir yaşındaki 100 çocuktan kaçı kızamığa karşı aşılı?",
  "sentence": "Yani 100 çocuktan yaklaşık 20'si hayata bu koruma olmadan başlıyor.",
  "stamp": "Filipinler'de bir yaşındakiler kızamığa karşı aşılı"
 },
 "home-electricity-uga": {
  "q": "Uganda'daki 100 kişiden kaçının evinde elektrik var?",
  "sentence": "Yani 100 kişiden yaklaşık 45'i hâlâ elektriksiz yaşıyor.",
  "stamp": "Uganda'da evinde elektrik var"
 },
 "school-read-bgd": {
  "q": "Bangladeş'teki 100 yetişkinden kaçı okuyup yazabiliyor?",
  "sentence": "Burada yetişkin, 15 yaşında ya da daha büyük herkes demektir.",
  "stamp": "Bangladeş'te yetişkinler okuyup yazabiliyor"
 },
 "work-women-jpn": {
  "q": "Japonya'nın çalışan nüfusundaki 100 kişiden kaçı kadın?",
  "sentence": "Çalışan nüfus, işi olan ya da iş arayan herkesi sayar.",
  "stamp": "Japonya'da çalışanlar kadın"
 },
 "home-water-eth": {
  "q": "Etiyopya'daki 100 kişiden kaçının evinde güvenli içme suyu var?",
  "sentence": "Güvenli su; evde olan, ihtiyaç duyulduğunda hazır bulunan ve kirlenmemiş sudur.",
  "stamp": "Etiyopya'da evinde güvenli içme suyu var"
 },
 "people-parliament-bra": {
  "q": "Brezilya'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 82'sini erkekler tutuyor.",
  "stamp": "Brezilya'da milletvekilleri kadın"
 },
 "home-toilet-chn": {
  "q": "Çin'deki 100 kişiden kaçının evinde güvenli bir tuvalet var?",
  "sentence": "Güvenli tuvalet, başka evlerle paylaşılmayan ve atığı güvenle uzaklaştırılan ya da arıtılan tuvalettir.",
  "stamp": "Çin'de evinde güvenli tuvalet var"
 },
 "money-account-ken": {
  "q": "Kenya'daki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Kenya'da banka ya da mobil para hesabı var"
 },
 "home-internet-egy": {
  "q": "Mısır'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 25 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Mısır'da internet kullanıyor"
 },
 "people-65-can": {
  "q": "Kanada'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 80 kişi 65 yaşından küçük.",
  "stamp": "Kanada'da 65 yaş ve üzeri"
 },
 "home-city-vnm": {
  "q": "Vietnam'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 61 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Vietnam'da kasabada ya da şehirde yaşıyor"
 },
 "work-farming-idn": {
  "q": "Endonezya'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Endonezya'da tarımda çalışıyor"
 },
 "people-children-bra": {
  "q": "Brezilya'daki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Brezilya'da 15 yaşından küçük çocuk"
 },
 "home-cooking-ken": {
  "q": "Kenya'daki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 68 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Kenya'da temiz yakıtla yemek pişiriyor"
 },
 "people-parliament-jpn": {
  "q": "Japonya'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 84'ünü erkekler tutuyor.",
  "stamp": "Japonya'da milletvekilleri kadın"
 },
 "home-electricity-nga": {
  "q": "Nijerya'daki 100 kişiden kaçının evinde elektrik var?",
  "sentence": "Yani 100 kişiden yaklaşık 37'si hâlâ elektriksiz yaşıyor.",
  "stamp": "Nijerya'da evinde elektrik var"
 },
 "health-measles-afg": {
  "q": "Afganistan'daki bir yaşındaki 100 çocuktan kaçı kızamığa karşı aşılı?",
  "sentence": "Yani 100 çocuktan yaklaşık 45'i hayata bu koruma olmadan başlıyor.",
  "stamp": "Afganistan'da bir yaşındakiler kızamığa karşı aşılı"
 },
 "home-internet-mex": {
  "q": "Meksika'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 17 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Meksika'da internet kullanıyor"
 },
 "people-65-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 82 kişi 65 yaşından küçük.",
  "stamp": "ABD'de 65 yaş ve üzeri"
 },
 "money-account-ind": {
  "q": "Hindistan'daki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Hindistan'da banka ya da mobil para hesabı var"
 },
 "home-city-bgd": {
  "q": "Bangladeş'teki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 67 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Bangladeş'te kasabada ya da şehirde yaşıyor"
 },
 "work-farming-bra": {
  "q": "Brezilya'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Brezilya'da tarımda çalışıyor"
 },
 "home-water-pak": {
  "q": "Pakistan'daki 100 kişiden kaçının evinde güvenli içme suyu var?",
  "sentence": "Güvenli su; evde olan, ihtiyaç duyulduğunda hazır bulunan ve kirlenmemiş sudur.",
  "stamp": "Pakistan'da evinde güvenli içme suyu var"
 },
 "people-parliament-gbr": {
  "q": "Birleşik Krallık'taki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 60'ını erkekler tutuyor.",
  "stamp": "Birleşik Krallık'ta milletvekilleri kadın"
 },
 "home-cooking-nga": {
  "q": "Nijerya'daki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 74 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Nijerya'da temiz yakıtla yemek pişiriyor"
 },
 "people-children-deu": {
  "q": "Almanya'daki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Almanya'da 15 yaşından küçük çocuk"
 },
 "home-electricity-eth": {
  "q": "Etiyopya'daki 100 kişiden kaçının evinde elektrik var?",
  "sentence": "Yani 100 kişiden yaklaşık 43'ü hâlâ elektriksiz yaşıyor.",
  "stamp": "Etiyopya'da evinde elektrik var"
 },
 "people-65-chn": {
  "q": "Çin'deki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 85 kişi 65 yaşından küçük.",
  "stamp": "Çin'de 65 yaş ve üzeri"
 },
 "home-internet-zaf": {
  "q": "Güney Afrika'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 22 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Güney Afrika'da internet kullanıyor"
 },
 "school-read-ind": {
  "q": "Hindistan'daki 100 yetişkinden kaçı okuyup yazabiliyor?",
  "sentence": "Burada yetişkin, 15 yaşında ya da daha büyük herkes demektir.",
  "stamp": "Hindistan'da yetişkinler okuyup yazabiliyor"
 },
 "money-account-bra": {
  "q": "Brezilya'daki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Brezilya'da banka ya da mobil para hesabı var"
 },
 "home-city-ken": {
  "q": "Kenya'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 68 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Kenya'da kasabada ya da şehirde yaşıyor"
 },
 "work-farming-vnm": {
  "q": "Vietnam'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Vietnam'da tarımda çalışıyor"
 },
 "people-parliament-ind": {
  "q": "Hindistan'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 86'sını erkekler tutuyor.",
  "stamp": "Hindistan'da milletvekilleri kadın"
 },
 "health-measles-mdg": {
  "q": "Madagaskar'daki bir yaşındaki 100 çocuktan kaçı kızamığa karşı aşılı?",
  "sentence": "Yani 100 çocuktan yaklaşık 54'ü hayata bu koruma olmadan başlıyor.",
  "stamp": "Madagaskar'da bir yaşındakiler kızamığa karşı aşılı"
 },
 "home-toilet-bra": {
  "q": "Brezilya'daki 100 kişiden kaçının evinde güvenli bir tuvalet var?",
  "sentence": "Güvenli tuvalet, başka evlerle paylaşılmayan ve atığı güvenle uzaklaştırılan ya da arıtılan tuvalettir.",
  "stamp": "Brezilya'da evinde güvenli tuvalet var"
 },
 "people-65-jpn": {
  "q": "Japonya'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 70 kişi 65 yaşından küçük.",
  "stamp": "Japonya'da 65 yaş ve üzeri"
 },
 "home-cooking-phl": {
  "q": "Filipinler'deki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 40 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Filipinler'de temiz yakıtla yemek pişiriyor"
 },
 "people-children-ind": {
  "q": "Hindistan'daki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Hindistan'da 15 yaşından küçük çocuk"
 },
 "home-internet-idn": {
  "q": "Endonezya'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 27 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Endonezya'da internet kullanıyor"
 },
 "work-women-egy": {
  "q": "Mısır'ın çalışan nüfusundaki 100 kişiden kaçı kadın?",
  "sentence": "Çalışan nüfus, işi olan ya da iş arayan herkesi sayar.",
  "stamp": "Mısır'da çalışanlar kadın"
 },
 "home-electricity-mdg": {
  "q": "Madagaskar'daki 100 kişiden kaçının evinde elektrik var?",
  "sentence": "Yani 100 kişiden yaklaşık 57'si hâlâ elektriksiz yaşıyor.",
  "stamp": "Madagaskar'da evinde elektrik var"
 },
 "people-parliament-can": {
  "q": "Kanada'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 70'ini erkekler tutuyor.",
  "stamp": "Kanada'da milletvekilleri kadın"
 },
 "home-city-nga": {
  "q": "Nijerya'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 36 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Nijerya'da kasabada ya da şehirde yaşıyor"
 },
 "work-farming-eth": {
  "q": "Etiyopya'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Etiyopya'da tarımda çalışıyor"
 },
 "home-water-bgd": {
  "q": "Bangladeş'teki 100 kişiden kaçının evinde güvenli içme suyu var?",
  "sentence": "Güvenli su; evde olan, ihtiyaç duyulduğunda hazır bulunan ve kirlenmemiş sudur.",
  "stamp": "Bangladeş'te evinde güvenli içme suyu var"
 },
 "people-65-bra": {
  "q": "Brezilya'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 89 kişi 65 yaşından küçük.",
  "stamp": "Brezilya'da 65 yaş ve üzeri"
 },
 "money-account-pak": {
  "q": "Pakistan'daki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Pakistan'da banka ya da mobil para hesabı var"
 },
 "home-internet-ind": {
  "q": "Hindistan'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 30 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Hindistan'da internet kullanıyor"
 },
 "people-children-eth": {
  "q": "Etiyopya'daki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Etiyopya'da 15 yaşından küçük çocuk"
 },
 "home-cooking-bgd": {
  "q": "Bangladeş'teki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 72 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Bangladeş'te temiz yakıtla yemek pişiriyor"
 },
 "health-measles-pak": {
  "q": "Pakistan'daki bir yaşındaki 100 çocuktan kaçı kızamığa karşı aşılı?",
  "sentence": "Yani 100 çocuktan yaklaşık 14'ü hayata bu koruma olmadan başlıyor.",
  "stamp": "Pakistan'da bir yaşındakiler kızamığa karşı aşılı"
 },
 "home-electricity-mmr": {
  "q": "Myanmar'daki 100 kişiden kaçının evinde elektrik var?",
  "sentence": "Yani 100 kişiden yaklaşık 20'si hâlâ elektriksiz yaşıyor.",
  "stamp": "Myanmar'da evinde elektrik var"
 },
 "people-parliament-nzl": {
  "q": "Yeni Zelanda'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 54'ünü erkekler tutuyor.",
  "stamp": "Yeni Zelanda'da milletvekilleri kadın"
 },
 "home-city-egy": {
  "q": "Mısır'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 57 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Mısır'da kasabada ya da şehirde yaşıyor"
 },
 "people-65-ind": {
  "q": "Hindistan'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 93 kişi 65 yaşından küçük.",
  "stamp": "Hindistan'da 65 yaş ve üzeri"
 },
 "work-farming-ken": {
  "q": "Kenya'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Kenya'da tarımda çalışıyor"
 },
 "school-read-pak": {
  "q": "Pakistan'daki 100 yetişkinden kaçı okuyup yazabiliyor?",
  "sentence": "Burada yetişkin, 15 yaşında ya da daha büyük herkes demektir.",
  "stamp": "Pakistan'da yetişkinler okuyup yazabiliyor"
 },
 "home-internet-vnm": {
  "q": "Vietnam'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 16 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Vietnam'da internet kullanıyor"
 },
 "money-account-nga": {
  "q": "Nijerya'daki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Nijerya'da banka ya da mobil para hesabı var"
 },
 "home-water-mex": {
  "q": "Meksika'daki 100 kişiden kaçının evinde güvenli içme suyu var?",
  "sentence": "Güvenli su; evde olan, ihtiyaç duyulduğunda hazır bulunan ve kirlenmemiş sudur.",
  "stamp": "Meksika'da evinde güvenli içme suyu var"
 },
 "people-children-chn": {
  "q": "Çin'deki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Çin'de 15 yaşından küçük çocuk"
 },
 "home-cooking-mmr": {
  "q": "Myanmar'daki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 46 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Myanmar'da temiz yakıtla yemek pişiriyor"
 },
 "people-parliament-esp": {
  "q": "İspanya'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 56'sını erkekler tutuyor.",
  "stamp": "İspanya'da milletvekilleri kadın"
 },
 "home-toilet-nga": {
  "q": "Nijerya'daki 100 kişiden kaçının evinde güvenli bir tuvalet var?",
  "sentence": "Güvenli tuvalet, başka evlerle paylaşılmayan ve atığı güvenle uzaklaştırılan ya da arıtılan tuvalettir.",
  "stamp": "Nijerya'da evinde güvenli tuvalet var"
 },
 "work-farming-pak": {
  "q": "Pakistan'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Pakistan'da tarımda çalışıyor"
 },
 "home-city-chn": {
  "q": "Çin'deki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 34 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Çin'de kasabada ya da şehirde yaşıyor"
 },
 "people-65-deu": {
  "q": "Almanya'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 76 kişi 65 yaşından küçük.",
  "stamp": "Almanya'da 65 yaş ve üzeri"
 },
 "home-electricity-hti": {
  "q": "Haiti'deki 100 kişiden kaçının evinde elektrik var?",
  "sentence": "Yani 100 kişiden yaklaşık 46'sı hâlâ elektriksiz yaşıyor.",
  "stamp": "Haiti'de evinde elektrik var"
 },
 "money-account-mex": {
  "q": "Meksika'daki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Meksika'da banka ya da mobil para hesabı var"
 },
 "home-internet-nga": {
  "q": "Nijerya'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 59 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Nijerya'da internet kullanıyor"
 },
 "health-measles-eth": {
  "q": "Etiyopya'daki bir yaşındaki 100 çocuktan kaçı kızamığa karşı aşılı?",
  "sentence": "Yani 100 çocuktan yaklaşık 28'i hayata bu koruma olmadan başlıyor.",
  "stamp": "Etiyopya'da bir yaşındakiler kızamığa karşı aşılı"
 },
 "people-parliament-zaf": {
  "q": "Güney Afrika'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 55'ini erkekler tutuyor.",
  "stamp": "Güney Afrika'da milletvekilleri kadın"
 },
 "home-cooking-idn": {
  "q": "Endonezya'daki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 9 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Endonezya'da temiz yakıtla yemek pişiriyor"
 },
 "people-children-pak": {
  "q": "Pakistan'daki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Pakistan'da 15 yaşından küçük çocuk"
 },
 "home-city-deu": {
  "q": "Almanya'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 18 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Almanya'da kasabada ya da şehirde yaşıyor"
 },
 "people-65-kor": {
  "q": "Güney Kore'deki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 80 kişi 65 yaşından küçük.",
  "stamp": "Güney Kore'de 65 yaş ve üzeri"
 },
 "home-water-nga": {
  "q": "Nijerya'daki 100 kişiden kaçının evinde güvenli içme suyu var?",
  "sentence": "Güvenli su; evde olan, ihtiyaç duyulduğunda hazır bulunan ve kirlenmemiş sudur.",
  "stamp": "Nijerya'da evinde güvenli içme suyu var"
 },
 "work-farming-ind": {
  "q": "Hindistan'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Hindistan'da tarımda çalışıyor"
 },
 "home-electricity-moz": {
  "q": "Mozambik'teki 100 kişiden kaçının evinde elektrik var?",
  "sentence": "Yani 100 kişiden yaklaşık 63'ü hâlâ elektriksiz yaşıyor.",
  "stamp": "Mozambik'te evinde elektrik var"
 },
 "money-account-vnm": {
  "q": "Vietnam'daki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Vietnam'da banka ya da mobil para hesabı var"
 },
 "home-internet-pak": {
  "q": "Pakistan'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 43 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Pakistan'da internet kullanıyor"
 },
 "work-women-ind": {
  "q": "Hindistan'ın çalışan nüfusundaki 100 kişiden kaçı kadın?",
  "sentence": "Çalışan nüfus, işi olan ya da iş arayan herkesi sayar.",
  "stamp": "Hindistan'da çalışanlar kadın"
 },
 "people-parliament-swe": {
  "q": "İsveç'teki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 55'ini erkekler tutuyor.",
  "stamp": "İsveç'te milletvekilleri kadın"
 },
 "school-read-egy": {
  "q": "Mısır'daki 100 yetişkinden kaçı okuyup yazabiliyor?",
  "sentence": "Burada yetişkin, 15 yaşında ya da daha büyük herkes demektir.",
  "stamp": "Mısır'da yetişkinler okuyup yazabiliyor"
 },
 "home-city-eth": {
  "q": "Etiyopya'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 76 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Etiyopya'da kasabada ya da şehirde yaşıyor"
 },
 "people-65-gbr": {
  "q": "Birleşik Krallık'taki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 80 kişi 65 yaşından küçük.",
  "stamp": "Birleşik Krallık'ta 65 yaş ve üzeri"
 },
 "home-cooking-pak": {
  "q": "Pakistan'daki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 45 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Pakistan'da temiz yakıtla yemek pişiriyor"
 },
 "people-children-nga": {
  "q": "Nijerya'daki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Nijerya'da 15 yaşından küçük çocuk"
 },
 "home-toilet-ind": {
  "q": "Hindistan'daki 100 kişiden kaçının evinde güvenli bir tuvalet var?",
  "sentence": "Güvenli tuvalet, başka evlerle paylaşılmayan ve atığı güvenle uzaklaştırılan ya da arıtılan tuvalettir.",
  "stamp": "Hindistan'da evinde güvenli tuvalet var"
 },
 "money-account-bgd": {
  "q": "Bangladeş'teki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Bangladeş'te banka ya da mobil para hesabı var"
 },
 "home-electricity-tza": {
  "q": "Tanzanya'daki 100 kişiden kaçının evinde elektrik var?",
  "sentence": "Yani 100 kişiden yaklaşık 48'i hâlâ elektriksiz yaşıyor.",
  "stamp": "Tanzanya'da evinde elektrik var"
 },
 "work-farming-egy": {
  "q": "Mısır'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Mısır'da tarımda çalışıyor"
 },
 "home-internet-eth": {
  "q": "Etiyopya'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 78 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Etiyopya'da internet kullanıyor"
 },
 "people-parliament-mex": {
  "q": "Meksika'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 50'sini erkekler tutuyor.",
  "stamp": "Meksika'da milletvekilleri kadın"
 },
 "health-measles-nga": {
  "q": "Nijerya'daki bir yaşındaki 100 çocuktan kaçı kızamığa karşı aşılı?",
  "sentence": "Yani 100 çocuktan yaklaşık 43'ü hayata bu koruma olmadan başlıyor.",
  "stamp": "Nijerya'da bir yaşındakiler kızamığa karşı aşılı"
 },
 "home-city-ind": {
  "q": "Hindistan'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 64 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Hindistan'da kasabada ya da şehirde yaşıyor"
 },
 "people-65-fra": {
  "q": "Fransa'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 77 kişi 65 yaşından küçük.",
  "stamp": "Fransa'da 65 yaş ve üzeri"
 },
 "home-water-bra": {
  "q": "Brezilya'daki 100 kişiden kaçının evinde güvenli içme suyu var?",
  "sentence": "Güvenli su; evde olan, ihtiyaç duyulduğunda hazır bulunan ve kirlenmemiş sudur.",
  "stamp": "Brezilya'da evinde güvenli içme suyu var"
 },
 "money-account-idn": {
  "q": "Endonezya'daki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Endonezya'da banka ya da mobil para hesabı var"
 },
 "home-cooking-eth": {
  "q": "Etiyopya'daki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 93 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Etiyopya'da temiz yakıtla yemek pişiriyor"
 },
 "people-children-jpn": {
  "q": "Japonya'daki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Japonya'da 15 yaşından küçük çocuk"
 },
 "work-farming-bgd": {
  "q": "Bangladeş'teki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Bangladeş'te tarımda çalışıyor"
 },
 "home-electricity-ken": {
  "q": "Kenya'daki 100 kişiden kaçının evinde elektrik var?",
  "sentence": "Yani 100 kişiden yaklaşık 23'ü hâlâ elektriksiz yaşıyor.",
  "stamp": "Kenya'da evinde elektrik var"
 },
 "people-parliament-rwa": {
  "q": "Ruanda'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 36'sını erkekler tutuyor.",
  "stamp": "Ruanda'da milletvekilleri kadın"
 },
 "home-city-pak": {
  "q": "Pakistan'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 60 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Pakistan'da kasabada ya da şehirde yaşıyor"
 },
 "people-65-ita": {
  "q": "İtalya'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 75 kişi 65 yaşından küçük.",
  "stamp": "İtalya'da 65 yaş ve üzeri"
 },
 "home-internet-ken": {
  "q": "Kenya'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 65 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Kenya'da internet kullanıyor"
 },
 "health-diabetes-pak": {
  "q": "Pakistan'daki 100 yetişkinden kaçında diyabet var?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 11.",
  "stamp": "Pakistan'da yetişkinlerde diyabet var"
 },
 "school-degree-tur": {
  "q": "Türkiye'deki 25 yaş ve üzeri 100 kişiden kaçının üniversite diploması var?",
  "sentence": "Yani yaklaşık 76 kişinin diploması yok.",
  "stamp": "Türkiye'de 25 yaş ve üzerindekilerin üniversite diploması var"
 },
 "live-over-100-million": {
  "q": "Dünyadaki 100 kişiden kaçı nüfusu 100 milyondan fazla olan bir ülkede yaşıyor?",
  "sentence": "Böyle yalnızca 16 ülke var.",
  "stamp": "nüfusu 100 milyondan fazla olan bir ülkede yaşıyor"
 },
 "work-women-active-ita": {
  "q": "İtalya'daki 100 kadından kaçı çalışıyor ya da iş arıyor?",
  "sentence": "15 yaş ve üzeri kadınlar. Dünyanın tamamında bu sayı yaklaşık 49.",
  "stamp": "İtalya'da kadınlar çalışıyor ya da iş arıyor"
 },
 "home-big-city-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 kişiden kaçı nüfusu bir milyondan fazla olan bir şehirde yaşıyor?",
  "sentence": "Şehrin çevresindeki kasabalar da şehirden sayılıyor.",
  "stamp": "ABD'de nüfusu bir milyondan fazla olan bir şehirde yaşıyor"
 },
 "teach-primary-ind": {
  "q": "Hindistan'daki 100 ilkokul öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 41 kişi erkek.",
  "stamp": "Hindistan'da ilkokul öğretmenleri kadın"
 },
 "people-65-tha": {
  "q": "Tayland'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 84 kişi 65 yaşından küçük.",
  "stamp": "Tayland'da 65 yaş ve üzeri"
 },
 "youth-neither-deu": {
  "q": "Almanya'daki 100 gençten kaçı ne okulda ne işte ne de meslek eğitiminde?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir.",
  "stamp": "Almanya'da gençler ne okulda ne işte ne de meslek eğitiminde"
 },
 "work-industry-vnm": {
  "q": "Vietnam'daki 100 çalışandan kaçı fabrika ve inşaat gibi sanayi işlerinde çalışıyor?",
  "sentence": "Sanayi; madenciliği, fabrikaları, inşaatı, enerji ve su sağlamayı kapsar.",
  "stamp": "Vietnam'da sanayide çalışıyor"
 },
 "home-soap": {
  "q": "Dünyadaki 100 kişiden kaçının evinde ellerini yıkamak için sabun ve su var?",
  "sentence": "Yani yaklaşık 22 kişinin evinde yok.",
  "stamp": "dünyada evinde sabun ve su var"
 },
 "health-tobacco-men-ind": {
  "q": "Hindistan'daki 100 erkekten kaçı tütün kullanıyor?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 33.",
  "stamp": "Hindistan'da erkekler tütün kullanıyor"
 },
 "people-ministers-zaf": {
  "q": "Güney Afrika'daki 100 bakandan kaçı kadın?",
  "sentence": "2025 yılında sayıldı. Dünyanın tamamında bu sayı yaklaşık 22.",
  "stamp": "Güney Afrika'da bakanlar kadın"
 },
 "work-boss-ita": {
  "q": "İtalya'daki 100 şirketin kaçında en üst yönetici kadın?",
  "sentence": "En az beş çalışanı olan şirketler sayıldı. Dünyanın tamamında bu sayı yaklaşık 20.",
  "stamp": "İtalya'da şirketlerde en üst yönetici kadın"
 },
 "work-short-week-nld": {
  "q": "Hollanda'daki 100 çalışandan kaçı haftada 35 saatten az çalışıyor?",
  "sentence": "Diğer 38 kişi 35 saat ya da daha fazla çalışıyor.",
  "stamp": "Hollanda'da haftada 35 saatten az çalışıyor"
 },
 "work-women-active-irn": {
  "q": "İran'daki 100 kadından kaçı çalışıyor ya da iş arıyor?",
  "sentence": "15 yaş ve üzeri kadınlar. Dünyanın tamamında bu sayı yaklaşık 49.",
  "stamp": "İran'da kadınlar çalışıyor ya da iş arıyor"
 },
 "people-children-cod": {
  "q": "Demokratik Kongo Cumhuriyeti'ndeki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Demokratik Kongo Cumhuriyeti'nde 15 yaşından küçük çocuk"
 },
 "teach-university-gha": {
  "q": "Gana'daki 100 üniversite hocasından kaçı kadın?",
  "sentence": "Yani yaklaşık 75 kişi erkek.",
  "stamp": "Gana'da üniversite hocaları kadın"
 },
 "people-65-mex": {
  "q": "Meksika'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 91 kişi 65 yaşından küçük.",
  "stamp": "Meksika'da 65 yaş ve üzeri"
 },
 "home-city-pol": {
  "q": "Polonya'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 40 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Polonya'da kasabada ya da şehirde yaşıyor"
 },
 "people-parliament-tur": {
  "q": "Türkiye'deki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 80'ini erkekler tutuyor.",
  "stamp": "Türkiye'de milletvekilleri kadın"
 },
 "teach-secondary-mex": {
  "q": "Meksika'daki 100 ortaokul ve lise öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 46 kişi erkek.",
  "stamp": "Meksika'da ortaokul ve lise öğretmenleri kadın"
 },
 "work-women-usa": {
  "q": "Amerika Birleşik Devletleri'nin çalışan nüfusundaki 100 kişiden kaçı kadın?",
  "sentence": "Çalışan nüfus, işi olan ya da iş arayan herkesi sayar.",
  "stamp": "ABD'de çalışanlar kadın"
 },
 "people-born-abroad-sau": {
  "q": "Suudi Arabistan'daki 100 kişiden kaçı başka bir ülkede doğdu?",
  "sentence": "Dünyanın tamamında bu sayı yalnızca 4 kadar.",
  "stamp": "Suudi Arabistan'da başka bir ülkede doğmuş"
 },
 "home-largest-city-bra": {
  "q": "Brezilya'daki kasaba ve şehirlerde yaşayan 100 kişiden kaçı São Paulo'da yaşıyor?",
  "sentence": "São Paulo'nun çevresindeki kasabalar da buna dahildir.",
  "stamp": "Brezilya'da şehirde oturanlar São Paulo'da yaşıyor"
 },
 "teach-primary": {
  "q": "Dünyadaki 100 ilkokul öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 30 kişi erkek.",
  "stamp": "dünyada ilkokul öğretmenleri kadın"
 },
 "money-account-ita": {
  "q": "İtalya'daki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "İtalya'da banka ya da mobil para hesabı var"
 },
 "work-self-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 çalışandan kaçı kendi hesabına çalışıyor?",
  "sentence": "Maaş almadan aile işinde ya da çiftlikte yardım edenler de buna dahildir.",
  "stamp": "ABD'de kendi hesabına çalışıyor"
 },
 "health-tobacco-men-chn": {
  "q": "Çin'deki 100 erkekten kaçı tütün kullanıyor?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 33.",
  "stamp": "Çin'de erkekler tütün kullanıyor"
 },
 "people-ministers-mex": {
  "q": "Meksika'daki 100 bakandan kaçı kadın?",
  "sentence": "2025 yılında sayıldı. Dünyanın tamamında bu sayı yaklaşık 22.",
  "stamp": "Meksika'da bakanlar kadın"
 },
 "live-south-of-sahara": {
  "q": "Dünyadaki 100 kişiden kaçı Sahra Çölü'nün güneyindeki Afrika'da yaşıyor?",
  "sentence": "Orada en kalabalık ülke Nijerya.",
  "stamp": "Sahra'nın güneyindeki Afrika'da yaşıyor"
 },
 "people-children-kor": {
  "q": "Güney Kore'deki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Güney Kore'de 15 yaşından küçük çocuk"
 },
 "work-women-tur": {
  "q": "Türkiye'nin çalışan nüfusundaki 100 kişiden kaçı kadın?",
  "sentence": "Çalışan nüfus, işi olan ya da iş arayan herkesi sayar.",
  "stamp": "Türkiye'de çalışanlar kadın"
 },
 "work-boss-deu": {
  "q": "Almanya'daki 100 şirketin kaçında en üst yönetici kadın?",
  "sentence": "En az beş çalışanı olan şirketler sayıldı. Dünyanın tamamında bu sayı yaklaşık 20.",
  "stamp": "Almanya'da şirketlerde en üst yönetici kadın"
 },
 "teach-primary-ita": {
  "q": "İtalya'daki 100 ilkokul öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 6 kişi erkek.",
  "stamp": "İtalya'da ilkokul öğretmenleri kadın"
 },
 "home-cooking-lka": {
  "q": "Sri Lanka'daki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 69 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Sri Lanka'da temiz yakıtla yemek pişiriyor"
 },
 "home-largest-city-fra": {
  "q": "Fransa'daki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Paris'te yaşıyor?",
  "sentence": "Paris'in çevresindeki kasabalar da buna dahildir.",
  "stamp": "Fransa'da şehirde oturanlar Paris'te yaşıyor"
 },
 "babies-china": {
  "q": "Dünyada doğan 100 bebekten kaçı Çin'de doğuyor?",
  "sentence": "Her 100 kişiden 17 kadarı orada yaşıyor.",
  "stamp": "bebekler Çin'de doğuyor"
 },
 "work-services-chn": {
  "q": "Çin'deki 100 çalışandan kaçı mağaza, okul ve ofis gibi hizmet işlerinde çalışıyor?",
  "sentence": "Hizmetler; ticareti, ulaşımı, otelleri, öğretmenliği, sağlık hizmetini ve ofis işlerini kapsar.",
  "stamp": "Çin'de hizmet işlerinde çalışıyor"
 },
 "money-830-ind": {
  "q": "Hindistan'daki 100 kişiden kaçı günde 8,30 dolardan az parayla yaşıyor?",
  "sentence": "Dolar tutarı, o ülkede paranın satın alabildiği şeye göre ayarlanmıştır.",
  "stamp": "Hindistan'da günde 8,30 dolardan azla yaşıyor"
 },
 "home-soap-nga": {
  "q": "Nijerya'daki 100 kişiden kaçının evinde ellerini yıkamak için sabun ve su var?",
  "sentence": "Yani yaklaşık 69 kişinin evinde yok.",
  "stamp": "Nijerya'da evinde sabun ve su var"
 },
 "long-girls-jpn": {
  "q": "Bugün Japonya'da doğan 100 kız bebekten kaçı 65 yaşını görecek?",
  "sentence": "Bugünkü risklere göre hesaplandı. Dünyanın tamamında bu sayı yaklaşık 83.",
  "stamp": "Japonya'da doğan kız bebekler 65 yaşını görecek"
 },
 "long-boys-rus": {
  "q": "Bugün Rusya'da doğan 100 erkek bebekten kaçı 65 yaşını görecek?",
  "sentence": "Bugünkü risklere göre hesaplandı. Dünyanın tamamında bu sayı yaklaşık 74.",
  "stamp": "Rusya'da doğan erkek bebekler 65 yaşını görecek"
 },
 "work-self-ind": {
  "q": "Hindistan'daki 100 çalışandan kaçı kendi hesabına çalışıyor?",
  "sentence": "Maaş almadan aile işinde ya da çiftlikte yardım edenler de buna dahildir.",
  "stamp": "Hindistan'da kendi hesabına çalışıyor"
 },
 "live-monarchy": {
  "q": "Dünyadaki 100 kişiden kaçı kralı, kraliçesi ya da başka bir hükümdarı olan bir ülkede yaşıyor?",
  "sentence": "Japonya'nın bir imparatoru var; Kanada'nın kralı ise İngiltere'ninkiyle aynı.",
  "stamp": "hükümdarı olan bir ülkede yaşıyor"
 },
 "work-short-week-gbr": {
  "q": "Birleşik Krallık'taki 100 çalışandan kaçı haftada 35 saatten az çalışıyor?",
  "sentence": "Diğer 58 kişi 35 saat ya da daha fazla çalışıyor.",
  "stamp": "Birleşik Krallık'ta haftada 35 saatten az çalışıyor"
 },
 "health-tobacco-women": {
  "q": "Dünyadaki 100 kadından kaçı tütün kullanıyor?",
  "sentence": "Sigara, nargile ve çiğnenen tütün, hepsi sayılıyor.",
  "stamp": "dünyada kadınlar tütün kullanıyor"
 },
 "home-largest-city-jpn": {
  "q": "Japonya'daki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Tokyo'da yaşıyor?",
  "sentence": "Tokyo'nun çevresindeki kasabalar da buna dahildir.",
  "stamp": "Japonya'da şehirde oturanlar Tokyo'da yaşıyor"
 },
 "teach-primary-tur": {
  "q": "Türkiye'deki 100 ilkokul öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 34 kişi erkek.",
  "stamp": "Türkiye'de ilkokul öğretmenleri kadın"
 },
 "home-city-lka": {
  "q": "Sri Lanka'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 80 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Sri Lanka'da kasabada ya da şehirde yaşıyor"
 },
 "school-degree-irl": {
  "q": "İrlanda'daki 25 yaş ve üzeri 100 kişiden kaçının üniversite diploması var?",
  "sentence": "Yani yaklaşık 58 kişinin diploması yok.",
  "stamp": "İrlanda'da 25 yaş ve üzerindekilerin üniversite diploması var"
 },
 "people-born-abroad-sgp": {
  "q": "Singapur'daki 100 kişiden kaçı başka bir ülkede doğdu?",
  "sentence": "Dünyanın tamamında bu sayı yalnızca 4 kadar.",
  "stamp": "Singapur'da başka bir ülkede doğmuş"
 },
 "long-boys": {
  "q": "Bugün dünyada doğan 100 erkek bebekten kaçı 65 yaşını görecek?",
  "sentence": "Her yaşta bugünkü riskler hesaba katıldı.",
  "stamp": "dünyada doğan erkek bebekler 65 yaşını görecek"
 },
 "work-women-active-isl": {
  "q": "İzlanda'daki 100 kadından kaçı çalışıyor ya da iş arıyor?",
  "sentence": "15 yaş ve üzeri kadınlar. Dünyanın tamamında bu sayı yaklaşık 49.",
  "stamp": "İzlanda'da kadınlar çalışıyor ya da iş arıyor"
 },
 "work-industry-tur": {
  "q": "Türkiye'deki 100 çalışandan kaçı fabrika ve inşaat gibi sanayi işlerinde çalışıyor?",
  "sentence": "Sanayi; madenciliği, fabrikaları, inşaatı, enerji ve su sağlamayı kapsar.",
  "stamp": "Türkiye'de sanayide çalışıyor"
 },
 "people-65-egy": {
  "q": "Mısır'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 95 kişi 65 yaşından küçük.",
  "stamp": "Mısır'da 65 yaş ve üzeri"
 },
 "health-food-per": {
  "q": "Peru'daki 100 kişiden kaçı her zaman yeterli ve iyi yiyecek bulacağından emin olamıyor?",
  "sentence": "Yılın bir döneminde buna yetecek para yoktu.",
  "stamp": "Peru'da her zaman yeterli ve iyi yiyecek bulacağından emin olamıyor"
 },
 "work-managers-phl": {
  "q": "Filipinler'deki 100 yöneticiden kaçı kadın?",
  "sentence": "Orta ve üst düzey yöneticiler sayılıyor.",
  "stamp": "Filipinler'de yöneticiler kadın"
 },
 "work-short-week-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 çalışandan kaçı haftada 35 saatten az çalışıyor?",
  "sentence": "Diğer 73 kişi 35 saat ya da daha fazla çalışıyor.",
  "stamp": "ABD'de haftada 35 saatten az çalışıyor"
 },
 "teach-primary-chn": {
  "q": "Çin'deki 100 ilkokul öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 25 kişi erkek.",
  "stamp": "Çin'de ilkokul öğretmenleri kadın"
 },
 "people-children-tur": {
  "q": "Türkiye'deki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Türkiye'de 15 yaşından küçük çocuk"
 },
 "live-three-biggest": {
  "q": "Dünyadaki 100 kişiden kaçı Hindistan, Çin ya da Amerika Birleşik Devletleri'nde yaşıyor?",
  "sentence": "Nüfusu en kalabalık üç ülke.",
  "stamp": "Hindistan, Çin ya da ABD'de yaşıyor"
 },
 "work-industry-gbr": {
  "q": "Birleşik Krallık'taki 100 çalışandan kaçı fabrika ve inşaat gibi sanayi işlerinde çalışıyor?",
  "sentence": "Sanayi; madenciliği, fabrikaları, inşaatı, enerji ve su sağlamayı kapsar.",
  "stamp": "Birleşik Krallık'ta sanayide çalışıyor"
 },
 "home-largest-city-tur": {
  "q": "Türkiye'deki kasaba ve şehirlerde yaşayan 100 kişiden kaçı İstanbul'da yaşıyor?",
  "sentence": "İstanbul'un çevresindeki kasabalar da buna dahildir.",
  "stamp": "Türkiye'de şehirde oturanlar İstanbul'da yaşıyor"
 },
 "people-born-abroad-qat": {
  "q": "Katar'daki 100 kişiden kaçı başka bir ülkede doğdu?",
  "sentence": "Dünyanın tamamında bu sayı yalnızca 4 kadar.",
  "stamp": "Katar'da başka bir ülkede doğmuş"
 },
 "work-youth-jobless-swe": {
  "q": "İsveç'teki çalışmak isteyen 100 gençten kaçının işi yok?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir. Dünyanın tamamında bu sayı yaklaşık 13.",
  "stamp": "İsveç'te çalışmak isteyen gençlerin işi yok"
 },
 "children-africa": {
  "q": "Dünyadaki 15 yaşından küçük 100 çocuktan kaçı Afrika'da yaşıyor?",
  "sentence": "Oysa her 100 kişiden yalnızca 19 kadarı orada yaşıyor.",
  "stamp": "15 yaşından küçük çocuklar Afrika'da yaşıyor"
 },
 "health-tobacco-men-bra": {
  "q": "Brezilya'daki 100 erkekten kaçı tütün kullanıyor?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 33.",
  "stamp": "Brezilya'da erkekler tütün kullanıyor"
 },
 "long-boys-tur": {
  "q": "Bugün Türkiye'de doğan 100 erkek bebekten kaçı 65 yaşını görecek?",
  "sentence": "Bugünkü risklere göre hesaplandı. Dünyanın tamamında bu sayı yaklaşık 74.",
  "stamp": "Türkiye'de doğan erkek bebekler 65 yaşını görecek"
 },
 "work-self-ita": {
  "q": "İtalya'daki 100 çalışandan kaçı kendi hesabına çalışıyor?",
  "sentence": "Maaş almadan aile işinde ya da çiftlikte yardım edenler de buna dahildir.",
  "stamp": "İtalya'da kendi hesabına çalışıyor"
 },
 "home-big-city": {
  "q": "Dünyadaki 100 kişiden kaçı nüfusu bir milyondan fazla olan bir şehirde yaşıyor?",
  "sentence": "Şehrin çevresindeki kasabalar da şehirden sayılıyor.",
  "stamp": "dünyada nüfusu bir milyondan fazla olan bir şehirde yaşıyor"
 },
 "school-finished-ita": {
  "q": "İtalya'daki 25 yaş ve üzeri 100 kişiden kaçı liseyi bitirdi?",
  "sentence": "Lise, yaklaşık 18 yaşına kadar gidilen okuldur.",
  "stamp": "İtalya'da 25 yaş ve üzerindekiler liseyi bitirmiş"
 },
 "school-degree-fra": {
  "q": "Fransa'daki 25 yaş ve üzeri 100 kişiden kaçının üniversite diploması var?",
  "sentence": "Yani yaklaşık 75 kişinin diploması yok.",
  "stamp": "Fransa'da 25 yaş ve üzerindekilerin üniversite diploması var"
 },
 "death-illness-nga": {
  "q": "Nijerya'daki 100 ölümden kaçı kalp hastalığı gibi bulaşmayan hastalıklardan oluyor?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 74.",
  "stamp": "Nijerya'da ölümler bulaşmayan hastalıklardan oluyor"
 },
 "live-latin-america": {
  "q": "Dünyadaki 100 kişiden kaçı Latin Amerika'da ya da Karayipler'de yaşıyor?",
  "sentence": "Orada en kalabalık ülke Brezilya, sonra Meksika.",
  "stamp": "Latin Amerika'da ya da Karayipler'de yaşıyor"
 },
 "money-830-col": {
  "q": "Kolombiya'daki 100 kişiden kaçı günde 8,30 dolardan az parayla yaşıyor?",
  "sentence": "Dolar tutarı, o ülkede paranın satın alabildiği şeye göre ayarlanmıştır.",
  "stamp": "Kolombiya'da günde 8,30 dolardan azla yaşıyor"
 },
 "health-tobacco-men-tur": {
  "q": "Türkiye'deki 100 erkekten kaçı tütün kullanıyor?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 33.",
  "stamp": "Türkiye'de erkekler tütün kullanıyor"
 },
 "people-born-abroad-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 kişiden kaçı başka bir ülkede doğdu?",
  "sentence": "Dünyanın tamamında bu sayı yalnızca 4 kadar.",
  "stamp": "ABD'de başka bir ülkede doğmuş"
 },
 "old-china": {
  "q": "Dünyadaki 65 yaş ve üzeri 100 kişiden kaçı Çin'de yaşıyor?",
  "sentence": "Her yaştan 100 kişinin 17 kadarı orada yaşıyor.",
  "stamp": "65 yaş ve üzerindekiler Çin'de yaşıyor"
 },
 "teach-primary-sen": {
  "q": "Senegal'deki 100 ilkokul öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 64 kişi erkek.",
  "stamp": "Senegal'de ilkokul öğretmenleri kadın"
 },
 "people-ministers-fin": {
  "q": "Finlandiya'daki 100 bakandan kaçı kadın?",
  "sentence": "2025 yılında sayıldı. Dünyanın tamamında bu sayı yaklaşık 22.",
  "stamp": "Finlandiya'da bakanlar kadın"
 },
 "live-spanish": {
  "q": "Dünyadaki 100 kişiden kaçı İspanyolcanın resmi dil olduğu bir ülkede yaşıyor?",
  "sentence": "Bu ülkelerin en kalabalığı Meksika.",
  "stamp": "İspanyolcanın resmi dil olduğu bir ülkede yaşıyor"
 },
 "work-women-active-tur": {
  "q": "Türkiye'deki 100 kadından kaçı çalışıyor ya da iş arıyor?",
  "sentence": "15 yaş ve üzeri kadınlar. Dünyanın tamamında bu sayı yaklaşık 49.",
  "stamp": "Türkiye'de kadınlar çalışıyor ya da iş arıyor"
 },
 "money-account-phl": {
  "q": "Filipinler'deki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Filipinler'de banka ya da mobil para hesabı var"
 },
 "work-youth-jobless": {
  "q": "Dünyadaki çalışmak isteyen 100 gençten kaçının işi yok?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir.",
  "stamp": "dünyada çalışmak isteyen gençlerin işi yok"
 },
 "school-degree-bra": {
  "q": "Brezilya'daki 25 yaş ve üzeri 100 kişiden kaçının üniversite diploması var?",
  "sentence": "Yani yaklaşık 83 kişinin diploması yok.",
  "stamp": "Brezilya'da 25 yaş ve üzerindekilerin üniversite diploması var"
 },
 "internet-china": {
  "q": "Dünyada internet kullanan 100 kişiden kaçı Çin'de yaşıyor?",
  "sentence": "Hiçbir ülkede bundan çok internet kullanan yok.",
  "stamp": "internet kullananlar Çin'de yaşıyor"
 },
 "school-finished-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 25 yaş ve üzeri 100 kişiden kaçı liseyi bitirdi?",
  "sentence": "Lise, yaklaşık 18 yaşına kadar gidilen okuldur.",
  "stamp": "ABD'de 25 yaş ve üzerindekiler liseyi bitirmiş"
 },
 "long-girls-nga": {
  "q": "Bugün Nijerya'da doğan 100 kız bebekten kaçı 65 yaşını görecek?",
  "sentence": "Bugünkü risklere göre hesaplandı. Dünyanın tamamında bu sayı yaklaşık 83.",
  "stamp": "Nijerya'da doğan kız bebekler 65 yaşını görecek"
 },
 "dark-south-of-sahara": {
  "q": "Dünyada evinde elektrik olmayan 100 kişiden kaçı Sahra'nın güneyindeki Afrika'da yaşıyor?",
  "sentence": "Oysa her 100 kişiden yalnızca 16 kadarı orada yaşıyor.",
  "stamp": "elektriği olmayanlar Sahra'nın güneyindeki Afrika'da yaşıyor"
 },
 "home-largest-city-per": {
  "q": "Peru'daki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Lima'da yaşıyor?",
  "sentence": "Lima'nın çevresindeki kasabalar da buna dahildir.",
  "stamp": "Peru'da şehirde oturanlar Lima'da yaşıyor"
 },
 "school-read-eth": {
  "q": "Etiyopya'daki 100 yetişkinden kaçı okuyup yazabiliyor?",
  "sentence": "Burada yetişkin, 15 yaşında ya da daha büyük herkes demektir.",
  "stamp": "Etiyopya'da yetişkinler okuyup yazabiliyor"
 },
 "people-born-abroad-aus": {
  "q": "Avustralya'daki 100 kişiden kaçı başka bir ülkede doğdu?",
  "sentence": "Dünyanın tamamında bu sayı yalnızca 4 kadar.",
  "stamp": "Avustralya'da başka bir ülkede doğmuş"
 },
 "work-managers-jpn": {
  "q": "Japonya'daki 100 yöneticiden kaçı kadın?",
  "sentence": "Orta ve üst düzey yöneticiler sayılıyor.",
  "stamp": "Japonya'da yöneticiler kadın"
 },
 "people-ministers-tur": {
  "q": "Türkiye'deki 100 bakandan kaçı kadın?",
  "sentence": "2025 yılında sayıldı. Dünyanın tamamında bu sayı yaklaşık 22.",
  "stamp": "Türkiye'de bakanlar kadın"
 },
 "youth-neither-bra": {
  "q": "Brezilya'daki 100 gençten kaçı ne okulda ne işte ne de meslek eğitiminde?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir.",
  "stamp": "Brezilya'da gençler ne okulda ne işte ne de meslek eğitiminde"
 },
 "home-internet-tur": {
  "q": "Türkiye'deki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 10 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Türkiye'de internet kullanıyor"
 },
 "money-830-bra": {
  "q": "Brezilya'daki 100 kişiden kaçı günde 8,30 dolardan az parayla yaşıyor?",
  "sentence": "Dolar tutarı, o ülkede paranın satın alabildiği şeye göre ayarlanmıştır.",
  "stamp": "Brezilya'da günde 8,30 dolardan azla yaşıyor"
 },
 "long-boys-usa": {
  "q": "Bugün ABD'de doğan 100 erkek bebekten kaçı 65 yaşını görecek?",
  "sentence": "Bugünkü risklere göre hesaplandı. Dünyanın tamamında bu sayı yaklaşık 74.",
  "stamp": "ABD'de doğan erkek bebekler 65 yaşını görecek"
 },
 "work-services-ind": {
  "q": "Hindistan'daki 100 çalışandan kaçı mağaza, okul ve ofis gibi hizmet işlerinde çalışıyor?",
  "sentence": "Hizmetler; ticareti, ulaşımı, otelleri, öğretmenliği, sağlık hizmetini ve ofis işlerini kapsar.",
  "stamp": "Hindistan'da hizmet işlerinde çalışıyor"
 },
 "work-farming-tha": {
  "q": "Tayland'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Tayland'da tarımda çalışıyor"
 },
 "work-managers-ita": {
  "q": "İtalya'daki 100 yöneticiden kaçı kadın?",
  "sentence": "Orta ve üst düzey yöneticiler sayılıyor.",
  "stamp": "İtalya'da yöneticiler kadın"
 },
 "work-short-week-deu": {
  "q": "Almanya'daki 100 çalışandan kaçı haftada 35 saatten az çalışıyor?",
  "sentence": "Diğer 56 kişi 35 saat ya da daha fazla çalışıyor.",
  "stamp": "Almanya'da haftada 35 saatten az çalışıyor"
 },
 "home-city-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 20 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "ABD'de kasabada ya da şehirde yaşıyor"
 },
 "people-children-fra": {
  "q": "Fransa'daki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "Fransa'da 15 yaşından küçük çocuk"
 },
 "work-youth-jobless-zaf": {
  "q": "Güney Afrika'daki çalışmak isteyen 100 gençten kaçının işi yok?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir. Dünyanın tamamında bu sayı yaklaşık 13.",
  "stamp": "Güney Afrika'da çalışmak isteyen gençlerin işi yok"
 },
 "poor-south-of-sahara": {
  "q": "Dünyada günde 3 dolardan az parayla yaşayan 100 kişiden kaçı Sahra'nın güneyindeki Afrika'da yaşıyor?",
  "sentence": "Dolar tutarı, her ülkede paranın satın alabildiği şeye göre ayarlanmıştır.",
  "stamp": "günde 3 dolardan azla yaşayanlar Sahra'nın güneyindeki Afrika'da yaşıyor"
 },
 "teach-university-gbr": {
  "q": "Birleşik Krallık'taki 100 üniversite hocasından kaçı kadın?",
  "sentence": "Yani yaklaşık 52 kişi erkek.",
  "stamp": "Birleşik Krallık'ta üniversite hocaları kadın"
 },
 "school-finished-tur": {
  "q": "Türkiye'deki 25 yaş ve üzeri 100 kişiden kaçı liseyi bitirdi?",
  "sentence": "Lise, yaklaşık 18 yaşına kadar gidilen okuldur.",
  "stamp": "Türkiye'de 25 yaş ve üzerindekiler liseyi bitirmiş"
 },
 "home-big-city-ind": {
  "q": "Hindistan'daki 100 kişiden kaçı nüfusu bir milyondan fazla olan bir şehirde yaşıyor?",
  "sentence": "Şehrin çevresindeki kasabalar da şehirden sayılıyor.",
  "stamp": "Hindistan'da nüfusu bir milyondan fazla olan bir şehirde yaşıyor"
 },
 "teach-secondary": {
  "q": "Dünyadaki 100 ortaokul ve lise öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 44 kişi erkek.",
  "stamp": "dünyada ortaokul ve lise öğretmenleri kadın"
 },
 "countryside-india": {
  "q": "Dünyada kırsal bölgelerde yaşayan 100 kişiden kaçı Hindistan'da yaşıyor?",
  "sentence": "Hindistan'ın kendisinde her 100 kişiden yaklaşık 64'ü kırsal bölgelerde yaşıyor.",
  "stamp": "kırsalda yaşayanlar Hindistan'da yaşıyor"
 },
 "home-soap-eth": {
  "q": "Etiyopya'daki 100 kişiden kaçının evinde ellerini yıkamak için sabun ve su var?",
  "sentence": "Yani yaklaşık 94 kişinin evinde yok.",
  "stamp": "Etiyopya'da evinde sabun ve su var"
 },
 "health-food-ken": {
  "q": "Kenya'daki 100 kişiden kaçı her zaman yeterli ve iyi yiyecek bulacağından emin olamıyor?",
  "sentence": "Yılın bir döneminde buna yetecek para yoktu.",
  "stamp": "Kenya'da her zaman yeterli ve iyi yiyecek bulacağından emin olamıyor"
 },
 "work-farming-tur": {
  "q": "Türkiye'deki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Türkiye'de tarımda çalışıyor"
 },
 "health-tobacco-women-fra": {
  "q": "Fransa'daki 100 kadından kaçı tütün kullanıyor?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 7.",
  "stamp": "Fransa'da kadınlar tütün kullanıyor"
 },
 "live-no-coast": {
  "q": "Dünyadaki 100 kişiden kaçı denize kıyısı olmayan bir ülkede yaşıyor?",
  "sentence": "Bu ülkelerin en kalabalığı Etiyopya.",
  "stamp": "denize kıyısı olmayan bir ülkede yaşıyor"
 },
 "work-short-week-tur": {
  "q": "Türkiye'deki 100 çalışandan kaçı haftada 35 saatten az çalışıyor?",
  "sentence": "Diğer 76 kişi 35 saat ya da daha fazla çalışıyor.",
  "stamp": "Türkiye'de haftada 35 saatten az çalışıyor"
 },
 "home-largest-city-gbr": {
  "q": "Birleşik Krallık'taki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Londra'da yaşıyor?",
  "sentence": "Londra'nın çevresindeki kasabalar da buna dahildir.",
  "stamp": "Birleşik Krallık'ta şehirde oturanlar Londra'da yaşıyor"
 },
 "home-internet-bgd": {
  "q": "Bangladeş'teki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 47 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Bangladeş'te internet kullanıyor"
 },
 "work-managers-ind": {
  "q": "Hindistan'daki 100 yöneticiden kaçı kadın?",
  "sentence": "Orta ve üst düzey yöneticiler sayılıyor.",
  "stamp": "Hindistan'da yöneticiler kadın"
 },
 "health-food-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 kişiden kaçı her zaman yeterli ve iyi yiyecek bulacağından emin olamıyor?",
  "sentence": "Yılın bir döneminde buna yetecek para yoktu.",
  "stamp": "ABD'de her zaman yeterli ve iyi yiyecek bulacağından emin olamıyor"
 },
 "home-city-ita": {
  "q": "İtalya'daki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 30 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "İtalya'da kasabada ya da şehirde yaşıyor"
 },
 "health-diabetes-egy": {
  "q": "Mısır'daki 100 yetişkinden kaçında diyabet var?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 11.",
  "stamp": "Mısır'da yetişkinlerde diyabet var"
 },
 "school-finished-gbr": {
  "q": "Birleşik Krallık'taki 25 yaş ve üzeri 100 kişiden kaçı liseyi bitirdi?",
  "sentence": "Lise, yaklaşık 18 yaşına kadar gidilen okuldur.",
  "stamp": "Birleşik Krallık'ta 25 yaş ve üzerindekiler liseyi bitirmiş"
 },
 "youth-neither-ind": {
  "q": "Hindistan'daki 100 gençten kaçı ne okulda ne işte ne de meslek eğitiminde?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir.",
  "stamp": "Hindistan'da gençler ne okulda ne işte ne de meslek eğitiminde"
 },
 "work-managers-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 yöneticiden kaçı kadın?",
  "sentence": "Orta ve üst düzey yöneticiler sayılıyor.",
  "stamp": "ABD'de yöneticiler kadın"
 },
 "home-big-city-tur": {
  "q": "Türkiye'deki 100 kişiden kaçı nüfusu bir milyondan fazla olan bir şehirde yaşıyor?",
  "sentence": "Şehrin çevresindeki kasabalar da şehirden sayılıyor.",
  "stamp": "Türkiye'de nüfusu bir milyondan fazla olan bir şehirde yaşıyor"
 },
 "health-tobacco-men": {
  "q": "Dünyadaki 100 erkekten kaçı tütün kullanıyor?",
  "sentence": "Sigara, nargile ve çiğnenen tütün, hepsi sayılıyor.",
  "stamp": "dünyada erkekler tütün kullanıyor"
 },
 "people-children-ita": {
  "q": "İtalya'daki 100 kişiden kaçı 15 yaşından küçük çocuk?",
  "sentence": "Yenidoğan bebeklerden 14 yaşındakilere kadar herkes buna dahildir.",
  "stamp": "İtalya'da 15 yaşından küçük çocuk"
 },
 "work-women-active-mdg": {
  "q": "Madagaskar'daki 100 kadından kaçı çalışıyor ya da iş arıyor?",
  "sentence": "15 yaş ve üzeri kadınlar. Dünyanın tamamında bu sayı yaklaşık 49.",
  "stamp": "Madagaskar'da kadınlar çalışıyor ya da iş arıyor"
 },
 "home-internet-ita": {
  "q": "İtalya'daki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 10 kişi son üç ayda internete hiç girmedi.",
  "stamp": "İtalya'da internet kullanıyor"
 },
 "teach-university-phl": {
  "q": "Filipinler'deki 100 üniversite hocasından kaçı kadın?",
  "sentence": "Yani yaklaşık 49 kişi erkek.",
  "stamp": "Filipinler'de üniversite hocaları kadın"
 },
 "internet-india": {
  "q": "Dünyada internet kullanan 100 kişiden kaçı Hindistan'da yaşıyor?",
  "sentence": "Yalnızca Çin'de daha çok internet kullanan var.",
  "stamp": "internet kullananlar Hindistan'da yaşıyor"
 },
 "home-largest-city-tha": {
  "q": "Tayland'daki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Bangkok'ta yaşıyor?",
  "sentence": "Bangkok'un çevresindeki kasabalar da buna dahildir.",
  "stamp": "Tayland'da şehirde oturanlar Bangkok'ta yaşıyor"
 },
 "long-girls": {
  "q": "Bugün dünyada doğan 100 kız bebekten kaçı 65 yaşını görecek?",
  "sentence": "Her yaşta bugünkü riskler hesaba katıldı.",
  "stamp": "dünyada doğan kız bebekler 65 yaşını görecek"
 },
 "babies-africa": {
  "q": "Dünyada doğan 100 bebekten kaçı Afrika'da doğuyor?",
  "sentence": "Oysa her 100 kişiden yalnızca 19 kadarı orada yaşıyor.",
  "stamp": "bebekler Afrika'da doğuyor"
 },
 "money-830": {
  "q": "Dünyadaki 100 kişiden kaçı günde 8,30 dolardan az parayla yaşıyor?",
  "sentence": "Dolar tutarı, her ülkede paranın satın alabildiği şeye göre ayarlanmıştır.",
  "stamp": "dünyada günde 8,30 dolardan azla yaşıyor"
 },
 "school-degree-ita": {
  "q": "İtalya'daki 25 yaş ve üzeri 100 kişiden kaçının üniversite diploması var?",
  "sentence": "Yani yaklaşık 82 kişinin diploması yok.",
  "stamp": "İtalya'da 25 yaş ve üzerindekilerin üniversite diploması var"
 },
 "home-big-city-aus": {
  "q": "Avustralya'daki 100 kişiden kaçı nüfusu bir milyondan fazla olan bir şehirde yaşıyor?",
  "sentence": "Şehrin çevresindeki kasabalar da şehirden sayılıyor.",
  "stamp": "Avustralya'da nüfusu bir milyondan fazla olan bir şehirde yaşıyor"
 },
 "work-boss-bra": {
  "q": "Brezilya'daki 100 şirketin kaçında en üst yönetici kadın?",
  "sentence": "En az beş çalışanı olan şirketler sayıldı. Dünyanın tamamında bu sayı yaklaşık 20.",
  "stamp": "Brezilya'da şirketlerde en üst yönetici kadın"
 },
 "live-g7": {
  "q": "Dünyadaki 100 kişiden kaçı G7 ülkelerinden birinde yaşıyor?",
  "sentence": "Amerika Birleşik Devletleri, Kanada, Birleşik Krallık, Fransa, Almanya, İtalya ve Japonya.",
  "stamp": "bir G7 ülkesinde yaşıyor"
 },
 "people-parliament-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 71'ini erkekler tutuyor.",
  "stamp": "ABD'de milletvekilleri kadın"
 },
 "home-internet-phl": {
  "q": "Filipinler'deki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 33 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Filipinler'de internet kullanıyor"
 },
 "work-youth-jobless-esp": {
  "q": "İspanya'daki çalışmak isteyen 100 gençten kaçının işi yok?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir. Dünyanın tamamında bu sayı yaklaşık 13.",
  "stamp": "İspanya'da çalışmak isteyen gençlerin işi yok"
 },
 "work-farming-pol": {
  "q": "Polonya'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Polonya'da tarımda çalışıyor"
 },
 "old-europe": {
  "q": "Dünyadaki 65 yaş ve üzeri 100 kişiden kaçı Avrupa'da yaşıyor?",
  "sentence": "Oysa her yaştan 100 kişinin yalnızca 9 kadarı orada yaşıyor.",
  "stamp": "65 yaş ve üzerindekiler Avrupa'da yaşıyor"
 },
 "people-born-abroad-swe": {
  "q": "İsveç'teki 100 kişiden kaçı başka bir ülkede doğdu?",
  "sentence": "Dünyanın tamamında bu sayı yalnızca 4 kadar.",
  "stamp": "İsveç'te başka bir ülkede doğmuş"
 },
 "death-injury-tur": {
  "q": "Türkiye'deki 100 ölümden kaçı trafik kazası ya da düşme gibi bir yaralanma yüzünden oluyor?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 8.",
  "stamp": "Türkiye'de ölümler yaralanma yüzünden oluyor"
 },
 "school-read-tza": {
  "q": "Tanzanya'daki 100 yetişkinden kaçı okuyup yazabiliyor?",
  "sentence": "Burada yetişkin, 15 yaşında ya da daha büyük herkes demektir.",
  "stamp": "Tanzanya'da yetişkinler okuyup yazabiliyor"
 },
 "work-women-active": {
  "q": "Dünyadaki 100 kadından kaçı çalışıyor ya da iş arıyor?",
  "sentence": "15 yaş ve üzeri kadınlar. Erkeklerde bu sayı yaklaşık 73.",
  "stamp": "dünyada kadınlar çalışıyor ya da iş arıyor"
 },
 "work-youth-jobless-deu": {
  "q": "Almanya'daki çalışmak isteyen 100 gençten kaçının işi yok?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir. Dünyanın tamamında bu sayı yaklaşık 13.",
  "stamp": "Almanya'da çalışmak isteyen gençlerin işi yok"
 },
 "work-services-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 çalışandan kaçı mağaza, okul ve ofis gibi hizmet işlerinde çalışıyor?",
  "sentence": "Hizmetler; ticareti, ulaşımı, otelleri, öğretmenliği, sağlık hizmetini ve ofis işlerini kapsar.",
  "stamp": "ABD'de hizmet işlerinde çalışıyor"
 },
 "city-china": {
  "q": "Dünyadaki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Çin'de yaşıyor?",
  "sentence": "Hiçbir ülkede şehirde oturan bu kadar çok insan yok.",
  "stamp": "şehirde oturanlar Çin'de yaşıyor"
 },
 "school-degree-ind": {
  "q": "Hindistan'daki 25 yaş ve üzeri 100 kişiden kaçının üniversite diploması var?",
  "sentence": "Yani yaklaşık 85 kişinin diploması yok.",
  "stamp": "Hindistan'da 25 yaş ve üzerindekilerin üniversite diploması var"
 },
 "teach-secondary-rus": {
  "q": "Rusya'daki 100 ortaokul ve lise öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 15 kişi erkek.",
  "stamp": "Rusya'da ortaokul ve lise öğretmenleri kadın"
 },
 "live-commonwealth": {
  "q": "Dünyadaki 100 kişiden kaçı İngiliz Milletler Topluluğu'ndaki bir ülkede yaşıyor?",
  "sentence": "Toplulukta 56 ülke var; çoğu bir zamanlar İngiltere'nin yönetimindeydi. En büyüğü Hindistan.",
  "stamp": "İngiliz Milletler Topluluğu'nda yaşıyor"
 },
 "work-self-grc": {
  "q": "Yunanistan'daki 100 çalışandan kaçı kendi hesabına çalışıyor?",
  "sentence": "Maaş almadan aile işinde ya da çiftlikte yardım edenler de buna dahildir.",
  "stamp": "Yunanistan'da kendi hesabına çalışıyor"
 },
 "teach-university-ita": {
  "q": "İtalya'daki 100 üniversite hocasından kaçı kadın?",
  "sentence": "Yani yaklaşık 60 kişi erkek.",
  "stamp": "İtalya'da üniversite hocaları kadın"
 },
 "long-girls-rus": {
  "q": "Bugün Rusya'da doğan 100 kız bebekten kaçı 65 yaşını görecek?",
  "sentence": "Bugünkü risklere göre hesaplandı. Dünyanın tamamında bu sayı yaklaşık 83.",
  "stamp": "Rusya'da doğan kız bebekler 65 yaşını görecek"
 },
 "work-boss-kor": {
  "q": "Güney Kore'deki 100 şirketin kaçında en üst yönetici kadın?",
  "sentence": "En az beş çalışanı olan şirketler sayıldı. Dünyanın tamamında bu sayı yaklaşık 20.",
  "stamp": "Güney Kore'de şirketlerde en üst yönetici kadın"
 },
 "work-women-active-ind": {
  "q": "Hindistan'daki 100 kadından kaçı çalışıyor ya da iş arıyor?",
  "sentence": "15 yaş ve üzeri kadınlar. Dünyanın tamamında bu sayı yaklaşık 49.",
  "stamp": "Hindistan'da kadınlar çalışıyor ya da iş arıyor"
 },
 "school-read-sen": {
  "q": "Senegal'deki 100 yetişkinden kaçı okuyup yazabiliyor?",
  "sentence": "Burada yetişkin, 15 yaşında ya da daha büyük herkes demektir.",
  "stamp": "Senegal'de yetişkinler okuyup yazabiliyor"
 },
 "death-illness-egy": {
  "q": "Mısır'daki 100 ölümden kaçı kalp hastalığı gibi bulaşmayan hastalıklardan oluyor?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 74.",
  "stamp": "Mısır'da ölümler bulaşmayan hastalıklardan oluyor"
 },
 "home-internet-cod": {
  "q": "Demokratik Kongo Cumhuriyeti'ndeki 100 kişiden kaçı internet kullanıyor?",
  "sentence": "Diğer 80 kişi son üç ayda internete hiç girmedi.",
  "stamp": "Demokratik Kongo Cumhuriyeti'nde internet kullanıyor"
 },
 "school-degree-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 25 yaş ve üzeri 100 kişiden kaçının üniversite diploması var?",
  "sentence": "Yani yaklaşık 61 kişinin diploması yok.",
  "stamp": "ABD'de 25 yaş ve üzerindekilerin üniversite diploması var"
 },
 "health-tobacco-men-idn": {
  "q": "Endonezya'daki 100 erkekten kaçı tütün kullanıyor?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 33.",
  "stamp": "Endonezya'da erkekler tütün kullanıyor"
 },
 "home-largest-city-egy": {
  "q": "Mısır'daki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Kahire'de yaşıyor?",
  "sentence": "Kahire'nin çevresindeki kasabalar da buna dahildir.",
  "stamp": "Mısır'da şehirde oturanlar Kahire'de yaşıyor"
 },
 "live-mediterranean": {
  "q": "Dünyadaki 100 kişiden kaçı Akdeniz'e kıyısı olan bir ülkede yaşıyor?",
  "sentence": "Bu ülkelerin en kalabalıkları Mısır, Türkiye ve Fransa.",
  "stamp": "Akdeniz'e kıyısı olan bir ülkede yaşıyor"
 },
 "people-parliament-ita": {
  "q": "İtalya'daki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 67'sini erkekler tutuyor.",
  "stamp": "İtalya'da milletvekilleri kadın"
 },
 "work-boss-tha": {
  "q": "Tayland'daki 100 şirketin kaçında en üst yönetici kadın?",
  "sentence": "En az beş çalışanı olan şirketler sayıldı. Dünyanın tamamında bu sayı yaklaşık 20.",
  "stamp": "Tayland'da şirketlerde en üst yönetici kadın"
 },
 "home-cooking-mex": {
  "q": "Meksika'daki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 12 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Meksika'da temiz yakıtla yemek pişiriyor"
 },
 "people-65-grc": {
  "q": "Yunanistan'daki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 76 kişi 65 yaşından küçük.",
  "stamp": "Yunanistan'da 65 yaş ve üzeri"
 },
 "health-diabetes": {
  "q": "Dünyadaki 100 yetişkinden kaçında diyabet var?",
  "sentence": "Diyabette kanda çok fazla şeker olur.",
  "stamp": "dünyada yetişkinlerde diyabet var"
 },
 "children-india": {
  "q": "Dünyadaki 15 yaşından küçük 100 çocuktan kaçı Hindistan'da yaşıyor?",
  "sentence": "Hiçbir ülkede bundan çok çocuk yok.",
  "stamp": "15 yaşından küçük çocuklar Hindistan'da yaşıyor"
 },
 "school-finished-vnm": {
  "q": "Vietnam'daki 25 yaş ve üzeri 100 kişiden kaçı liseyi bitirdi?",
  "sentence": "Lise, yaklaşık 18 yaşına kadar gidilen okuldur.",
  "stamp": "Vietnam'da 25 yaş ve üzerindekiler liseyi bitirmiş"
 },
 "long-boys-zaf": {
  "q": "Bugün Güney Afrika'da doğan 100 erkek bebekten kaçı 65 yaşını görecek?",
  "sentence": "Bugünkü risklere göre hesaplandı. Dünyanın tamamında bu sayı yaklaşık 74.",
  "stamp": "Güney Afrika'da doğan erkek bebekler 65 yaşını görecek"
 },
 "work-boss": {
  "q": "Dünyadaki 100 şirketin kaçında en üst yönetici kadın?",
  "sentence": "En az beş çalışanı olan şirketler sayıldı.",
  "stamp": "dünyada şirketlerde en üst yönetici kadın"
 },
 "people-ministers-jpn": {
  "q": "Japonya'daki 100 bakandan kaçı kadın?",
  "sentence": "2025 yılında sayıldı. Dünyanın tamamında bu sayı yaklaşık 22.",
  "stamp": "Japonya'da bakanlar kadın"
 },
 "home-soap-ind": {
  "q": "Hindistan'daki 100 kişiden kaçının evinde ellerini yıkamak için sabun ve su var?",
  "sentence": "Yani yaklaşık 10 kişinin evinde yok.",
  "stamp": "Hindistan'da evinde sabun ve su var"
 },
 "death-injury-mex": {
  "q": "Meksika'daki 100 ölümden kaçı trafik kazası ya da düşme gibi bir yaralanma yüzünden oluyor?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 8.",
  "stamp": "Meksika'da ölümler yaralanma yüzünden oluyor"
 },
 "money-account-egy": {
  "q": "Mısır'daki 100 yetişkinden kaçının banka ya da mobil para hesabı var?",
  "sentence": "Mobil para hesabı telefonda durur; banka şubesine gerek yoktur.",
  "stamp": "Mısır'da banka ya da mobil para hesabı var"
 },
 "home-largest-city-arg": {
  "q": "Arjantin'deki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Buenos Aires'te yaşıyor?",
  "sentence": "Buenos Aires'in çevresindeki kasabalar da buna dahildir.",
  "stamp": "Arjantin'de şehirde oturanlar Buenos Aires'te yaşıyor"
 },
 "teach-university-rus": {
  "q": "Rusya'daki 100 üniversite hocasından kaçı kadın?",
  "sentence": "Yani yaklaşık 34 kişi erkek.",
  "stamp": "Rusya'da üniversite hocaları kadın"
 },
 "youth-neither-ita": {
  "q": "İtalya'daki 100 gençten kaçı ne okulda ne işte ne de meslek eğitiminde?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir.",
  "stamp": "İtalya'da gençler ne okulda ne işte ne de meslek eğitiminde"
 },
 "money-830-chn": {
  "q": "Çin'deki 100 kişiden kaçı günde 8,30 dolardan az parayla yaşıyor?",
  "sentence": "Dolar tutarı, o ülkede paranın satın alabildiği şeye göre ayarlanmıştır.",
  "stamp": "Çin'de günde 8,30 dolardan azla yaşıyor"
 },
 "people-65-tur": {
  "q": "Türkiye'deki 100 kişiden kaçı 65 yaşında ya da daha büyük?",
  "sentence": "Diğer 89 kişi 65 yaşından küçük.",
  "stamp": "Türkiye'de 65 yaş ve üzeri"
 },
 "home-big-city-jpn": {
  "q": "Japonya'daki 100 kişiden kaçı nüfusu bir milyondan fazla olan bir şehirde yaşıyor?",
  "sentence": "Şehrin çevresindeki kasabalar da şehirden sayılıyor.",
  "stamp": "Japonya'da nüfusu bir milyondan fazla olan bir şehirde yaşıyor"
 },
 "death-illness": {
  "q": "Dünyadaki 100 ölümden kaçı kalp hastalığı gibi bulaşmayan hastalıklardan oluyor?",
  "sentence": "İlk sırada kalp hastalıkları, sonra kanser geliyor.",
  "stamp": "dünyada ölümler bulaşmayan hastalıklardan oluyor"
 },
 "live-drive-left": {
  "q": "Dünyadaki 100 kişiden kaçı trafiğin soldan aktığı bir ülkede yaşıyor?",
  "sentence": "Hindistan, Endonezya, Pakistan ve Japonya da bunlardan.",
  "stamp": "trafiğin soldan aktığı bir ülkede yaşıyor"
 },
 "teach-primary-bra": {
  "q": "Brezilya'daki 100 ilkokul öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 11 kişi erkek.",
  "stamp": "Brezilya'da ilkokul öğretmenleri kadın"
 },
 "work-women-active-vnm": {
  "q": "Vietnam'daki 100 kadından kaçı çalışıyor ya da iş arıyor?",
  "sentence": "15 yaş ve üzeri kadınlar. Dünyanın tamamında bu sayı yaklaşık 49.",
  "stamp": "Vietnam'da kadınlar çalışıyor ya da iş arıyor"
 },
 "people-ministers-ita": {
  "q": "İtalya'daki 100 bakandan kaçı kadın?",
  "sentence": "2025 yılında sayıldı. Dünyanın tamamında bu sayı yaklaşık 22.",
  "stamp": "İtalya'da bakanlar kadın"
 },
 "health-diabetes-usa": {
  "q": "Amerika Birleşik Devletleri'ndeki 100 yetişkinden kaçında diyabet var?",
  "sentence": "Dünyanın tamamında bu sayı yaklaşık 11.",
  "stamp": "ABD'de yetişkinlerde diyabet var"
 },
 "home-largest-city-mex": {
  "q": "Meksika'daki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Meksiko'da yaşıyor?",
  "sentence": "Meksiko'nun çevresindeki kasabalar da buna dahildir.",
  "stamp": "Meksika'da şehirde oturanlar Meksiko'da yaşıyor"
 },
 "people-parliament-sen": {
  "q": "Senegal'deki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 59'unu erkekler tutuyor.",
  "stamp": "Senegal'de milletvekilleri kadın"
 },
 "work-youth-jobless-ind": {
  "q": "Hindistan'daki çalışmak isteyen 100 gençten kaçının işi yok?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir. Dünyanın tamamında bu sayı yaklaşık 13.",
  "stamp": "Hindistan'da çalışmak isteyen gençlerin işi yok"
 },
 "health-food": {
  "q": "Dünyadaki 100 kişiden kaçı her zaman yeterli ve iyi yiyecek bulacağından emin olamıyor?",
  "sentence": "Yılın bir döneminde buna yetecek para yoktu.",
  "stamp": "dünyada her zaman yeterli ve iyi yiyecek bulacağından emin olamıyor"
 },
 "long-boys-ita": {
  "q": "Bugün İtalya'da doğan 100 erkek bebekten kaçı 65 yaşını görecek?",
  "sentence": "Bugünkü risklere göre hesaplandı. Dünyanın tamamında bu sayı yaklaşık 74.",
  "stamp": "İtalya'da doğan erkek bebekler 65 yaşını görecek"
 },
 "school-degree-chn": {
  "q": "Çin'deki 25 yaş ve üzeri 100 kişiden kaçının üniversite diploması var?",
  "sentence": "Yani yaklaşık 92 kişinin diploması yok.",
  "stamp": "Çin'de 25 yaş ve üzerindekilerin üniversite diploması var"
 },
 "school-finished-prt": {
  "q": "Portekiz'deki 25 yaş ve üzeri 100 kişiden kaçı liseyi bitirdi?",
  "sentence": "Lise, yaklaşık 18 yaşına kadar gidilen okuldur.",
  "stamp": "Portekiz'de 25 yaş ve üzerindekiler liseyi bitirmiş"
 },
 "work-women-sau": {
  "q": "Suudi Arabistan'ın çalışan nüfusundaki 100 kişiden kaçı kadın?",
  "sentence": "Çalışan nüfus, işi olan ya da iş arayan herkesi sayar.",
  "stamp": "Suudi Arabistan'da çalışanlar kadın"
 },
 "work-self-bra": {
  "q": "Brezilya'daki 100 çalışandan kaçı kendi hesabına çalışıyor?",
  "sentence": "Maaş almadan aile işinde ya da çiftlikte yardım edenler de buna dahildir.",
  "stamp": "Brezilya'da kendi hesabına çalışıyor"
 },
 "home-city-tur": {
  "q": "Türkiye'deki 100 kişiden kaçı kasabada ya da şehirde yaşıyor?",
  "sentence": "Diğer 11 kişi kırsal bölgelerde yaşıyor.",
  "stamp": "Türkiye'de kasabada ya da şehirde yaşıyor"
 },
 "youth-neither-zaf": {
  "q": "Güney Afrika'daki 100 gençten kaçı ne okulda ne işte ne de meslek eğitiminde?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir.",
  "stamp": "Güney Afrika'da gençler ne okulda ne işte ne de meslek eğitiminde"
 },
 "home-largest-city-kor": {
  "q": "Güney Kore'deki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Seul'de yaşıyor?",
  "sentence": "Seul'ün çevresindeki kasabalar da buna dahildir.",
  "stamp": "Güney Kore'de şehirde oturanlar Seul'de yaşıyor"
 },
 "long-boys-mex": {
  "q": "Bugün Meksika'da doğan 100 erkek bebekten kaçı 65 yaşını görecek?",
  "sentence": "Bugünkü risklere göre hesaplandı. Dünyanın tamamında bu sayı yaklaşık 74.",
  "stamp": "Meksika'da doğan erkek bebekler 65 yaşını görecek"
 },
 "home-cooking-gha": {
  "q": "Gana'daki 100 kişiden kaçı gaz ya da elektrik gibi temiz yakıtla yemek pişiriyor?",
  "sentence": "Diğer 65 kişi odun, odun kömürü ya da kömür gibi yakıtlarla pişiriyor.",
  "stamp": "Gana'da temiz yakıtla yemek pişiriyor"
 },
 "people-parliament-chn": {
  "q": "Çin'deki 100 milletvekilinden kaçı kadın?",
  "sentence": "Yani alt mecliste (tek meclis varsa o mecliste) her 100 sandalyenin yaklaşık 73'ünü erkekler tutuyor.",
  "stamp": "Çin'de milletvekilleri kadın"
 },
 "work-managers-swe": {
  "q": "İsveç'teki 100 yöneticiden kaçı kadın?",
  "sentence": "Orta ve üst düzey yöneticiler sayılıyor.",
  "stamp": "İsveç'te yöneticiler kadın"
 },
 "teach-secondary-mar": {
  "q": "Fas'taki 100 ortaokul ve lise öğretmeninden kaçı kadın?",
  "sentence": "Yani yaklaşık 60 kişi erkek.",
  "stamp": "Fas'ta ortaokul ve lise öğretmenleri kadın"
 },
 "work-farming-mdg": {
  "q": "Madagaskar'daki 100 çalışandan kaçı tarımda çalışıyor?",
  "sentence": "Burada tarım, ormancılığı ve balıkçılığı da kapsar.",
  "stamp": "Madagaskar'da tarımda çalışıyor"
 },
 "long-girls-ind": {
  "q": "Bugün Hindistan'da doğan 100 kız bebekten kaçı 65 yaşını görecek?",
  "sentence": "Bugünkü risklere göre hesaplandı. Dünyanın tamamında bu sayı yaklaşık 83.",
  "stamp": "Hindistan'da doğan kız bebekler 65 yaşını görecek"
 },
 "people-born-abroad-che": {
  "q": "İsviçre'deki 100 kişiden kaçı başka bir ülkede doğdu?",
  "sentence": "Dünyanın tamamında bu sayı yalnızca 4 kadar.",
  "stamp": "İsviçre'de başka bir ülkede doğmuş"
 },
 "home-largest-city-grc": {
  "q": "Yunanistan'daki kasaba ve şehirlerde yaşayan 100 kişiden kaçı Atina'da yaşıyor?",
  "sentence": "Atina'nın çevresindeki kasabalar da buna dahildir.",
  "stamp": "Yunanistan'da şehirde oturanlar Atina'da yaşıyor"
 },
 "live-under-50-million": {
  "q": "Dünyadaki 100 kişiden kaçı nüfusu 50 milyondan az olan bir ülkede yaşıyor?",
  "sentence": "Ülkelerin çoğu bu kadar küçük.",
  "stamp": "nüfusu 50 milyondan az olan bir ülkede yaşıyor"
 },
 "work-boss-jpn": {
  "q": "Japonya'daki 100 şirketin kaçında en üst yönetici kadın?",
  "sentence": "En az beş çalışanı olan şirketler sayıldı. Dünyanın tamamında bu sayı yaklaşık 20.",
  "stamp": "Japonya'da şirketlerde en üst yönetici kadın"
 },
 "people-ministers": {
  "q": "Dünyadaki 100 bakandan kaçı kadın?",
  "sentence": "2025 yılında sayıldı.",
  "stamp": "dünyada bakanlar kadın"
 },
 "money-420": {
  "q": "Dünyadaki 100 kişiden kaçı günde 4,20 dolardan az parayla yaşıyor?",
  "sentence": "Dolar tutarı, her ülkede paranın satın alabildiği şeye göre ayarlanmıştır.",
  "stamp": "dünyada günde 4,20 dolardan azla yaşıyor"
 },
 "home-big-city-gbr": {
  "q": "Birleşik Krallık'taki 100 kişiden kaçı nüfusu bir milyondan fazla olan bir şehirde yaşıyor?",
  "sentence": "Şehrin çevresindeki kasabalar da şehirden sayılıyor.",
  "stamp": "Birleşik Krallık'ta nüfusu bir milyondan fazla olan bir şehirde yaşıyor"
 },
 "money-830-phl": {
  "q": "Filipinler'deki 100 kişiden kaçı günde 8,30 dolardan az parayla yaşıyor?",
  "sentence": "Dolar tutarı, o ülkede paranın satın alabildiği şeye göre ayarlanmıştır.",
  "stamp": "Filipinler'de günde 8,30 dolardan azla yaşıyor"
 },
 "work-self-nga": {
  "q": "Nijerya'daki 100 çalışandan kaçı kendi hesabına çalışıyor?",
  "sentence": "Maaş almadan aile işinde ya da çiftlikte yardım edenler de buna dahildir.",
  "stamp": "Nijerya'da kendi hesabına çalışıyor"
 },
 "youth-neither-tur": {
  "q": "Türkiye'deki 100 gençten kaçı ne okulda ne işte ne de meslek eğitiminde?",
  "sentence": "Genç, 15 ile 24 yaş arası demektir.",
  "stamp": "Türkiye'de gençler ne okulda ne işte ne de meslek eğitiminde"
 },
 "death-injury": {
  "q": "Dünyadaki 100 ölümden kaçı trafik kazası ya da düşme gibi bir yaralanma yüzünden oluyor?",
  "sentence": "Şiddet olayları da buna dahildir.",
  "stamp": "dünyada ölümler yaralanma yüzünden oluyor"
 },
 "people-born-abroad-ita": {
  "q": "İtalya'daki 100 kişiden kaçı başka bir ülkede doğdu?",
  "sentence": "Dünyanın tamamında bu sayı yalnızca 4 kadar.",
  "stamp": "İtalya'da başka bir ülkede doğmuş"
 }
};
  var D = window.TURNSOUT_DATA && window.TURNSOUT_DATA["100-of-us"], list = D && (D.puzzles || D.questions), days = {};
  if (list && list.length) for (var d = 1; d <= 1000; d++) { var t = byId[list[(d - 1) % list.length].id]; if (t) days[d] = t; }
  window.LG_PUZZLES["100-of-us"] = days;
  window.LG_PUZZLES["100-of-us.byId"] = byId;
})();
