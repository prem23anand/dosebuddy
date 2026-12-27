import { BASE, LANGS, SAMPLE_TEXT, SAMPLE_PARSED } from './i18n.js';
import { icon, logo } from './icons.js';

/* ---------- extra strings (English, Tamil, Hindi) ---------- */
const EXTRA = {
  en: {
    sentence: '{verb} {qty}', spoons: '{n} spoons', u_tablet: 'tablet', u_tablets: 'tablets', u_half: 'half a tablet', u_capsule: 'capsule', u_capsules: 'capsules',
    u_ml: 'ml', u_sachet: 'sachet', u_drop: 'drop', u_drops: 'drops', u_puff: 'puff', u_puffs: 'puffs', u_unit: 'unit', u_units: 'units', u_patch: 'patch', u_layer: 'thin layer',
    modeLabel: 'Who gives the medicine', parentName: 'Parent’s name', addContact: '+ Add a contact', sampleNum: 'Sample — add a real number', noMeds: 'No medicines yet.',
    saved: 'Saved', checkFirst: 'Please check the cards marked “Please check” before saving.', aiOffline: 'AI is not reachable right now, so the ready-made sample is shown.',
    samplePhoto: 'Try the sample prescription', readingWait: 'This takes about 10 seconds.',
    home: 'Home', goodMorning: 'Good morning', goodAfternoon: 'Good afternoon', goodEvening: 'Good evening',
    continueMeds: '{name}’s medicines', continueSub: 'Next: {time} · {med}', allDoneShort: 'All done for today', progressDone: '{done} of {total} done today',
    tileAdd: 'Add medicines', tileAddSub: 'Photo, typing or by hand', tileSetup: 'Set up for my parent', tileSetupSub: 'Name, language and who gives the medicine',
    tileNew: 'Set up a new parent', tileSample: 'Try a sample', tileSampleSub: 'See it work with a made-up prescription', tileHow: 'How it works', tileHowSub: 'Three simple steps',
    intro1T: 'Add the prescription', intro1: 'Take a photo or type it. AI turns it into a simple daily plan.',
    intro2T: 'Check it', intro2: 'You check every medicine before it is saved.',
    intro3T: 'Tap when it’s taken', intro3: 'One big button for each dose. The family sees what was taken or missed.',
    getStarted: 'Get started', skipIntro: 'Skip',
    stepAdd: 'Add', stepCheck: 'Check', stepDone: 'Done',
    samplePreviewT: 'Sample prescription', samplePreview: 'A made-up prescription for a 72-year-old patient. Tap “Read with AI” to watch DoseBuddy turn it into a daily plan.',
    readTyped: 'Or read the typed version', orChoose: 'Or choose another way',
    doneTitle: 'All set!', doneLead: '{name}’s medicine plan is ready.', doneToday: 'Go to Today', doneTodaySub: 'See the next dose',
    doneCare: 'Add doctor and emergency contacts', doneCareSub: 'So the Help button can call family', doneCalSub: 'The phone’s own alarm rings, even when DoseBuddy is closed',
    nextIn: 'Next dose in {t}', minutes: '{n} min', hoursMin: '{h} h {m} min', wellDone: 'Well done!', recorded: 'Saved for the family',
    tomorrowFirst: 'Tomorrow’s first dose: {time} · {med}', careNudge: 'Add a family phone number so the Help button can call them.', addNow: 'Add now',
    advanced: 'Advanced', typeDelete: 'To delete everything, type DELETE in capital letters.', deleteBtn: 'Delete everything', medsN: '{n} medicines',
    replaceSample: 'This will replace the medicines saved on this phone with a sample. Continue?', replaceSetup: 'Setting up a new parent replaces the medicines saved on this phone. Continue?', yes: 'Yes, continue', parentLabel: 'Parent',
    whoCaring: 'Who are you caring for?', addPerson: 'Add another person', addPersonSub: 'Mother, father or anyone you care for', switchPerson: 'Switch person',
    addFor: 'Add medicines for {name}', tileDemo: 'See a demo', tileDemoSub: 'Watch AI read a made-up prescription', tileSettings: 'Settings', tileSettingsSub: 'Name, language, who gives it',
    readSample: 'Read this sample with AI', useOwn: 'Use my own prescription instead', addOwn: 'Now add your own parent', addOwnSub: 'Take a photo of their prescription',
    removePerson: 'Remove {name} from this phone', removeConfirm: 'Remove {name} and all their medicines from this phone? This cannot be undone.',
    calTitle: 'Add reminders to your calendar', calLead: 'Tap each button, then tap Save in Google Calendar. The reminder repeats every day.', calBtn: 'Add to Google Calendar', calOther: 'Other calendar apps (download file)', calDone: 'Added',
    reportTitle: 'Doctor visit summary', reportSub: 'AI writes a short summary to show the doctor', lastN: 'Last {n} days', writeAI: 'Write summary with AI', writing: 'AI is writing the summary…',
    mention: 'To mention to the doctor', share: 'Share', print: 'Print', copied: 'Copied', reportNote: 'Written by AI from the doses recorded in DoseBuddy. It is not medical advice.', doseRecord: 'Dose record', noRecords: 'No doses recorded in this period yet.',
    stockQ: 'How many are left now? (optional, for refill reminders)', stockLeft: '{n} left · about {d} days', refillSoon: 'Refill soon: {med} — about {d} days left', remindAgain: 'Reminder: {med} at {time} is not marked yet',
    pageOf: '{name}’s page', doneBtn: 'Done', skipNow: 'Skip for now',
    tileProfile: 'Add patient profile', tileProfileSub: 'Start here: name, photo, who gives the medicine', addPatient: 'Add another patient', addPatientSub: 'Mother, father or anyone you care for', noPatients: 'No patients yet. Add your first patient profile to begin.', demoHead: 'Demo', demoBadge: 'Made-up patient', removeDemo: 'Remove demo', whoFor: 'Who are these medicines for?', addMedsFor: 'Add medicines for {name}', editProfile: 'Edit profile', patientsHead: 'Your patients',
    medPhoto: 'Photo of the tablet or strip (optional)', addPhoto: 'Add photo', changePhoto: 'Change photo', removePhoto: 'Remove photo', personPhoto: 'Photo of {name} (optional)', photoHelp: 'Helps everyone pick the right medicine.', photoFull: 'This phone is out of space for more photos.', savedOnPhone: 'Saved only on this phone. Nobody else can see it.'
  },
  ta: {
    sentence: '{qty} {verb}', spoons: '{n} ஸ்பூன்', u_tablet: 'மாத்திரை', u_tablets: 'மாத்திரைகள்', u_half: 'அரை மாத்திரை', u_capsule: 'கேப்ஸ்யூல்', u_capsules: 'கேப்ஸ்யூல்கள்', u_sachet: 'சாஷே', u_drop: 'சொட்டு', u_drops: 'சொட்டுகள்', u_puff: 'முறை', u_puffs: 'முறை', u_unit: 'யூனிட்', u_units: 'யூனிட்கள்', u_patch: 'பேட்ச்', u_layer: 'மெல்லிய அடுக்கு',
    modeLabel: 'மருந்தை யார் கொடுப்பார்', parentName: 'பெற்றோரின் பெயர்', addContact: '+ தொடர்பைச் சேர்', sampleNum: 'மாதிரி — உண்மையான எண்ணைச் சேர்க்கவும்', noMeds: 'இன்னும் மருந்துகள் இல்லை.', saved: 'சேமிக்கப்பட்டது', checkFirst: '“சரிபார்க்கவும்” என்று குறிக்கப்பட்டவற்றைச் சரிபார்க்கவும்.', aiOffline: 'AI இப்போது கிடைக்கவில்லை, எனவே தயாரான மாதிரி காட்டப்படுகிறது.',
    samplePhoto: 'மாதிரி மருந்துச்சீட்டை முயற்சிக்கவும்', readingWait: 'இதற்கு சுமார் 10 விநாடிகள் ஆகும்.',
    home: 'முகப்பு', goodMorning: 'காலை வணக்கம்', goodAfternoon: 'மதிய வணக்கம்', goodEvening: 'மாலை வணக்கம்',
    continueMeds: '{name} அவர்களின் மருந்துகள்', continueSub: 'அடுத்து: {time} · {med}', allDoneShort: 'இன்று எல்லாம் முடிந்தது', progressDone: 'இன்று {total}-இல் {done} முடிந்தது',
    tileAdd: 'மருந்துகளைச் சேர்க்கவும்', tileAddSub: 'படம், எழுத்து அல்லது கையால்', tileSetup: 'என் பெற்றோருக்கு அமைக்கவும்', tileSetupSub: 'பெயர், மொழி, யார் கொடுப்பார்', tileNew: 'புதிய பெற்றோரை அமைக்கவும்', tileSample: 'மாதிரியை முயற்சிக்கவும்', tileSampleSub: 'கற்பனை மருந்துச்சீட்டுடன் பாருங்கள்', tileHow: 'எப்படி வேலை செய்கிறது', tileHowSub: 'மூன்று எளிய படிகள்',
    intro1T: 'மருந்துச்சீட்டைச் சேர்க்கவும்', intro1: 'படம் எடுக்கவும் அல்லது எழுதவும். AI அதை எளிய தினசரி திட்டமாக மாற்றும்.', intro2T: 'சரிபார்க்கவும்', intro2: 'சேமிக்கும் முன் ஒவ்வொரு மருந்தையும் நீங்கள் சரிபார்க்கலாம்.', intro3T: 'எடுத்ததும் தட்டவும்', intro3: 'ஒவ்வொரு மருந்துக்கும் ஒரு பெரிய பொத்தான். குடும்பத்தினர் எடுத்ததையும் தவறியதையும் பார்க்கலாம்.',
    getStarted: 'தொடங்கவும்', skipIntro: 'தவிர்', stepAdd: 'சேர்', stepCheck: 'சரிபார்', stepDone: 'முடிந்தது',
    samplePreviewT: 'மாதிரி மருந்துச்சீட்டு', samplePreview: '72 வயது நோயாளிக்கான கற்பனை மருந்துச்சீட்டு. “AI மூலம் படிக்கவும்” என்பதைத் தட்டிப் பாருங்கள்.', readTyped: 'அல்லது எழுத்து வடிவத்தைப் படிக்கவும்', orChoose: 'அல்லது வேறு வழியைத் தேர்ந்தெடுக்கவும்',
    doneTitle: 'எல்லாம் தயார்!', doneLead: '{name} அவர்களின் மருந்துத் திட்டம் தயார்.', doneToday: 'இன்றைய பக்கத்திற்குச் செல்லவும்', doneTodaySub: 'அடுத்த மருந்தைப் பாருங்கள்', doneCare: 'மருத்துவர் மற்றும் அவசரத் தொடர்புகளைச் சேர்க்கவும்', doneCareSub: 'உதவி பொத்தான் குடும்பத்தை அழைக்க', doneCalSub: 'DoseBuddy மூடியிருந்தாலும் போனின் அலாரம் ஒலிக்கும்',
    nextIn: 'அடுத்த மருந்து {t}-இல்', minutes: '{n} நிமிடம்', hoursMin: '{h} மணி {m} நிமிடம்', wellDone: 'நன்று!', recorded: 'குடும்பத்திற்காகச் சேமிக்கப்பட்டது', tomorrowFirst: 'நாளை முதல் மருந்து: {time} · {med}', careNudge: 'உதவி பொத்தான் அழைக்க, குடும்பத் தொலைபேசி எண்ணைச் சேர்க்கவும்.', addNow: 'இப்போது சேர்',
    advanced: 'மேம்பட்டவை', typeDelete: 'எல்லாவற்றையும் அழிக்க, DELETE என்று ஆங்கிலப் பெரிய எழுத்துகளில் எழுதவும்.', deleteBtn: 'எல்லாவற்றையும் அழி', medsN: '{n} மருந்துகள்', replaceSample: 'இந்த போனில் உள்ள மருந்துகள் மாதிரியால் மாற்றப்படும். தொடரவா?', replaceSetup: 'புதிய பெற்றோரை அமைத்தால், இந்த போனில் உள்ள மருந்துகள் மாற்றப்படும். தொடரவா?', yes: 'ஆம், தொடர்', parentLabel: 'பெற்றோர்',
    whoCaring: 'யாரைக் கவனித்துக்கொள்கிறீர்கள்?', addPerson: 'இன்னொருவரைச் சேர்க்கவும்', addPersonSub: 'அம்மா, அப்பா அல்லது நீங்கள் கவனிக்கும் எவரும்', switchPerson: 'நபரை மாற்று',
    addFor: '{name} அவர்களுக்கு மருந்துகளைச் சேர்க்கவும்', tileDemo: 'டெமோவைப் பாருங்கள்', tileDemoSub: 'AI கற்பனை மருந்துச்சீட்டைப் படிப்பதைப் பாருங்கள்', tileSettings: 'அமைப்புகள்', tileSettingsSub: 'பெயர், மொழி, யார் கொடுப்பார்',
    readSample: 'இந்த மாதிரியை AI மூலம் படிக்கவும்', useOwn: 'என் சொந்த மருந்துச்சீட்டைப் பயன்படுத்து', addOwn: 'இப்போது உங்கள் பெற்றோரைச் சேர்க்கவும்', addOwnSub: 'அவர்களின் மருந்துச்சீட்டைப் படம் எடுக்கவும்',
    removePerson: '{name} அவர்களை இந்த போனிலிருந்து நீக்கு', removeConfirm: '{name} அவர்களையும் அவர்களின் மருந்துகளையும் நீக்கவா? திரும்பப் பெற முடியாது.',
    calTitle: 'நினைவூட்டல்களை காலெண்டரில் சேர்க்கவும்', calLead: 'ஒவ்வொரு பொத்தானையும் தட்டி, Google Calendar-இல் Save தட்டவும். தினமும் நினைவூட்டும்.', calBtn: 'Google Calendar-இல் சேர்', calOther: 'மற்ற காலெண்டர் செயலிகள் (கோப்பைப் பதிவிறக்கு)', calDone: 'சேர்க்கப்பட்டது',
    reportTitle: 'மருத்துவர் சந்திப்புச் சுருக்கம்', reportSub: 'மருத்துவரிடம் காட்ட AI சிறு சுருக்கம் எழுதும்', lastN: 'கடந்த {n} நாட்கள்', writeAI: 'AI மூலம் சுருக்கம் எழுது', writing: 'AI சுருக்கம் எழுதுகிறது…',
    mention: 'மருத்துவரிடம் சொல்ல வேண்டியவை', share: 'பகிர்', print: 'அச்சிடு', copied: 'நகலெடுக்கப்பட்டது', reportNote: 'DoseBuddy-இல் பதிவான மருந்துகளிலிருந்து AI எழுதியது. இது மருத்துவ ஆலோசனை அல்ல.', doseRecord: 'மருந்துப் பதிவு', noRecords: 'இந்தக் காலத்தில் இன்னும் பதிவுகள் இல்லை.',
    stockQ: 'இப்போது எத்தனை மீதம் உள்ளன? (விருப்பம், மீண்டும் வாங்க நினைவூட்ட)', stockLeft: '{n} மீதம் · சுமார் {d} நாட்கள்', refillSoon: 'விரைவில் வாங்கவும்: {med} — சுமார் {d} நாட்கள் மட்டுமே', remindAgain: 'நினைவூட்டல்: {time} {med} இன்னும் குறிக்கப்படவில்லை',
    pageOf: '{name} பக்கம்', doneBtn: 'முடிந்தது', skipNow: 'இப்போது வேண்டாம்',
    tileProfile: 'நோயாளி சுயவிவரம் சேர்க்கவும்', tileProfileSub: 'இங்கே தொடங்குங்கள்: பெயர், படம், மருந்து கொடுப்பவர்', addPatient: 'இன்னொரு நோயாளியைச் சேர்க்கவும்', addPatientSub: 'அம்மா, அப்பா அல்லது நீங்கள் கவனிக்கும் எவரும்', noPatients: 'இன்னும் நோயாளிகள் இல்லை. தொடங்க முதல் நோயாளி சுயவிவரத்தைச் சேர்க்கவும்.', demoHead: 'டெமோ', demoBadge: 'கற்பனை நோயாளி', removeDemo: 'டெமோவை நீக்கு', whoFor: 'இந்த மருந்துகள் யாருக்கு?', addMedsFor: '{name} அவர்களுக்கு மருந்துகளைச் சேர்க்கவும்', editProfile: 'சுயவிவரத்தைத் திருத்து', patientsHead: 'உங்கள் நோயாளிகள்',
    medPhoto: 'மாத்திரை அல்லது அட்டையின் படம் (விருப்பம்)', addPhoto: 'படம் சேர்', changePhoto: 'படத்தை மாற்று', removePhoto: 'படத்தை நீக்கு', personPhoto: '{name} அவர்களின் படம் (விருப்பம்)', photoHelp: 'சரியான மருந்தை எடுக்க அனைவருக்கும் உதவும்.', photoFull: 'இந்த போனில் மேலும் படங்களுக்கு இடம் இல்லை.', savedOnPhone: 'இந்த போனில் மட்டுமே சேமிக்கப்படும். வேறு யாரும் பார்க்க முடியாது.'
  },
  hi: {
    sentence: '{qty} {verb}', spoons: '{n} चम्मच', u_tablet: 'गोली', u_tablets: 'गोलियाँ', u_half: 'आधी गोली', u_capsule: 'कैप्सूल', u_capsules: 'कैप्सूल', u_sachet: 'सैशे', u_drop: 'बूँद', u_drops: 'बूँदें', u_puff: 'पफ़', u_puffs: 'पफ़', u_unit: 'यूनिट', u_units: 'यूनिट', u_patch: 'पैच', u_layer: 'पतली परत',
    modeLabel: 'दवा कौन देगा', parentName: 'माता/पिता का नाम', addContact: '+ संपर्क जोड़ें', sampleNum: 'नमूना — असली नंबर जोड़ें', noMeds: 'अभी कोई दवा नहीं।', saved: 'सेव हो गया', checkFirst: '“जाँच करें” वाले कार्ड पहले जाँच लें।', aiOffline: 'AI अभी उपलब्ध नहीं, इसलिए तैयार नमूना दिखाया गया है।',
    samplePhoto: 'नमूना पर्चा आज़माएँ', readingWait: 'इसमें लगभग 10 सेकंड लगते हैं।',
    home: 'होम', goodMorning: 'सुप्रभात', goodAfternoon: 'नमस्ते', goodEvening: 'शुभ संध्या',
    continueMeds: '{name} की दवाएँ', continueSub: 'अगली: {time} · {med}', allDoneShort: 'आज का सब हो गया', progressDone: 'आज {total} में से {done} हो गईं',
    tileAdd: 'दवाएँ जोड़ें', tileAddSub: 'फ़ोटो, टाइप या हाथ से', tileSetup: 'अपने माता-पिता के लिए सेट करें', tileSetupSub: 'नाम, भाषा और दवा कौन देगा', tileNew: 'नए माता/पिता सेट करें', tileSample: 'नमूना आज़माएँ', tileSampleSub: 'काल्पनिक पर्चे से देखें', tileHow: 'यह कैसे काम करता है', tileHowSub: 'तीन आसान चरण',
    intro1T: 'पर्चा जोड़ें', intro1: 'फ़ोटो लें या लिखें। AI इसे आसान रोज़ाना योजना बना देता है।', intro2T: 'जाँच लें', intro2: 'सेव करने से पहले आप हर दवा जाँच लेते हैं।', intro3T: 'लेने पर टैप करें', intro3: 'हर खुराक के लिए एक बड़ा बटन। परिवार देख सकता है क्या लिया या छूटा।',
    getStarted: 'शुरू करें', skipIntro: 'छोड़ें', stepAdd: 'जोड़ें', stepCheck: 'जाँचें', stepDone: 'हो गया',
    samplePreviewT: 'नमूना पर्चा', samplePreview: '72 साल के मरीज़ का काल्पनिक पर्चा। “AI से पढ़ें” दबाकर देखें।', readTyped: 'या टाइप किया हुआ पढ़ें', orChoose: 'या कोई और तरीका चुनें',
    doneTitle: 'सब तैयार!', doneLead: '{name} की दवा योजना तैयार है।', doneToday: 'आज पर जाएँ', doneTodaySub: 'अगली खुराक देखें', doneCare: 'डॉक्टर और आपातकालीन संपर्क जोड़ें', doneCareSub: 'ताकि मदद बटन परिवार को कॉल कर सके', doneCalSub: 'DoseBuddy बंद होने पर भी फ़ोन का अलार्म बजेगा',
    nextIn: 'अगली खुराक {t} में', minutes: '{n} मिनट', hoursMin: '{h} घंटे {m} मिनट', wellDone: 'बहुत बढ़िया!', recorded: 'परिवार के लिए सेव हो गया', tomorrowFirst: 'कल की पहली खुराक: {time} · {med}', careNudge: 'परिवार का फ़ोन नंबर जोड़ें ताकि मदद बटन उन्हें कॉल कर सके।', addNow: 'अभी जोड़ें',
    advanced: 'उन्नत', typeDelete: 'सब मिटाने के लिए अंग्रेज़ी बड़े अक्षरों में DELETE लिखें।', deleteBtn: 'सब मिटाएँ', medsN: '{n} दवाएँ', replaceSample: 'इस फ़ोन पर सेव दवाओं की जगह नमूना आ जाएगा। जारी रखें?', replaceSetup: 'नए माता/पिता सेट करने पर इस फ़ोन की दवाएँ बदल जाएँगी। जारी रखें?', yes: 'हाँ, जारी रखें', parentLabel: 'माता/पिता',
    whoCaring: 'आप किसकी देखभाल कर रहे हैं?', addPerson: 'एक और व्यक्ति जोड़ें', addPersonSub: 'माँ, पिता या जिनकी भी आप देखभाल करते हैं', switchPerson: 'व्यक्ति बदलें',
    addFor: '{name} के लिए दवाएँ जोड़ें', tileDemo: 'डेमो देखें', tileDemoSub: 'AI को काल्पनिक पर्चा पढ़ते देखें', tileSettings: 'सेटिंग्स', tileSettingsSub: 'नाम, भाषा, दवा कौन देगा',
    readSample: 'यह नमूना AI से पढ़ें', useOwn: 'इसके बजाय अपना पर्चा इस्तेमाल करें', addOwn: 'अब अपने माता-पिता जोड़ें', addOwnSub: 'उनके पर्चे की फ़ोटो लें',
    removePerson: '{name} को इस फ़ोन से हटाएँ', removeConfirm: '{name} और उनकी सारी दवाएँ हटाएँ? यह वापस नहीं होगा।',
    calTitle: 'रिमाइंडर कैलेंडर में जोड़ें', calLead: 'हर बटन दबाएँ, फिर Google Calendar में Save दबाएँ। रिमाइंडर रोज़ दोहराएगा।', calBtn: 'Google Calendar में जोड़ें', calOther: 'अन्य कैलेंडर ऐप (फ़ाइल डाउनलोड करें)', calDone: 'जुड़ गया',
    reportTitle: 'डॉक्टर विज़िट सारांश', reportSub: 'डॉक्टर को दिखाने के लिए AI छोटा सारांश लिखता है', lastN: 'पिछले {n} दिन', writeAI: 'AI से सारांश लिखें', writing: 'AI सारांश लिख रहा है…',
    mention: 'डॉक्टर को बताने लायक बातें', share: 'शेयर करें', print: 'प्रिंट करें', copied: 'कॉपी हो गया', reportNote: 'DoseBuddy में दर्ज खुराकों से AI ने लिखा। यह चिकित्सा सलाह नहीं है।', doseRecord: 'खुराक रिकॉर्ड', noRecords: 'इस अवधि में अभी कोई रिकॉर्ड नहीं।',
    stockQ: 'अभी कितनी बची हैं? (वैकल्पिक, दोबारा खरीदने की याद के लिए)', stockLeft: '{n} बची · लगभग {d} दिन', refillSoon: 'जल्द खरीदें: {med} — लगभग {d} दिन बचे', remindAgain: 'याद दिलाना: {time} की {med} अभी दर्ज नहीं हुई',
    pageOf: '{name} का पेज', doneBtn: 'हो गया', skipNow: 'अभी नहीं',
    tileProfile: 'मरीज़ की प्रोफ़ाइल जोड़ें', tileProfileSub: 'यहाँ से शुरू करें: नाम, फ़ोटो, दवा कौन देगा', addPatient: 'एक और मरीज़ जोड़ें', addPatientSub: 'माँ, पिता या जिनकी आप देखभाल करते हैं', noPatients: 'अभी कोई मरीज़ नहीं। शुरू करने के लिए पहली प्रोफ़ाइल जोड़ें।', demoHead: 'डेमो', demoBadge: 'काल्पनिक मरीज़', removeDemo: 'डेमो हटाएँ', whoFor: 'ये दवाएँ किसके लिए हैं?', addMedsFor: '{name} के लिए दवाएँ जोड़ें', editProfile: 'प्रोफ़ाइल बदलें', patientsHead: 'आपके मरीज़',
    medPhoto: 'गोली या पत्ते की फ़ोटो (वैकल्पिक)', addPhoto: 'फ़ोटो जोड़ें', changePhoto: 'फ़ोटो बदलें', removePhoto: 'फ़ोटो हटाएँ', personPhoto: '{name} की फ़ोटो (वैकल्पिक)', photoHelp: 'सही दवा पहचानने में सबकी मदद करती है।', photoFull: 'इस फ़ोन में और फ़ोटो के लिए जगह नहीं है।', savedOnPhone: 'सिर्फ़ इसी फ़ोन पर सेव है। कोई और नहीं देख सकता।'
  }
};
Object.assign(BASE, EXTRA.en); Object.assign(LANGS.ta.strings, EXTRA.ta); Object.assign(LANGS.hi.strings, EXTRA.hi);

