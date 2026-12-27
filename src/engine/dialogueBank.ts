import type {
  ChaosPopup,
  FlirtLangTag,
  FlirtTemplate,
  LocalizedRoast,
  PopupOption,
  UserGender,
} from './chaosEngine';

export interface PopupBlueprint {
  title: string;
  language: FlirtLangTag;
  category: ChaosPopup['category'];
  question: string;
  subtext: string;
  closeMultiplier: number;
  evasiveClose: boolean;
  options: PopupOption[];
}

export interface PanicTemplate {
  language: FlirtLangTag;
  headline: string;
  instruction: string;
  safeLabel: string;
  trapLabels: [string, string, string];
}

export interface MirrorLineTemplate {
  language: FlirtLangTag;
  headline: string;
  subline: string;
}

export interface TimePassRevealTemplate {
  language: FlirtLangTag;
  headline: string;
  message: string;
}

export const EMBARRASSING_NICKNAMES_BANK: string[] = [
  'Chotu Pampers',
  'Dosa Chor',
  'Wifi Chor',
  'Babu Bhaiya',
  'Golu Motu',
  'Sleepy Aloo',
  'Noodle Brain',
  'Pappu Biscuit',
  'Champak Chacha',
  'Ladoo Monster',
  'TikTok Uncle',
  'Biscuit Thief',
  'Samosa Bandit',
  'Maggie Chef',
  'Snooze King',
  'Reel Addict',
  'Bhindi Master',
  'Chai Biscuit',
  'Mirchi Baby',
  'Papad Hero',
  'Battery 1%',
  'Buffering Boss',
  'Gupchup Chor',
  'Idli Express',
  'Chutney Champion',
  'Kaju Katli',
  'Aloo Paratha',
  'Poha Pilot',
];

export const ROAST_POOL_BANK: LocalizedRoast[] = [
  // English (22)
  { language: 'english', text: "Wow, you clicked that with the confidence of someone who spells 'cat' with a K." },
  { language: 'english', text: 'Breaking news: Your mouse accuracy just lowered the global average IQ by 3 points.' },
  { language: 'english', text: 'Are you clicking randomly or is your elbow resting on the trackpad?' },
  { language: 'english', text: 'Fun fact: A goldfish took 4 seconds less than you to figure this out.' },
  { language: 'english', text: 'Your brain cells just filed a noise complaint from how hard you are guessing.' },
  { language: 'english', text: 'Did you seriously think that button would stay still for you? Adorable.' },
  { language: 'english', text: '6 hours of scrolling Instagram Reels every day really ruined your attention span, huh?' },
  { language: 'english', text: 'Stop watching 400 Instagram Reels a day and focus on catching one single button!' },
  { language: 'english', text: 'We checked your IQ estimate. It asked for a recount and then quit.' },
  { language: 'english', text: 'Even Internet Explorer loaded faster than your reaction time right there.' },
  { language: 'english', text: 'You chase moving buttons the same way you chase your New Year resolutions: badly.' },
  { language: 'english', text: 'Your cursor moves like it needs GPS directions inside a 300-pixel box.' },
  { language: 'english', text: 'Congratulations! You just set a new speed record for clicking the exact wrong spot.' },
  { language: 'english', text: 'Plot twist: The button is not even dodging fast, your Wi-Fi brain is just buffering.' },
  { language: 'english', text: 'If procrastination burned calories, you would be an Olympic athlete by now.' },
  { language: 'english', text: 'You have 47 tabs open in your browser and zero focus left for one red button.' },
  { language: 'english', text: 'Your thumb scrolls 5 miles of Reels a day yet misses a stationary target twice.' },
  { language: 'english', text: 'Scientists studied your click pattern and concluded it was controlled by sheer panic.' },
  { language: 'english', text: 'Wait—did you actually read that popup before clicking, or was it pure reflexes?' },
  { language: 'english', text: 'Your screen time report just called—it wants to speak with a responsible adult.' },
  { language: 'english', text: 'Even autocorrect gave up trying to fix your decision-making today.' },
  { language: 'english', text: 'You treat "5 minutes break" like a 4-hour documentary series on your bed.' },

  // Hindi in English (20)
  { language: 'hindi', text: 'Dimag ka fuse udd gaya kya saale? Button tere samne se bhaag gaya!' },
  { language: 'hindi', text: 'Arey gadhe, aankh khol ke click kar na — itna slow koi kaise ho sakta hai!' },
  { language: 'hindi', text: 'Chal nikal be! Itna weak reaction time leke verification karne aaye ho?' },
  { language: 'hindi', text: 'Subah se raat tak Instagram Reels scroll kar kar ke dimag ka battery 1% kar liya kya?' },
  { language: 'hindi', text: '4 ghante Instagram Reels dekh ke bolta hai "busy hoon" — sharam kar le thoda!' },
  { language: 'hindi', text: 'Kya bakwas clicking hai yaar, phone chhod aur pehle neend poori kar!' },
  { language: 'hindi', text: 'Teri clicking speed dekh ke lagta hai tu abhi bhi 2G network pe chal raha hai!' },
  { language: 'hindi', text: 'Arey hero, button pakadne aaya tha ya hawa mein teer chalane?' },
  { language: 'hindi', text: 'Tera confidence toh Ambani level ka hai, par accuracy zero ke neeche gir rahi hai!' },
  { language: 'hindi', text: 'Raat 3 baje tak meme aur Reels bhejne ka nateeja aaj screen pe dikh raha hai!' },
  { language: 'hindi', text: 'Bhai thoda chai pee le, teri ungli button ke aas-paas ghoom ke thak gayi hogi!' },
  { language: 'hindi', text: 'Itne traps mein toh koi pehli baar phone chalane wala bhi nahi phasta yaar!' },
  { language: 'hindi', text: 'Alarm 6 baje ka laga ke 11 baje uthne wale log yahan fast reaction dikhane aaye hain!' },
  { language: 'hindi', text: 'Saale itna timepass karna hai toh kam se kam sahi button pe toh click kar!' },
  { language: 'hindi', text: 'Tere saved Reels folder mein 900 recipes hain aur khud Maggi bhi jala deta hai!' },
  { language: 'hindi', text: 'Dimag ko thoda airplane mode se hata bhai, tab shayad button dikhega!' },
  { language: 'hindi', text: 'Kya lagta hai, bina padhe har popup pe click karne se trophy mil jayegi?' },
  { language: 'hindi', text: 'Tera patience level toh bina ice ki chai se bhi zyada jaldi thanda pad gaya!' },
  { language: 'hindi', text: 'Mouse ko itna tez mat ghuma, bechara cursor chakkar kha ke gir jayega!' },
  { language: 'hindi', text: 'Waah bhai waah, saamne likha trap button bhi bade pyar se daba diya!' },

  // Telugu in English (20)
  { language: 'telugu', text: 'Konchem burra vaadu ra howle — clicking faster does not make you smarter!' },
  { language: 'telugu', text: 'Dengay ra babu, okka button kooda sarigga click cheyalekapotunnav!' },
  { language: 'telugu', text: 'Mee brain ki Wi-Fi signal weak ga undi ra, restart chesko mundu!' },
  { language: 'telugu', text: 'Roju raatri 3 AM varaku Instagram Reels chusi chusi mee kallu dobbaaya enti?' },
  { language: 'telugu', text: 'Instagram lo gym & motivation reels save chesi bed meeda padukune type kadha nuvvu?' },
  { language: 'telugu', text: 'Entha overacting chestav ra? Aa button kooda ninnu chusi navvutundi!' },
  { language: 'telugu', text: 'Orey babu, button pakkana click chesi "nenu win ayya" anukuntunnava enti?' },
  { language: 'telugu', text: 'Phone battery 5% lo undi, nee brain battery 1% lo undi — charge pettuko mundu!' },
  { language: 'telugu', text: 'Chaduvukomani chepthe screen meeda random ga tap chestunnava howle?!' },
  { language: 'telugu', text: 'Nee cursor movement chustunte auto driver turning marchipoyinattu undi ra!' },
  { language: 'telugu', text: 'Malli trap button click chesava? Arey konchem title chadivi click cheyyi babu!' },
  { language: 'telugu', text: 'Reels forward cheyyadam lo unna speed lo 10% ikkada pettu ra genius!' },
  { language: 'telugu', text: 'Morning 7 ki legustanu ani alarm petti, afternoon 1 ki leche batch kadha meedi?' },
  { language: 'telugu', text: 'Idhi IQ test ra babu, Candy Crush game anukuni blind ga tap cheyyaku!' },
  { language: 'telugu', text: 'Button dodge ayindi sare, kani nee reaction time matram slow-motion cinema la undi!' },
  { language: 'telugu', text: 'Dengay ra! Ee range patience tho traffic lo ela wait chestav ayya?' },
  { language: 'telugu', text: 'Biryani tinna tarvata nidra vachinattu screen mundu dull ga kurchunnava enti?' },
  { language: 'telugu', text: 'Nuvvu click chesina prathi sari app lo IQ meter siggu tho kinda padipotundi!' },
  { language: 'telugu', text: 'Okka popup ni kooda chadavakunda close cheddam anukuntunnava? Dorikipoyav le!' },
  { language: 'telugu', text: 'Reels lo motivation quotes chusi "repu nundi new me" anukuni malli ikkada timepass chestunnava?' },
];

