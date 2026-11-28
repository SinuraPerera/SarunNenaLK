import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, ShieldCheck, Radio, AlertTriangle, Eye, Activity, 
  BellRing, Volume2, Sun, Zap, HelpCircle, Flame, Plus, Trash2 
} from 'lucide-react';
import { Language } from './types';

interface PerimeterSensor {
  id: string;
  name: string;
  location: string;
  type: 'Infrared' | 'Seismic' | 'ChilliFence' | 'Acoustic';
  status: 'Active' | 'Triggered' | 'Offline';
  battery: number;
}

interface PlantSecurityProps {
  language: Language;
}

export interface PestDiseaseRecord {
  id: string;
  name: { en: string; si: string; ta: string };
  scientificName: string;
  crop: { en: string; si: string; ta: string };
  symptoms: { en: string; si: string; ta: string };
  organicControls: { en: string; si: string; ta: string };
  chemicalControls: { en: string; si: string; ta: string };
  preventativeRegimes: { en: string; si: string; ta: string };
  riskLevel: 'HIGH' | 'MEDIUM';
}

export const PESTS_DATABASE: PestDiseaseRecord[] = [
  {
    id: 'pest-1',
    name: {
      en: 'Paddy Brown Planthopper (BPH)',
      si: 'වී දුඹුරු පැල මැක්කා',
      ta: 'நெல் பழுப்பு இலைப்பேன் (BPH)'
    },
    scientificName: 'Nilaparvata lugens',
    crop: { en: 'Paddy / Rice', si: 'වී වගාව', ta: 'நெல்' },
    riskLevel: 'HIGH',
    symptoms: {
      en: 'Insects feed in large clusters at the base of paddy stems. Sucking of plant sap causes yellowing, followed by rapid browning and dry circles of dead plants known as "hopper burn".',
      si: 'කෘමීන් වී කඳන් පාමුල විශාල වශයෙන් එක්රැස් වී යුෂ උරා බොයි. පත්‍ර කහ පැහැයට හැරී පසුව කෙත් යාය කහ-දුඹුරු පැහැ වී මුළුමනින්ම වියළී යන "හොපර් බර්න්" (Hopper Burn) තත්ත්වය ඇතිවේ.',
      ta: 'பூச்சிகள் நெற்பயிரின் அடிப்பகுதியில் கூட்டமாக அமர்ந்து சாற்றை உறிஞ்சும். இதனால் இலைகள் மஞ்சளாகி, பின்னர் வேகமாக காய்ந்துபோகும் "ஹொப்பர் பேர்ன்" (Hopper Burn) நிலை ஏற்படும்.'
    },
    organicControls: {
      en: 'Drain all standing water from the paddy field for 3-4 days to break their feeding cycle. Release natural predators such as wolf spiders, mirid bugs, and ladybugs. Spray neem seed kernel extract (NSKE 5%) or 3% neem oil directly at the base of stems.',
      si: 'කෘමීන්ගේ ආහාර චක්‍රය බිඳ දැමීම සඳහා කුඹුරේ ඇති ජලය දින 3-4 ක් සම්පූර්ණයෙන්ම වඩවා හරින්න. කුඹුරු මකුළුවන් සහ කොළ පණුවන් වැනි ස්වභාවික විලෝපිකයන් මුදාහරින්න. කොහොඹ ඇට සාරය (NSKE 5%) හෝ 3% කොහොඹ තෙල් කඳන් පාමුලට ඉසින්න.',
      ta: 'பூச்சிகளின் உணவுச் சுழற்சியை உடைக்க நெல் வயலில் உள்ள தேங்கிய நீரை 3-4 நாட்களுக்கு முழுமையாக வடிகட்டவும். ஓநாய் சிலந்திகள் மற்றும் லேடிபக்ஸ் போன்ற இயற்கை எதிரிகளை வயலில் விடவும். வேப்பங்கொட்டை சாறு (NSKE 5%) அல்லது 3% வேப்ப எண்ணெயை தண்டுப் பகுதியில் தெளிக்கவும்.'
    },
    chemicalControls: {
      en: 'Apply approved systemic insecticides recommended by the Department of Agriculture, such as Pymetrozine 50% WG or Dinotefuran 20% SG, at the early stages of infestation.',
      si: 'කෘෂිකර්ම දෙපාර්තමේන්තුව නිර්දේශ කරන ලද පයිමෙට්‍රොසින් (Pymetrozine 50% WG) හෝ ඩිනෝටෙෆියුරන් (Dinotefuran 20% SG) වැනි කෘමිනාශක මුල් අවධියේදීම යොදන්න.',
      ta: 'விவசாயத் திணைக்களத்தால் அங்கீகரிக்கப்பட்ட பைமெட்ரோசின் (Pymetrozine 50% WG) அல்லது டினோடெபுரான் (Dinotefuran 20% SG) போன்ற முறையான பூச்சிக்கொல்லிகளை தொடக்க நிலையிலேயே தெளிக்கவும்.'
    },
    preventativeRegimes: {
      en: 'Maintain proper plant spacing (20cm x 15cm) to allow solar penetration and wind aeration. Avoid excess application of nitrogenous fertilizers.',
      si: 'සූර්යාලෝකය සහ සුළං සංසරණය ලැබීමට හැකිවන පරිදි නිසි ශාක පරතරයක් (සෙ.මී. 20 x සෙ.මී. 15) පවත්වා ගන්න. නයිට්‍රජන් පොහොර අධික ලෙස යෙදීමෙන් වළකින්න.',
      ta: 'சூரிய ஒளி மற்றும் காற்று சுழற்சியை அனுமதிக்க முறையான பயிர் இடைவெளியை (20cm x 15cm) பேணவும். அதிகப்படியான நைட்ரஜன் உரங்களைப் பயன்படுத்துவதைத் தவிர்க்கவும்.'
    }
  },
  {
    id: 'pest-2',
    name: {
      en: 'Rice Blast',
      si: 'වී කුඩු රෝගය (Rice Blast)',
      ta: 'நெல் குலை நோய் (Rice Blast)'
    },
    scientificName: 'Pyricularia oryzae',
    crop: { en: 'Paddy / Rice', si: 'වී වගාව', ta: 'நெல்' },
    riskLevel: 'HIGH',
    symptoms: {
      en: 'Diamond or spindle-shaped lesions on leaves with gray or whitish centers and reddish-brown borders. Lesions can also appear on nodes and necks, causing heads to fall over.',
      si: 'පත්‍ර මත දියමන්ති හෝ කතිර හැඩැති ලප ඇතිවන අතර, ඒවායේ මැද අළු හෝ සුදු පැහැවන අතර දාර රතු-දුඹුරු පැහැ වේ. මෙම ලප පත්‍ර පුරුක් මත ද ඇතිවිය හැක.',
      ta: 'இலைகளில் சாம்பல் அல்லது வெள்ளை நிற மையப்பகுதியும், சிவப்பு-பழுப்பு நிற ஓரங்களையும் கொண்ட வைர வடிவிலான புள்ளிகள் தோன்றும்.'
    },
    organicControls: {
      en: 'Apply compost or organic silica supplements to strengthen plant cell walls. Spray liquid seaweed extract or compost tea. Ensure fields are not water-stressed.',
      si: 'ශාක සෛල බිත්ති ශක්তিමත් කිරීම සඳහා කොම්පෝස්ට් හෝ කාබනික සිලිකා අතිරේක යොදන්න. මුහුදු පැලෑටි සාරය හෝ කොම්පෝස්ට් තේ ඉසින්න.',
      ta: 'தாவர செல் சுவர்களை வலுப்படுத்த மட்கிய உரம் அல்லது கரிம சிலிக்கா சத்துக்களைப் பயன்படுத்தவும். கடல்பாசி சாறு தெளிக்கவும்.'
    },
    chemicalControls: {
      en: 'Use systemic fungicides recommended by the Rice Research and Development Institute (RRDI) such as Tricyclazole 75% WP, Isoprothiolane 40% EC, or Kasugamycin under controlled dosages.',
      si: 'වී පර්යේෂණ හා සංවර්ධන ආයතනය (RRDI) නිර්දේශ කරන ට්‍රයිසයික්ලසෝල් (Tricyclazole 75% WP) හෝ අයිසොප්‍රොතියෝලේන් (Isoprothiolane 40% EC) වැනි දිලීර නාශක නියමිත මාත්‍රාවලින් යොදන්න.',
      ta: 'நெல் ஆராய்ச்சி மற்றும் மேம்பாட்டு நிறுவனத்தால் (RRDI) பரிந்துரைக்கப்பட்ட ட்ரைசைக்ளசோல் (Tricyclazole 75% WP) அல்லது ஐசோப்ரோதியோலேன் (Isoprothiolane 40% EC) போன்ற பூஞ்சைக் கொல்லிகளைப் பயன்படுத்தவும்.'
    },
    preventativeRegimes: {
      en: 'Avoid high dosages of chemical nitrogen. Treat seed paddy before sowing. Burn infected straw residues after harvest to prevent fungal spores from overwintering in the soil.',
      si: 'අධික ලෙස කෘතිම නයිට්‍රජන් පොහොර යෙදීමෙන් වළකින්න. සිටුවීමට පෙර බීජ වී දිලීර නාශක ප්‍රතිකාරයකට ලක් කරන්න. අස්වැන්න නෙලීමෙන් පසු ආසාදිත පිදුරු පුළුස්සා විනාශ කරන්න.',
      ta: 'அதிக நைட்ரஜன் பயன்பாட்டைத் தவிர்க்கவும். விதைப்பதற்கு முன் விதைகளை நேர்த்தி செய்யவும். நோய் பரப்பும் பூஞ்சை வித்திகளை அழிக்க அறுவடைக்குப் பின் வைக்கோலை அப்புறப்படுத்தவும்.'
    }
  },
    {
    id: 'pest-3',
    name: {
      en: 'Tea Blister Blight',
      si: 'තේ බ්ලිස්ටර් බ්ලයිට් රෝගය',
      ta: 'தேயிலை கொப்புளம் நோய்'
    },
    scientificName: 'Exobasidium vexans',
    crop: { en: 'Tea', si: 'තේ වගාව', ta: 'தேயிலை' },
    riskLevel: 'MEDIUM',
    symptoms: {
      en: 'Translucent, pale-green spots appear on young tea leaves. The spot indents to form a concave "blister" on the upper leaf surface, with white powdery spore masses covering the lower leaf side.',
      si: 'ළපටි තේ දළු මත පාරභාසක, ලා කොළ පැහැති ලප ඇතිවේ. පසුව පත්‍රයේ උඩු පැත්තේ අවතල "බුබුලක්" සාදන අතර, යටි පැත්ත සුදු පැහැති දිලීර කුඩු (Blisters) වලින් වැසී යයි.',
      ta: 'இளம் தேயிலைகளில் வெளிர் பச்சை புள்ளிகள் தோன்றும். இலையின் மேல் பகுதி குழிந்து கொப்புளமாக மாறும், இலையின் கீழ் பகுதியில் சாம்பல் நிற வித்திகள் காணப்படும்.'
    },
    organicControls: {
      en: 'Prune overhanging shade trees (Albizia, Gliricidia) to allow sunlight penetration. Ensure proper air circulation. Spray sulfur or botanical bio-fungicides.',
      si: 'හිරು එළිය වගාවට ලැබීම සඳහා උඩින් ඇති සෙවණ ගස් (ඇල්බීසියා, ග්ලිරිසීඩියා) කපා දමන්න. නිසි වාතාශ්‍රය පවත්වා ගන්න. සල්ෆර් අඩංගු කාබනික දිලීර නාශක ඉසින්න.',
      ta: 'நிழல் தரும் மரங்களை (அல்பிசியா, கிளைரிசிடியா) கத்தரித்து சூரிய ஒளி படுமாறு செய்யவும். முறையான காற்று சுழற்சியை உறுதிப்படுத்தவும். கந்தகம் அல்லது தாவர பூஞ்சைக் கொல்லிகளைத் தெளிக்கவும்.'
    },
    chemicalControls: {
      en: 'Apply copper-based fungicides such as Copper Oxychloride 50% WP or systemic options like Hexaconazole 5% EC at recommended intervals during the monsoon period.',
      si: 'මෝසම් කාලසීමාව තුළ තඹ අඩංගු දිලීර නාශක (Copper Oxychloride 50% WP) හෝ හෙක්සකොනසෝල් (Hexaconazole 5% EC) වැනි දිලීර නාශක නියමිත කාල පරතරයකින් යොදන්න.',
      ta: 'பருவமழைக் காலத்தில் செப்பு அடிப்படையிலான பூஞ்சைக் கொல்லிகளான காப்பர் ஆக்ஸிகுளோரைடு (Copper Oxychloride 50% WP) அல்லது ஹெக்சகோனசோல் (Hexaconazole 5% EC) போன்ற பூஞ்சைக் கொல்லிகளைப் பயன்படுத்தவும்.'
    },
    preventativeRegimes: {
      en: 'Maintain a strict plucking round of 7 days to remove young leaves before the fungus can complete its life cycle. Plant shade trees at correct density.',
      si: 'දිලීරයේ ජීවන චක්‍රය සම්පූර්ණ වීමට පෙර දළු නෙලීම සඳහා දින 7 ක දැඩි දළු නෙලීමේ වටයක් පවත්වා ගන්න. සෙවණ ගස් නිසි ඝනත්වයකින් සිටුවන්න.',
      ta: 'பூஞ்சையின் வாழ்க்கைச் சுழற்சி முடிவதற்குள் இளம் இலைகளை அகற்ற 7 நாட்கள் கொண்ட கடுமையான பறிப்பு சுழற்சியைப் பேணவும். சரியான அடர்த்தியில் நிழல் மரங்களை நடவும்.'
    }
  },
  {
    id: 'pest-4',
    name: {
      en: 'Coconut Rhinoceros Beetle',
      si: 'පොල් කුරුමිණි හානිය (Rhinoceros Beetle)',
      ta: 'தென்னை காண்டாமிருக வண்டு'
    },
    scientificName: 'Oryctes rhinoceros',
    crop: { en: 'Coconut', si: 'පොල් වගාව', ta: 'தென்னை' },
    riskLevel: 'HIGH',
    symptoms: {
      en: 'Geometric V-shaped cuts on newly emerging fronds. Bored holes with dry coconut fibers/chewed tissues inside the crown or at the base of young palm crowns.',
      si: 'අලුතින් මතුවන පොල් අතු මත "V" හැඩැති කැපුම් දැකගත හැකිය. ගොබය ආශ්‍රිතව හෝ ළපටි පැළෑටිවල කඳ බඳ පාමුල වියළි පොල් කෙඳි සහිත විදින ලද සිදුරු දැකගත හැකිය.',
      ta: 'புதிதாக வெளிவரும் தென்னை ஓலைகளில் "V" வடிவ வடிவியல் வெட்டுக்கள் காணப்படும். இளம் தென்னங்கன்றுகளின் குருத்துப் பகுதியில் துளைகளும் சக்கைகளும் காணப்படும்.'
    },
    organicControls: {
      en: 'Extract beetles from crowns using an iron hook. Apply castor cake suspension or Metarhizium anisopliae fungus to breeding sites.',
      si: 'යකඩ කූරක් ආධාරයෙන් කුරුමිණියන් ඇද ඉවත් කරන්න. එඬරු පුන්නක්කු ද්‍රාවණය හෝ මෙටාරයිසියම් දිලීරය බෝවන ස්ථානවලට යොදන්න.',
      ta: 'இரும்பு கம்பியைப் பயன்படுத்தி வண்டுகளை வெளியே எடுக்கவும். ஆமணக்கு புண்ணாக்கு கரைசல் அல்லது மெட்டாரைசியம் பூஞ்சையைப் பயன்படுத்தவும்.'
    },
    chemicalControls: {
      en: 'Place 2-3 naphthalene balls inside the leaf axils and cover with sand, or apply carbofuran granules under guidance.',
      si: 'පොල් අතු කිහිලි තුළට නෙප්තලීන් බෝල 2-3 බැගින් දමා වැලි වලින් වසන්න, නැතහොත් කාබෝෆියුරාන් යොදන්න.',
      ta: 'இலை இடுக்குகளில் அந்துருண்டைகளை வைத்து மணலால் மூடவும் அல்லது பரிந்துரைக்கப்பட்ட பூச்சிக்கொல்லிகளைப் பயன்படுத்தவும்.'
    },
    preventativeRegimes: {
      en: 'Strictly clear dead, decaying coconut trunks and stump residues within 100 meters, as they serve as primary breeding sites. Introduce organic cover crop cover to soil.',
      si: 'ප්‍රධාන බෝවන ස්ථාන වන මියගිය සහ කුණුවන පොල් කඳන් මෙන්ම කඳන් කොටස් මීටර් 100 ක් ඇතුළත වහාම ඉවත් කර විනාශ කරන්න. පසෙහි කාබනික ආවරණ බෝග වගා කරන්න.',
      ta: 'முதன்மை இனப்பெருக்க இடங்களாக விளங்கும் காய்ந்த தென்னை மரத்துண்டுகளை 100 மீட்டருக்குள் அப்புறப்படுத்தவும். நிலத்தில் கரிம மூடாக்கு பயிர்களை வளர்க்கவும்.'
    }
  },
{
    id: 'pest-6',
    name: {
      en: 'Chili Thrips & Leaf Curl Complex',
      si: 'මිරිස් කොළ කොඩවීම (Thrips & Mites)',
      ta: 'மிளகாய் இலைப்பேன் மற்றும் இலை சுருட்டல்'
    },
    scientificName: 'Scirtothrips dorsalis / Polyphagotarsonemus latus',
    crop: { en: 'Chili', si: 'මිරිස් වගාව', ta: 'மிளகாய்' },
    riskLevel: 'HIGH',
    symptoms: {
      en: 'Upward curling and boat-shaping of leaves (caused by Thrips) or downward leaf curling with elongated, inverted dark-green puckered surfaces (caused by Mites). Stunted plant growth with brittle leaves.',
      si: 'පත්‍ර ඉහළට හැරී ඔරු හැඩයක් ගැනීම (පැල මැක්කන් නිසා) හෝ පත්‍ර යටට නැමී දික්වී ගැට ගැසුණු තද කොළ පැහැයක් ගැනීම (මකුණන් නිසා). ශාකයේ වර්ධනය බාල වී පත්‍ර බිඳෙනසුලු වේ.',
      ta: 'இலைகள் மேல்நோக்கி படகு போல சுருளுதல் (இலைப்பேன் காரணமாக) அல்லது இலைகள் கீழ்நோக்கி சுருண்டு தடிமனாக மாறுதல் (சிலந்தி வண்டு காரணமாக). செடிகள் வளர்ச்சி குன்றி இலைகள் உடைந்துபோகும்.'
    },
    organicControls: {
      en: 'Grow 4 boundary rows of tall barrier crops like Maize or Sorghum around the chili plot to block incoming vectors. Spray home-made tobacco-decoction soap emulsion or ginger-garlic-chili soap mixture early morning.',
      si: 'කෘමීන් පැමිණීම වැළැක්වීම සඳහා මිරිස් පාත්තිය වටා බඩඉරිඟු හෝ සෝගම් වැනි උස බෝග පේළි 4 ක් වගා කරන්න. නිවසේදීම සාදාගත් දුම්කොළ සබන් දියරය හෝ ඉඟුරු-සුදුලූණු-මිරිස් දියරය උදෑසන කාලයේදී ඉසින්න.',
      ta: 'பூச்சிகள் பரவாமல் தடுக்க மிளகாய்ப் பயிரைச் சுற்றி சோளம் அல்லது கம்பு போன்ற உயரமான பயிர்களை 4 வரிசைகளில் எல்லையாக வளர்க்கவும். அதிகாலையில் புகையிலைக் கரைசல் அல்லது இஞ்சி-பூண்டு-மிளகாய் சோப்புக் கரைசலைத் தெளிக்கவும்.'
    },
    chemicalControls: {
      en: 'Spray approved target selective insecticides such as Spinetoram 25% WG, Abamectin 1.8% EC, or Acetamiprid 20% SP during peak vector counts under agricultural extension officer guidance.',
      si: 'කෘමි ගහනය වැඩි අවස්ථාවලදී කෘෂිකර්ම උපදේශකගේ උපදෙස් මත ස්පිනෙටෝරම් (Spinetoram 25% WG), ඇබමෙටින් (Abamectin 1.8% EC) හෝ ඇසිටැමිප්‍රිඩ් (Acetamiprid 20% SP) වැනි අනුමත කෘමිනාශක ඉසින්න.',
      ta: 'விவசாய அதிகாரியின் ஆலோசனையின் கீழ் ஸ்பினெடோரம் (Spinetoram 25% WG) அல்லது அபாமெக்டின் (Abamectin 1.8% EC) போன்ற பூச்சிக்கொல்லிகளைப் பயன்படுத்தவும்.'
    },
    preventativeRegimes: {
      en: 'Place yellow and blue sticky traps (20 traps per acre) at crop height to trap thrips and whiteflies. Avoid monoculture and practice strict crop rotation with legumes.',
      si: 'පැල මැක්කන් සහ සුදු මැස්සන් අල්ලා ගැනීම සඳහා බෝග මට්ටමේ රතු/නිල් ඇලෙන සුළු උගුල් (අක්කරයකට උගුල් 20 ක්) සවි කරන්න. ඒක-බෝග වගාවෙන් මිදී රෝස පවුලේ හෝ රනිල කුලයේ බෝග සමඟ මාරුවෙන් මාරුවට වගා කරන්න.',
      ta: 'இலைப்பேன்களைக் கவர மஞ்சள் மற்றும் நீல நிற ஒட்டும் பொறிகளை (ஏக்கருக்கு 20 பொறிகள்) பயிர் உயரத்தில் வைக்கவும். பயிர் சுழற்சி முறையைப் பின்பற்றவும்.'
    }
  }
];