/* ---------- state ---------- */
const KEY = 'dosebuddy.v1';
const PKEYS = ['profile', 'sample', 'meds', 'log', 'prn', 'care'];
const blankCare = () => ({ doctor: '', hospital: '', phone: '', lastVisit: '', nextVisit: '', contacts: [], allergies: '', conditions: '', blood: '' });
const blankPerson = () => ({ profile: null, sample: false, meds: [], log: {}, prn: {}, care: blankCare() });
const blank = () => ({ v: 2, lang: 'en', seenIntro: false, people: {}, active: null, langs: {}, tr: {}, ...blankPerson() });
let S = load();
function load() {
  let s; try { s = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch { s = blank(); }
  if (!s.people || typeof s.people !== 'object') s.people = {};
  if (s.profile && !s.active) { s.active = 'p' + Math.random().toString(36).slice(2, 8); }
  if (s.active && s.profile) s.people[s.active] = Object.fromEntries(PKEYS.map(k => [k, s[k]]));
  return s;
}
function sync() { if (S.active && S.profile) S.people[S.active] = Object.fromEntries(PKEYS.map(k => [k, S[k]])); }
function save() { sync(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast(t ? t('photoFull') : 'Could not save on this phone.'); } }
function switchTo(id) { sync(); const p = S.people[id]; if (!p) return; Object.assign(S, blankPerson(), JSON.parse(JSON.stringify(p))); S.active = id; save(); }
function newPerson(profile, sample) { sync(); Object.assign(S, blankPerson()); S.active = 'p' + Math.random().toString(36).slice(2, 8); S.profile = profile; S.sample = !!sample; save(); }
function removeActive() { const id = S.active; delete S.people[id]; const next = Object.keys(S.people)[0]; Object.assign(S, blankPerson()); S.active = null; if (next) switchTo(next); else save(); }
const peopleList = () => { sync(); return Object.entries(S.people).filter(([, p]) => p.profile); };
let draft = null, ui = {};

/* ---------- i18n ---------- */
const lang = () => LANGS[S.lang] || S.langs[S.lang] || LANGS.en;
const t = (k, vars) => { let s = lang().strings[k] ?? BASE[k] ?? k; if (vars) for (const [a, b] of Object.entries(vars)) s = s.replaceAll('{' + a + '}', b); return s; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const tx = s => { if (!s) return ''; if (S.lang === 'en') return s; return S.tr[S.lang]?.[s] || s; };
const loc = () => lang().speech || 'en-IN';

/* ---------- dates ---------- */
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => ymd(new Date());
const addDays = (s, n) => { const d = new Date(s + 'T00:00'); d.setDate(d.getDate() + n); return ymd(d); };
const daysBetween = (a, b) => Math.round((new Date(b + 'T00:00') - new Date(a + 'T00:00')) / 864e5);
const SLOT_TIME = { morning: '08:00', afternoon: '13:30', evening: '18:00', night: '21:00' };
const SLOTS = ['morning', 'afternoon', 'evening', 'night'];
const slotOf = hm => { const h = +hm.split(':')[0]; return h < 12 ? 'morning' : h < 16 ? 'afternoon' : h < 20 ? 'evening' : 'night'; };
const fmtTime = hm => { let [h, m] = hm.split(':').map(Number); const ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12; return `${h}:${pad(m)} ${ap}`; };
const fmtDate = s => s ? new Date(s + 'T00:00').toLocaleDateString(loc(), { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const greeting = () => { const h = new Date().getHours(); return t(h < 12 ? 'goodMorning' : h < 17 ? 'goodAfternoon' : 'goodEvening'); };
const tod = (slot, withLabel = true) => `<span class="tod tod-${slot}">${icon(slot, 22)}${withLabel ? esc(t(slot)) : ''}</span>`;

/* ---------- medicine helpers ---------- */
const TYPES = ['tablet', 'capsule', 'syrup', 'powder', 'cream', 'drops', 'inhaler', 'injection', 'patch', 'other'];
const miBox = (type, photo) => photo ? `<span class="mi ph"><img src="${photo}" alt=""></span>` : `<span class="mi">${icon(TYPES.includes(type) ? type : 'other', 30)}</span>`;
const avatar = (p, size = 56) => p?.photo ? `<span class="avatar" style="width:${size}px;height:${size}px"><img src="${p.photo}" alt=""></span>` : `<span class="avatar" style="width:${size}px;height:${size}px">${esc((p?.name || '?').trim().charAt(0).toUpperCase())}</span>`;
function unitWord(m) {
  const u = (m.unit || '').toLowerCase(), n = Number(m.amount) || 1;
  if (m.type === 'cream' || /layer/.test(u)) return { qty: t('u_layer') };
  if ((m.type === 'tablet' || /tab/.test(u)) && n === 0.5) return { qty: t('u_half') };
  const map = [[/tab/, 'u_tablet', 'u_tablets'], [/cap/, 'u_capsule', 'u_capsules'], [/ml/, 'u_ml', 'u_ml'], [/sachet|packet/, 'u_sachet', 'u_sachet'], [/drop/, 'u_drop', 'u_drops'], [/puff/, 'u_puff', 'u_puffs'], [/unit|iu/, 'u_unit', 'u_units'], [/patch/, 'u_patch', 'u_patch']];
  for (const [re, one, many] of map) if (re.test(u)) return { qty: `${n} ${t(n === 1 ? one : many)}` };
  const fall = { tablet: ['u_tablet', 'u_tablets'], capsule: ['u_capsule', 'u_capsules'], syrup: ['u_ml', 'u_ml'], powder: ['u_sachet', 'u_sachet'], drops: ['u_drop', 'u_drops'], inhaler: ['u_puff', 'u_puffs'], injection: ['u_unit', 'u_units'], patch: ['u_patch', 'u_patch'] }[m.type];
  return { qty: fall ? `${n} ${t(n === 1 ? fall[0] : fall[1])}` : `${n} ${m.unit || ''}` };
}
function doseSentence(m) {
  let { qty } = unitWord(m);
  if ((m.type === 'syrup' || /ml/i.test(m.unit || '')) && Number(m.amount) % 5 === 0 && Number(m.amount) > 0) qty += ` (${t('spoons', { n: Number(m.amount) / 5 })})`;
  let s = t('sentence', { verb: t('v_' + (TYPES.includes(m.type) ? m.type : 'other')), qty });
  s = s.charAt(0).toUpperCase() + s.slice(1);
  if (m.area) s += S.lang === 'en' ? ` ${m.type === 'drops' || m.type === 'patch' ? 'in' : 'on'} ${tx(m.area)}` : ` — ${tx(m.area)}`;
  return s;
}
const foodLabel = f => f && f !== 'any' ? t(f) : '';
const foodChip = f => foodLabel(f) ? `<span class="food">${icon('plate', 24)}${esc(foodLabel(f))}</span>` : '';
const cleanName = m => (m.strength && m.name && m.name.toLowerCase().includes(String(m.strength).toLowerCase())) ? m.name.replace(new RegExp('\\s*' + String(m.strength).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*', 'i'), ' ').trim() : m.name;

/* ---------- refill (stock) ---------- */
function perDay(m) { const n = (m.times?.length || (m.slots || []).length) || 0; return m.asNeeded ? 0 : n * (Number(m.amount) || 1); }
function daysLeft(m) { if (m.stock == null || m.stock === '' || isNaN(m.stock)) return null; const pd = perDay(m); return pd ? Math.floor(Number(m.stock) / pd) : null; }
function useStock(medId) { const m = S.meds.find(x => x.id === medId); if (m && m.stock != null && m.stock !== '' && !isNaN(m.stock)) m.stock = Math.max(0, Number(m.stock) - (Number(m.amount) || 1)); }
const refillList = () => S.meds.map(m => [m, daysLeft(m)]).filter(([, d]) => d != null && d <= 5);
/* ---------- schedule ---------- */
function active(m, day) { if (!m.start) return true; if (day < m.start) return false; if (!m.days) return true; return daysBetween(m.start, day) < m.days; }
function dosesFor(day, meds = S.meds) {
  const out = [];
  for (const m of meds) {
    if (m.asNeeded || !active(m, day)) continue;
    const times = (m.times && m.times.length) ? m.times : (m.slots || []).map(s => SLOT_TIME[s]);
    for (const tm of [...new Set(times)]) out.push({ key: `${m.id}@${tm}`, time: tm, med: m });
  }
  return out.sort((a, b) => a.time.localeCompare(b.time));
}
function statusOf(d, day = today(), log = S.log) {
  const e = log[day]?.[d.key];
  if (e) return e.s;
  if (day < today()) return 'missed';
  const now = new Date(), [h, mi] = d.time.split(':').map(Number), due = new Date(); due.setHours(h, mi, 0, 0);
  const diff = (now - due) / 6e4;
  return diff < -15 ? 'later' : diff <= 30 ? 'dueNow' : 'missed';
}
const isDone = s => s === 'taken' || s === 'given' || s === 'skipped';
function statusChip(d, day) {
  const s = statusOf(d, day), e = S.log[day || today()]?.[d.key];
  const label = s === 'given' ? t('givenBy', { who: tx(e?.by || '') }) : t(s);
  return `<span class="status st-${s}">${s === 'taken' || s === 'given' ? icon('check', 18) : ''}${esc(label)}</span>`;
}
function nextDose(list, log = S.log) { const st = d => statusOf(d, today(), log); return list.find(d => st(d) === 'dueNow') || list.find(d => st(d) === 'missed') || list.find(d => st(d) === 'later'); }
function progress(p = S) { const list = dosesFor(today(), p.meds || []); const done = list.filter(d => ['taken', 'given', 'skipped'].includes(statusOf(d, today(), p.log || {}))).length; return { done, total: list.length, list, nd: nextDose(list, p.log || {}) }; }
function untilText(hm) {
  const [h, m] = hm.split(':').map(Number), due = new Date(); due.setHours(h, m, 0, 0);
  const mins = Math.round((due - new Date()) / 6e4); if (mins <= 0) return '';
  return mins < 60 ? t('minutes', { n: mins }) : t('hoursMin', { h: Math.floor(mins / 60), m: mins % 60 });
}
const ringSvg = (done, total, size = 74) => { const r = 30, c = 2 * Math.PI * r, f = total ? done / total : 0; return `<div class="ring" style="width:${size}px;height:${size}px"><svg viewBox="0 0 74 74"><circle cx="37" cy="37" r="${r}" fill="none" stroke="#D9E7E4" stroke-width="8"/><circle cx="37" cy="37" r="${r}" fill="none" stroke="#1A9B72" stroke-width="8" stroke-linecap="round" stroke-dasharray="${c * f} ${c}"/></svg><b>${done}/${total}</b></div>`; };

/* ---------- AI calls ---------- */
async function api(path, body) {
  const ac = new AbortController(); const timer = setTimeout(() => ac.abort(), 62000);
  let r;
  try { r = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal: ac.signal }); }
  catch (e) { throw new Error(e.name === 'AbortError' ? 'The AI took too long. Please try again.' : 'No internet connection.'); }
  finally { clearTimeout(timer); }
  let j = {}; try { j = await r.json(); } catch {}
  if (!r.ok) throw new Error(j.error || `Error ${r.status}`);
  return j;
}
async function translateFreeText() {
  if (S.lang === 'en' || ui.translatingFree) return;
  const need = new Set();
  for (const m of S.meds) for (const s of [m.area, m.notes]) if (s && !S.tr[S.lang]?.[s]) need.add(s);
  for (const c of S.care.contacts || []) if (c.name && !S.tr[S.lang]?.[c.name]) need.add(c.name);
  if (!need.size) return;
  ui.translatingFree = true;
  try {
    const arr = [...need], strings = Object.fromEntries(arr.map((s, i) => ['k' + i, s]));
    const out = await api('/api/translate', { language: lang().en || lang().name, strings });
    S.tr[S.lang] = S.tr[S.lang] || {};
    arr.forEach((s, i) => { if (out.strings?.['k' + i]) S.tr[S.lang][s] = out.strings['k' + i]; });
    save(); render();
  } catch { } finally { ui.translatingFree = false; }
}

/* ---------- speech + sound ---------- */
function speak(text) {
  if (!('speechSynthesis' in window)) return toast('Read aloud is not available on this phone.');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = loc(); u.rate = 0.85;
  const v = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith(u.lang.slice(0, 2).toLowerCase())); if (v) u.voice = v;
  speechSynthesis.speak(u);
}
let actx, alarmTimer;
function tone(freq, dur, when = 0, vol = 0.3) {
  actx = actx || new (window.AudioContext || window.webkitAudioContext)();
  const o = actx.createOscillator(), g = actx.createGain(); o.type = 'sine'; o.frequency.value = freq; g.gain.value = vol; o.connect(g); g.connect(actx.destination);
  const t0 = actx.currentTime + when; o.start(t0); g.gain.setTargetAtTime(0, t0 + dur * 0.7, dur * 0.2); o.stop(t0 + dur);
}
const chime = () => { try { tone(880, .35); tone(1175, .5, .3); navigator.vibrate?.([200, 100, 200]); } catch {} };
function alarmOn() { alarmOff(); const beat = () => { try { tone(960, .45, 0, .9); tone(640, .45, .5, .9); navigator.vibrate?.([400, 100, 400]); } catch {} }; beat(); alarmTimer = setInterval(beat, 1000); ui.alarm = true; render(); }
function alarmOff() { clearInterval(alarmTimer); alarmTimer = null; ui.alarm = false; }

/* ---------- toast / sheet / celebrate ---------- */
let toastT;
function toast(msg) { const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600); }
function sheet(html) { const el = document.getElementById('sheet'); if (!html) { el.hidden = true; el.innerHTML = ''; return; } el.innerHTML = `<div class="panel">${html}</div>`; el.hidden = false; el.querySelector('input,button')?.focus(); }
function celebrate(sub) {
  const d = document.createElement('div'); d.className = 'yay'; d.setAttribute('role', 'status');
  d.innerHTML = `<div>${icon('checkc', 130)}<b>${esc(t('wellDone'))}</b><span>${esc(sub || t('recorded'))}</span></div>`;
  document.body.appendChild(d); chime(); setTimeout(() => d.remove(), 1400); d.addEventListener('click', () => d.remove());
}

/* ---------- router ---------- */
const route = () => { const h = location.hash.slice(2).split('/')[0]; if (h) return h; return S.seenIntro || S.profile ? 'home' : 'intro'; };
const go = r => { if (location.hash === '#/' + r) render(); else location.hash = '#/' + r; };
window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0); document.getElementById('app').focus({ preventScroll: true }); });