export const GENDER_ROAST_EXTRAS_BANK: Record<UserGender, LocalizedRoast[]> = {
  girl: [
    // English (6)
    { language: 'english', text: '{name}, you look amazing today—too bad your clicking accuracy is in shambles.' },
    { language: 'english', text: 'Main-character energy cannot save your IQ score right now, {name}!' },
    { language: 'english', text: '{name}, 100 selfies a day and still zero hand-eye coordination? Iconic.' },
    { language: 'english', text: 'Stop scrolling Instagram Reels for 5 minutes and catch one button, {name}!' },
    { language: 'english', text: '{name} says "I am literally on my way" while still picking out an outfit.' },
    { language: 'english', text: '400 shopping carts saved and zero red buttons caught—classic {name} multitasking.' },
    // Telugu (6)
    { language: 'telugu', text: 'Konchem focus cheyyi {name} queen — the button moved right past your nose!' },
    { language: 'telugu', text: 'Oye {name} drama queen, style full ga undi kani brain lo zero signal undi 😂' },
    { language: 'telugu', text: 'Dengay {name} overacting — Instagram Reels save cheyadam aapey mundu!' },
    { language: 'telugu', text: '{name} madam, 200 photos teeskoni "oka manchi pic raledu" antav kadha roju?' },
    { language: 'telugu', text: 'Bestie ki 40 Reels forward chese speed ikkada button meda chupinchu {name}!' },
    { language: 'telugu', text: 'Coffee shop menu chadive patience undi kani ee chinna button pakkane miss chestunnava {name}?' },
    // Hindi (6)
    { language: 'hindi', text: 'Arre {name} madam ji, itna attitude leke bhi ek chhota button nahi pakad paayi?' },
    { language: 'hindi', text: 'Chal nikal {name} drama queen — 3 ghante Reels dekhne se dimag slow ho gaya hai!' },
    { language: 'hindi', text: '{name} ji, "5 minute mein ready ho rahi hoon" bolke 1 ghanta lagane wali vibe aa rahi hai!' },
    { language: 'hindi', text: 'Online shopping wishlist toh bhar li {name}, ab zara sahi button bhi click kar lo!' },
    { language: 'hindi', text: 'Bestie ko memes bhejte waqt toh ungli rocket chalti hai {name}, yahan kya ho gaya?' },
    { language: 'hindi', text: 'Itne filters try karne ke baad bhi screen ke button se haar gayi {name}?!' },
  ],
  boy: [
    // English (6)
    { language: 'english', text: 'Bro {name}, you click like your Wi-Fi runs on a boiled potato.' },
    { language: 'english', text: '{name}, confidence 100%, accuracy 2%. Truly inspiring disaster.' },
    { language: 'english', text: 'Saving 200 gym Reels a day on Instagram will not grow your reaction speed, {name}!' },
    { language: 'english', text: '{name} still thinks skipping leg day and skipping reading popups are pro moves.' },
    { language: 'english', text: 'Bro {name}, your friends roasted you in the group chat while you missed that button.' },
    { language: 'english', text: '{name} blames lag even when playing an offline clicking test.' },
    // Hindi (6)
    { language: 'hindi', text: 'Arre {name} saale, button pakadne mein itni mushkil kyun ho rahi hai?' },
    { language: 'hindi', text: 'Chal nikal {name} gadhe! Tujhse ek button click nahi ho raha aur bada hero ban raha hai 😂' },
    { language: 'hindi', text: 'Poora din Instagram Reels dekh ke bolta hai busy hoon, saale {name}!' },
    { language: 'hindi', text: '{name} bhai, Monday se gym jaunga bolte bolte 6 mahine nikal diye na?' },
    { language: 'hindi', text: 'Cricket commentary dene mein toh master hai {name}, ek red button nahi pakda ja raha!' },
    { language: 'hindi', text: 'Ghar pe bolta hai coding kar raha hoon, aur yahan popup se lad raha hai {name}!' },
    // Telugu (6)
    { language: 'telugu', text: 'Oye {name} howle ga, konchem kallu terichi click cheyyi ra babu!' },
    { language: 'telugu', text: 'Dengay ra {name}, neeku girlfriend ledu kani button catch cheyadam kooda radha?!' },
    { language: 'telugu', text: 'Roju Reels chustu time waste chestav {name}, okka click kooda sarigga raadu!' },
    { language: 'telugu', text: 'Bhai {name}, tea stall daggara speeches ivvadam kaadu, ee button catch chesi chupinchu!' },
    { language: 'telugu', text: '{name} babu, "naaku antha telusu" build-up aapey, IQ meter kindaki padipotundi!' },
    { language: 'telugu', text: 'Night 2 AM ki biryani order petti malli fitness reels chustava ra {name} howle?' },
  ],
  other: [
    // English (4)
    { language: 'english', text: '{name}, your mouse pointer looks completely lost out there.' },
    { language: 'english', text: 'Legend says {name} is still trying to catch a stationary-ish HTML button.' },
    { language: 'english', text: '{name}, pure chaos energy detected—accuracy still pending approval.' },
    { language: 'english', text: 'Even the decoy close button has more fans than your click rate, {name}.' },
    // Hindi (4)
    { language: 'hindi', text: 'Arey {name}, dimag ka fuse udd gaya kya? Button udhar bhaag gaya!' },
    { language: 'hindi', text: 'Chal nikal {name}, itna slow click karega toh Wi-Fi bhi sharma jayega!' },
    { language: 'hindi', text: '{name} boss, Reels ki speed kam aur focus thoda zyada rakho!' },
    { language: 'hindi', text: 'Kya baat hai {name}, lagta hai trap buttons se dosti kar li hai!' },
    // Telugu (4)
    { language: 'telugu', text: 'Konchem burra vaadu {name} — clicking empty air builds zero IQ!' },
    { language: 'telugu', text: 'Oye {name}, button akkada ledu ikkada chudu mundu!' },
    { language: 'telugu', text: 'Dengay {name}, Reels scrolling speed ikkada paniki raadu babu!' },
    { language: 'telugu', text: 'Mee reaction time chuste slow-motion video gurthostundi {name}!' },
  ],
};

export const GIRLS_ONLY_ACTIVE_FLIRTS_BANK: FlirtTemplate[] = [
  // English (10)
  { sender: 'CoffeeBreakBen', language: 'english', text: 'Hey {name}, quick friendly compliment: your smile could probably fix my broken Wi-Fi signal. ✨' },
  { sender: 'DevAdmirer', language: 'english', text: 'Quick note for {name}: you are glowing today, even while chasing this silly moving button.' },
  { sender: 'PolitePoet', language: 'english', text: 'Okay {name}, genuine compliment break — you look effortlessly lovely today. Back to the game! 😊' },
  { sender: 'IcedLatteLou', language: 'english', text: 'Hi {name}! Not trying to be cheesy, just saying you bring 10/10 sunshine energy to this chaos.' },
  { sender: 'BookstoreSam', language: 'english', text: 'Pause for a second {name}: hope something awesome makes you smile today just like you brighten the room! ✨' },
  { sender: 'RainyDayRay', language: 'english', text: 'Hey {name}, fun fact: even these chaotic popups look nicer when you are on the screen. 😊' },
  { sender: 'MatchaMike', language: 'english', text: 'Dear {name}, your patience with this goofy app deserves a free iced coffee and a golden crown. ☕' },
  { sender: 'SunsetLeo', language: 'english', text: 'Just checking in {name} — you carry main-character charm without even trying. ✨' },
  { sender: 'KindBot99', language: 'english', text: 'Friendly reminder for {name}: you are smart, radiant, and way cooler than this button! 💖' },
  { sender: 'PlaylistPete', language: 'english', text: 'If good vibes were a playlist, {name}, you would definitely be track number one. 🎵' },

  // Telugu in English (10)
  { sender: 'TollywoodTea', language: 'telugu', text: 'Hey {name}, oka chinna compliment: ee screen lo nee smile chala cute ga undi telusa! 😊' },
  { sender: 'HydCoffeeClub', language: 'telugu', text: 'Oye {name} garu, game konchem aapi navvandi — meeru cool ga unte app kooda happy avtundi! ✨' },
  { sender: 'BujjiAdmirer', language: 'telugu', text: 'Hello {name}! Nuvvu star aa leka sunshine aa? Ekkada click chesina positivity techchestunnav 💖' },
  { sender: 'DosaPoet99', language: 'telugu', text: 'Hi {name}, serious ga cheptunna — mee vibe chala pleasant ga undi, virtual filter coffee taagudama? ☕' },
  { sender: 'VizagVibes', language: 'telugu', text: 'Chudu {name}, ee chaos madhyalo kooda nee grace matram 100/100 ga undi! 🌸' },
  { sender: 'CharminarChai', language: 'telugu', text: 'Oye {name}, simple ga cheppalante — nee navvu chuste Monday kooda Sunday la anipistundi! 😊' },
  { sender: 'FilterCoffeeFan', language: 'telugu', text: 'Hey {name} garu, antha focus avasaram ledu — konchem relax ayyi navvandi chaalu! ✨' },
  { sender: 'MelodicMurali', language: 'telugu', text: 'Hi {name}! Sweet ga, classy ga undadam nee secret talent aa? Super cool! 💫' },
  { sender: 'GolcondaGrace', language: 'telugu', text: 'Just a gentle note {name}: ee whole app lo best personality award neede! 🏆✨' },
  { sender: 'MonsoonMagic', language: 'telugu', text: 'Hey {name}, varsham lo hot chai laaga nee presence chala refreshing ga undi! ☕😊' },

  // Hindi in English (10)
  { sender: 'DesiFilmyFriend', language: 'hindi', text: 'Arre suno {name}, ek sweet compliment: tumhari smile dekh ke lagta hai aaj ka din mast jayega! 😊' },
  { sender: 'ChaiLoverRaj', language: 'hindi', text: 'Excuse me {name} ji, itni pyaari energy kahan se laati ho? Button bhi aapko dekh ke sharma gaya ✨' },
  { sender: 'SunnyVibes', language: 'hindi', text: 'Friendly alert for {name}: aaj kaafi charming lag rahi ho yaar, chalo ek cute smile de do! 💖' },
  { sender: 'ShayarVicky', language: 'hindi', text: 'Hey {name}, agar good vibes ki koi trophy hoti toh woh seedha aapko milti! Chai peene chalein? ☕' },
  { sender: 'MumbaiBreeze', language: 'hindi', text: 'Suno {name} ji, bina kisi effort ke itni classy aur cheerful kaise lag leti ho? 🌸' },
  { sender: 'AcousticAman', language: 'hindi', text: 'Hey {name}, tumhare aane se is boring verification test mein bhi sunshine aa gayi! ✨' },
  { sender: 'KesarKulfi', language: 'hindi', text: 'Chhota sa message for {name}: khush raha karo, tumhari smile sach mein bahut wholesome hai! 😊' },
  { sender: 'JaipurJazzy', language: 'hindi', text: 'Arre {name}, itna dimaag mat lagao — bas aapka smart aur sweet style hi kaafi hai! 💫' },
  { sender: 'GulabJamunGuy', language: 'hindi', text: 'Friendly fact {name}: aapki positivity kisi bhi bad mood ko 2 second mein theek kar de! ☕💖' },
  { sender: 'StarlightSid', language: 'hindi', text: 'Hey {name} ji, aaj ka weather achha ho ya na ho, aapka vibe bilkul 10/10 hai! ✨' },
];

export const GIRLS_ONLY_AWAY_FLIRTS_BANK: FlirtTemplate[] = [
  // English (5)
  { sender: 'CoffeeBreakBen', language: 'english', text: 'Hey {name}, switched tabs? Come back when you want a quick smile break! ✨' },
  { sender: 'IcedLatteLou', language: 'english', text: 'Checking in {name} — hope your day is awesome, our silly buttons are waiting for you! 😊' },
  { sender: 'MatchaMike', language: 'english', text: 'Quick coffee break, {name}? Totally fair — pop back in whenever you want a laugh! ☕' },
  { sender: 'KindBot99', language: 'english', text: 'Miss your 10/10 energy already, {name}! Come back whenever you are free ✨' },
  { sender: 'SunsetLeo', language: 'english', text: 'Hey {name}, hope the other tab is treating you nicely — come back for chill chaos anytime! 💖' },

  // Telugu (5)
  { sender: 'TollywoodTea', language: 'telugu', text: 'Hey {name}! Tab marchava? Free time unte malli raa, konchem time-pass cheddam ✨' },
  { sender: 'HydCoffeeClub', language: 'telugu', text: 'Oye {name}, coffee break teeskunnava? App lo chinna fun wait chestundi raa! ☕' },
  { sender: 'VizagVibes', language: 'telugu', text: 'Hi {name} garu, ekkadiki vellaru? Mee smile lekunda ikkada screen dull ga undi! 😊' },
  { sender: 'FilterCoffeeFan', language: 'telugu', text: 'Quick ping {name}! Reels break ayyaka malli ikkada chill avudam raa ✨' },
  { sender: 'MonsoonMagic', language: 'telugu', text: 'Hey {name}, busy ga unnava? Free ayyaka raa, friendly vibes ready ga unnai! 💖' },

  // Hindi (5)
  { sender: 'DesiFilmyFriend', language: 'hindi', text: 'Arre {name}, dusre tab mein chali gayi? Aajao wapas, thoda aur time-pass baaki hai! ✨' },
  { sender: 'ChaiLoverRaj', language: 'hindi', text: 'Hey {name}, kaam khatam ho gaya ho toh wapas aao, game wait kar raha hai! ☕' },
  { sender: 'MumbaiBreeze', language: 'hindi', text: 'Suno {name} ji, kahan gayab ho gayi? Ek pyaari si smile ke saath wapas aao! 😊' },
  { sender: 'AcousticAman', language: 'hindi', text: 'Chai break pe ho kya {name}? Jab free ho toh aao, thoda mazaak karte hain! ✨' },
  { sender: 'StarlightSid', language: 'hindi', text: 'Hey {name}, doosra tab chhodo — yahan good vibes aapka wait kar rahi hain! 💖' },
];