export default function PlantSecurity({ language }: PlantSecurityProps) {
  const [sensors, setSensors] = useState<PerimeterSensor[]>([
    { id: 's-1', name: 'North Boundary Beam', location: 'Paddy Border A', type: 'Infrared', status: 'Active', battery: 94 },
    { id: 's-2', name: 'Elephant Path Sensor', location: 'Forest Entry point', type: 'Seismic', status: 'Active', battery: 88 },
    { id: 's-3', name: 'South Bio-Chilli Line', location: 'Chena Boundary', type: 'ChilliFence', status: 'Active', battery: 100 },
    { id: 's-4', name: 'Acoustic Sound Horn', location: 'Coconut Nursery West', type: 'Acoustic', status: 'Offline', battery: 12 },
  ]);

  const [activeTab, setActiveTab] = useState<'elephant' | 'pests' | 'biosecurity'>('elephant');
  const [simulatedAlert, setSimulatedAlert] = useState<string | null>(null);
  const [isAlarmActive, setIsAlarmActive] = useState(false);
  const [soundMode, setSoundMode] = useState<'disabled' | 'bee' | 'horn' | 'chilli'>('disabled');

  const [newSensorName, setNewSensorName] = useState('');
  const [newSensorType, setNewSensorType] = useState<'Infrared' | 'Seismic' | 'ChilliFence' | 'Acoustic'>('Infrared');
  const [newSensorLoc, setNewSensorLoc] = useState('');

  const [pestSearch, setPestSearch] = useState('');
  const [pestCropFilter, setPestCropFilter] = useState('All');
  const [selectedPestId, setSelectedPestId] = useState('pest-1');

  const tSec = {
    en: {
      title: "Crop Security & Elephant Protection Hub",
      subtitle: "Deploy virtual tripwires, bio-fencing alerts, and dynamic deterrent schedules to protect crops from wild elephants and regional plant pathogens.",
      elephantTitle: "🐘 Human-Elephant Conflict Deterrents",
      pestTitle: "🐛 District Pest & Disease Outbreaks",
      bioTitle: "🧬 Farm Biosecurity Protocol",
      statusActive: "Active",
      statusTriggered: "INTRUSION DETECTED",
      statusOffline: "Offline",
      battery: "Battery",
      simulateIntrusion: "Simulate Elephant Entry",
      resetSystem: "Reset Security System",
      soundActive: "Sonic Deterrent Sound Active:",
      soundBee: "🐝 High-Frequency Honeybee Swarm Acoustic Stream",
      soundHorn: "📯 High-Decibel Air Horn Deterrent",
      soundChilli: "🌶️ Chilli-Smoke Thermal Dispenser Active",
      soundDisabled: "Muted / Stanby",
      borderTitle: "Active Crop Boundary Sensors",
      addSensor: "Add Border Sensor",
      sensorName: "Sensor Label Name",
      sensorType: "Sensor Type",
      sensorLoc: "Location Field",
      dangerZone: "Conflict Hotspot Alert",
      dangerZoneDesc: "Anuradhapura and Polonnaruwa regional coordinators reported heavy elephant movements near jungle corridors. Keep solar lights active.",
      pestStatus: "Crop Epidemic Warnings",
      pestArmyworm: "🍂 Fall Armyworm (Sena Catterpillar)",
      pestArmywormDesc: "Infestation alert in Kurunegala district. Recommend immediate localized neem-bio-pesticide spray and barrier weeding.",
      pestRiceBlast: "🌾 Rice Blast (Pyricularia oryzae)",
      pestRiceBlastDesc: "Spreading rapidly under humid intermediate monsoon winds in Matale. Avoid excessive synthetic nitrogen.",
      pestThrips: "🌶️ Green Chilli Thrips",
      pestThripsDesc: "Dry winds in Jaffna have increased thrips counts. Apply tobacco decoction soap mixture early morning.",
    },
    si: {
      title: "බෝග ආරක්ෂණය සහ අලි-මිනිස් ගැටුම් කළමනාකරණය",
      subtitle: "වන අලින්ගෙන් සහ වසංගත රෝගවලින් වගාවන් ආරක්ෂා කිරීම සඳහා ස්මාර්ට් ආරක්ෂක පද්ධති, වැටවල් සහ ශබ්ද තරංග පාලනය.",
      elephantTitle: "🐘 අලි-මිනිස් ගැටුම් නිරාකරණ මෙවලම්",
      pestTitle: "🐛 දිස්ත්‍රික් පළිබෝධ සහ රෝග ව්‍යාප්තිය",
      bioTitle: "🧬 ගොවිපල ජෛව ආරක්ෂණ ප්‍රොටෝකෝලය",
      statusActive: "ක්‍රියාකාරී",
      statusTriggered: "අලි ඇතුළු වීමක් හඳුනාගෙන ඇත!",
      statusOffline: "නොබැඳි (Offline)",
      battery: "බැටරිය",
      simulateIntrusion: "වන අලි ඇතුළුවීමක් අනුකරණය කරන්න",
      resetSystem: "ආරක්ෂණ පද්ධතිය යළි පිහිටුවන්න",
      soundActive: "ධ්වනි විකර්ෂණ ශබ්දය ක්‍රියාත්මකයි:",
      soundBee: "🐝 මී මැසි රංචු කෘතිම ධ්වනි තරංගය (Honeybee Acoustic)",
      soundHorn: "📯 අධි-සංඛ්‍යාත කෝච්චි හෝන් ශබ්දය (High-Decibel Horn)",
      soundChilli: "🌶️ මිරිස් දුම් තාප විසුරුම ක්‍රියාත්මකයි",
      soundDisabled: "නිහඬයි / සූදානම් මට්ටම",
      borderTitle: "ක්‍රියාකාරී බෝග සීමා සංවේදක",
      addSensor: "නව සංවේදකයක් එක් කරන්න",
      sensorName: "සංවේදකයේ නම",
      sensorType: "සංවේදක වර්ගය",
      sensorLoc: "ස්ථානය / කුඹුර",
      dangerZone: "අලි ගැටුම් අවදානම් කලාපීය නිවේදනය",
      dangerZoneDesc: "අනුරාධපුර සහ පොළොන්නරුව ප්‍රදේශවල වනාන්තර සීමා ආසන්නයේ වන අලි සංක්‍රමණය වීම් වාර්තා වී ඇත. සූර්ය බලශක්ති ලාම්පු ක්‍රියාත්මකව තබන්න.",
      pestStatus: "බෝග වසංගත අනතුරු ඇඟවීම්",
      pestArmyworm: "🍂 සේනා දළඹු වසංගතය (Sena Caterpillar)",
      pestArmywormDesc: "කුරුණෑගල දිස්ත්‍රික්කයේ ව්‍යාප්තියක් පවතී. වහාම දේශීය කොහොඹ නිස්සාරණය සහ බෝග බාධක පවත්වා ගන්න.",
      pestRiceBlast: "🌾 වී කුඩු රෝගය (Rice Blast)",
      pestRiceBlastDesc: "මාතලේ ප්‍රදේශයේ අතරමැදි සුළං සමඟ ශීඝ්‍රයෙන් පැතිරේ. අධික ලෙස කෘතිම නයිට්‍රජන් පොහොර යෙදීමෙන් වළකින්න.",
      pestThrips: "🌶️ මිරිස් කොළ කොඩවීම (Thrips)",
      pestThripsDesc: "යාපනය ප්‍රදේශයේ වියළි සුළං හේතුවෙන් කොඩවීම් වාර්තා වේ. උදෑසන කාලයේදී දුම්කොළ සබන් මිශ්‍රණය ඉසින්න.",
    },
    ta: {
      title: "பயிர் பாதுகாப்பு மற்றும் யானை மேலாண்மை மையம்",
      subtitle: "காட்டு யானைகள் மற்றும் தாவர நோய்க்கிருமிகளிடமிருந்து பயிர்களைப் பாதுகாக்க மெய்நிகர் கம்பி எச்சரிக்கைகள் மற்றும் உயிரியல் வேலி அமைப்புகள்.",
      elephantTitle: "🐘 மனித-யானை மோதல் தடுப்பு முறைகள்",
      pestTitle: "🐛 மாவட்ட பூச்சி மற்றும் நோய் பரவல்",
      bioTitle: "🧬 பண்ணை பயிர் பாதுகாப்பு நெறிமுறை",
      statusActive: "செயலில் உள்ளது",
      statusTriggered: "யானை ஊடுருவல் கண்டறியப்பட்டது!",
      statusOffline: "செயலிழந்துள்ளது",
      battery: "மின்கலம்",
      simulateIntrusion: "யானை ஊடுருவலை உருவகப்படுத்து",
      resetSystem: "பாதுகாப்பு அமைப்பை மீட்டமை",
      soundActive: "ஒலி தடுப்பு முறை செயலில் உள்ளது:",
      soundBee: "🐝 தேனீ கூட்டம் ஒலி அலைபெருக்கி",
      soundHorn: "📯 அதி-ஒலி காற்று ஹார்ன் எச்சரிக்கை",
      soundChilli: "🌶️ மிளகாய் புகை உமிழ்ப்பான் செயலில் உள்ளது",
      soundDisabled: "செயலிழந்துள்ளது / காத்திருப்பு",
      borderTitle: "செயலில் உள்ள பயிர் எல்லை சென்சார்கள்",
      addSensor: "புதிய சென்சாரைச் சேர்க்க",
      sensorName: "சென்சார் பெயர்",
      sensorType: "சென்சார் வகை",
      sensorLoc: "இடம் / வயல்",
      dangerZone: "யானை மோதல் எச்சரிக்கை வலயங்கள்",
      dangerZoneDesc: "அனுராதபுரம் மற்றும் பொலன்னறுவை காட்டுப் பகுதிகளில் யானைகளின் நடமாட்டம் அதிகரித்துள்ளது. சோலார் விளக்குகளை எரிய விடுங்கள்.",
      pestStatus: "பயிர் தொற்றுநோய் எச்சரிக்கைகள்",
      pestArmyworm: "🍂 படைப்புழு தொற்று (Sena Caterpillar)",
      pestArmywormDesc: "குருநாகல் மாவட்டத்தில் வேகமாகப் பரவுகிறது. வேப்ப எண்ணெய் கரைசல் மற்றும் தடுப்பு களைகளை உடனே மேற்கொள்ளவும்.",
      pestRiceBlast: "🌾 நெல் குலை நோய் (Rice Blast)",
      pestRiceBlastDesc: "மாத்தளையில் ஈரப்பதக் காற்று காரணமாகப் பரவுகிறது. அதிகப்படியான செயற்கை நைட்ரஜன் உரங்களைத் தவிர்க்கவும்.",
      pestThrips: "🌶️ பச்சை மிளகாய் இலைப்பேன்",
      pestThripsDesc: "யாழ்ப்பாணத்தில் வறண்ட காற்று காரணமாக இலைப்பேன் தாக்கம் அதிகரித்துள்ளது. புகையிலை சோப்புக் கரைசலை அதிகாலையில் தெளிக்கவும்.",
    }
  };

  const t = tSec[language] || tSec.en;

  const handleSimulate = () => {
    // Pick s-2 (Elephant Path Sensor) and set it to triggered
    setSensors(prev => prev.map(s => s.id === 's-2' ? { ...s, status: 'Triggered' } : s));
    setSimulatedAlert("⚠️ [ALERT] Seismic Border Sensor 's-2' registered high ground frequencies (approx. 4.2 tons dynamic pressure). Forestry corridors notified.");
    setIsAlarmActive(true);
    setSoundMode('bee'); // Bees deter elephants best!
  };

  const handleReset = () => {
    setSensors(prev => prev.map(s => s.status === 'Triggered' ? { ...s, status: 'Active' } : s));
    setSimulatedAlert(null);
    setIsAlarmActive(false);
    setSoundMode('disabled');
  };

  const handleAddSensor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSensorName || !newSensorLoc) return;
    const newS: PerimeterSensor = {
      id: `s-${Date.now()}`,
      name: newSensorName,
      location: newSensorLoc,
      type: newSensorType,
      status: 'Active',
      battery: 100
    };
    setSensors([...sensors, newS]);
    setNewSensorName('');
    setNewSensorLoc('');
  };

  const handleDeleteSensor = (id: string) => {
    setSensors(prev => prev.filter(s => s.id !== id));
  };

  const filteredPests = PESTS_DATABASE.filter((pest) => {
    const nameStr = (pest.name[language] || pest.name.en).toLowerCase();
    const cropStr = (pest.crop[language] || pest.crop.en).toLowerCase();
    const symptomsStr = (pest.symptoms[language] || pest.symptoms.en).toLowerCase();
    const scientificStr = pest.scientificName.toLowerCase();
    const searchLower = pestSearch.toLowerCase();
    
    const matchesSearch = nameStr.includes(searchLower) || 
                          cropStr.includes(searchLower) || 
                          symptomsStr.includes(searchLower) ||
                          scientificStr.includes(searchLower);
                          
    if (pestCropFilter === 'All') return matchesSearch;
    return matchesSearch && pest.crop.en.toLowerCase().includes(pestCropFilter.toLowerCase());
  });

  const currentPest = PESTS_DATABASE.find(p => p.id === selectedPestId) || PESTS_DATABASE[0];

  return (
    <div className="space-y-6" id="plant-security-section">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500/10 via-amber-500/5 to-transparent p-6 rounded-3xl border border-red-500/20 shadow-sm">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h3 className="text-2xl font-sans font-black text-gray-900 flex items-center gap-2">
              <ShieldAlert className="h-7 w-7 text-red-600 animate-pulse" />
              <span>{t.title}</span>
            </h3>
            <p className="text-sm text-gray-600 max-w-2xl leading-relaxed">
              {t.subtitle}
            </p>
          </div>
          <div className="flex space-x-2">
            {!isAlarmActive ? (
              <button
                onClick={handleSimulate}
                className="bg-red-600 hover:bg-red-700 text-white font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-transform hover:scale-[1.02] flex items-center space-x-1.5 cursor-pointer"
              >
                <span>🐘</span>
                <span>{t.simulateIntrusion}</span>
              </button>
            ) : (
              <button
                onClick={handleReset}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition-transform hover:scale-[1.02] flex items-center space-x-1.5 cursor-pointer animate-bounce"
              >
                <span>✅</span>
                <span>{t.resetSystem}</span>
              </button>
            )}
          </div>
        </div>

        {/* Dynamic Alarm Banner */}
        {isAlarmActive && (
          <div className="mt-4 bg-red-600 text-white p-4 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-2 border-red-400 animate-pulse">
            <div className="flex items-start space-x-3">
              <BellRing className="h-6 w-6 shrink-0 text-white animate-bounce mt-1" />
              <div>
                <h4 className="text-sm font-black font-sans uppercase tracking-wider">⚠️ EMERGENCY ELEPHANT INTRUSION WARNING</h4>
                <p className="text-xs text-red-100 font-semibold mt-0.5 leading-relaxed">{simulatedAlert}</p>
              </div>
            </div>
            <div className="bg-red-950/40 border border-red-400 px-3.5 py-1.5 rounded-xl text-center shrink-0">
              <span className="block text-[9px] font-bold text-red-200 uppercase tracking-widest">{t.soundActive}</span>
              <span className="text-[11px] font-black">{soundMode === 'bee' ? t.soundBee : soundMode === 'horn' ? t.soundHorn : t.soundChilli}</span>
            </div>
          </div>
        )}
      </div>

      {/* Sub tabs selector */}
      <div className="flex bg-slate-950/60 p-1 rounded-2xl border border-white/5 max-w-lg animate-fade-in">
        <button
          onClick={() => setActiveTab('elephant')}
          className={`flex-1 py-2 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'elephant'
              ? 'bg-red-500/10 text-red-400 shadow-sm border border-red-500/20'
              : 'text-slate-400 hover:text-[#FAF7F2]'
          }`}
        >
          <span>🐘</span>
          <span>{t.elephantTitle.split(' ')[1]}</span>
        </button>
        <button
          onClick={() => setActiveTab('pests')}
          className={`flex-1 py-2 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'pests'
              ? 'bg-amber-500/10 text-amber-400 shadow-sm border border-amber-500/20'
              : 'text-slate-400 hover:text-[#FAF7F2]'
          }`}
        >
          <span>🐛</span>
          <span>{t.pestTitle.split(' ')[1]}</span>
        </button>
        <button
          onClick={() => setActiveTab('biosecurity')}
          className={`flex-1 py-2 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'biosecurity'
              ? 'bg-emerald-500/10 text-emerald-400 shadow-sm border border-emerald-500/20'
              : 'text-slate-400 hover:text-[#FAF7F2]'
          }`}
        >
          <span>🧬</span>
          <span>{t.bioTitle.split(' ')[1]}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {activeTab === 'elephant' && (
          <>
            {/* Sensor Network List (Left 7 Cols) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <div className="flex items-center space-x-2">
                    <Radio className="h-5 w-5 text-red-600" />
                    <h4 className="text-sm font-black text-gray-950">{t.borderTitle} ({sensors.length})</h4>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-50"></span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sensors.map((s) => (
                    <div 
                      key={s.id} 
                      className={`p-4 rounded-2xl border transition-all flex flex-col justify-between ${
                        s.status === 'Triggered' 
                          ? 'bg-red-50 border-red-300 ring-2 ring-red-500' 
                          : s.status === 'Offline' 
                          ? 'bg-gray-50 border-gray-200' 
                          : 'bg-slate-50/50 hover:bg-slate-50 border-slate-100/80'
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-xs font-black text-gray-950">{s.name}</p>
                          <p className="text-[10px] text-gray-500 font-semibold">{s.location}</p>
                        </div>
                        <button 
                          onClick={() => handleDeleteSensor(s.id)}
                          className="text-gray-400 hover:text-red-600 p-1 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase ${
                          s.status === 'Triggered' 
                            ? 'bg-red-600 text-white animate-pulse' 
                            : s.status === 'Offline' 
                            ? 'bg-gray-200 text-gray-500' 
                            : 'bg-emerald-100 text-[#2E7D32]'
                        }`}>
                          {s.status === 'Triggered' ? t.statusTriggered : s.status === 'Offline' ? t.statusOffline : t.statusActive}
                        </span>
                        
                        <div className="flex items-center space-x-1.5 text-[10px] font-bold text-gray-500">
                          <span className={`h-1.5 w-3 rounded-full ${s.battery > 30 ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                          <span>{t.battery}: {s.battery}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add new sensor form */}
                <form onSubmit={handleAddSensor} className="pt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">{t.sensorName}</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. West Gate Ray"
                      value={newSensorName}
                      onChange={e => setNewSensorName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">{t.sensorType}</label>
                    <select 
                      value={newSensorType}
                      onChange={e => setNewSensorType(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                    >
                      <option value="Infrared">Laser/Infrared Beam</option>
                      <option value="Seismic">Seismic Vibration Pin</option>
                      <option value="ChilliFence">Bio-Chilli Buffer Fence</option>
                      <option value="Acoustic">Acoustic Sound Horn</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">{t.sensorLoc}</label>
                    <div className="flex space-x-1.5">
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Canal Fence"
                        value={newSensorLoc}
                        onChange={e => setNewSensorLoc(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                      />
                      <button 
                        type="submit"
                        className="bg-red-600 hover:bg-red-700 text-white font-black text-xs px-3.5 rounded-xl shadow-md cursor-pointer shrink-0"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-5 rounded-3xl border border-amber-200/60 shadow-md space-y-3.5">
                <div className="flex items-center space-x-2 text-amber-800">
                  <AlertTriangle className="h-5 w-5 animate-bounce" />
                  <h4 className="text-sm font-black uppercase tracking-wide">{t.dangerZone}</h4>
                </div>
                <p className="text-xs text-amber-950 font-medium leading-relaxed">
                  {t.dangerZoneDesc}
                </p>
                <div className="pt-2 border-t border-amber-200 flex flex-col gap-2">
                  <div className="flex items-center space-x-2 text-xs font-bold text-amber-900">
                    <span>💡 Recommended action:</span>
                  </div>
                  <ul className="list-disc list-inside text-[11px] text-amber-800 space-y-1 pl-1">
                    <li>Maintain Chilli-Smoke smoke pots along wild corridors</li>
                    <li>Synchronize flash-light setups at 18:00 daily</li>
                    <li>Submit intrusion records using the Farmer Network</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-md space-y-3.5">
                <h4 className="text-xs font-black text-gray-900 uppercase tracking-widest flex items-center gap-1.5">
                  <Flame className="h-4 w-4 text-orange-500" /> Bio-Fence Active Mitigations
                </h4>
                <div className="space-y-3">
                  <div className="p-3 bg-red-50/50 rounded-2xl border border-red-100 flex items-start space-x-2.5">
                    <span className="text-lg">🌶️</span>
                    <div>
                      <h5 className="text-xs font-bold text-gray-950">Chilli-Infused Rope Fence</h5>
                      <p className="text-[10px] text-gray-500 leading-normal mt-0.5">
                        Grease ropes with engine oil and crushed dried chilli seeds. Elephants have sensitive trunks and avoid this natural barrier entirely.
                      </p>
                    </div>
                  </div>

                  <div className="p-3 bg-emerald-50/40 rounded-2xl border border-emerald-100 flex items-start space-x-2.5">
                    <span className="text-lg">🐝</span>
                    <div>
                      <h5 className="text-xs font-bold text-gray-950">Beehive Hanging Fences</h5>
                      <p className="text-[10px] text-gray-500 leading-normal mt-0.5">
                        Interlink wooden beehives using wire trip cords. Disturbing the wire excites the bees; elephants fear bee stings on sensitive skin and retract safely.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'pests' && (
          <div className="lg:col-span-12 space-y-6">
            {/* Header / Intro */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-md space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-5 w-5 text-amber-600 animate-pulse" />
                  <div>
                    <h4 className="text-sm font-black text-gray-900">{t.pestStatus}</h4>
                    <p className="text-[11px] text-gray-500 font-bold">National Crop Pathology Index & Department of Agriculture Verification Portal</p>
                  </div>
                </div>
                {/* Search / Filter Input */}
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <input
                    type="text"
                    placeholder="Search pest or disease..."
                    value={pestSearch}
                    onChange={(e) => setPestSearch(e.target.value)}
                    className="px-3.5 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white"
                  />
                  <select
                    value={pestCropFilter}
                    onChange={(e) => setPestCropFilter(e.target.value)}
                    className="px-3 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white cursor-pointer"
                  >
                    <option value="All">All Crops</option>
                    <option value="Paddy">Paddy / වී</option>
                    <option value="Tea">Tea / තේ</option>
                    <option value="Coconut">Coconut / පොල්</option>
                    <option value="Chili">Chili / මිරිස්</option>
                  </select>
                </div>
              </div>

              {/* Grid of Pests / Disease Cards on Left, Detailed Treatment Panel on Right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Directory List (5 columns) */}
                <div className="lg:col-span-5 space-y-3 max-h-[500px] overflow-y-auto pr-1">
                  {filteredPests.length === 0 ? (
                    <div className="text-center py-10 text-slate-400 text-xs font-semibold">
                      No pests or diseases match your search.
                    </div>
                  ) : (
                    filteredPests.map((p) => {
                      const isSelected = selectedPestId === p.id;
                      return (
                        <div
                          key={p.id}
                          onClick={() => setSelectedPestId(p.id)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer text-left flex justify-between items-center ${
                            isSelected
                              ? 'bg-amber-500/15 border-amber-500/50 ring-1 ring-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                              : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/15'
                          }`}
                        >
                          <div className="space-y-1">
                            <div className="flex items-center space-x-1.5">
                              <span className="text-xs font-black text-slate-100">{p.name[language] || p.name.en}</span>
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                                p.riskLevel === 'HIGH' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                              }`}>
                                {p.riskLevel}
                              </span>
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold italic">{p.scientificName}</p>
                            <p className="text-[10px] font-semibold text-emerald-400">
                              Host: {p.crop[language] || p.crop.en}
                            </p>
                          </div>
                          <span className="text-slate-400 text-lg">→</span>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Detailed Action Panel (7 columns) */}
                <div className="lg:col-span-7 bg-white/5 border border-white/10 p-5 rounded-3xl space-y-4 shadow-xl">
                  {currentPest ? (
                    <div className="space-y-4 text-left">
                      <div className="border-b border-white/5 pb-3">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h5 className="text-base font-black text-[#FAF7F2]">{currentPest.name[language] || currentPest.name.en}</h5>
                            <p className="text-xs text-slate-400 font-bold italic mt-0.5">{currentPest.scientificName}</p>
                          </div>
                          <span className={`px-2.5 py-1 rounded-xl text-xs font-black font-mono tracking-wider shrink-0 ${
                            currentPest.riskLevel === 'HIGH' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          }`}>
                            {currentPest.riskLevel} ALERT
                          </span>
                        </div>
                      </div>

                      {/* Symptoms */}
                      <div className="space-y-1">
                        <h6 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Symptoms & Damage Pattern</h6>
                        <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/40 p-3.5 rounded-2xl border border-white/5 shadow-inner">
                          {currentPest.symptoms[language] || currentPest.symptoms.en}
                        </p>
                      </div>

                      {/* 1st Defense: Organic */}
                      <div className="space-y-1">
                        <h6 className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                          <span className="text-sm">🍃</span> {language === 'si' ? 'පළමු පියවර: කාබනික උද්භිද වට්ටෝරු' : language === 'ta' ? 'முதல் கட்டம்: கரிம தாவர தயாரிப்புகள்' : '1st Defense: Organic Botanical Prescriptions'}
                        </h6>
                        <p className="text-xs text-emerald-300 leading-relaxed bg-emerald-500/5 p-3.5 rounded-2xl border border-emerald-500/15 shadow-inner">
                          {currentPest.organicControls[language] || currentPest.organicControls.en}
                        </p>
                      </div>

                      {/* Chemical controls */}
                      <div className="space-y-1">
                        <h6 className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                          <span className="text-sm">🧪</span> {language === 'si' ? 'ගොවිජන සේවා අනුමත රසායනික ප්‍රතිකාර' : language === 'ta' ? 'விவசாய திணைக்கள அங்கீகரிக்கப்பட்ட இரசாயனங்கள்' : 'Department-of-Agriculture Approved Chemical Controls'}
                        </h6>
                        <p className="text-xs text-amber-300 leading-relaxed bg-amber-500/5 p-3.5 rounded-2xl border border-amber-500/15 shadow-inner">
                          {currentPest.chemicalControls[language] || currentPest.chemicalControls.en}
                        </p>
                      </div>

                      {/* Long term Preventative */}
                      <div className="space-y-1">
                        <h6 className="text-[10px] font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                          <span className="text-sm">🛡️</span> {language === 'si' ? 'දිගුකාලීන වැළැක්වීමේ ක්‍රමවේද' : language === 'ta' ? 'நீண்ட கால தடுப்பு முறைகள்' : 'Long-Term Preventative Regimes'}
                        </h6>
                        <p className="text-xs text-sky-300 leading-relaxed bg-sky-500/5 p-3.5 rounded-2xl border border-sky-500/15 shadow-inner">
                          {currentPest.preventativeRegimes[language] || currentPest.preventativeRegimes.en}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full py-20 text-slate-400 text-xs">
                      <span className="text-4xl mb-2">🐛</span>
                      Select a pest or disease from the left directory to view verified control protocols.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'biosecurity' && (
          <div className="lg:col-span-12 space-y-4">
            <div className="bg-slate-900/40 rounded-3xl p-6 border border-white/5 shadow-md grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                  <h4 className="text-sm font-black text-slate-100">Pre-Planting Disease Prevention</h4>
                </div>
                <ul className="space-y-3.5 text-xs text-slate-300">
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>Seed Quarantine:</strong> Submerge local seeds in saltwater (10% brine) prior to germination to identify and discard empty disease-carrying hulls.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>Crop Rotation Intervals:</strong> Never replant Solanaceae crops (Chilli, Brinjal, Tomato) in the same field consecutively. Rotate with Legumes (green-gram) to break root pathogen cycles.</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-emerald-400 font-bold">✓</span>
                    <span><strong>Soil Sun Solarization:</strong> Cover ridges with clear plastic sheets for 4 weeks during peak dry seasons to heat-kill dormant root-knot nematodes naturally.</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-2 border-b border-white/5 pb-3">
                  <Zap className="h-5 w-5 text-amber-400" />
                  <h4 className="text-sm font-black text-slate-100">Organic Bio-pesticide Synthesis</h4>
                </div>
                
                <div className="bg-amber-500/5 p-4.5 rounded-2xl border border-amber-500/10 text-xs text-amber-200 space-y-3">
                  <h5 className="font-bold text-amber-300">DIY Neem Seed Kernel Extract (NSKE 5%)</h5>
                  <p className="leading-relaxed text-[11px] text-amber-200/90">
                    Shatter 50g neem seeds, wrap in fine cloth and suspend in 1 Liter water overnight. Squeeze the bundle next morning to filter out the active azadirachtin emulsion. Mix with 1ml natural soap liquid to enable leaf adhesion. Spray on leaves immediately to prevent Thrips, leaf folders, and aphids.
                  </p>
                  <p className="text-[10px] text-amber-400 font-bold italic">
                    Approved by Sri Lanka Organic Agriculture Standard Council.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