function render() {
  const r = route();
  { const had = S.active; pruneDemo(r); if (had && S.active !== had) draft = null; }
  const screens = { intro, home, welcome: home, setup, add, check, done: doneView, today: todayView, family, meds: medsView, care, help, settings, report: reportView };
  const fn = screens[r] || home;
  document.documentElement.lang = loc().slice(0, 2);
  const top = document.getElementById('top'); top.className = 'top' + (r === 'home' || r === 'intro' ? '' : ' inner'); top.innerHTML = topBar(r);
  document.getElementById('app').innerHTML = fn() + pageNav(r) + `<footer class="foot">${esc(t('safety'))}<br>${esc(t('privacy'))}</footer>`;
  const showTabs = S.profile && S.meds.length && ['today', 'family', 'meds', 'care'].includes(r);
  const tabs = document.getElementById('tabs'); tabs.hidden = !showTabs; document.body.classList.toggle('nonav', !showTabs);
  if (showTabs) tabs.innerHTML = [['today', 'navToday', 'clock'], ['family', 'navFamily', 'family'], ['meds', 'navMeds', 'pills'], ['care', 'navCare', 'heart']]
    .map(([k, l, ic]) => `<button data-go="${k}" ${r === k ? 'aria-current="page"' : ''}>${icon(ic, 28)}<span>${esc(t(l))}</span></button>`).join('');
  if (['today', 'meds', 'family', 'care'].includes(r)) translateFreeText();
}
// Clear way forward / back at the bottom of every inner screen
function pageNav(r) {
  const name = S.profile?.name, toP = name && !S.sample ? t('pageOf', { name }) : name ? t('pageOf', { name }) : t('home');
  const fwd = S.profile ? `<button class="btn primary" data-go="today">${icon('user', 24)}${esc(toP)}</button>` : `<button class="btn primary" data-go="home">${icon('home', 24)}${esc(t('home'))}</button>`;
  const backB = `<button class="btn soft" data-act="back">${icon('back', 24)}${esc(t('back'))}</button>`;
  if (r === 'care' && !ui.editCare) return `<div class="pagenav">${backB}<button class="btn primary" data-go="${S.profile ? 'today' : 'home'}">${icon('check', 24)}${esc(t('doneBtn'))}</button></div>`;
  if (['help', 'family', 'meds', 'report'].includes(r)) return `<div class="pagenav">${backB}${fwd}</div>`;
  if (r === 'add' && !ui.busy && !ui.paste && S.profile && !S.sample) return `<div class="pagenav">${backB}<button class="btn ghost" data-go="today">${esc(t('skipNow'))}</button></div>`;
  if (r === 'add' && !ui.busy && !ui.paste) return `<div class="pagenav">${backB}<button class="btn ghost" data-go="home">${icon('home', 24)}${esc(t('home'))}</button></div>`;
  if (r === 'today' && S.profile && !S.meds.length) return `<div class="pagenav">${backB}<button class="btn ghost" data-go="home">${icon('home', 24)}${esc(t('home'))}</button></div>`;
  return '';
}
function topBar(r) {
  const inner = r !== 'home' && r !== 'intro';
  return `${inner ? `<button class="tbtn" data-act="back" aria-label="${esc(t('back'))}">${icon('back', 26)}</button><button class="tbtn" data-go="home" aria-label="${esc(t('home'))}">${icon('home', 26)}</button>` : ''}
  <button class="brand" data-go="home" aria-label="DoseBuddy">${logo(true)}<span>Dose<b>Buddy</b></span></button><span class="sp"></span>
  ${S.profile && r !== 'settings' ? `<button class="tbtn" data-go="settings" aria-label="${esc(t('settings'))}">${icon('gear', 26)}</button>` : ''}
  <button class="helpbtn" data-go="help" aria-label="${esc(t('help'))}">${icon('alert', 24)}<span>${esc(t('help'))}</span></button>`;
}
const steps = n => `<div class="steps" aria-label="${n} / 3">${[['stepAdd', 1], ['stepCheck', 2], ['stepDone', 3]].map(([k, i], j) => `${j ? '<span class="ln"></span>' : ''}<span class="st ${i === n ? 'on' : i < n ? 'ok' : ''}"><span class="n">${i < n ? '✓' : i}</span>${esc(t(k))}</span>`).join('')}</div>`;
const tile = (act, ic, title, sub, cls = '') => `<button class="tile ${cls}" ${act}><span class="ic">${icon(ic, 30)}</span>${cls.includes('wide') ? `<span class="t"><b>${esc(title)}</b>${sub ? `<span class="s">${esc(sub)}</span>` : ''}</span><span class="go">${icon('chev', 26)}</span>` : `<b>${esc(title)}</b>${sub ? `<span class="s">${esc(sub)}</span>` : ''}`}</button>`;