export const NON_GIRL_ROAST_DMS_BANK: FlirtTemplate[] = [
  // English (8)
  { sender: 'TaxAuditBot', language: 'english', text: 'Roast Mode active for {name}: Zero flirts here—only pure comedy roasts and button dodging!' },
  { sender: 'FocusPolice', language: 'english', text: 'Hey {name}, quit pretending to be busy and catch that moving red button already!' },
  { sender: 'SleepMonitor', language: 'english', text: '{name}, your screen-time report called. It wants to confiscate your Reels privileges.' },
  { sender: 'WiFiGremlin', language: 'english', text: 'Breaking news {name}: blaming lag for missing a stationary button is now illegal.' },
  { sender: 'BroRealityCheck', language: 'english', text: 'No compliments for {name} today—only gentle reminders that your IQ score is dropping.' },
  { sender: 'GymMirrorBot', language: 'english', text: 'Hey {name}, watching fitness videos in bed does not count as cardio!' },
  { sender: 'CursorCoach', language: 'english', text: 'Wait {name}, are you clicking with your eyes closed or just vibing recklessly?' },
  { sender: 'AlarmSnoozer', language: 'english', text: 'Alert for {name}: snoozing 7 alarms every morning clearly affected your reflex speed.' },

  // Telugu (8)
  { sender: 'HydSarcasmDept', language: 'telugu', text: 'Oye {name} howle, idi Roast Mode! Flirts levu, velli aa moving button catch cheyyi mundu 😂' },
  { sender: 'TenglishRoaster', language: 'telugu', text: 'Dengay {name} babu! Roast Mode lo flirts expect chestunnava? Mundu IQ penchuko ra!' },
  { sender: 'BiryaniAuditor', language: 'telugu', text: 'Oye {name}, biryani tinnaka slow ayyava enti? Cursor oka inch kooda sarigga kadaladam ledu!' },
  { sender: 'ReelsPoliceAP', language: 'telugu', text: 'Caught red-handed {name}! Night 3 AM varaku Instagram Reels chustav kadha?' },
  { sender: 'TeaStallLegend', language: 'telugu', text: '{name} ga, tea shop daggara story lu cheppadam kadu, ikkada button click chesi chupinchu!' },
  { sender: 'BedTimeBoss', language: 'telugu', text: 'Orey {name} howle, "Monday nundi gym" ani cheppi 2 years ayindi kadha ra?' },
  { sender: 'SignalChecker', language: 'telugu', text: 'Mee brain lo buffering icon tirugutundi {name} babu — konchem refresh kottu!' },
  { sender: 'ExamNightHero', language: 'telugu', text: 'One-night batting mindset ikkada paniki raadu {name}, chadivi click cheyyi!' },

  // Hindi (8)
  { sender: 'BroRoastDesk', language: 'hindi', text: 'Chal nikal saale {name}, Roast Mode mein sirf full-on masti aur roasting milegi! 💀' },
  { sender: 'DelhiRoastBot', language: 'hindi', text: 'Arey gadhe {name}, Roast Mode chalu hai! Idhar sirf hasi-mazaak aur beizzati milegi! 😂' },
  { sender: 'ChaiTapriAudit', language: 'hindi', text: 'Oye {name} hero, tapri pe gyaan baantna band kar aur pehle ek button pakad ke dikha!' },
  { sender: 'ReelsInspector', language: 'hindi', text: '{name} bhai, roz 500 Reels dekh ke bolta hai "aaj bahut kaam tha" — waah re artist!' },
  { sender: 'MondayGymBro', language: 'hindi', text: 'Suno {name}, tera agla Monday kab aayega? Gym membership bhi rone lagi hai!' },
  { sender: 'SnoozeSquad', language: 'hindi', text: '12 baje so ke uthne wale {name} saale yahan reflex test pass karne chale hain!' },
  { sender: 'GaliGossipBot', language: 'hindi', text: 'Arey {name} bhai, itna slow cursor chalayega toh snail bhi overtake kar lega!' },
  { sender: 'BakwasDetector', language: 'hindi', text: 'Chal nikal {name}! Har popup mein trap dhoond ke wahi click kar deta hai kya?' },
];

export const TAB_FLIRT_TITLES_BANK: string[] = [
  'hey {name} ✨',
  'oye {name} time-pass? 😊',
  'hi {name} 👋',
  'back to fun {name}! ✨',
  'missing your smile {name} 😊',
  'tea break over {name}? ☕',
];

export const NON_GIRL_TAB_TITLES_BANK: string[] = [
  'oye {name} pay attention 💀',
  '{name} where u going?? 📄',
  'come back {name} (roast time) 😂',
  '{name} running from a button?! 🏃',
  'alert: {name} rage-tabbed! 🔔',
  'back to chaos {name}! ⚡',
];