/* ---------- screens ---------- */
function langPills() {
  const all = { ...Object.fromEntries(Object.entries(LANGS).map(([k, v]) => [k, v.name])), ...Object.fromEntries(Object.entries(S.langs).map(([k, v]) => [k, v.name])) };
  return `<div class="langrow" role="group" aria-label="${esc(t('language'))}">${Object.entries(all).map(([k, n]) => `<button class="pill" data-lang="${k}" aria-pressed="${S.lang === k}">${esc(n)}</button>`).join('')}<button class="pill" data-act="addlang">${icon('globe', 22)}${esc(t('addLang'))}</button></div>`;
}
function intro() {
  const i = ui.intro || 0;
  const panels = [['camera', 'sparkle', 'intro1T', 'intro1'], ['clipcheck', 'check', 'intro2T', 'intro2'], ['tap', 'family', 'intro3T', 'intro3']];
  const [a, b, h, p] = panels[i];
  return `<div class="intro">${langPills()}<div class="art">${icon(a, 96)}<span class="badge2">${icon(b, 32)}</span></div>
  <h1>${esc(t(h))}</h1><p class="lead">${esc(t(p))}</p><div class="dots">${panels.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
  <div class="stack">${i < 2 ? `<button class="btn primary" data-act="intronext">${esc(t('next'))}${icon('chev', 26)}</button>` : `<button class="btn primary" data-act="introdone">${esc(t('getStarted'))}</button>`}
  <button class="linkbtn" data-act="introdone">${esc(t('skipIntro'))}</button></div></div>`;
}
const realPeople = () => peopleList().filter(([, p]) => !p.sample);
const demoPeople = () => peopleList().filter(([, p]) => p.sample);
function dropPerson(id) { sync(); delete S.people[id]; if (S.active === id) { Object.assign(S, blankPerson()); S.active = null; const next = realPeople()[0] || peopleList()[0]; if (next) switchTo(next[0]); } save(); }
function pruneDemo(r) { // an unfinished demo leaves nothing behind
  if (['add', 'check', 'setup'].includes(r) || draft) return;
  for (const [id, p] of demoPeople()) if (!p.meds.length) dropPerson(id);
}
function personCard(id, p) {
  const { done, total, nd } = progress(p), on = id === S.active;
  const sub = !p.meds.length ? t('noMeds') : nd ? t('continueSub', { time: fmtTime(nd.time), med: nd.med.name }) : t('allDoneShort');
  return `<button class="tile wide ${on && !p.sample ? 'dark' : ''} ${p.sample ? 'demo' : ''}" data-person="${id}">${avatar(p.profile, 58)}<span class="t"><b>${esc(p.profile.name)}${p.sample ? ` <span class="badge">${esc(t('demoBadge'))}</span>` : ''}</b><span class="s">${esc(sub)}</span>${total ? `<span class="s">${esc(t('progressDone', { done, total }))}</span>` : ''}</span>${total ? ringSvg(done, total, 60) : ''}<span class="go">${icon('chev', 26)}</span></button>`;
}
function home() {
  const people = peopleList(), real = realPeople(), demo = demoPeople();
  const tiles = [];
  if (!real.length) tiles.push(tile('data-act="start"', 'userplus', t('tileProfile'), t('tileProfileSub'), 'hi wide'));
  else {
    const who = S.sample ? real[0][1].profile : S.profile;
    tiles.push(tile('data-act="addmeds"', 'clip', t('addMedsFor', { name: who?.name || '' }), t('tileAddSub'), 'hi'));
    tiles.push(tile('data-act="start"', 'userplus', t('addPatient'), t('addPatientSub')));
  }
  if (!demo.length) tiles.push(tile('data-act="sample"', 'sparkle', t('tileDemo'), t('tileDemoSub')));
  tiles.push(tile('data-act="how"', 'clipcheck', t('tileHow'), t('tileHowSub')));
  if (real.length) tiles.push(tile('data-go="settings"', 'gear', t('tileSettings'), t('tileSettingsSub')));
  return `<section class="homehero">${logo(false)}<div><h1>${esc(greeting())}</h1><p>${esc(t('tagline'))}</p></div></section>
  ${real.length ? `<h2 style="margin-top:4px">${esc(t('whoCaring'))}</h2><div class="stack" style="margin-bottom:18px">${real.map(([id, p]) => personCard(id, p)).join('')}</div>` : `<p class="lead" style="margin:4px 0 14px">${esc(t('noPatients'))}</p>`}
  <div class="tiles">${tiles.join('')}</div>
  ${demo.length ? `<h2 style="margin-top:22px">${esc(t('demoHead'))}</h2><div class="stack">${demo.map(([id, p]) => `<div class="demowrap">${personCard(id, p)}<button class="btn soft small" data-act="rmdemo" data-id="${id}">${icon('trash', 20)}${esc(t('removeDemo'))}</button></div>`).join('')}</div>` : ''}${people.length ? `<p class="note" style="margin-top:16px">${icon('heart', 22)}${esc(t('savedOnPhone'))}</p>` : ''}${langPills()}`;
}
function setup() {
  const st = ui.step || 1, p = ui.p || (ui.p = { name: '', mode: '' });
  const head = `<div class="steps">${[1, 2, 3].map((i, j) => `${j ? '<span class="ln"></span>' : ''}<span class="st ${i === st ? 'on' : i < st ? 'ok' : ''}"><span class="n">${i < st ? '✓' : i}</span></span>`).join('')}</div>`;
  if (st === 1) return head + `<h1>${esc(t('parentNameQ'))}</h1><input class="in" id="pname" value="${esc(p.name)}" placeholder="${esc(t('parentNamePh'))}" autocomplete="off" aria-label="${esc(t('parentNameQ'))}">
    <label class="f">${esc(t('personPhoto', { name: p.name || t('parentLabel') }))}</label><div class="photorow">${avatar(p, 64)}<label class="btn soft" style="width:auto;flex:1">${icon('camera', 24)}${esc(p.photo ? t('changePhoto') : t('addPhoto'))}<input type="file" accept="image/*" class="sr" data-photo="newperson"></label></div>
    <div class="row" style="margin-top:20px"><button class="btn soft" data-act="back">${icon('back', 24)}${esc(t('back'))}</button><button class="btn primary" data-act="s1">${esc(t('next'))}${icon('chev', 26)}</button></div>`;
  if (st === 2) { const nm = p.name || t('parentLabel'); return head + `<h1>${esc(t('whoGivesQ'))}</h1><div class="stack">
    <button class="choice" data-mode="self" aria-pressed="${p.mode === 'self'}"><span class="ic">${icon('tap', 30)}</span><span><b>${esc(t('selfMode', { name: nm }))}</b><span class="s">${esc(t('selfModeSub'))}</span></span></button>
    <button class="choice" data-mode="helper" aria-pressed="${p.mode === 'helper'}"><span class="ic">${icon('hands', 30)}</span><span><b>${esc(t('helperMode'))}</b><span class="s">${esc(t('helperModeSub'))}</span></span></button></div>
    <div class="row" style="margin-top:20px"><button class="btn soft" data-act="sback">${icon('back', 24)}${esc(t('back'))}</button><button class="btn primary" data-act="s2" ${p.mode ? '' : 'disabled'}>${esc(t('next'))}${icon('chev', 26)}</button></div>`; }
  return head + `<h1>${esc(t('langQ'))}</h1>${langPills()}<div class="row" style="margin-top:12px"><button class="btn soft" data-act="sback">${icon('back', 24)}${esc(t('back'))}</button><button class="btn primary" data-act="s3">${esc(t('next'))}${icon('chev', 26)}</button></div>`;
}
function add() {
  const errHtml = ui.err ? `<p class="err" role="alert">${esc(ui.err)}</p>` : '';
  if (ui.busy) return steps(1) + `<h1>${esc(t('addMedsTitle'))}</h1>${ui.img ? `<img class="preview" src="${ui.img}" alt="">` : ''}<div class="busy"><span class="spin"></span><span>${esc(t('reading'))}<br><span class="small muted">${esc(t('readingWait'))}</span></span></div>`;
  if (ui.sampleMode) return steps(1) + `<h1>${esc(t('samplePreviewT'))}</h1><p class="lead">${esc(t('samplePreview'))}</p>${errHtml}
    <img class="preview" src="assets/sample-prescription.jpg" width="675" height="900" alt="${esc(t('samplePreviewT'))}">
    <div class="stack"><button class="btn primary" data-act="readsamplephoto">${icon('sparkle', 26)}${esc(t('readSample'))}</button>
    <button class="btn ghost" data-act="useown">${icon('camera', 26)}${esc(t('useOwn'))}</button>
    <button class="linkbtn" data-act="usesample">${esc(t('readTyped'))}</button></div>`;
  if (ui.paste) return steps(1) + `<h1>${esc(t('pasteBtn'))}</h1>${errHtml}<textarea class="in" id="ptext" placeholder="${esc(t('pastePh'))}" aria-label="${esc(t('pasteBtn'))}">${esc(ui.text || '')}</textarea>
    <div class="row" style="margin-top:14px"><button class="btn soft" data-act="pasteback">${icon('back', 24)}${esc(t('back'))}</button><button class="btn primary" data-act="readtext">${icon('sparkle', 26)}${esc(t('readAI'))}</button></div>`;
  return steps(1) + `<h1>${esc(t('addMedsTitle'))}</h1><p class="lead">${esc(t('addMedsLead'))}</p>${errHtml}<div class="tiles">
    <label class="tile hi"><span class="ic">${icon('camera', 30)}</span><b>${esc(t('photoBtn'))}</b><input type="file" accept="image/*" capture="environment" class="sr" data-file></label>
    <label class="tile"><span class="ic">${icon('image', 30)}</span><b>${esc(t('galleryBtn'))}</b><input type="file" accept="image/*" class="sr" data-file></label>
    ${tile('data-act="paste"', 'keyboard', t('pasteBtn'), '')}${tile('data-act="manual"', 'pen', t('manualBtn'), '')}</div>
    ${S.sample ? `<div class="stack" style="margin-top:14px"><button class="btn soft" data-act="samplemode">${icon('sparkle', 24)}${esc(t('samplePhoto'))}</button></div>` : ''}`;
}
const emptyMed = () => ({ name: '', strength: '', type: 'tablet', amount: 1, unit: 'tablet', area: '', slots: ['morning'], times: [], food: 'after', days: 0, asNeeded: false, maxPerDay: 0, notes: '', confidence: 'high' });
function medSummary(m) {
  const slots = m.times?.length ? [...new Set(m.times.map(slotOf))] : (m.slots || []);
  const when = m.asNeeded ? `<span class="slot">${esc(t('asNeededTitle'))}${m.maxPerDay ? ` · max ${m.maxPerDay}` : ''}</span>` : slots.map(s => tod(s)).join('');
  return `<div class="med">${miBox(m.type, m.photo)}<div style="flex:1;min-width:0"><h3>${esc(m.name || '—')} ${m.strength ? `<span class="muted" style="font-weight:600">${esc(m.strength)}</span>` : ''}</h3>
    <div class="sub">${esc(t('t_' + (TYPES.includes(m.type) ? m.type : 'other')))} · ${esc(doseSentence(m))}${foodLabel(m.food) ? ' · ' + esc(foodLabel(m.food)) : ''}</div>
    <div class="slotrow">${when}${m.asNeeded && !m.days ? '' : `<span class="slot">${icon('cal', 18, 'style="display:inline;vertical-align:-3px"')} ${m.days ? esc(m.days + (S.lang === 'en' ? ' days' : '')) : esc(t('everyDay'))}</span>`}</div>
    ${m.notes ? `<div class="sub" style="margin-top:6px">${esc(tx(m.notes))}</div>` : ''}${daysLeft(m) != null ? `<div class="sub" style="margin-top:6px;${daysLeft(m) <= 5 ? 'color:var(--coral-dk);font-weight:800' : ''}">${esc(t('stockLeft', { n: m.stock, d: daysLeft(m) }))}</div>` : ''}${m.confidence === 'low' && !m._ok ? `<span class="tagline">⚠ ${esc(t('pleaseCheck'))}</span>` : ''}</div></div>`;
}
function medForm(m, i) {
  return `<div class="card" data-i="${i}"><label class="f" for="n${i}">${esc(t('medName'))}</label><input class="in" id="n${i}" data-f="name" value="${esc(m.name)}">
  <div class="row"><div><label class="f" for="s${i}">${esc(t('strength'))}</label><input class="in" id="s${i}" data-f="strength" value="${esc(m.strength || '')}"></div>
  <div><label class="f" for="ty${i}">${esc(t('medType'))}</label><select class="in" id="ty${i}" data-f="type">${TYPES.map(x => `<option value="${x}" ${m.type === x ? 'selected' : ''}>${esc(t('t_' + x))}</option>`).join('')}</select></div></div>
  <div class="row"><div><label class="f" for="a${i}">${esc(t('amount'))}</label><input class="in" id="a${i}" data-f="amount" type="number" step="0.5" min="0" value="${esc(m.amount)}"></div>
  <div><label class="f" for="u${i}">&nbsp;</label><input class="in" id="u${i}" data-f="unit" value="${esc(m.unit || '')}" aria-label="unit"></div></div>
  <label class="f" for="ar${i}">${esc(t('area'))}</label><input class="in" id="ar${i}" data-f="area" value="${esc(m.area || '')}">
  <label class="check"><input type="checkbox" data-f="asNeeded" ${m.asNeeded ? 'checked' : ''}> ${esc(t('asNeededQ'))}</label>
  ${m.asNeeded ? `<label class="f" for="mx${i}">${esc(t('maxDayQ'))}</label><input class="in" id="mx${i}" data-f="maxPerDay" type="number" min="0" value="${esc(m.maxPerDay || '')}">` : `
  <label class="f">${esc(t('whenQ'))}</label><div class="chips">${SLOTS.map(s => `<button class="chip" data-slot="${s}" aria-pressed="${(m.slots || []).includes(s)}">${icon(s, 22)}${esc(t(s))}</button>`).join('')}</div>`}
  <label class="f">${esc(t('foodQ'))}</label><div class="chips">${['before', 'after', 'with', 'any'].map(f => `<button class="chip" data-food="${f}" aria-pressed="${m.food === f}">${esc(t(f))}</button>`).join('')}</div>
  <label class="f">${esc(t('medPhoto'))}</label><div class="photorow">${m.photo ? `<img class="thumb" src="${m.photo}" alt="">` : ''}<label class="btn soft" style="width:auto;flex:1">${icon('camera', 24)}${esc(m.photo ? t('changePhoto') : t('addPhoto'))}<input type="file" accept="image/*" capture="environment" class="sr" data-photo="med" data-i="${i}"></label>${m.photo ? `<button class="btn soft" style="width:auto" data-act="rmmedphoto" data-i="${i}" aria-label="${esc(t('removePhoto'))}">${icon('trash', 22)}</button>` : ''}</div><p class="small muted" style="margin:4px 0 0">${esc(t('photoHelp'))}</p>
  <label class="f" for="d${i}">${esc(t('daysQ'))}</label><input class="in" id="d${i}" data-f="days" type="number" min="0" value="${esc(m.days || 0)}">
  <label class="f" for="st${i}">${esc(t('stockQ'))}</label><input class="in" id="st${i}" data-f="stock" type="number" min="0" value="${esc(m.stock ?? '')}">
  <div class="cardacts"><button class="btn soft" data-act="delmed" data-i="${i}">${icon('trash', 22)}${esc(t('remove'))}</button><button class="btn go" data-act="donemed" data-i="${i}">${icon('check', 24)}${esc(t('done'))}</button></div></div>`;
}
function check() {
  if (!draft) return add();
  const lowLeft = draft.meds.some(m => m.confidence === 'low' && !m._ok);
  return steps(2) + `<h1>${esc(t('checkTitle'))}</h1><p class="lead">${esc(t('checkLead'))}</p>${ui.notice ? `<p class="note">${icon('alert', 22)}${esc(ui.notice)}</p>` : ''}
  <div class="stack">${draft.meds.map((m, i) => ui.edit === i ? medForm(m, i) : `<div class="card ${m.confidence === 'low' && !m._ok ? 'warn' : ''}">${medSummary(m)}
    <div class="cardacts"><button class="btn soft" data-act="editmed" data-i="${i}">${icon('pen', 22)}${esc(t('edit'))}</button>${m.confidence === 'low' && !m._ok ? `<button class="btn go" data-act="okmed" data-i="${i}">${icon('check', 22)}OK</button>` : ''}</div></div>`).join('')}
  <button class="btn soft" data-act="addmed">${icon('plus', 24)}${esc(t('addAnother'))}</button>
  <button class="btn primary" data-act="savesched" ${draft.meds.length ? '' : 'disabled'}>${icon('check', 26)}${esc(t('saveSchedule'))}</button>
  ${lowLeft ? `<p class="small muted" style="margin:0">${esc(t('checkFirst'))}</p>` : ''}</div>`;
}
function doneView() {
  return steps(3) + `<div class="donehero"><div class="big">${icon('check', 64)}</div><h1>${esc(t('doneTitle'))}</h1><p class="lead">${esc(t('doneLead', { name: S.profile?.name || '' }))} ${esc(t('medsN', { n: S.meds.length }))}.</p></div>
  <div class="tiles">${tile('data-go="today"', 'clock', t('doneToday'), t('doneTodaySub'), 'wide dark')}${tile('data-act="carefromdone"', 'phone', t('doneCare'), t('doneCareSub'), 'wide')}${tile('data-act="cal"', 'cal', t('calendarBtn'), t('doneCalSub'), 'wide')}${S.sample ? tile('data-act="start"', 'userplus', t('addOwn'), t('addOwnSub'), 'wide hi') : ''}</div>`;
}
function todayView() {
  if (!S.profile) return home();
  if (!S.meds.length) return `<div class="todayhead">${avatar(S.profile, 72)}<div style="flex:1;min-width:0"><h1 style="margin:0">${esc(S.profile.name)}</h1><p class="muted" style="margin:2px 0 0">${esc(t('noMeds'))}</p></div></div>
    <div class="tiles">${tile('data-act="addmeds"', 'clip', t('addMedsFor', { name: S.profile.name }), t('tileAddSub'), 'hi wide')}${S.sample ? '' : tile('data-go="settings"', 'pen', t('editProfile'), t('tileSettingsSub'), 'wide')}${tile('data-go="care"', 'steth', t('careTitle'), '', 'wide')}</div>`;
  const { done, total, list } = progress(), nd = nextDose(list), p = S.profile;
  const nudge = !(S.care.contacts || []).some(c => c.phone) ? `<div class="banner">${icon('phone', 28)}<span class="small">${esc(t('careNudge'))}</span><button class="btn primary" data-act="carefromdone">${esc(t('addNow'))}</button></div>` : '';
  let card;
  if (!list.length) card = `<div class="alldone">${esc(t('noDoses'))}</div>`;
  else if (!nd) {
    const tmr = dosesFor(addDays(today(), 1))[0];
    card = `<div class="alldone">${icon('checkc', 72)}${esc(t('allDone'))}${tmr ? `<p>${esc(t('tomorrowFirst', { time: fmtTime(tmr.time), med: tmr.med.name }))}</p>` : ''}</div>`;
  } else {
    const s = statusOf(nd), m = nd.med, sentence = doseSentence(m), food = foodLabel(m.food), slot = slotOf(nd.time);
    const speakText = `${fmtTime(nd.time)}. ${m.name}. ${sentence}. ${food}`;
    card = `<article class="dose ${s === 'dueNow' ? 'now' : s === 'missed' ? 'miss' : ''}" aria-label="${esc(t('nextDose'))}">
      <div class="band tod-${slot}"><span class="l">${icon(slot, 26)}${esc(t('nextDose'))} · ${esc(t(slot))}</span>${statusChip(nd)}</div>
      <div class="body"><div class="time">${fmtTime(nd.time)}</div>
      <div class="what">${miBox(m.type, m.photo)}<div><div class="name">${esc(m.name)}</div><div class="muted">${esc(m.strength || '')} ${esc(t('t_' + (TYPES.includes(m.type) ? m.type : 'other')))}</div></div></div>
      <div class="act">${esc(sentence)}</div>${foodChip(m.food)}
      ${m.notes ? `<div class="muted" style="margin-top:6px">${esc(tx(m.notes))}</div>` : ''}
      ${p.mode === 'helper' ? `<button class="btn go bigbtn" data-act="given" data-k="${nd.key}">${icon('check', 38)}${esc(t('givenBtn'))}</button>` : `<button class="btn go bigbtn" data-act="took" data-k="${nd.key}">${icon('check', 38)}${esc(t('iTookIt'))}</button>`}
      <div class="subacts"><button class="btn soft" data-act="speak" data-say="${esc(speakText)}">${icon('speaker', 24)}${esc(t('readAloud'))}</button><button class="btn soft" data-act="skip" data-k="${nd.key}">${icon('skip', 24)}${esc(t('skip'))}</button></div></div></article>`;
  }
  const later = nd && statusOf(nd) === 'later' ? untilText(nd.time) : '';
  const groups = SLOTS.map(sl => [sl, list.filter(d => slotOf(d.time) === sl)]).filter(([, a]) => a.length);
  const prn = S.meds.filter(m => m.asNeeded && active(m, today()));
  return `<div class="todayhead">${avatar(p, 62)}<div style="flex:1;min-width:0"><h1>${peopleList().length > 1 ? `<button class="linkbtn" data-act="switch" style="font-size:27px;font-weight:900;color:var(--ink);text-decoration:none;padding:0;min-height:0;display:inline-flex;align-items:center;gap:4px">${esc(p.name)}${icon('chev', 22, 'style="transform:rotate(90deg)"')}</button>` : esc(p.name)}</h1><span class="muted small">${new Date().toLocaleDateString(loc(), { weekday: 'long', day: 'numeric', month: 'long' })}</span> ${S.sample ? `<span class="badge">${esc(t('sampleBadge'))}</span>` : ''}</div>${ringSvg(done, total, 64)}</div>
  ${later ? `<div class="nextin">${icon('clock', 22)}${esc(t('nextIn', { t: later }))}</div>` : ''}${visitBanner()}${refillList().map(([m, d]) => `<div class="banner">${icon('pills', 28)}<span>${esc(t('refillSoon', { med: m.name, d }))}</span></div>`).join('')}${card}${nudge ? `<div style="margin-top:14px">${nudge}</div>` : ''}
  ${groups.map(([sl, a]) => `<div class="grouphead"><span class="gi tod-${sl}">${icon(sl, 30)}</span>${esc(t(sl))}<small>${a.filter(d => isDone(statusOf(d))).length}/${a.length}</small></div><div class="list">${a.map(d => `<div class="li">${miBox(d.med.type, d.med.photo)}<span class="t">${fmtTime(d.time).replace(' ', '\u00a0')}</span><span class="n"><b>${esc(d.med.name)}</b><span>${esc(doseSentence(d.med))}</span>${statusChip(d)}</span></div>`).join('')}</div>`).join('')}
  ${prn.length ? `<h2>${esc(t('asNeededTitle'))}</h2><div class="list">${prn.map(prnRow).join('')}</div>` : ''}`;
}
function prnRow(m) {
  const used = (S.prn[today()]?.[m.id] || []).length, max = m.maxPerDay || 0, full = max && used >= max;
  return `<div class="li" style="flex-wrap:wrap">${miBox(m.type, m.photo)}<span class="n"><b>${esc(m.name)} ${esc(m.strength || '')}</b><span>${esc(doseSentence(m))}${m.notes ? ' · ' + esc(tx(m.notes)) : ''}</span><span>${max ? esc(t('limitLeft', { used, max })) : ''}</span></span>
  ${full ? `<p class="err" style="width:100%;margin:6px 0 0">${esc(t('limitReached'))}</p>` : `<button class="btn go" style="width:auto;min-height:56px;font-size:19px" data-act="prn" data-id="${m.id}">${esc(t('takeNow'))}</button>`}</div>`;
}
function visitBanner() {
  const v = S.care.nextVisit; if (!v) return '';
  const n = daysBetween(today(), v); if (n < 0 || n > 14) return '';
  return `<div class="banner" style="background:#EEF4F3">${icon('steth', 28)}<span>${esc(n === 0 ? t('visitToday') : t('visitIn', { n }))}${S.care.doctor ? ' · ' + esc(S.care.doctor) : ''}</span></div>`;
}
function family() {
  const list = dosesFor(today()), sts = list.map(d => statusOf(d));
  const done = sts.filter(s => s === 'taken' || s === 'given').length, missed = sts.filter(s => s === 'missed').length, due = sts.filter(s => s === 'dueNow' || s === 'later').length;
  const week = [...Array(7)].map((_, i) => addDays(today(), i - 6)).map(day => { const ds = dosesFor(day); const ok = ds.filter(d => ['taken', 'given'].includes(S.log[day]?.[d.key]?.s)).length; return { day, ok, total: ds.length }; });
  return `<h1>${esc(t('familyTitle'))}</h1><p class="lead">${esc(S.profile.name)} · ${esc(t('familyLead'))}</p>
  <div class="tiles" style="margin-bottom:14px">${tile('data-go="report"', 'steth', t('reportTitle'), t('reportSub'), 'wide hi')}</div>
  <div class="stats"><div class="stat g"><b>${done}</b><span>${esc(t('doneCount'))}</span></div><div class="stat c"><b>${due}</b><span>${esc(t('dueCount'))}</span></div><div class="stat r"><b>${missed}</b><span>${esc(t('missedCount'))}</span></div></div>
  ${visitBanner()}
  <div class="list">${list.map(d => { const e = S.log[today()]?.[d.key]; return `<div class="li">${miBox(d.med.type, d.med.photo)}<span class="t">${fmtTime(d.time).replace(' ', '\u00a0')}</span><span class="n"><b>${esc(d.med.name)}</b><span>${esc(doseSentence(d.med))}${e?.at ? ' · ' + new Date(e.at).toLocaleTimeString(loc(), { hour: 'numeric', minute: '2-digit' }) : ''}${e?.why ? ' · ' + esc(e.why) : ''}</span>${statusChip(d)}</span></div>`; }).join('')}</div>
  ${S.meds.some(m => m.asNeeded) ? `<h2>${esc(t('asNeededTitle'))}</h2><div class="list">${S.meds.filter(m => m.asNeeded).map(m => `<div class="li">${miBox(m.type, m.photo)}<span class="n"><b>${esc(m.name)}</b><span>${esc(t('limitLeft', { used: (S.prn[today()]?.[m.id] || []).length, max: m.maxPerDay || '–' }))}</span></span></div>`).join('')}</div>` : ''}
  <h2>${esc(t('history'))}</h2><div class="week">${week.map(w => `<div class="day">${new Date(w.day + 'T00:00').toLocaleDateString(loc(), { weekday: 'short' })}<i><em style="height:${w.total ? Math.round(w.ok / w.total * 100) : 0}%"></em></i>${w.ok}/${w.total}</div>`).join('')}</div>`;
}
function buildStats(n) {
  const meds = {}, overall = { total: 0, done: 0, skipped: 0, missed: 0 };
  for (let i = n; i >= 1; i--) {            // whole days up to yesterday
    const day = addDays(today(), -i), wd = new Date(day + 'T00:00').toLocaleDateString('en-GB', { weekday: 'long' });
    for (const d of dosesFor(day)) {
      const st = statusOf(d, day); if (st === 'later' || st === 'dueNow') continue;
      const m = meds[d.med.id] = meds[d.med.id] || { name: d.med.name, strength: d.med.strength || '', total: 0, taken: 0, given: 0, skipped: 0, missed: 0, missedByTime: {}, missedByWeekday: {}, skipReasons: {}, givenBy: {} };
      const e = S.log[day]?.[d.key], slot = slotOf(d.time);
      m.total++; overall.total++;
      if (st === 'taken' || st === 'given') { m[st]++; overall.done++; if (st === 'given' && e?.by) m.givenBy[e.by] = (m.givenBy[e.by] || 0) + 1; }
      else if (st === 'skipped') { m.skipped++; overall.skipped++; const r = e?.why || 'no reason'; m.skipReasons[r] = (m.skipReasons[r] || 0) + 1; }
      else { m.missed++; overall.missed++; m.missedByTime[slot] = (m.missedByTime[slot] || 0) + 1; m.missedByWeekday[wd] = (m.missedByWeekday[wd] || 0) + 1; }
    }
  }
  const asNeeded = S.meds.filter(m => m.asNeeded).map(m => ({ name: m.name, maxPerDay: m.maxPerDay || 0, timesUsed: [...Array(n)].reduce((a, _, i) => a + (S.prn[addDays(today(), -(i + 1))]?.[m.id] || []).length, 0) }));
  return { overall, medicines: Object.values(meds), asNeeded };
}
function reportView() {
  const n = ui.rn || 7, st = buildStats(n), r = ui.report && ui.report.n === n && ui.report.lang === S.lang ? ui.report : null;
  const pct = st.overall.total ? Math.round(st.overall.done / st.overall.total * 100) : 0;
  return `<h1>${esc(t('reportTitle'))}</h1><p class="lead">${esc(S.profile.name)} · ${esc(t('reportSub'))}</p>
  <div class="chips" style="margin-bottom:14px">${[7, 14, 30].map(k => `<button class="chip" data-rn="${k}" aria-pressed="${n === k}">${esc(t('lastN', { n: k }))}</button>`).join('')}</div>
  <div class="card"><div class="cont">${ringSvg(st.overall.done, st.overall.total)}<div><b style="font-size:22px">${pct}%</b><div class="muted small">${esc(t('progressDone', { done: st.overall.done, total: st.overall.total }).replace(/today|இன்று|आज/g, '').trim())}</div></div></div>
  <h2 style="margin:16px 0 8px">${esc(t('doseRecord'))}</h2>${st.medicines.length ? `<div class="list">${st.medicines.map(m => `<div class="li" style="box-shadow:none;background:#F6FAF9"><span class="n"><b>${esc(m.name)} ${esc(m.strength)}</b><span>✓ ${m.taken + m.given} · ${esc(t('skipped'))} ${m.skipped} · ${esc(t('missed'))} ${m.missed}</span></span><span class="t">${m.total ? Math.round((m.taken + m.given) / m.total * 100) : 0}%</span></div>`).join('')}</div>` : `<p class="muted">${esc(t('noRecords'))}</p>`}</div>
  ${ui.writing ? `<div class="busy" style="margin-top:14px"><span class="spin"></span>${esc(t('writing'))}</div>` : r ? `<div class="card" id="rep" style="margin-top:14px;border-color:var(--coral)"><div style="display:flex;gap:10px;align-items:center;margin-bottom:6px">${icon('sparkle', 26)}<b style="font-size:21px">${esc(r.headline)}</b></div>
    <ul style="margin:8px 0 0;padding-left:22px">${(r.points || []).map(x => `<li style="margin:6px 0">${esc(x)}</li>`).join('')}</ul>
    ${(r.forDoctor || []).length ? `<h2 style="margin:16px 0 6px;display:flex;gap:8px;align-items:center">${icon('steth', 24)}${esc(t('mention'))}</h2><ul style="margin:0;padding-left:22px">${r.forDoctor.map(x => `<li style="margin:6px 0">${esc(x)}</li>`).join('')}</ul>` : ''}
    <p class="small muted" style="margin:14px 0 0">${esc(t('reportNote'))}</p></div>
    <div class="row" style="margin-top:14px"><button class="btn soft" data-act="sharerep">${icon('share', 24)}${esc(t('share'))}</button><button class="btn soft" data-act="printrep">${icon('clip', 24)}${esc(t('print'))}</button></div>`
    : `${ui.repErr ? `<p class="err">${esc(ui.repErr)}</p>` : ''}<div class="stack" style="margin-top:14px"><button class="btn primary" data-act="writerep" ${st.overall.total ? '' : 'disabled'}>${icon('sparkle', 26)}${esc(t('writeAI'))}</button></div>`}`;
}
async function writeReport() {
  const n = ui.rn || 7; ui.writing = true; ui.repErr = ''; render();
  try {
    const out = await api('/api/summary', { language: lang().en || lang().name, person: S.profile.name, days: n, stats: buildStats(n) });
    ui.report = { ...out, n, lang: S.lang };
  } catch (e) { ui.repErr = e.message; }
  ui.writing = false; render();
}
function reportText() { const r = ui.report; if (!r) return ''; return `${t('reportTitle')} – ${S.profile.name} (${t('lastN', { n: r.n })})\n\n${r.headline}\n\n${(r.points || []).map(x => '• ' + x).join('\n')}\n\n${t('mention')}:\n${(r.forDoctor || []).map(x => '• ' + x).join('\n')}\n\n${t('reportNote')}`; }
function medsView() {
  return `<h1>${esc(t('medsTitle'))}</h1><div class="stack">${S.meds.map(m => { if (draft?.saved === m.id) return medForm(draft.meds[0], 0);
    const left = m.days ? m.days - daysBetween(m.start, today()) : 0; return `<div class="card">${medSummary(m)}${m.days ? `<p class="small muted" style="margin:8px 0 0">${esc(t('daysLeft', { n: Math.max(0, left) }))}</p>` : ''}
    <div class="cardacts"><button class="btn soft" data-act="removemed" data-id="${m.id}">${icon('trash', 22)}${esc(t('remove'))}</button><button class="btn go" data-act="editsaved" data-id="${m.id}">${icon('pen', 22)}${esc(t('edit'))}</button></div></div>`; }).join('')}
  <button class="btn primary" data-act="addmeds">${icon('plus', 26)}${esc(t('addMore').replace('+ ', ''))}</button>
  <button class="btn ghost" data-act="cal">${icon('cal', 26)}${esc(t('calendarBtn'))}</button><p class="small muted" style="margin:0">${esc(t('calendarNote'))}</p></div>`;
}
function care() {
  const c = S.care;
  if (!ui.editCare) return `<h1>${esc(t('careTitle'))}</h1><div class="stack">
    <div class="card"><h2 style="margin-top:0;display:flex;gap:10px;align-items:center">${icon('steth', 28)}${esc(t('doctor'))}</h2><dl class="kv"><dt>${esc(t('doctor'))}</dt><dd>${esc(c.doctor || '—')}</dd><dt>${esc(t('hospital'))}</dt><dd>${esc(c.hospital || '—')}</dd><dt>${esc(t('lastVisit'))}</dt><dd>${esc(fmtDate(c.lastVisit) || '—')}</dd><dt>${esc(t('nextVisit'))}</dt><dd>${esc(fmtDate(c.nextVisit) || '—')}</dd></dl>
      ${c.phone ? `<a class="btn ghost" style="margin-top:12px" href="tel:${esc(c.phone.replace(/[^\d+]/g, ''))}">${icon('phone', 26)}${esc(t('call'))} ${esc(c.doctor || '')}</a>` : ''}</div>
    <div class="card"><h2 style="margin-top:0;display:flex;gap:10px;align-items:center">${icon('family', 28)}${esc(t('emergencyContacts'))}</h2>${(c.contacts || []).length ? c.contacts.map(x => x.phone ? `<a class="btn ghost" style="margin-top:8px" href="tel:${esc(x.phone.replace(/[^\d+]/g, ''))}">${icon('phone', 26)}${esc(tx(x.name))}</a>` : `<p class="muted">${esc(tx(x.name))} — ${esc(t('sampleNum'))}</p>`).join('') : `<p class="muted">${esc(t('noContact'))}</p>`}</div>
    <div class="card"><h2 style="margin-top:0;display:flex;gap:10px;align-items:center">${icon('heart', 28)}${esc(t('healthInfo'))}</h2><dl class="kv"><dt>${esc(t('allergies'))}</dt><dd>${esc(c.allergies || '—')}</dd><dt>${esc(t('conditions'))}</dt><dd>${esc(c.conditions || '—')}</dd><dt>${esc(t('bloodGroup'))}</dt><dd>${esc(c.blood || '—')}</dd></dl></div>
    <button class="btn ghost" data-act="editcare">${icon('pen', 24)}${esc(t('edit'))}</button></div>`;
  const f = (k, label, type = 'text') => `<label class="f" for="c_${k}">${esc(t(label))}</label><input class="in" id="c_${k}" data-c="${k}" type="${type}" value="${esc(c[k] || '')}">`;
  return `<h1>${esc(t('careTitle'))}</h1><div class="card">${f('doctor', 'doctor')}${f('hospital', 'hospital')}${f('phone', 'phone', 'tel')}${f('lastVisit', 'lastVisit', 'date')}${f('nextVisit', 'nextVisit', 'date')}
  <h2>${esc(t('emergencyContacts'))}</h2>${(c.contacts || []).map((x, i) => `<div class="row"><input class="in" data-cn="${i}" value="${esc(x.name)}" placeholder="${esc(t('contactName'))}" aria-label="${esc(t('contactName'))}"><input class="in" data-cp="${i}" type="tel" value="${esc(x.phone)}" placeholder="${esc(t('phone'))}" aria-label="${esc(t('phone'))}"></div>`).join('<div style="height:8px"></div>')}
  <button class="linkbtn" data-act="addcontact">${esc(t('addContact'))}</button>
  ${f('allergies', 'allergies')}${f('conditions', 'conditions')}${f('blood', 'bloodGroup')}
  <div class="row" style="margin-top:16px"><button class="btn soft" data-act="cancelcare">${esc(t('cancel'))}</button><button class="btn primary" data-act="savecare">${icon('check', 24)}${esc(t('save'))}</button></div></div>`;
}
function help() {
  const c = S.care, first = (c.contacts || []).find(x => x.phone);
  return `<h1>${esc(t('helpTitle'))}</h1><div class="helpgrid">
  ${first ? `<a class="btn go" href="tel:${esc(first.phone.replace(/[^\d+]/g, ''))}">${icon('phone', 32)}${esc(t('call'))} ${esc(tx(first.name))}</a>` : `<div class="note">${icon('phone', 24)}<span>${esc(t('noContact'))}${S.profile ? ` <button class="linkbtn" data-act="carefromdone">${esc(t('addNow'))}</button>` : ''}</span></div>`}
  <a class="btn danger" href="tel:112">${icon('phone', 32)}${esc(t('call112'))}</a>
  ${ui.alarm ? `<button class="btn ghost" data-act="alarmoff">${icon('bell', 32)}${esc(t('stopAlarm'))}</button>` : `<button class="btn primary" data-act="alarm">${icon('bell', 32)}${esc(t('soundAlarm'))}</button>`}
  <div class="info"><h2 style="margin-top:0">${esc(t('healthInfo'))}${S.profile ? ' · ' + esc(S.profile.name) : ''}</h2>
    <p class="big">${esc(t('allergies'))}: ${esc(c.allergies || '—')}</p><p class="big">${esc(t('conditions'))}: ${esc(c.conditions || '—')}</p><p class="big">${esc(t('bloodGroup'))}: ${esc(c.blood || '—')}</p>
    <p>${esc(t('medsTitle'))}: ${esc(S.meds.map(m => m.name + (m.strength ? ' ' + m.strength : '')).join(', ') || '—')}</p></div></div>`;
}
function settings() {
  const p = S.profile || {};
  return `<h1>${esc(t('settings'))}</h1><div class="card"><label class="f" for="sn">${esc(t('parentName'))}</label><input class="in" id="sn" value="${esc(p.name || '')}">
  ${S.profile ? `<label class="f">${esc(t('personPhoto', { name: p.name || '' }))}</label><div class="photorow">${avatar(p, 64)}<label class="btn soft" style="width:auto;flex:1">${icon('camera', 24)}${esc(p.photo ? t('changePhoto') : t('addPhoto'))}<input type="file" accept="image/*" class="sr" data-photo="person"></label>${p.photo ? `<button class="btn soft" style="width:auto" data-act="rmpersonphoto" aria-label="${esc(t('removePhoto'))}">${icon('trash', 22)}</button>` : ''}</div>` : ''}
  <label class="f">${esc(t('modeLabel'))}</label><div class="stack"><button class="choice" data-setmode="self" aria-pressed="${p.mode === 'self'}"><span class="ic">${icon('tap', 30)}</span><span><b>${esc(t('selfMode', { name: p.name || t('parentLabel') }))}</b></span></button>
  <button class="choice" data-setmode="helper" aria-pressed="${p.mode === 'helper'}"><span class="ic">${icon('hands', 30)}</span><span><b>${esc(t('helperMode'))}</b></span></button></div>
  <label class="f">${esc(t('language'))}</label>${langPills()}
  <div class="row"><button class="btn soft" data-act="back">${icon('back', 24)}${esc(t('cancel'))}</button><button class="btn primary" data-act="savesettings">${icon('check', 24)}${esc(t('save'))}</button></div></div>
  <div class="advanced"><span class="small muted">${esc(t('advanced'))}</span><br>${S.profile ? `<button class="tinylink" data-act="rmperson">${esc(t('removePerson', { name: S.profile.name }))}</button><br>` : ''}<button class="tinylink" data-act="clear">${esc(t('clearData'))}</button></div>`;
}