export const POPUP_BLUEPRINTS_BANK: PopupBlueprint[] = [
  // ================= ENGLISH (16) =================
  {
    title: 'Serious Life Question',
    language: 'english',
    category: 'serious',
    question: 'Wait {name}, genuine serious question: Where do you honestly see yourself 5 years from now?',
    subtext: 'Take a deep breath and answer honestly.',
    closeMultiplier: 1,
    evasiveClose: true,
    options: [
      { id: 'rich', label: 'Successful & Rich', roast: 'Rich?! {name}, you are currently losing an argument to a moving HTML button. Start with graduating from click-school!', spawnCount: 2, iqDelta: -5, patienceDelta: -8 },
      { id: 'confused', label: 'Still Figuring It Out', roast: '5 years from now you will still be scrolling Instagram Reels at 2 AM asking "what am I doing with my life", {name}.', spawnCount: 1, iqDelta: -3, patienceDelta: -6 },
    ],
  },
  {
    title: 'Instagram Reels Addiction Audit',
    language: 'english',
    category: 'reels',
    question: 'Be brutally honest {name}: How many hours did you waste watching Instagram Reels today while ignoring real work?',
    subtext: 'Your screen time report already snitched on you.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'ten-min', label: 'Only 10 Minutes (Lie)', roast: '10 minutes?! {name}, your thumb has a six-pack from scrolling 400 Reels an hour!', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
      { id: 'too-much', label: 'Like 5 Hours Straight', roast: 'At least you confess, {name}! Saving cooking and workout Reels while lying flat on your bed is Olympic-level delusion.', spawnCount: 1, iqDelta: -2, patienceDelta: -6 },
    ],
  },
  {
    title: 'Personal Question Check-In',
    language: 'english',
    category: 'personal',
    question: 'Quick personal question {name}: When you say "I am going to sleep early tonight", what time do you actually drop the phone?',
    subtext: 'Do not lie, your dark circles are watching.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'midnight', label: '10 PM Sharp', roast: 'Biggest scam since free Wi-Fi, {name}! Everyone knows you scroll Reels till 3:30 AM.', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
      { id: '3am', label: '3:30 AM After 900 Reels', roast: 'Exposed yourself, {name}! Sleep schedule completely cooked.', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
    ],
  },
  {
    title: 'Pop Quiz: Basic Math (Allegedly)',
    language: 'english',
    category: 'quiz',
    question: 'What is 2 + 2 × 0? Think carefully before embarrassing yourself.',
    subtext: '94% of users get this wrong because they panic.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'zero', label: '0', roast: 'Zero! Just like the amount of order-of-operations you remember from 4th grade.', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
      { id: 'two', label: '2', roast: 'Wait... you actually got 2?! Who helped you? Did you ask a calculator?', spawnCount: 1, iqDelta: 2, patienceDelta: -5 },
      { id: 'four', label: '4', roast: 'Four?! Order of operations just wept quietly in the corner.', spawnCount: 2, iqDelta: -8, patienceDelta: -10 },
    ],
  },
  {
    title: 'Important Confirmation Dialog',
    language: 'english',
    category: 'confirm',
    question: 'Are you 100% sure you have the mental stamina to keep clicking buttons?',
    subtext: 'Saying yes triggers additional skepticism.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'yes', label: 'Yes, I Am Genius', roast: 'Self-reported geniuses have a 0% survival rate in here. Have two more popups.', spawnCount: 2, iqDelta: -4, patienceDelta: -8 },
      { id: 'no', label: 'No, Send Help', roast: 'Honesty is refreshing! Unfortunately, help is stuck in traffic. Here is a popup instead.', spawnCount: 1, iqDelta: -2, patienceDelta: -6 },
    ],
  },
  {
    title: 'Not-A-Toaster Verification',
    language: 'english',
    category: 'captcha',
    question: 'Quick riddle: Which is heavier, 1 kg of bricks or 1 kg of your excuses?',
    subtext: 'Select wisely. Your dignity is watching.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'bricks', label: '1 kg of Bricks', roast: 'Bricks? Really? They are both 1 kilogram, Einstein.', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
      { id: 'excuses', label: 'My Excuses', roast: 'At least you are self-aware about how heavy your excuses are.', spawnCount: 1, iqDelta: -3, patienceDelta: -6 },
      { id: 'same', label: 'They Weigh The Same', roast: 'Congrats, you solved a riddle designed for 7-year-olds. Want a medal?', spawnCount: 1, iqDelta: 1, patienceDelta: -4 },
    ],
  },
  {
    title: 'Mandatory Cookie Ambush',
    language: 'english',
    category: 'cookie',
    question: 'We demand permission to store 4,812 artisanal frustration cookies in your brain.',
    subtext: 'Declining will hurt our feelings and spawn more dialogs.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'accept', label: 'Accept All Pain', roast: 'Thank you for blindly clicking Accept without reading! Classic.', spawnCount: 1, iqDelta: -5, patienceDelta: -7 },
      { id: 'reject', label: 'Refuse Cookies', roast: 'You refused the cookies? Brave, rebellious, and completely ineffective.', spawnCount: 2, iqDelta: -3, patienceDelta: -8 },
    ],
  },
  {
    title: 'System Alert: Patience Low',
    language: 'english',
    category: 'system',
    question: 'Our sensors detect elevated blood pressure. Would you like an unhelpful joke?',
    subtext: 'Warning: Ignoring this alert will make the buttons run faster.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'joke', label: 'Tell Me A Joke', roast: 'Why did {name} stare at the screen? Because they still could not catch a stationary-ish button.', spawnCount: 1, iqDelta: -4, patienceDelta: -6 },
      { id: 'anger', label: 'I Am Already Mad', roast: 'Good! That means the software is operating at 100% peak performance.', spawnCount: 2, iqDelta: -2, patienceDelta: -9 },
    ],
  },
  {
    title: 'IQ Audit Check-In',
    language: 'english',
    category: 'quiz',
    question: 'If a rooster lays an egg on a slanted roof, which side does it roll down?',
    subtext: 'Think before embarrassing your ancestors.',
    closeMultiplier: 1,
    evasiveClose: true,
    options: [
      { id: 'left', label: 'Left Side', roast: 'Roosters do not lay eggs!! Please hand over your internet license immediately.', spawnCount: 2, iqDelta: -9, patienceDelta: -10 },
      { id: 'right', label: 'Right Side', roast: 'Still a rooster, still does not lay eggs. Amazing confidence though.', spawnCount: 2, iqDelta: -9, patienceDelta: -10 },
      { id: 'rooster', label: 'Roosters Do Not Lay Eggs', roast: 'Okay smarty-pants, look at you flexing trivia while losing a fight to a button.', spawnCount: 1, iqDelta: 2, patienceDelta: -5 },
    ],
  },
  {
    title: 'Downloading Extra Patience (99%)',
    language: 'english',
    category: 'system',
    question: 'Your patience download is stuck at 99.9%. Click below to speed it up immediately.',
    subtext: 'Spoiler: Nothing in this app actually speeds up.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'boost', label: 'Turbo Boost Download', roast: 'Nice click! Download progress successfully reset from 99.9% back to 1%.', spawnCount: 2, iqDelta: -5, patienceDelta: -10 },
      { id: 'close-all', label: 'Close All Popups (Totally Works)', roast: 'Hahaha! You fell for the fake Close All button! Have two bonus popups!', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
    ],
  },
  {
    title: 'Emergency Ego Check',
    language: 'english',
    category: 'confirm',
    question: 'Be honest {name}: Who is smarter right now — you, or a potato with Wi-Fi?',
    subtext: 'Choosing yourself will offend the potato.',
    closeMultiplier: 2,
    evasiveClose: false,
    options: [
      { id: 'me', label: 'Obviously Me', roast: 'Bold claim from someone currently losing an argument to an HTML dialog box.', spawnCount: 2, iqDelta: -5, patienceDelta: -8 },
      { id: 'potato', label: 'The Potato Wins', roast: 'Finally, a tiny spark of honesty! Still spawning a popup anyway.', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
    ],
  },
  {
    title: 'Saved Reels Therapy Check',
    language: 'english',
    category: 'reels',
    question: 'Serious question {name}: Out of the 600 Reels in your Saved folder, how many have you actually tried in real life?',
    subtext: 'Your "Recipes" and "Workouts" folders are crying.',
    closeMultiplier: 1,
    evasiveClose: true,
    options: [
      { id: 'zero', label: 'Literally Zero', roast: '0 out of 600?! {name}, you are collecting hobbies like Pokemon cards you never play!', spawnCount: 1, iqDelta: -2, patienceDelta: -6 },
      { id: 'tomorrow', label: 'Starting Tomorrow!', roast: 'Your "tomorrow" has been pending since 2022, {name}!', spawnCount: 2, iqDelta: -5, patienceDelta: -8 },
    ],
  },
  {
    title: 'Group Chat Ghost Audit',
    language: 'english',
    category: 'personal',
    question: 'Be real {name}: Do you ignore texts for 6 hours while actively sending 25 memes to someone else?',
    subtext: 'Read receipts are permanently enabled in our hearts.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'guilty', label: 'Guilty As Charged', roast: 'Zero shame, {name}! "Busy" just means "busy scrolling Reels in peace".', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
      { id: 'innocent', label: 'I Reply Instantly', roast: 'Biggest lie in human history, {name}. Your friends just sighed.', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Serious Ambition Inspection',
    language: 'english',
    category: 'serious',
    question: '{name}, if someone checked your phone battery usage right now, which app would embarrass you the most?',
    subtext: '48% Instagram? 22% YouTube Shorts? Speak!',
    closeMultiplier: 2,
    evasiveClose: false,
    options: [
      { id: 'insta', label: 'Instagram Reels (90%)', roast: 'At least you did not lie, {name}! Still deducting 5% patience for doomscrolling.', spawnCount: 1, iqDelta: 0, patienceDelta: -5 },
      { id: 'calculator', label: 'Calculator App', roast: 'Nobody believes you use Calculator 6 hours a day, {name}! Unless you forgot 7+8.', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
    ],
  },
  {
    title: 'Common Sense Speedrun',
    language: 'english',
    category: 'quiz',
    question: 'How many months of the year have 28 days, {name}?',
    subtext: 'Do not rush or your IQ meter gets taxed.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'one', label: 'Just 1 (February)', roast: 'ALL 12 months have at least 28 days, {name}!! Back to elementary school!', spawnCount: 2, iqDelta: -8, patienceDelta: -9 },
      { id: 'twelve', label: 'All 12 Months', roast: 'Look at {name} flexing basic trivia! Too bad the button still ran away.', spawnCount: 1, iqDelta: 2, patienceDelta: -4 },
    ],
  },
  {
    title: 'Fake Software Update',
    language: 'english',
    category: 'system',
    question: 'Update available: "Fix All Buttons & Make App Easy v2.0". Install now?',
    subtext: 'Totally legitimate, 0% chance of betrayal.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'install', label: 'Install Easy Mode', roast: 'Install complete! Surprise: we actually made the chaos 10% spicier, {name}.', spawnCount: 2, iqDelta: -5, patienceDelta: -8 },
      { id: 'later', label: 'Remind Me Never', roast: 'Smart not to trust us, {name}! Still spawning one popup for fun.', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
    ],
  },

  // ================= HINDI IN ENGLISH (15) =================
  {
    title: 'Serious Career Audit (Hindi)',
    language: 'hindi',
    category: 'serious',
    question: 'Suno {name}, ekdum serious sawaal: Life mein kuch bada karne ka plan hai ya poora din bas Instagram Reels hi dekhna hai?',
    subtext: 'Soch samajh ke jawab dena.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'grind', label: 'Kal Se Pakka Hustle Karunga', roast: 'Haan haan {name}, tera "kal" pichle 3 saal se aaya hi nahi! Chal nikal saale!', spawnCount: 2, iqDelta: -6, patienceDelta: -9 },
      { id: 'reels', label: 'Abhi 2 Reel Aur Dekh Loon', roast: 'Tera future toh Reels ke explore page mein hi atka hai {name}, sharam kar thoda!', spawnCount: 1, iqDelta: -4, patienceDelta: -7 },
    ],
  },
  {
    title: 'Personal Secret Check (Hindi)',
    language: 'hindi',
    category: 'personal',
    question: 'Sach batana {name}: Tumne aaj tak kitni baar apna alarm snooze karke wapas Instagram khola hai?',
    subtext: 'Jhooth bola toh 2 aur popups aayenge.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'never', label: 'Main Morning Person Hoon', roast: 'Itna bada jhooth?! {name} gadhe, dopahar 12 baje uth ke bhi good morning bolta hai!', spawnCount: 2, iqDelta: -7, patienceDelta: -8 },
      { id: 'always', label: 'Har Roz 6 Baar Snooze', roast: 'Kam se kam sach toh bola {name}, par zindagi aise snooze pe mat chala!', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
    ],
  },
  {
    title: 'Reels Screen-Time Chhapa (Hindi)',
    language: 'hindi',
    category: 'reels',
    question: 'Oye {name}, agar aaj tera Instagram screen-time ghar walon ne dekh liya toh kya haal hoga?',
    subtext: 'Phone charge pe laga ke bhi Reels chal rahi thi na?',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'chappal', label: 'Flying Chappal Guaranteed', roast: 'Kam se kam reality toh pata hai {name} ko! Ab jaldi se asli button pakad.', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
      { id: 'study', label: 'Padhai Ke Reels Dekhta Hoon', roast: 'Comedy Reels ko "GK & Study" bolna band kar saale {name}!', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
    ],
  },
  {
    title: 'Dimag Ki Quiz (Hindi)',
    language: 'hindi',
    category: 'quiz',
    question: '{name}, batao 10 mein se 2 kitni baar ghata (subtract) sakte hain?',
    subtext: 'Jaldi mein galti mat karna hero!',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'five', label: '5 Baar', roast: 'Ek hi baar!! Kyunki doosri baar woh 8 ho jayega gadhe {name}!', spawnCount: 2, iqDelta: -7, patienceDelta: -8 },
      { id: 'once', label: 'Sirf 1 Baar', roast: 'Waah {name}! Thoda sa dimag abhi bacha hua hai matlab!', spawnCount: 1, iqDelta: 2, patienceDelta: -4 },
    ],
  },
  {
    title: 'Chai Ya Kaam Check (Hindi)',
    language: 'hindi',
    category: 'personal',
    question: 'Personal sawaal {name}: "Bas 5 minute ka kaam hai" bolke tum kitne ghante gayab ho jaate ho?',
    subtext: 'Aapke dost is sawaal ka intezar kar rahe the.',
    closeMultiplier: 1,
    evasiveClose: true,
    options: [
      { id: 'two-hr', label: '2 Ghante Pakka', roast: 'Bilkul sahi pakde gaye {name}! 5 minute matlab pura Netflix episode!', spawnCount: 1, iqDelta: -2, patienceDelta: -6 },
      { id: 'punctual', label: 'Main Time Ka Pakka Hoon', roast: 'Haha {name} sabse bada jhooth! 2 naye popups isi baat pe!', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Saved Recipes Scam (Hindi)',
    language: 'hindi',
    category: 'reels',
    question: '{name}, Instagram pe 300 paneer aur pasta Reels save ki hain — aaj tak kitchen mein kya banaya?',
    subtext: 'Maggi aur paani ginti mein nahi aayega.',
    closeMultiplier: 2,
    evasiveClose: false,
    options: [
      { id: 'maggi', label: 'Sirf Maggi Aur Chai', roast: 'Expected tha {name}! MasterChef reels dekh ke bhi Zomato hi order karte ho!', spawnCount: 1, iqDelta: -2, patienceDelta: -6 },
      { id: 'chef', label: 'Sab Banata Hoon', roast: 'Itna jhooth {name}?! Toast bhi jalane wale log chef ban rahe hain!', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Serious Dosti Audit (Hindi)',
    language: 'hindi',
    category: 'serious',
    question: 'Ekdum serious {name}: Jab group trip ka plan banta hai toh last minute cancel kaun karta hai?',
    subtext: '"Mummy mana kar rahi hain" excuse allowed nahi.',
    closeMultiplier: 1,
    evasiveClose: true,
    options: [
      { id: 'me-cancel', label: 'Hamesha Main Hi', roast: 'Plan ke din bed pe Reels dekhne wale gaddar ho tum {name}!', spawnCount: 1, iqDelta: -3, patienceDelta: -6 },
      { id: 'ready', label: 'Main Toh Ready Rehta Hoon', roast: 'Goa plan 2019 se pending hai tumhara {name}, jhooth mat bol!', spawnCount: 2, iqDelta: -5, patienceDelta: -8 },
    ],
  },
  {
    title: 'Nakli Wi-Fi Booster (Hindi)',
    language: 'hindi',
    category: 'system',
    question: 'Speed slow lag rahi hai {name}? Button ki speed kam karne ke liye Free Booster dabao!',
    subtext: 'Bharosa karne walon ko extra surprise milta hai.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'boost', label: 'Haan Speed Kam Karo', roast: 'Phir phans gaya {name}!! Booster ke naam pe 2 aur popups le!', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
      { id: 'trap', label: 'Yeh Pakka Trap Hai', roast: 'Dimag chal gaya {name} ka! Par ek chhota popup toh banta hai.', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
    ],
  },
  {
    title: 'Neend Ki Sachai (Hindi)',
    language: 'hindi',
    category: 'personal',
    question: 'Raat 2 baje {name} jab phone silent pe rakh ke sone jaata hai, toh 2:15 pe phir kya kholta hai?',
    subtext: 'Option 1 toh sabko pata hai.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'insta', label: 'Wapas Instagram Reels', roast: 'Exposed {name}!! Aankhein laal ho gayi hain par scroll nahi rukta!', spawnCount: 1, iqDelta: -2, patienceDelta: -6 },
      { id: 'sleep', label: 'Main So Jaata Hoon', roast: 'Chhote bachche ko bhi pata hai tum 3 AM tak jaagte ho {name}!', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Monday Motivation Scam (Hindi)',
    language: 'hindi',
    category: 'confirm',
    question: 'Suno {name}, "Iss Monday se life track pe launga" bolte hue kitne saal beet gaye?',
    subtext: 'Calendar bhi thak gaya intezar karte karte.',
    closeMultiplier: 2,
    evasiveClose: false,
    options: [
      { id: 'years', label: 'Ginti Bhool Gaya', roast: 'Chalo kam se kam sach bola {name}! Ab button pakadne pe dhyan do.', spawnCount: 1, iqDelta: 0, patienceDelta: -5 },
      { id: 'this-mon', label: 'Iss Baar Pakka', roast: 'Same dialogue har Sunday raat 11 baje bolte ho {name}!', spawnCount: 2, iqDelta: -5, patienceDelta: -8 },
    ],
  },
  {
    title: 'Basic GK Test (Hindi)',
    language: 'hindi',
    category: 'quiz',
    question: 'Aisi kaunsi cheez hai jo jitni zyada saaf hoti hai utni hi kaali dikhti hai, {name}?',
    subtext: 'Thoda school yaad karo!',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'blackboard', label: 'Blackboard', roast: 'Sahi jawab {name}! Chalo IQ +2 mila, par popup phir bhi aayega.', spawnCount: 1, iqDelta: 2, patienceDelta: -4 },
      { id: 'coffee', label: 'Black Coffee', roast: 'Galat {name}! Dimag mein sirf cafe aur Reels chalte hain kya?', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Battery 100% Fake Alert (Hindi)',
    language: 'hindi',
    category: 'cookie',
    question: 'Kya tum roz phone ko 15% battery pe rakh ke "abhi toh 2 ghante chal jayega" bolte ho, {name}?',
    subtext: 'Charger paas mein rakha hai phir bhi aalsi ho.',
    closeMultiplier: 1,
    evasiveClose: true,
    options: [
      { id: 'lazy', label: 'Haan Bilkul Main Hoon', roast: 'Charger haath bhar door hai par aalas Himalaya jitna bada hai {name}!', spawnCount: 1, iqDelta: -1, patienceDelta: -5 },
      { id: 'charged', label: 'Hamesha 100% Rehta Hai', roast: 'Jhoot bolne ka award milna chahiye {name} ko!', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Serious Budget Reality (Hindi)',
    language: 'hindi',
    category: 'serious',
    question: 'Ekdum sach {name}: Mahine ke end mein bank balance dekh ke kaunsa gaana bajta hai dimag mein?',
    subtext: 'Online food delivery aur impulse shopping ki den hai.',
    closeMultiplier: 2,
    evasiveClose: false,
    options: [
      { id: 'sad', label: 'Sad Background Music', roast: 'Phir bhi raat ko midnight snacks order karoge {name}, sudhro!', spawnCount: 1, iqDelta: 0, patienceDelta: -5 },
      { id: 'rich', label: 'Main Ambani Hoon', roast: 'Account mein ₹42 aur attitude Ambani wala! Chal nikal {name}!', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
    ],
  },
  {
    title: 'Captcha Test: Real Human? (Hindi)',
    language: 'hindi',
    category: 'captcha',
    question: 'Saabit karo tum robot nahi ho {name}: Agar tumhare dost ne "5 minute mein pahuncha" likha toh woh kahan hai?',
    subtext: 'Har Indian jaanta hai iska jawab.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'bed', label: 'Abhi Bhi Bed Pe Hai', roast: '100% Asli Human confirmed {name}! Par popup penalty phir bhi lagegi.', spawnCount: 1, iqDelta: 2, patienceDelta: -4 },
      { id: 'gate', label: 'Gate Ke Bahar Hai', roast: 'Itna bhola kaun hota hai {name}?! Woh abhi naha bhi nahi raha!', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Dost Ki Udhaari Check (Hindi)',
    language: 'hindi',
    category: 'personal',
    question: 'Sach batao {name}, jis dost ne "kal pakka GPay kar dunga" bola tha usko kitne mahine ho gaye?',
    subtext: 'Seen karke gayab hone ki kala.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'forever', label: '6 Mahine Beet Gaye', roast: 'Samajh jao {name}, ab woh paisa charity mein likh do! Chalo button pakdo.', spawnCount: 1, iqDelta: 1, patienceDelta: -4 },
      { id: 'returned', label: 'Wapas Mil Gaye', roast: 'Itna bada miracle?! Jhuth mat bol {name}, 2 popups le!', spawnCount: 2, iqDelta: -5, patienceDelta: -7 },
    ],
  },

  // ================= TELUGU IN ENGLISH (15) =================
  {
    title: 'Extra Telugu Snack Audit',
    language: 'telugu',
    category: 'personal',
    question: 'Oye {name}, evening 5 PM ki tea & samosa tinte "dinner skip chesta" ani cheppi malli night 10 ki full meals lagistav kadha?',
    subtext: 'Evening snacks + night dinner combo batch.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'combo', label: 'Both Important Bro', roast: 'True foodie {name}! Kani dinner energy click cheyyadam lo chupinchu!', spawnCount: 1, iqDelta: 1, patienceDelta: -4 },
      { id: 'diet', label: 'Strict Diet Nenu', roast: 'Samosa tintu diet antava {name} howle?! +2 popups penalty!', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Serious Reality Check (Telugu)',
    language: 'telugu',
    category: 'serious',
    question: 'Oye {name}, oka serious matter cheppu: Roju Instagram Reels scroll cheyadam tappa neeku inka vere pani leda life lo?',
    subtext: 'Nijam cheppu, lekapothe extra popups vastai.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'busy', label: 'Nenu Chala Busy Person', roast: 'Busy anta!! {name} howle ga, 4 hours Reels chusi "busy" antava? Dengay!', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
      { id: 'addicted', label: 'Avunu Reels Addict Nenu', roast: 'Nijam oppukunnav {name}! Phone pakkana petti konchem burra vaadu mundu.', spawnCount: 1, iqDelta: 1, patienceDelta: -6 },
    ],
  },
  {
    title: 'Personal Question (Telugu)',
    language: 'telugu',
    category: 'personal',
    question: 'Personal question {name}: Night 1 AM ki padukunta ani cheppi, actually enni gantala varaku phone chustav?',
    subtext: 'Donga nijam cheppalsinde!',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'early', label: '10 PM Ke Sleep Nenu', roast: 'Abaddam cheppaku {name} — 3 AM ki kooda "Last Online" kanipistuntav kadha!', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
      { id: 'late', label: '3 AM Pakka Reels Time', roast: 'Correct cheppav {name}! Mee kallu chusthene ardham avtundi ra babu.', spawnCount: 1, iqDelta: -2, patienceDelta: -5 },
    ],
  },
  {
    title: 'Reels Addiction Investigation (Telugu)',
    language: 'telugu',
    category: 'reels',
    question: 'Oye {name}, nee Instagram Explore feed chusthe food videos ekkuva untaya leka comedy memes aa?',
    subtext: 'Screen-time police report ready ga undi.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'food', label: 'Full Biryani & Food Reels', roast: 'Midnight 1 AM ki biryani reels chusi aakali penchukune batch ra nuvvu {name}!', spawnCount: 1, iqDelta: -1, patienceDelta: -5 },
      { id: 'none', label: 'Nenu Insta Vaadanu', roast: 'Abaddalu aapi velli button catch cheyyi {name} howle!', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
    ],
  },
  {
    title: 'Burra Test Quiz (Telugu)',
    language: 'telugu',
    category: 'quiz',
    question: '{name}, oka bus lo 10 mandi unnaru. Next stop lo 3 digipoyaru, 5 ekkaru. Bus driver age entha?',
    subtext: 'Tondara padakunda alochinchu!',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'twelve', label: '12 Years Old', roast: 'Driver 12 years ela untadu ra {name} howle?! Logic ekada pettav?', spawnCount: 2, iqDelta: -8, patienceDelta: -9 },
      { id: 'unknown', label: 'Cheppalemu / Nenu Driver', roast: 'Correct {name}! Konchem burra inka safe ga ne undi le.', spawnCount: 1, iqDelta: 2, patienceDelta: -4 },
    ],
  },
  {
    title: 'Trip Plan Scam Audit (Telugu)',
    language: 'telugu',
    category: 'personal',
    question: 'Friends group lo Goa leda Araku trip plan chesinappudu "Confirm vastunna" ani cheppi last lo hand ichedi nuvve kadha {name}?',
    subtext: 'Andaru screenshots dachipettaru.',
    closeMultiplier: 1,
    evasiveClose: true,
    options: [
      { id: 'hand', label: 'Avunu Hand Istha', roast: 'Honest hand-giver {name}! Kani ee app matram ninnu vadaladu.', spawnCount: 1, iqDelta: -2, patienceDelta: -6 },
      { id: 'never', label: 'Nenu Ready Always', roast: '2021 nundi ready antunnav {name}, ticket eppudu book chesav?!', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Serious Life Check (Telugu)',
    language: 'telugu',
    category: 'serious',
    question: '{name}, serious ga adugutunna: Exam leda work mundu roju kooda phone enduku vadileyyalekapotunnav?',
    subtext: '"Just 5 mins break" ane trap lo paddava?',
    closeMultiplier: 2,
    evasiveClose: false,
    options: [
      { id: 'five-min', label: '5 Mins Break Turning 3 Hrs', roast: 'Adhe nee biggest problem {name}! Break teeskovadam aapi click cheyyi.', spawnCount: 1, iqDelta: -1, patienceDelta: -5 },
      { id: 'topper', label: 'Nenu Full Focused', roast: 'Focused anta! 4 clicks miss ayyi inka dialogues cheptava {name}?!', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
    ],
  },
  {
    title: 'Fake Free Gift Popup (Telugu)',
    language: 'telugu',
    category: 'system',
    question: 'Congratulations {name}! Buttons dodge avvakunda aapeddam ante kinda click cheyyi!',
    subtext: '100% guarantee ledu, kani try cheyochu.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'freeze', label: 'Buttons Freeze Cheyyi', roast: 'Nammava howle ga?! Freeze kaadu, inka 2 popups extra vachayi!', spawnCount: 2, iqDelta: -6, patienceDelta: -9 },
      { id: 'scam', label: 'Idi Fake Ani Telusu', roast: 'Smart guy {name}! Aina sare app rule prakaram oka popup gift.', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
    ],
  },
  {
    title: 'Morning Alarm Drama (Telugu)',
    language: 'telugu',
    category: 'personal',
    question: 'Oye {name}, phone lo 6:00, 6:05, 6:10, 6:15 alarms petti eppudu legustav?',
    subtext: 'Alarm sound kooda bore kottesindi.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'ten-am', label: '10:30 AM Ki Legustha', roast: 'Correct ga cheppav {name}! Alarm ringtone kooda ninnu chusi navvutundi.', spawnCount: 1, iqDelta: -1, patienceDelta: -5 },
      { id: 'six-am', label: '6 AM Sharp Gym!', roast: 'Dengay abaddam {name}!! 6 AM ki sleep lo untav kadha nuvvu!', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Saved Reels Mystery (Telugu)',
    language: 'telugu',
    category: 'reels',
    question: '{name}, Instagram lo motivation & productivity reels save chesi malli enduku time-pass chestunnav?',
    subtext: 'Saved folder load ekkuva ayindi.',
    closeMultiplier: 2,
    evasiveClose: false,
    options: [
      { id: 'vibe', label: 'Just Inspiration Kosam', roast: 'Inspiration tho button click avvadu {name} babu — action kavali!', spawnCount: 1, iqDelta: -2, patienceDelta: -6 },
      { id: 'rich', label: 'Repu Nundi Billionaire', roast: 'Reels chusi billionaire avtava {name}?! Mundu IQ 100 daatu!', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
    ],
  },
  {
    title: 'Telugu Biscuit Cookie Popup',
    language: 'telugu',
    category: 'cookie',
    question: 'Ee website mee brain lo 500 comedy cookies save cheyacha {name}?',
    subtext: 'No chepthe double popups guarantee.',
    closeMultiplier: 2,
    evasiveClose: true,
    options: [
      { id: 'ok', label: 'Sare Save Cheyyi', roast: 'Chadavakunda OK nokkava {name}? Classic reckless clicker!', spawnCount: 1, iqDelta: -4, patienceDelta: -6 },
      { id: 'no', label: 'Vaddu Babu', roast: 'Vaddu ante vinaledu app — idigo inkoka 2 popups teesko!', spawnCount: 2, iqDelta: -4, patienceDelta: -8 },
    ],
  },
  {
    title: 'Quick Common Sense Check (Telugu)',
    language: 'telugu',
    category: 'quiz',
    question: 'Oka wall kattadaniki 8 mandi ki 10 hours padithe, ade wall ni 4 mandi entha sepu lo kadataru {name}?',
    subtext: 'Already wall kattesaru ani marchipoku!',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'twenty', label: '20 Hours', roast: 'Already kattesina wall malli enduku kadataru ra {name} howle?! Zero hours!', spawnCount: 2, iqDelta: -8, patienceDelta: -9 },
      { id: 'zero', label: '0 Hours (Already Built)', roast: 'Arey wah {name}! Intelligent fellow laaga answer cheppav ga!', spawnCount: 1, iqDelta: 2, patienceDelta: -4 },
    ],
  },
  {
    title: 'Zomato / Swiggy Midnight Check (Telugu)',
    language: 'telugu',
    category: 'personal',
    question: 'Nijam cheppu {name}: "Diet start chesa" ani cheppina roju night eh biryani order pettava?',
    subtext: 'Delivery partner kooda ninnu gurtupattadu already.',
    closeMultiplier: 1,
    evasiveClose: false,
    options: [
      { id: 'yes-biryani', label: 'Biryani Is Emotion', roast: 'Fair enough {name}! Kani aa biryani energy button click lo chupinchu.', spawnCount: 1, iqDelta: 0, patienceDelta: -5 },
      { id: 'salad', label: 'Only Salad Tinna', roast: 'Abaddala koora {name}! Chicken 65 smell ikkadi varaku vastundi!', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
    ],
  },
  {
    title: 'Boredom Check-In (Telugu)',
    language: 'telugu',
    category: 'confirm',
    question: 'Oye {name}, nijam cheppu — pani leka time-pass ki ee app open chesava leka challenge gelavadanika?',
    subtext: 'Edo okati cheppu, render fast avtundi.',
    closeMultiplier: 1,
    evasiveClose: true,
    options: [
      { id: 'timepass', label: 'Pure Time-Pass Kosam', roast: 'Haha {name}! Super honest answer — enjoy this bonus popup!', spawnCount: 1, iqDelta: 1, patienceDelta: -4 },
      { id: 'pro', label: 'World Record Kosam', roast: 'World record anta {name}! Mundu Step 2 cross cheyyi chuddam!', spawnCount: 2, iqDelta: -5, patienceDelta: -7 },
    ],
  },
  {
    title: 'Serious Phone Storage Check (Telugu)',
    language: 'telugu',
    category: 'serious',
    question: '{name}, nee phone storage 99% full ayindi — memes & screenshots delete chestava leka important apps aa?',
    subtext: 'Priorities test chestunnam.',
    closeMultiplier: 2,
    evasiveClose: false,
    options: [
      { id: 'apps', label: 'Delete Useful Apps', roast: 'Memes kosam useful apps delete chestava {name}?! Priorities level peak!', spawnCount: 2, iqDelta: -5, patienceDelta: -7 },
      { id: 'memes', label: 'Delete Memes', roast: 'Nammam {name} — nuvvu okka screenshot kooda delete cheyyavu!', spawnCount: 1, iqDelta: -2, patienceDelta: -5 },
    ],
  },
];

export const GENDER_POPUP_BLUEPRINTS_BANK: Record<UserGender, PopupBlueprint[]> = {
  girl: [
    {
      title: 'Girls-Only Reality Check',
      language: 'english',
      category: 'personal',
      question: 'Be honest {name}: How many online shopping screenshots are sitting in your gallery that you will never buy?',
      subtext: 'We already know it is over 200.',
      closeMultiplier: 2,
      evasiveClose: true,
      options: [
        { id: 'under-10', label: 'Under 10 (Lie)', roast: 'Lying on a quiz? Your gallery storage is screaming right now, {name}.', spawnCount: 2, iqDelta: -5, patienceDelta: -8 },
        { id: 'hundreds', label: 'Over 300+', roast: 'At least you admit it, {name}! Still taking 6% of your patience for window-shopping.', spawnCount: 1, iqDelta: 1, patienceDelta: -6 },
      ],
    },
    {
      title: 'Time Management Audit',
      language: 'english',
      category: 'confirm',
      question: '{name}, when you text "I am almost ready, leaving in 5 mins", what does it actually mean?',
      subtext: 'Answer truthfully before we spawn more popups.',
      closeMultiplier: 1,
      evasiveClose: false,
      options: [
        { id: 'shower', label: 'Haven’t Even Started Yet', roast: 'Classic {name} energy! 5 minutes = 45 business minutes.', spawnCount: 1, iqDelta: -2, patienceDelta: -6 },
        { id: 'actually-ready', label: 'I Am Actually On Time', roast: 'Impossible. Science says nobody called {name} has ever been on time.', spawnCount: 2, iqDelta: -6, patienceDelta: -8 },
      ],
    },
    {
      title: 'Iced Coffee Priority Test',
      language: 'english',
      category: 'personal',
      question: '{name}, if you have $10 left, is it going toward lunch or an overpriced iced coffee?',
      subtext: 'Be honest with your cravings.',
      closeMultiplier: 1,
      evasiveClose: false,
      options: [
        { id: 'coffee', label: 'Iced Coffee Always', roast: 'Surviving on caffeine and vibes alone, {name}! Iconic yet reckless.', spawnCount: 1, iqDelta: 0, patienceDelta: -5 },
        { id: 'lunch', label: 'Responsible Lunch', roast: 'Sure {name}, and then you still bought the coffee anyway!', spawnCount: 2, iqDelta: -5, patienceDelta: -7 },
      ],
    },
    {
      title: 'Girls Reels & Gossips Check',
      language: 'telugu',
      category: 'reels',
      question: 'Oye {name} queen, Instagram Reels lo bestie ki roju enni reels forward chestav? Nijam cheppu!',
      subtext: 'Phone screen heat ekkesindi already.',
      closeMultiplier: 2,
      evasiveClose: true,
      options: [
        { id: 'few', label: 'Just 2 or 3 Reels', roast: 'Abaddam! {name} madam 50 reels share chesi kooda seen pettaledu ani feel avtundi!', spawnCount: 2, iqDelta: -5, patienceDelta: -7 },
        { id: 'hundred', label: '80+ Reels Daily', roast: 'Pakka {name} energy! Reels share chese speed lo button click cheyaleva?', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
      ],
    },
    {
      title: 'Shopping Cart Mystery (Telugu)',
      language: 'telugu',
      category: 'personal',
      question: '{name} garu, shopping apps lo 40 items wishlist lo petti checkout enduku cheyyaru?',
      subtext: 'Window shopping record break chesav!',
      closeMultiplier: 1,
      evasiveClose: false,
      options: [
        { id: 'sale', label: 'Discount Kosam Waiting', roast: 'Discount vache lopu stock out ayipotundi {name} madam!', spawnCount: 1, iqDelta: 0, patienceDelta: -5 },
        { id: 'mood', label: 'Add To Cart Therapy', roast: 'Free therapy ani cart nimputava {name}? Nice trick!', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
      ],
    },
    {
      title: 'Madam Ji Attitude Check (Hindi)',
      language: 'hindi',
      category: 'personal',
      question: 'Arre {name} sundari, itni photos click karne ke baad bhi "Aaj koi achhi pic nahi aayi" kyun bolti ho?',
      subtext: 'Gallery mein 4,000 selfies already wait kar rahi hain.',
      closeMultiplier: 2,
      evasiveClose: false,
      options: [
        { id: 'angles', label: 'Lighting Sahi Nahi Thi', roast: 'Classic bahana {name}! Camera theek hai, bas tumhara Reels pose khatam nahi hota!', spawnCount: 2, iqDelta: -4, patienceDelta: -7 },
        { id: 'true', label: 'Haan Main Cute Hoon', roast: 'Confidence toh dekho {name} ji ka! Chalo ab moving button pakdo.', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
      ],
    },
    {
      title: 'Bestie Tea Time Audit (Hindi)',
      language: 'hindi',
      category: 'reels',
      question: '{name} ji, "Bas 2 minute ka gossip suna rahi hoon" bolke call kitne ghante chalta hai?',
      subtext: 'Phone ki battery bhi thak jaati hai!',
      closeMultiplier: 1,
      evasiveClose: true,
      options: [
        { id: 'hours', label: '2 Ghante Nonstop', roast: 'Pura podcast bana deti ho tum aur tumhari bestie {name}!', spawnCount: 1, iqDelta: 0, patienceDelta: -5 },
        { id: 'short', label: 'Sirf 2 Minute', roast: '2 minute mein toh intro bhi khatam nahi hota {name} ji!', spawnCount: 2, iqDelta: -5, patienceDelta: -7 },
      ],
    },
  ],
  boy: [
    {
      title: 'Boy Logic Inspection',
      language: 'english',
      category: 'personal',
      question: 'Be honest {name}: How many times a week do you say "I will fix my sleep schedule tonight" at 3:00 AM?',
      subtext: 'Your dark circles already answered for you.',
      closeMultiplier: 2,
      evasiveClose: true,
      options: [
        { id: 'daily', label: 'Every Single Night', roast: 'Respect the honesty {name}, zero respect for your sleep schedule though.', spawnCount: 1, iqDelta: -2, patienceDelta: -7 },
        { id: 'never', label: 'I Sleep At 9 PM', roast: 'Nice joke {name}! Lying makes the buttons run twice as fast.', spawnCount: 2, iqDelta: -7, patienceDelta: -9 },
      ],
    },
    {
      title: 'Overconfidence Check',
      language: 'english',
      category: 'serious',
      question: '{name}, do you genuinely believe you could land a commercial airplane in an emergency with zero training?',
      subtext: 'Warning: Wrong answers trigger extra frustration.',
      closeMultiplier: 2,
      evasiveClose: false,
      options: [
        { id: 'easy', label: 'Yes, Easy With Tower Help', roast: 'You cannot even click a moving HTML button {name}, leave the Boeing 747 alone!', spawnCount: 2, iqDelta: -8, patienceDelta: -10 },
        { id: 'no', label: 'Definitely Not', roast: 'Smart answer {name}. Unfortunately, you still get another popup.', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
      ],
    },
    {
      title: 'Boy Group Chat Reality',
      language: 'english',
      category: 'reels',
      question: '{name}, how many unread sports/meme Reels did your friends send you while you were losing here?',
      subtext: 'Your group chat never sleeps.',
      closeMultiplier: 1,
      evasiveClose: true,
      options: [
        { id: 'fifty', label: '50+ Unread Memes', roast: 'Priorities sorted {name}: 50 memes waiting, 0 buttons clicked properly!', spawnCount: 1, iqDelta: -1, patienceDelta: -5 },
        { id: 'no-friends', label: 'Zero Unread', roast: 'Ouch {name}, even your group chat put you on mute!', spawnCount: 2, iqDelta: -5, patienceDelta: -7 },
      ],
    },
    {
      title: 'Boy Reels & Gym Reality (Telugu)',
      language: 'telugu',
      category: 'reels',
      question: 'Oye {name} howle ga, roju Instagram lo gym motivation reels save chestav kani actually gym ki vellava?',
      subtext: 'Saved reels folder 500 daatindi already.',
      closeMultiplier: 2,
      evasiveClose: true,
      options: [
        { id: 'monday', label: 'Monday Nundi Pakka', roast: 'Aa Monday eppudu raadu {name} babu! Dengay!', spawnCount: 2, iqDelta: -6, patienceDelta: -9 },
        { id: 'just-watch', label: 'Only Watching Reels Bro', roast: 'Nijam cheppav {name} — bed meeda padukoni 6-pack kalalu kanadam aapey!', spawnCount: 1, iqDelta: 1, patienceDelta: -6 },
      ],
    },
    {
      title: 'Tea Stall Cricket Expert (Telugu)',
      language: 'telugu',
      category: 'personal',
      question: 'Oye {name}, TV mundu kurchuni "aa sixer easy ga kottochu" ani coach laaga build-up istav kadha?',
      subtext: 'Gully cricket lo zero ki out ayyav marchipoku.',
      closeMultiplier: 1,
      evasiveClose: false,
      options: [
        { id: 'coach', label: 'Nenu Strategist Bro', roast: 'Gully cricket strategist ikkada moving button catch cheyalekapotunnadu {name}!', spawnCount: 2, iqDelta: -5, patienceDelta: -7 },
        { id: 'admit', label: 'Duck Out Specialist', roast: 'Honest {name}!! Kani ikkada kooda duck out avvakunda chusko.', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
      ],
    },
    {
      title: 'Bhai Serious Question (Hindi)',
      language: 'hindi',
      category: 'serious',
      question: 'Suno {name} saale, 3 ghante Instagram Reels dekhne ke baad bhi "Aaj kaam bahut tha" kaise bol lete ho?',
      subtext: 'Screen time proof hamare paas hai.',
      closeMultiplier: 2,
      evasiveClose: false,
      options: [
        { id: 'research', label: 'Research Kar Raha Tha', roast: 'Haan {name}, meme aur Reels pe PhD chal rahi hai na teri! Chal nikal!', spawnCount: 2, iqDelta: -6, patienceDelta: -9 },
        { id: 'sorry', label: 'Galti Ho Gayi Bhai', roast: 'Maafi maangne se IQ nahi badhega {name}, button pakad ja ke!', spawnCount: 1, iqDelta: -2, patienceDelta: -6 },
      ],
    },
    {
      title: 'Haircut Regret Check (Hindi)',
      language: 'hindi',
      category: 'personal',
      question: '{name} bhai, barber ne jab poore baal chhote kar diye aur poocha "kaisa laga", tumne kya bola?',
      subtext: 'Har ladke ka dard ek hi hai.',
      closeMultiplier: 1,
      evasiveClose: false,
      options: [
        { id: 'mast', label: 'Haan Bhaiya Mast Hai (Ro Raha Tha)', roast: 'Hahaha {name}!! Andar se rona aur bahar se smile — classic hero!', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
        { id: 'fight', label: 'Maine Sahi Karwa Liya', roast: 'Jhoot {name}! Topi pehen ke ghoom raha tha 2 hafte tak!', spawnCount: 2, iqDelta: -5, patienceDelta: -7 },
      ],
    },
  ],
  other: [
    {
      title: 'Universal Chaos Audit',
      language: 'english',
      category: 'quiz',
      question: 'Quick check {name}: Are you actually trying to finish this verification, or do you secretly enjoy suffering?',
      subtext: 'Your click history looks suspicious.',
      closeMultiplier: 2,
      evasiveClose: true,
      options: [
        { id: 'win', label: 'I Will Beat This App', roast: 'Cute ambition {name}. Here are two fresh popups to humble you.', spawnCount: 2, iqDelta: -4, patienceDelta: -8 },
        { id: 'chaos', label: 'I Live For Chaos', roast: 'Finally a kindred spirit {name}! Have a bonus popup on the house.', spawnCount: 1, iqDelta: 1, patienceDelta: -5 },
      ],
    },
    {
      title: 'Reels Scroll Confession (Hindi)',
      language: 'hindi',
      category: 'reels',
      question: 'Sach batao {name}, phone kholte waqt socha tha kaam karoge aur 1 ghante baad bhi Reels hi dekh rahe the na?',
      subtext: 'Har koi is jaal mein phansa hai.',
      closeMultiplier: 1,
      evasiveClose: false,
      options: [
        { id: 'trapped', label: 'Haan Algorithm Jeet Gaya', roast: 'Algorithm se haar gaye aur yahan button se lad rahe ho {name}!', spawnCount: 1, iqDelta: 0, patienceDelta: -5 },
        { id: 'immune', label: 'Mujhe Koi Asar Nahi', roast: 'Itna confidence {name}? Chalo 2 popups aur sambhalo phir!', spawnCount: 2, iqDelta: -5, patienceDelta: -7 },
      ],
    },
    {
      title: 'Focus Audit (Telugu)',
      language: 'telugu',
      category: 'serious',
      question: 'Oye {name}, oka simple question: Focus penchukodaniki try chestunnava leka ikkada pure time-pass aa?',
      subtext: 'Nijam chepthe bonus joke vastundi.',
      closeMultiplier: 1,
      evasiveClose: false,
      options: [
        { id: 'timepass', label: 'Full Time-Pass Mode', roast: 'Best choice {name}! Time-pass ki idi correct adda!', spawnCount: 1, iqDelta: 1, patienceDelta: -4 },
        { id: 'focus', label: 'Focus Penchukuntunna', roast: 'Moving buttons chase chesthe focus perugutundaa {name}?! Sare try cheyyi!', spawnCount: 2, iqDelta: -4, patienceDelta: -7 },
      ],
    },
  ],
};

export const AUTOCORRECT_REPLACEMENTS_BANK: Record<FlirtLangTag, string[]> = {
  english: [
    'I am so sorry Vexation, I actually love wasting 4 hours on Instagram Reels every night.',
    'Please roast me harder, I admit my clicking speed is slower than a dial-up modem.',
    'Forgive me genius app, I was wrong and my IQ clearly needs this punishment.',
    'I confess I set 8 morning alarms and still snooze all of them until noon.',
    'Honestly Vexation is smarter than me and I respect this moving red button.',
    'I solemnly swear I only clicked the trap buttons because my fingers slipped.',
    'You win Vexation, my screen time is 9 hours a day and I am proud of nothing.',
    'Please send more popups, I clearly enjoy losing arguments to HTML dialogs.',
  ],
  telugu: [
    'Sorry Vexation garu, nenu roju 100 Instagram Reels chusi time waste chestanu ani oppukuntunna.',
    'Nannu inka baaga roast cheyyandi, na clicking speed kante tortoise fast ga untundi.',
    'Sorry ra app, na thappu aipoindi — nenu official ga Reels addict ni.',
    'Monday nundi gym ki velthanu ani 2 years nundi abaddam cheptunna sorry!',
    'Na IQ kante ee button speed chala ekkuva undi, nenu surrender avtunna.',
    'Midnight 2 AM ki biryani tini malli diet reels save chestanu ani confess chestunna.',
    'Nenu trap buttons chaduvakunda click chesanu, inka konchem roast cheyyandi please.',
    'Friends group lo eppudu last lo hand ichedi nene ani oppukuntunna!',
  ],
  hindi: [
    'Maaf kar do Vexation ji, main sach mein roz 4 ghante Instagram Reels dekhta hoon.',
    'Meri galti hai boss, mera dimag aur clicking speed dono slow chal rahe hain.',
    'Sorry app, main haar maanta hoon — mujhe aur popups de do please.',
    'Main har raat 10 baje sone ka bol ke 3 AM tak memes dekhta hoon, maaf karo.',
    'Sach bolun toh meri IQ aur Wi-Fi speed dono is button se haar chuke hain.',
    'Maine Monday se gym jaane ka jhooth pichle 18 mahine se bola hai.',
    'Main bina padhe har fake popup pe click kar deta hoon, mujhe bachao!',
    'Mere doston ke 50 message unread hain par main yahan timepass kar raha hoon.',
  ],
};

export const PANIC_TEMPLATES_BANK: PanicTemplate[] = [
  // English (4)
  {
    language: 'english',
    headline: 'SYSTEM MELTDOWN IN PROGRESS',
    instruction: 'Tap the ONLY real defuse button before the siren nukes your Patience!',
    safeLabel: 'DEFUSE ALARM NOW',
    trapLabels: ['UNLOCK 50 REELS', 'SEND EMBARRASSING DM', 'SPAWN 4 POPUPS'],
  },
  {
    language: 'english',
    headline: 'IQ SELF-DESTRUCT SEQUENCE!',
    instruction: 'Click the real cancel button before your remaining IQ evaporates!',
    safeLabel: 'ABORT SELF-DESTRUCT',
    trapLabels: ['CONFIRM ZERO IQ', 'OPEN 10 POPUPS', 'INSTALL VIRUS (FUN)'],
  },
  {
    language: 'english',
    headline: 'SCREEN-TIME AUDIT EMERGENCY',
    instruction: 'Hide your Instagram Reels history from the system before the timer hits 0!',
    safeLabel: 'HIDE REELS HISTORY',
    trapLabels: ['SHARE TO GROUP CHAT', 'NOTIFY PARENTS', 'DOUBLE MY POPUPS'],
  },
  {
    language: 'english',
    headline: 'TURBO CHAOS WARNING!',
    instruction: 'Find the single honest safe switch among 3 sneaky traps!',
    safeLabel: 'STOP CHAOS ALARM',
    trapLabels: ['START NUCLEAR MODE', 'DELETE MY PATIENCE', 'CLAIM FAKE PRIZE'],
  },

  // Telugu (4)
  {
    language: 'telugu',
    headline: 'DANGER ALARM! BURRA VAADU!',
    instruction: 'Timer ayipoyelopu nijamaina DEFUSE button ni click cheyyi lekapothe +3 popups!',
    safeLabel: 'ALARM AAPEY (REAL)',
    trapLabels: ['INKA REELS CHUDU', 'FREE ROAST KONUKKO', 'CLOSE ALL (FAKE)'],
  },
  {
    language: 'telugu',
    headline: 'PHONE STORAGE FULL ALERT!',
    instruction: 'Timer mundu real SAVE button nokku lekapothe memes anni delete avtai!',
    safeLabel: 'SAVE MEMES NOW',
    trapLabels: ['FORMAT PHONE', 'SEND TO CRUSH', 'SPAWN EXTRA PAIN'],
  },
  {
    language: 'telugu',
    headline: 'IQ EMERGENCY CHECK!',
    instruction: 'Tondaraga real SAFE option select cheyyi — wrong button nokkithe double roast!',
    safeLabel: 'NENU SAFE BUTTON',
    trapLabels: ['NENU HOWLE BUTTON', 'INKA 5 POPUPS IVVU', 'TRAP LO PADU'],
  },
  {
    language: 'telugu',
    headline: 'MUMMY SCREEN-TIME CHECK!',
    instruction: '6 seconds lo Mee Reels watch-time hide cheyyi lekapothe scene sitara avtundi!',
    safeLabel: 'HIDE SCREEN TIME',
    trapLabels: ['SHOW ALL REELS', 'CALL MOM NOW', 'OPEN 3 POPUPS'],
  },

  // Hindi (4)
  {
    language: 'hindi',
    headline: 'EMERGENCY PANIC TEST!',
    instruction: 'Timer khatam hone se pehle asli DEFUSE button dabao warna seedha +3 popups!',
    safeLabel: 'ALARM BAND KARO',
    trapLabels: ['100 REELS CHALAO', 'FREE BEIZZATI LO', 'SKIP EVERYTHING (TRAP)'],
  },
  {
    language: 'hindi',
    headline: 'GHAR WALON KA CHHAPA ALERT!',
    instruction: 'Jaldi apna Instagram watch-time chhupao warna timer bajte hi sab expose hoga!',
    safeLabel: 'CHHUPAO JALDI (SAFE)',
    trapLabels: ['WHATSAPP STATUS DALO', 'SABKO BATAO', 'EXTRA POPUPS DO'],
  },
  {
    language: 'hindi',
    headline: 'PATIENCE METER KHATRE MEIN!',
    instruction: 'Sahi wala Bachao button dhoondho — baaki teen pure dhokha hain!',
    safeLabel: 'BACHAO MUJHE (ASLI)',
    trapLabels: ['AUR DARD DO', 'MAIN GADHA HOON', 'NAKLI CLOSE ALL'],
  },
  {
    language: 'hindi',
    headline: 'SYSTEM HANG HONEY WALA HAI!',
    instruction: '6 second ke andar asli Reset dabao warna chaos level double ho jayega!',
    safeLabel: 'SAFE RESET KARO',
    trapLabels: ['TURBO HANG KARO', 'NUCLEAR CHALAO', '3 POPUPS FREE LO'],
  },
];

export const MIRROR_GIRL_FLIRT_VARIANTS: MirrorLineTemplate[] = [
  { language: 'english', headline: "WAIT... IT'S YOU, {name_upper}!! ✨", subline: 'Look in the camera, {name} — genuinely one of the most beautiful, bright smiles in the universe!' },
  { language: 'english', headline: 'SUNSHINE SPOTTED: {name_upper}! 😊', subline: 'Verified 100%: {name} brings the most beautiful good vibes to the whole galaxy!' },
  { language: 'english', headline: 'MAIN CHARACTER CAM: {name_upper} ✨', subline: 'Spoiler alert {name}: the camera just confirmed you have the most beautiful smile around!' },
  { language: 'telugu', headline: 'CHUDU {name_upper}!! ✨', subline: 'Camera lo chudu {name} — ee universe lo ne most graceful & radiant smile neede! 😊' },
  { language: 'telugu', headline: 'SUPER STAR {name_upper}! 🌸', subline: 'Nijam cheppalante {name}, ee screen lo most cheerful and beautiful energy neede!' },
  { language: 'hindi', headline: 'DEKHO {name_upper}!! ✨', subline: 'Camera mein dekho {name} — poore universe ki sabse pyaari smile aur vibe tumhari hai! 😊' },
  { language: 'hindi', headline: 'SUNSHINE ALERT: {name_upper} 🌸', subline: 'Bilkul sach {name} ji — is poore universe mein sabse wholesome aur bright energy aapki hai!' },
];

export const MIRROR_BOY_VARIANTS: MirrorLineTemplate[] = [
  { language: 'english', headline: 'LOOK IN THE MIRROR, {name_upper}!! 😎', subline: "Bro {name}, you are looking like the most handsome legend in the universe right now! (Don't let it go to your head though.)" },
  { language: 'english', headline: 'HANDSOME ALERT: {name_upper}! 🔥', subline: 'Okay {name}, most handsome guy on camera today — now use 10% of that energy to click the red button!' },
  { language: 'telugu', headline: 'CHUDU BRO {name_upper}!! 😎', subline: 'Mirror lo chudu ra {name} — ee universe lo ne most handsome legend vi! (Kani IQ matram inka zero ne 😂)' },
  { language: 'telugu', headline: 'HERO ENTRY: {name_upper}!! 🔥', subline: 'Oye {name}, Tollywood hero level handsome look undi kani button click speed matram zero!' },
  { language: 'hindi', headline: 'DEKHO HERO {name_upper}!! 😎', subline: 'Bhai {name}, poore universe ke sabse handsome bande lag rahe ho! (Bas clicking speed thodi sudhaar lo 😂)' },
  { language: 'hindi', headline: 'BOLLYWOOD HERO: {name_upper}! 🔥', subline: 'Waah {name} bhai, ekdum sabse handsome lag rahe ho — ab zara red button bhi pakad lo!' },
];

export const TIMEPASS_GIRL_FLIRT_REVEALS: TimePassRevealTemplate[] = [
  { language: 'english', headline: 'Haha {name}! I was just doing time-pass, nothing actually happened 😂', message: 'Seriously {name}, you waited 15 full seconds staring at a blank loading screen?! Honestly impressive patience—have a wholesome smile break! 😊' },
  { language: 'english', headline: 'Surprise {name} — pure 15-second time-pass prank! ✨', message: 'Gold medal for patience goes to {name}! Nothing loaded, just wanted to give you a cute laugh break!' },
  { language: 'telugu', headline: 'Haha {name}! Oorike time-pass chesa, emi jaragaledu 😂', message: 'Seriously {name}, 15 seconds blank screen chustu wait chesava? Wait chestunte kooda super cute ga unnav 😊' },
  { language: 'telugu', headline: 'Time-pass alert {name}!! Emi load kaaledu 😄', message: '15 seconds cool ga wait chesav {name} — nee patience super wholesome ga undi, keep smiling! ✨' },
  { language: 'hindi', headline: 'Haha {name}! Bas time-pass kar raha tha, kuch nahi hua 😂', message: 'Seriously {name}, 15 second tak blank screen dekh rahi thi?! Itne patience ke saath smile bhi pyaari lagti hai 😊' },
  { language: 'hindi', headline: 'Dhappa {name} ji! Full time-pass loading prank tha ✨', message: '15 second itne pyaar se wait kiya aapne {name} — chalo ab ek cute smile ke saath wapas game mein!' },
];

export const TIMEPASS_ROAST_REVEALS: TimePassRevealTemplate[] = [
  { language: 'english', headline: 'Haha {name}! I was just doing time-pass, nothing actually happened 😂', message: 'Gotcha {name}! You really stared at a blank loading timer for 15 seconds thinking something good was coming? Back to time-pass chaos!' },
  { language: 'english', headline: 'Pranked {name}! 15 seconds of pure time-pass achieved 😂', message: 'Zero downloads, zero prizes, {name} — we literally just wasted 15 seconds of your precious Reels scrolling time!' },
  { language: 'telugu', headline: 'Haha {name}! Oorike time-pass chesa, emi ledu ikkada 😂', message: 'Dengay howle ga {name}! 15 seconds blank screen chusthu kurchunnava? Konchem burra vaadu — velli Instagram Reels aapey!' },
  { language: 'telugu', headline: 'Bisket ayyav {name}!! Full time-pass prank idi 😂', message: '15 seconds lo em prize vastundi anukunnav ra {name} babu? Velli moving buttons catch cheyyi!' },
  { language: 'hindi', headline: 'Haha {name}! Bas time-pass kar raha tha, kuch nahi hua 😂', message: 'Chal nikal saale {name}! 15 second tak blank screen taad raha tha gadhe?! Ab wapas ja ke popups jhel!' },
  { language: 'hindi', headline: 'Ban gaya ullu {name}!! 15 second ka free time-pass tha 😂', message: 'Kya laga tha {name} bhai, free iPhone niklega? Aankh khol aur wapas popups pe lag ja!' },
];