/* ---------- actions ---------- */
function logDose(key, entry) { const d = today(); S.log[d] = S.log[d] || {}; S.log[d][key] = { ...entry, at: Date.now() }; save(); }
async function readPrescription(payload) {
  ui.busy = true; ui.err = ''; render();
  try {
    const out = await api('/api/read-prescription', payload);
    if (!out.medicines?.length) { ui.busy = false; ui.err = t('noneFound'); return render(); }
    startDraft(out, '');
  } catch (e) {
    ui.busy = false;
    if (payload.text === SAMPLE_TEXT || payload.sample) return startDraft(SAMPLE_PARSED, t('aiOffline'));
    ui.err = t('readFail', { why: e.message }); render();
  }
}
function startDraft(out, notice) {
  draft = { meds: out.medicines.map(m => { const x = { ...emptyMed() }; for (const [k, v] of Object.entries(m)) if (v != null) x[k] = v; x.name = cleanName(x); return x; }) };
  if (out.doctorName && !S.care.doctor) S.care.doctor = out.doctorName;
  ui = { notice }; save(); go('check');
}
async function onFile(input) {
  const file = input.files?.[0]; if (!file) return;
  ui = { busy: true }; render();
  const img = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  const el = await new Promise(res => { const i = new Image(); i.onload = () => res(i); i.src = img; });
  const max = 1600, k = Math.min(1, max / Math.max(el.width, el.height));
  const c = document.createElement('canvas'); c.width = Math.round(el.width * k); c.height = Math.round(el.height * k);
  c.getContext('2d').drawImage(el, 0, 0, c.width, c.height);
  const url = c.toDataURL('image/jpeg', 0.85); ui.img = url;
  readPrescription({ image: url.split(',')[1], mime: 'image/jpeg' });
}
async function readSamplePhoto() {
  ui = { busy: true, img: 'assets/sample-prescription.jpg' }; render();
  try {
    const blob = await (await fetch('assets/sample-prescription.jpg')).blob();
    const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(blob); });
    ui.sampleMode = false; readPrescription({ image: url.split(',')[1], mime: 'image/jpeg', sample: true });
  } catch { ui.sampleMode = false; readPrescription({ text: SAMPLE_TEXT }); }
}
function startSample() {
  sheet(); S.seenIntro = true;
  const old = peopleList().find(([, p]) => p.sample);
  if (old) { switchTo(old[0]); Object.assign(S, blankPerson()); } else newPerson(null, true);
  S.profile = { name: 'Lakshmi', mode: 'self' }; S.sample = true;
  S.care = { doctor: 'Dr. S. Meena', hospital: 'Sunrise Clinic (sample)', phone: '', lastVisit: addDays(today(), -4), nextVisit: addDays(today(), 10), contacts: [{ name: 'Son – Ravi (sample)', phone: '' }], allergies: 'Penicillin (sample)', conditions: 'High blood pressure, diabetes (sample)', blood: 'B+' };
  save(); draft = null; ui = { sampleMode: true }; go('add');
}
function seedSampleHistory() {
  // Made-up history for the demo patient only, so the family view and doctor summary have something to show.
  const who = [t('son'), t('daughter')];
  for (let i = 7; i >= 1; i--) {
    const day = addDays(today(), -i), wd = new Date(day + 'T00:00').getDay(), L = S.log[day] = S.log[day] || {};
    dosesFor(day).forEach((d, j) => {
      const n = d.med.name.toLowerCase(), slot = slotOf(d.time);
      if (n.includes('metformin') && slot === 'night' && (wd === 0 || wd === 6)) return;            // missed on weekend nights
      if (n.includes('carboxy') && slot === 'afternoon' && i === 3) { L[d.key] = { s: 'skipped', why: t('skipNoStock'), at: 0 }; return; }
      if (n.includes('calcium') && i === 5) return;                                                   // one missed night
      L[d.key] = (j + i) % 3 === 0 ? { s: 'given', by: who[i % 2], at: 0 } : { s: 'taken', at: 0 };
    });
    const pm = S.meds.find(m => m.asNeeded); if (pm && (i === 2 || i === 6)) { S.prn[day] = S.prn[day] || {}; S.prn[day][pm.id] = [0]; }
  }
  for (const m of S.meds) { const n = m.name.toLowerCase(); m.stock = n.includes('metformin') ? 6 : n.includes('amlodipine') ? 22 : n.includes('paracetamol') ? 8 : null; }
}
function downloadICS() {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//DoseBuddy//EN', 'CALSCALE:GREGORIAN'];
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  for (const d of dosesFor(today())) {
    const m = d.med, start = today().replace(/-/g, '') + 'T' + d.time.replace(':', '') + '00';
    const left = m.days ? m.days - daysBetween(m.start, today()) : 0;
    lines.push('BEGIN:VEVENT', `UID:${d.key}-${Date.now()}@dosebuddy`, `DTSTAMP:${stamp}`, `DTSTART:${start}`, 'DURATION:PT10M',
      `SUMMARY:💊 ${S.profile.name}: ${m.name} – ${doseSentence(m)}`.replace(/[,;]/g, ' '), left > 0 ? `RRULE:FREQ=DAILY;COUNT=${left}` : 'RRULE:FREQ=DAILY',
      'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:DoseBuddy reminder', 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([lines.join('\r\n')], { type: 'text/calendar' })); a.download = 'DoseBuddy-reminders.ics'; a.click();
}
function calGroups() {
  const g = {};
  for (const d of dosesFor(today())) (g[d.time] = g[d.time] || []).push(d.med);
  return Object.entries(g).sort(([a], [b]) => a.localeCompare(b));
}
function gcalUrl(time, meds) {
  const [h, m] = time.split(':').map(Number), st = new Date(); st.setHours(h, m, 0, 0); const en = new Date(st.getTime() + 10 * 6e4);
  const f = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
  const lefts = meds.map(x => x.days ? x.days - daysBetween(x.start, today()) : 0);
  const count = lefts.every(n => n > 0) ? Math.max(...lefts) : 0;
  const q = new URLSearchParams({ action: 'TEMPLATE', text: `💊 ${S.profile.name}: ${meds.map(x => x.name).join(', ')}`, dates: `${f(st)}/${f(en)}`,
    details: meds.map(x => `• ${x.name}${x.strength ? ' ' + x.strength : ''}: ${doseSentence(x)}${foodLabel(x.food) ? ' · ' + foodLabel(x.food) : ''}`).join('\n') + '\n\nDoseBuddy · ' + location.origin,
    recur: 'RRULE:FREQ=DAILY' + (count ? `;COUNT=${count}` : ''), ctz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata' });
  return 'https://calendar.google.com/calendar/render?' + q.toString();
}
function calendarSheet() {
  const groups = calGroups();
  sheet(`<h2>${esc(t('calTitle'))}</h2><p class="lead">${esc(t('calLead'))}</p><div class="stack">${groups.map(([tm, meds]) => `<div class="card" style="padding:14px"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">${tod(slotOf(tm))}<b>${fmtTime(tm)}</b></div><div class="small muted" style="margin-bottom:10px">${esc(meds.map(x => x.name).join(', '))}</div>
    <a class="btn go" href="${esc(gcalUrl(tm, meds))}" target="_blank" rel="noopener" data-calmark>${icon('cal', 24)}${esc(t('calBtn'))}</a></div>`).join('')}
    <button class="tinylink" data-act="ics">${esc(t('calOther'))}</button><button class="btn soft" data-act="closesheet">${esc(t('done'))}</button></div>`);
}
function addLanguage() {
  sheet(`<h2>${esc(t('addLang'))}</h2><label class="f" for="nl">${esc(t('addLangQ'))}</label><input class="in" id="nl" autocomplete="off"><div class="row" style="margin-top:16px"><button class="btn soft" data-act="closesheet">${esc(t('cancel'))}</button><button class="btn primary" data-act="dolang">${icon('sparkle', 24)}${esc(t('next'))}</button></div>`);
}
async function doLanguage() {
  const name = document.getElementById('nl')?.value.trim(); if (!name) return;
  sheet(`<div class="busy"><span class="spin"></span>${esc(t('translating', { lang: name }))}</div>`);
  try {
    const out = await api('/api/translate', { language: name, strings: BASE });
    const code = 'x-' + name.toLowerCase().replace(/[^a-z]/g, '').slice(0, 12);
    S.langs[code] = { name: out.languageName || name, en: name, speech: out.speechCode || 'en-IN', strings: { ...BASE, ...out.strings } };
    S.lang = code; save(); sheet(); render(); toast('✓ ' + (out.languageName || name));
  } catch (e) { sheet(`<p class="err">${esc(e.message)}</p><button class="btn soft" data-act="closesheet">${esc(t('back'))}</button>`); }
}
function pickPerson(key) {
  const who = ['son', 'daughter', 'spouse', 'helper', 'other'];
  sheet(`<h2>${esc(t('givenByQ'))}</h2><div class="stack">${who.map(w => `<button class="btn soft" data-act="givenby" data-k="${key}" data-who="${esc(t(w))}">${esc(t(w))}</button>`).join('')}<button class="linkbtn" data-act="closesheet">${esc(t('cancel'))}</button></div>`);
}
function pickSkip(key) {
  const why = ['skipNotWell', 'skipNoStock', 'skipDoctor', 'skipOther'];
  sheet(`<h2>${esc(t('skipWhy'))}</h2><div class="stack">${why.map(w => `<button class="btn soft" data-act="doskip" data-k="${key}" data-why="${esc(t(w))}">${esc(t(w))}</button>`).join('')}<button class="linkbtn" data-act="closesheet">${esc(t('cancel'))}</button></div>`);
}
function confirmClear() {
  sheet(`<h2>${esc(t('clearData'))}</h2><p class="err">${esc(t('clearConfirm'))}</p><label class="f" for="cd">${esc(t('typeDelete'))}</label><input class="in" id="cd" autocomplete="off" autocapitalize="characters">
  <div class="row" style="margin-top:16px"><button class="btn soft" data-act="closesheet">${esc(t('cancel'))}</button><button class="btn danger" data-act="doclear">${icon('trash', 24)}${esc(t('deleteBtn'))}</button></div>`);
}
function readForm(i) {
  const root = document.querySelector(`.card[data-i="${i}"]`); if (!root || !draft) return;
  const m = draft.meds[i];
  root.querySelectorAll('[data-f]').forEach(el => { const f = el.dataset.f; m[f] = el.type === 'checkbox' ? el.checked : el.type === 'number' ? (f === 'stock' && el.value === '' ? null : Number(el.value || 0)) : el.value.trim(); });
}
function needProfileThen(next) {
  if (S.profile && !S.sample) return next();
  const real = realPeople();
  if (!real.length) { ui = { step: 1, then: 'add' }; return go('setup'); }
  if (real.length === 1) { switchTo(real[0][0]); return next(); }
  sheet(`<h2>${esc(t('whoFor'))}</h2><div class="stack">${real.map(([id, p]) => personCard(id, p).replace('data-person=', 'data-then="add" data-person=')).join('')}</div>`);
}

document.addEventListener('click', e => {
  const cm = e.target.closest('[data-calmark]'); if (cm) { setTimeout(() => { cm.innerHTML = icon('check', 24) + esc(t('calDone')); cm.classList.replace('go', 'soft'); }, 400); return; }
  const b = e.target.closest('button,[data-go]'); if (!b || b.tagName === 'LABEL') return;
  if (b.dataset.go) { return go(b.dataset.go); }
  if (b.dataset.person) { switchTo(b.dataset.person); sheet(); ui = {}; draft = null; return go(b.dataset.then === 'add' ? 'add' : 'today'); }
  if (b.dataset.lang) { S.lang = b.dataset.lang; save(); return render(); }
  if (b.dataset.rn) { ui.rn = +b.dataset.rn; return render(); }
  if (b.dataset.mode) { ui.p.mode = b.dataset.mode; return render(); }
  if (b.dataset.setmode) { S.profile.mode = b.dataset.setmode; save(); return render(); }
  if (b.dataset.slot != null && draft) { const i = +b.closest('.card').dataset.i; readForm(i); const m = draft.meds[i], s = b.dataset.slot; m.slots = (m.slots || []).includes(s) ? m.slots.filter(x => x !== s) : [...(m.slots || []), s]; m.times = []; return render(); }
  if (b.dataset.food && draft) { const i = +b.closest('.card').dataset.i; readForm(i); draft.meds[i].food = b.dataset.food; return render(); }
  const a = b.dataset.act, k = b.dataset.k;
  switch (a) {
    case 'back': alarmOff(); sheet(); return history.length > 1 ? history.back() : go('home');
    case 'intronext': ui.intro = (ui.intro || 0) + 1; return render();
    case 'introdone': S.seenIntro = true; save(); ui = {}; return go('home');
    case 'how': ui = { intro: 0 }; return go('intro');
    case 'start': sheet(); ui = { step: 1, p: { name: '', mode: '' } }; return go('setup');
    case 'sample': return startSample();
    case 'useown': return needProfileThen(() => { if (S.sample) { ui = { step: 1, p: { name: '', mode: '' } }; return go('setup'); } ui = {}; render(); });
    case 'rmdemo': dropPerson(b.dataset.id); return render();
    case 'switch': return sheet(`<h2>${esc(t('switchPerson'))}</h2><div class="stack">${peopleList().map(([id, p]) => personCard(id, p)).join('')}<button class="btn soft" data-act="start">${icon('userplus', 24)}${esc(t('addPerson'))}</button></div>`);
    case 'cal': return calendarSheet();
    case 'writerep': return writeReport();
    case 'rmpersonphoto': delete S.profile.photo; save(); return render();
    case 'sharerep': { const txt = reportText(); if (navigator.share) { navigator.share({ title: t('reportTitle'), text: txt }).catch(() => {}); } else { navigator.clipboard?.writeText(txt).then(() => toast('✓ ' + t('copied'))); } return; }
    case 'printrep': return window.print();
    case 'rmperson': return sheet(`<h2>${esc(t('removePerson', { name: S.profile.name }))}</h2><p class="err">${esc(t('removeConfirm', { name: S.profile.name }))}</p><label class="f" for="cd">${esc(t('typeDelete'))}</label><input class="in" id="cd" autocomplete="off" autocapitalize="characters"><div class="row" style="margin-top:16px"><button class="btn soft" data-act="closesheet">${esc(t('cancel'))}</button><button class="btn danger" data-act="dormperson">${icon('trash', 24)}${esc(t('remove'))}</button></div>`);
    case 'dormperson': { if ((document.getElementById('cd')?.value || '').trim().toUpperCase() !== 'DELETE') return document.getElementById('cd').focus(); removeActive(); sheet(); ui = {}; return go('home'); }
    case 'addmeds': return needProfileThen(() => { ui = {}; draft = null; go('add'); });
    case 'addlang': return addLanguage();
    case 'dolang': return doLanguage();
    case 'closesheet': return sheet();
    case 's1': ui.p.name = document.getElementById('pname').value.trim(); if (!ui.p.name) return document.getElementById('pname').focus(); ui.step = 2; return render();
    case 's2': ui.step = 3; return render();
    case 'sback': ui.step = Math.max(1, (ui.step || 1) - 1); return render();
    case 's3': S.seenIntro = true; newPerson({ name: ui.p.name, mode: ui.p.mode, ...(ui.p.photo ? { photo: ui.p.photo } : {}) }, false); ui = {}; draft = null; return go('add');
    case 'samplemode': ui = { sampleMode: true }; return render();
    case 'choose': ui = {}; return render();
    case 'readsamplephoto': return readSamplePhoto();
    case 'paste': ui.paste = true; ui.err = ''; return render();
    case 'pasteback': ui.paste = false; return render();
    case 'readtext': { const v = document.getElementById('ptext').value.trim(); ui.text = v; if (!v) return; return readPrescription({ text: v }); }
    case 'usesample': ui.sampleMode = false; ui.text = SAMPLE_TEXT; return readPrescription({ text: SAMPLE_TEXT });
    case 'manual': draft = { meds: [emptyMed()] }; ui = { edit: 0 }; return go('check');
    case 'editmed': ui.edit = +b.dataset.i; return render();
    case 'editsaved': { const m = S.meds.find(x => x.id === b.dataset.id); if (!m) return; draft = { saved: m.id, meds: [JSON.parse(JSON.stringify(m))] }; render(); return document.querySelector('.card[data-i="0"]')?.scrollIntoView({ block: 'start' }); }
    case 'rmmedphoto': readForm(+b.dataset.i); delete draft.meds[+b.dataset.i].photo; return render();
    case 'donemed': if (draft?.saved) { readForm(0); const nm = draft.meds[0]; const ix = S.meds.findIndex(x => x.id === draft.saved); if (ix >= 0 && nm.name) { delete nm._ok; delete nm.confidence; S.meds[ix] = { ...S.meds[ix], ...nm, id: S.meds[ix].id, start: S.meds[ix].start }; } draft = null; save(); toast('✓ ' + t('saved')); return render(); }
      readForm(+b.dataset.i); draft.meds[+b.dataset.i]._ok = true; draft.meds[+b.dataset.i].confidence = 'high'; ui.edit = null; return render();
    case 'okmed': draft.meds[+b.dataset.i]._ok = true; return render();
    case 'delmed': if (draft?.saved) { S.meds = S.meds.filter(x => x.id !== draft.saved); draft = null; save(); return render(); }
      draft.meds.splice(+b.dataset.i, 1); ui.edit = null; return render();
    case 'addmed': if (ui.edit != null) readForm(ui.edit); draft.meds.push(emptyMed()); ui.edit = draft.meds.length - 1; return render();
    case 'savesched': {
      if (ui.edit != null) readForm(ui.edit);
      const st = today();
      for (const m of draft.meds) { const { _ok, confidence, ...clean } = m; if (!clean.name) continue; S.meds.push({ ...clean, id: 'm' + Math.random().toString(36).slice(2, 8), start: S.sample ? addDays(st, -7) : st }); }
      if (S.sample) seedSampleHistory();
      draft = null; ui = {}; save(); return go('done');
    }
    case 'carefromdone': ui = { editCare: true, from: route() === 'done' ? 'today' : route() }; return go('care');
    case 'took': logDose(k, { s: 'taken' }); useStock(k.split('@')[0]); save(); celebrate(); return render();
    case 'given': return pickPerson(k);
    case 'givenby': logDose(k, { s: 'given', by: b.dataset.who }); useStock(k.split('@')[0]); save(); sheet(); celebrate(t('givenBy', { who: b.dataset.who })); return render();
    case 'skip': return pickSkip(k);
    case 'doskip': logDose(k, { s: 'skipped', why: b.dataset.why }); sheet(); return render();
    case 'speak': return speak(b.dataset.say);
    case 'prn': { const d = today(); S.prn[d] = S.prn[d] || {}; (S.prn[d][b.dataset.id] = S.prn[d][b.dataset.id] || []).push(Date.now()); useStock(b.dataset.id); save(); celebrate(); return render(); }
    case 'removemed': S.meds = S.meds.filter(m => m.id !== b.dataset.id); save(); return render();
    case 'ics': return downloadICS();
    case 'editcare': ui.editCare = true; ui.from = null; return render();
    case 'cancelcare': if (ui.from) { const f = ui.from; ui = {}; return go(f); } ui.editCare = false; return render();
    case 'addcontact': collectCare(); S.care.contacts.push({ name: '', phone: '' }); return render();
    case 'savecare': collectCare(); S.care.contacts = S.care.contacts.filter(c => c.name || c.phone); ui.editCare = false; save(); toast('✓ ' + t('saved')); if (ui.from) { const f = ui.from; ui = {}; return go(f); } return render();
    case 'alarm': return alarmOn();
    case 'alarmoff': alarmOff(); return render();
    case 'savesettings': if (S.profile) S.profile.name = document.getElementById('sn').value.trim() || S.profile.name; save(); toast('✓ ' + t('saved')); return go(S.profile ? 'today' : 'home');
    case 'clear': return confirmClear();
    case 'doclear': { if ((document.getElementById('cd')?.value || '').trim().toUpperCase() !== 'DELETE') return document.getElementById('cd').focus();
      { const l = S.lang; localStorage.removeItem(KEY); S = blank(); S.lang = l; S.seenIntro = true; save(); } draft = null; ui = {}; sheet(); return go('home'); }
  }
});
function collectCare() {
  document.querySelectorAll('[data-c]').forEach(el => { S.care[el.dataset.c] = el.value.trim(); });
  document.querySelectorAll('[data-cn]').forEach(el => { S.care.contacts[+el.dataset.cn].name = el.value.trim(); });
  document.querySelectorAll('[data-cp]').forEach(el => { S.care.contacts[+el.dataset.cp].phone = el.value.trim(); });
}
async function smallPhoto(file, max) {
  const url = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = rej; r.readAsDataURL(file); });
  const el = await new Promise(res => { const i = new Image(); i.onload = () => res(i); i.src = url; });
  const side = Math.min(el.width, el.height), c = document.createElement('canvas'); c.width = c.height = max;   // square crop from the centre
  c.getContext('2d').drawImage(el, (el.width - side) / 2, (el.height - side) / 2, side, side, 0, 0, max, max);
  return c.toDataURL('image/jpeg', 0.72);
}
async function onPhoto(input) {
  const file = input.files?.[0]; if (!file) return; const kind = input.dataset.photo;
  try {
    if (kind === 'med') { const i = +input.dataset.i; readForm(i); draft.meds[i].photo = await smallPhoto(file, 360); }
    else if (kind === 'newperson') { ui.p.name = document.getElementById('pname')?.value.trim() || ui.p.name; ui.p.photo = await smallPhoto(file, 240); }
    else if (kind === 'person') { S.profile.photo = await smallPhoto(file, 240); save(); }
    render();
  } catch { toast(t('photoFull')); }
}
const setTopH = () => { const h = document.getElementById('top')?.offsetHeight; if (h) document.documentElement.style.setProperty('--toph', h + 'px'); };
addEventListener('resize', setTopH); new MutationObserver(setTopH).observe(document.getElementById('top'), { childList: true, subtree: true });
document.addEventListener('change', e => { if (e.target.matches('[data-photo]')) return onPhoto(e.target); if (e.target.matches('[data-file]')) onFile(e.target); if (e.target.matches('[data-f="asNeeded"]') && draft) { const i = +e.target.closest('.card').dataset.i; readForm(i); render(); } });
document.addEventListener('keydown', e => { if (e.key === 'Escape') sheet(); });
document.getElementById('sheet').addEventListener('click', e => { if (e.target.id === 'sheet') sheet(); });

/* ---------- live reminders while the app is open ---------- */
// Rings when a dose is due, then again every 10 minutes (up to 3 more times) while it is not marked.
const rang = {};
function reminderTick() {
  if (!S.profile || !S.meds.length) return;
  const now = Date.now(), again = [];
  for (const d of dosesFor(today())) {
    const st = statusOf(d); if (st !== 'dueNow' && st !== 'missed') continue;
    const [h, mi] = d.time.split(':').map(Number), due = new Date(); due.setHours(h, mi, 0, 0);
    if (now < due.getTime() || now - due.getTime() > 45 * 6e4) continue;
    const k = S.active + today() + d.key, r = rang[k] || { n: 0, at: 0 };
    if (r.n === 0 || (r.n < 4 && now - r.at >= 10 * 6e4)) {
      if (!again.length || r.n > 0) again.push([d, r.n]); rang[k] = { n: r.n + 1, at: now };
    }
  }
  if (!again.length) return;
  chime(); const rep = again.filter(([, n]) => n > 0).map(([d]) => d);
  if (rep.length) toast('🔔 ' + t('remindAgain', { med: rep.map(d => d.med.name).join(', '), time: fmtTime(rep[0].time) }));
  if (route() === 'today' && document.getElementById('sheet').hidden) render();
}
setInterval(reminderTick, 20000);
setInterval(() => { if (['today', 'family', 'home'].includes(route()) && document.getElementById('sheet').hidden) render(); }, 60000);

render();
