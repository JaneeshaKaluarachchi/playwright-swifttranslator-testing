const XLSX = require('xlsx');

// Array of all 36 test cases
const testCases = [
    {
        "TC ID": "Pos_Fun_0001",
        "Test case name": "Convert simple daily action sentence",
        "Input length type": "S",
        "Input": "oyaata eeka lassanayi",
        "Expected output": "ඔයාට ඒක ලස්සනයි",
        "Actual output": "ඔයාට ඒක ලස්සනයි",
        "Status": "Pass",
        "Accuracy justification / Description": "Daily action meaning correctly converted, grammar accurate.",
        "What is covered by the test": "Daily language usage · Simple sentence · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0002",
        "Test case name": "Convert compound sentence with contrast",
        "Input length type": "M",
        "Input": "api gedhara yanavaa, namuth mama kalin kaeema gannavaa.",
        "Expected output": "අපි ගෙදර යනවා, නමුත් මම කලින් කෑම ගන්නවා.",
        "Actual output": "අපි ගෙදර යනවා, නමුත් මම කලින් කෑම ගන්නවා.",
        "Status": "Pass",
        "Accuracy justification / Description": "Compound sentence cause-effect preserved correctly.",
        "What is covered by the test": "Daily language usage · Compound sentence · M (31–299 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0003",
        "Test case name": "Convert complex conditional sentence",
        "Input length type": "M",
        "Input": "oya enavaanam mama hithanna oone.",
        "Expected output": "ඔය එනවානම් මම හිතන්න ඕනෙ.",
        "Actual output": "ඔය එනවානම් මම හිතන්න ඕනෙ.",
        "Status": "Pass",
        "Accuracy justification / Description": "Conditional sentence meaning preserved with correct structure.",
        "What is covered by the test": "Daily language usage · Complex sentence · M (31–299 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0004",
        "Test case name": "Convert interrogative question form",
        "Input length type": "S",
        "Input": "oyaa kohomadha inne?",
        "Expected output": "ඔයා කොහොමද ඉන්නේ?",
        "Actual output": "ඔයා කොහොමද ඉන්නේ?",
        "Status": "Pass",
        "Accuracy justification / Description": "Question about location correctly converted.",
        "What is covered by the test": "Greeting / request / response · Interrogative (question) · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0005",
        "Test case name": "Convert imperative command form",
        "Input length type": "S",
        "Input": "issarahata enna hithanna.",
        "Expected output": "ඉස්සරහට එන්න හිතන්න.",
        "Actual output": "ඉස්සරහට එන්න හිතන්න.",
        "Status": "Pass",
        "Accuracy justification / Description": "Imperative suggestion command accurately translated.",
        "What is covered by the test": "Daily language usage · Imperative (command) · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0006",
        "Test case name": "Convert positive present tense sentence",
        "Input length type": "S",
        "Input": "mama dhaen enavaa",
        "Expected output": "මම දැන් එනවා",
        "Actual output": "මම දැන් එනවා",
        "Status": "Pass",
        "Accuracy justification / Description": "Present tense action correctly converted.",
        "What is covered by the test": "Daily language usage · Present tense · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0007",
        "Test case name": "Convert negative sentence form",
        "Input length type": "S",
        "Input": "mama ehema karanne naehae.",
        "Expected output": "මම එහෙම කරන්නේ නැහැ.",
        "Actual output": "මම එහෙම කරන්නේ නැහැ.",
        "Status": "Pass",
        "Accuracy justification / Description": "Negation with auxiliary verb handled correctly.",
        "What is covered by the test": "Daily language usage · Negation (negative form) · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0008",
        "Test case name": "Convert common greeting phrase",
        "Input length type": "S",
        "Input": "suba udhaeesanak!",
        "Expected output": "සුබ උදෑසනක්!",
        "Actual output": "සුබ උදෑසනක්!",
        "Status": "Pass",
        "Accuracy justification / Description": "Casual greeting phrase correctly converted.",
        "What is covered by the test": "Greeting / request / response · Simple sentence · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0009",
        "Test case name": "Convert polite request sentence",
        "Input length type": "M",
        "Input": "karuNaakaralaa mata poddak udhavvak karanna puluvandha?",
        "Expected output": "කරුණාකරලා මට පොඩ්ඩක් උදව්වක් කරන්න පුලුවන්ද?",
        "Actual output": "කරුණාකරලා මට පොඩ්ඩක් උදව්වක් කරන්න පුලුවන්ද?",
        "Status": "Pass",
        "Accuracy justification / Description": "Polite request meaning preserved.",
        "What is covered by the test": "Greeting / request / response · Polite request · M (31–299 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0010",
        "Test case name": "Convert informal spoken request",
        "Input length type": "S",
        "Input": "ela machan, eeka karanna.",
        "Expected output": "එල මචන්, ඒක කරන්න.",
        "Actual output": "එල මචන්, ඒක කරන්න.",
        "Status": "Pass",
        "Accuracy justification / Description": "Informal request meaning preserved.",
        "What is covered by the test": "Slang / informal language · Informal phrase · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0011",
        "Test case name": "Convert frequently used daily expression",
        "Input length type": "S",
        "Input": "mata bayayi.",
        "Expected output": "මට බයයි.",
        "Actual output": "මට බයයි.",
        "Status": "Pass",
        "Accuracy justification / Description": "Daily emotion expression accurately converted.",
        "What is covered by the test": "Daily language usage · Frequently used expression · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0012",
        "Test case name": "Convert multi-word phrase pattern",
        "Input length type": "S",
        "Input": "mata hariyata vaeda karanna oonee.",
        "Expected output": "මට හරියට වැඩ කරන්න ඕනේ.",
        "Actual output": "මට හරියට වැඩ කරන්න ඕනේ.",
        "Status": "Pass",
        "Accuracy justification / Description": "Multi-word collocation meaning preserved.",
        "What is covered by the test": "Word combination / phrase pattern · Multi-word expression · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0013",
        "Test case name": "Convert joined words without spaces",
        "Input length type": "S",
        "Input": "mamapansalatayanavaa",
        "Expected output": "මමපන්සලටයනවා",
        "Actual output": "මමපන්සලටයනවා",
        "Status": "Pass",
        "Accuracy justification / Description": "Joined words are segmented.",
        "What is covered by the test": "Formatting (spaces / line breaks / paragraph) · Joined words without spaces · S (≤30 characters) · Robustness validation"
    },
    {
        "TC ID": "Pos_Fun_0014",
        "Test case name": "Convert repeated words for emphasis",
        "Input length type": "S",
        "Input": "tika tika balanna.",
        "Expected output": "ටික ටික බලන්න.",
        "Actual output": "ටික ටික බලන්න.",
        "Status": "Pass",
        "Accuracy justification / Description": "Repeated word expression handled correctly.",
        "What is covered by the test": "Word combination / phrase pattern · Repeated words for emphasis · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0015",
        "Test case name": "Convert past tense sentence",
        "Input length type": "S",
        "Input": "api iiyee gedhara giyaa.",
        "Expected output": "අපි ඊයේ ගෙදර ගියා.",
        "Actual output": "අපි ඊයේ ගෙදර ගියා.",
        "Status": "Pass",
        "Accuracy justification / Description": "Past tense activity correctly converted.",
        "What is covered by the test": "Daily language usage · Past tense · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0016",
        "Test case name": "Convert future tense sentence",
        "Input length type": "S",
        "Input": "api heta pusthakaalayata yamu.",
        "Expected output": "අපි හෙට පුස්තකාලයට යමු.",
        "Actual output": "අපි හෙට පුස්තකාලයට යමු.",
        "Status": "Pass",
        "Accuracy justification / Description": "Future tense intention accurately preserved.",
        "What is covered by the test": "Daily language usage · Future tense · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0017",
        "Test case name": "Convert negation expression with verb",
        "Input length type": "S",
        "Input": "mata eeka karanna baehae.",
        "Expected output": "මට ඒක කරන්න බැහැ.",
        "Actual output": "මට ඒක කරන්න බැහැ.",
        "Status": "Pass",
        "Accuracy justification / Description": "Negation phrase correctly converted.",
        "What is covered by the test": "Daily language usage · Negation (negative form) · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0018",
        "Test case name": "Convert plural pronoun usage",
        "Input length type": "S",
        "Input": "oyaalaa yamu.",
        "Expected output": "ඔයාලා යමු.",
        "Actual output": "ඔයාලා යමු.",
        "Status": "Pass",
        "Accuracy justification / Description": "Plural pronoun sentence correctly converted.",
        "What is covered by the test": "Pronoun variation (I/you/we/they) · Plural form · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0019",
        "Test case name": "Convert sentence with English technical term",
        "Input length type": "S",
        "Input": "WiFi connection eka hariyata thiyenavaa.",
        "Expected output": "WiFi connection එක හරියට තියෙනවා.",
        "Actual output": "WiFi connection එක හරියට තියෙනවා.",
        "Status": "Pass",
        "Accuracy justification / Description": "English technical term preserved; surrounding text converted correctly.",
        "What is covered by the test": "Mixed Singlish + English · English technical term · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0020",
        "Test case name": "Convert sentence with place name",
        "Input length type": "M",
        "Input": "eyaa eyaage malli ekka colombo yanavaa kivvaa",
        "Expected output": "එයා එයාගෙ මල්ලි එක්ක colombo යනවා කිව්වා",
        "Actual output": "එයා එයාගෙ මල්ලි එක්ක colombo යනවා කිව්වා",
        "Status": "Pass",
        "Accuracy justification / Description": "Place name preserved; sentence meaning preserved.",
        "What is covered by the test": "Names / places / common English words · Place name · M (31–299 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0021",
        "Test case name": "Convert sentence with English abbreviations",
        "Input length type": "S",
        "Input": "mata SMS ekak yavanna oone.",
        "Expected output": "මට SMS එකක් යවන්න ඕනෙ.",
        "Actual output": "මට SMS එකක් යවන්න ඕනෙ.",
        "Status": "Pass",
        "Accuracy justification / Description": "English abbreviation preserved accurately.",
        "What is covered by the test": "Mixed Singlish + English · English abbreviations · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0022",
        "Test case name": "Convert sentence with punctuation marks",
        "Input length type": "S",
        "Input": "oyaata kohomadha?",
        "Expected output": "ඔයාට කොහොමද?",
        "Actual output": "ඔයාට කොහොමද?",
        "Status": "Pass",
        "Accuracy justification / Description": "Question and punctuation correctly handled.",
        "What is covered by the test": "Interrogative (question) · Interrogative (question) · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0023",
        "Test case name": "Convert currency and time format sentence",
        "Input length type": "S",
        "Input": "mama oyaata heta 8.00 AM Rs. 5000 dhennam.",
        "Expected output": "මම ඔයාට හෙට 8.00 AM Rs. 5000 දෙන්නම්.",
        "Actual output": "මම ඔයාට හෙට 8.00 AM Rs. 5000 දෙන්නම්.",
        "Status": "Pass",
        "Accuracy justification / Description": "Currency and date format preserved accurately.",
        "What is covered by the test": "Punctuation / numbers · Currency, date formats · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_Fun_0024",
        "Test case name": "Handle mixed abbreviations and symbols",
        "Input length type": "S",
        "Input": "PIN#9999 OTP#0000",
        "Expected output": "PIN#9999 OTP#0000",
        "Actual output": "PIN#9999 OTP#0000",
        "Status": "Pass",
        "Accuracy justification / Description": "Mixed abbreviations + symbols processed properly.",
        "What is covered by the test": "Mixed Singlish + English · Mixed abbreviations / symbols · S (≤30 characters) · Robustness validation"
    },
    {
        "TC ID": "Pos_Fun_0025",
        "Test case name": "Convert long paragraph style input",
        "Input length type": "L",
        "Input": "Mama dhaen office yanavaa, poddak traffic nisaa parakku veyi. Oyaa ara mail eka hariyata check karala balanna oone, eken thamaa office work eka ikmanata complete karala report eka hadhanna puluvan. Api passe havasa 2.00 ta vithara loku meeting ekak thiyenavaa, eekata kalin meeka ivara karaganna puluvan nam loku dheyak. Boss check karana nisaa haemadheyakma hariyatama thiyenavadha kiyala balanna. Monava hari prashnayak aavoth mata call ekak dhenna, man drive karana gaman inne. Files tika attach karanna amathaka karanna epaa. Api meeting ekedhi aluth project eka gaena kathaa karamu. Thank you.",
        "Expected output": "මම දැන් office යනවා, පොඩ්ඩක් traffic නිසා පරක්කු වෙයි. ඔයා අර mail එක හරියට check කරල බලන්න ඕනෙ, එකෙන් තමා office work එක ඉක්මනට complete කරල report එක හදන්න පුලුවන්. අපි පස්සෙ හවස 2.00 ට විතර ලොකු meeting එකක් තියෙනවා, ඒකට කලින් මේක ඉවර කරගන්න පුලුවන් නම් ලොකු දෙයක්. Boss check කරන නිසා හැමදෙයක්ම හරියටම තියෙනවද කියල බලන්න. මොනව හරි ප්‍රශ්නයක් ආවොත් මට call එකක් දෙන්න, man drive කරන ගමන් ඉන්නේ. Files ටික attach කරන්න අමතක කරන්න එපා. අපි meeting එකෙදි අලුත් project එක ගැන කතා කරමු. Thank you.",
        "Actual output": "මම දැන් office යනවා, පොඩ්ඩක් traffic නිසා පරක්කු වෙයි. ඔයා අර mail එක හරියට check කරල බලන්න ඕනෙ, එකෙන් තමා office work එක ඉක්මනට complete කරල report එක හදන්න පුලුවන්. අපි පස්සෙ හවස 2.00 ට විතර ලොකු meeting එකක් තියෙනවා, ඒකට කලින් මේක ඉවර කරගන්න පුලුවන් නම් ලොකු දෙයක්. Boss check කරන නිසා හැමදෙයක්ම හරියටම තියෙනවද කියල බලන්න. මොනව හරි ප්‍රශ්නයක් ආවොත් මට call එකක් දෙන්න, man drive කරන ගමන් ඉන්නේ. Files ටික attach කරන්න අමතක කරන්න එපා. අපි meeting එකෙදි අලුත් project එක ගැන කතා කරමු. Thank you.",
        "Status": "Pass",
        "Accuracy justification / Description": "Paragraph input meaning and structure preserved.",
        "What is covered by the test": "Formatting (spaces / line breaks / paragraph) · Paragraph-style input · L (≥300 characters) · Accuracy validation"
    },
    {
        "TC ID": "Pos_UI_0001",
        "Test case name": "Verify Sinhala output clears when input text is deleted",
        "Input length type": "NaN",
        "Input": "",
        "Expected output": "",
        "Actual output": "",
        "Status": "Pass",
        "Accuracy justification / Description": "Output is cleared instantly when input text is deleted.",
        "What is covered by the test": "Empty/cleared input handling · Simple sentence · S (≤30 characters) · Real-time output update behavior"
    },
    {
        "TC ID": "Neg_Fun_0001",
        "Test case name": "Convert mixed Singlish verb phrase with partial transliteration",
        "Input length type": "S",
        "Input": "man aevidhinna yanavaa",
        "Expected output": "මං ඇවිදින්න යනවා",
        "Actual output": "man ඇවිදින්න යනවා",
        "Status": "Fail",
        "Accuracy justification / Description": "Meaning is correctly converted with partial English word retention.",
        "What is covered by the test": "Mixed Singlish + English · Present tense · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Neg_Fun_0002",
        "Test case name": "Convert informal slang command with English abbreviation",
        "Input length type": "S",
        "Input": "machan msg ekak dhaapan",
        "Expected output": "මචන් msg එකක් දාපන්",
        "Actual output": "මචන් ම්ස්ග් එකක් දාපන්",
        "Status": "Fail",
        "Accuracy justification / Description": "Informal slang and abbreviated word are incorrectly converted.",
        "What is covered by the test": "Slang / informal language · Imperative (command) · S (≤30 characters) · Accuracy validation"
    },
    {
        "TC ID": "Neg_Fun_0003",
        "Test case name": "Fail to convert slang with excessive character repetition",
        "Input length type": "S",
        "Input": "elaaaa machaaaaan",
        "Expected output": "එල මචාන්",
        "Actual output": "එලාආ මචාආඅන්",
        "Status": "Fail",
        "Accuracy justification / Description": "Excessive character repetition in slang is not normalized, causing incorrect conversion.",
        "What is covered by the test": "Slang / informal language · Simple sentence · S (≤30 characters) · Robustness validation"
    },
    {
        "TC ID": "Neg_Fun_0004",
        "Test case name": "Fail to convert sentence with incorrect verb spelling",
        "Input length type": "S",
        "Input": "mama gedara inne",
        "Expected output": "මම ගෙදර ඉන්නේ",
        "Actual output": "මම ගෙඩර ඉන්නේ",
        "Status": "Fail",
        "Accuracy justification / Description": "Incorrect verb spelling leads to inaccurate tense conversion.",
        "What is covered by the test": "Typographical error handling · Present tense · S (≤30 characters) · Robustness validation"
    },
    {
        "TC ID": "Neg_Fun_0005",
        "Test case name": "Fail to handle excessive spacing properly",
        "Input length type": "S",
        "Input": "mama    heta    yanavaa",
        "Expected output": "මම හෙට යනවා",
        "Actual output": "මම    හෙට    යනවා",
        "Status": "Fail",
        "Accuracy justification / Description": "Excessive spacing causes formatting issues.",
        "What is covered by the test": "Formatting (spaces / line breaks / paragraph) · Multiple spaces · S(≤30 characters) · Robustness validation"
    },
    {
        "TC ID": "Neg_Fun_0006",
        "Test case name": "Convert informal long slang command with English abbreviation",
        "Input length type": "M",
        "Input": "thnx machan api yanavaa. api gihin msg ekak dhaannam.",
        "Expected output": "thnx මචන් අපි යනවා. අපි ගිහින් msg එකක් දාන්නම්",
        "Actual output": "ත්නx මචන් අපි යනවා. අපි ගිහින් ම්ස්ග් එකක් දාන්නම්",
        "Status": "Fail",
        "Accuracy justification / Description": "Informal slang and abbreviated word are incorrectly converted.",
        "What is covered by the test": "Slang / informal language · Repeated words · M (31–299 characters) · Robustness validation"
    },
    {
        "TC ID": "Neg_Fun_0007",
        "Test case name": "Fail to convert sentence with incorrect verb spelling",
        "Input length type": "S",
        "Input": "mama yaapanee yanawaa",
        "Expected output": "මම යාපනේ යනවා",
        "Actual output": "මම යාපනේ යනwආ",
        "Status": "Fail",
        "Accuracy justification / Description": "Incorrect verb spelling leads to inaccurate tense conversion.",
        "What is covered by the test": "Typographical error handling · Present tense · S (≤30 characters) · Robustness validation"
    },
    {
        "TC ID": "Neg_Fun_0008",
        "Test case name": "Fail to normalize mixed case Singlish input",
        "Input length type": "S",
        "Input": "MaMa GeDaRa YaNaVaA",
        "Expected output": "මම ගෙදර යනවා",
        "Actual output": "මම ඟෙඪRඅ YඅණVඅඅ",
        "Status": "Fail",
        "Accuracy justification / Description": "Random capitalization is not normalized, affecting conversion accuracy.",
        "What is covered by the test": "Typographical error handling · Simple sentence · S (≤30 characters) · Robustness validation"
    },
    {
        "TC ID": "Neg_UI_0001",
        "Test case name": "Fail to maintain stable output while deleting input text",
        "Input length type": "NaN",
        "Input": "Output flashes or resets incorrectly",
        "Expected output": "",
        "Actual output": "",
        "Status": "nan",
        "Accuracy justification / Description": "Output flickers during input deletion, indicating unstable UI behavior.",
        "What is covered by the test": "Empty/cleared input handling · Simple sentence · S (≤30 characters) · Error handling / input validation"
    },
    {
        "TC ID": "Neg_UI_0002",
        "Test case name": "Fail to update output in real time during fast typing",
        "Input length type": "NaN",
        "Input": "Output lags behind input",
        "Expected output": "",
        "Actual output": "",
        "Status": "Fail",
        "Accuracy justification / Description": "Noticeable delay is observed in output updates during rapid typing.",
        "What is covered by the test": "Daily language usage · Simple sentence · S (≤30 characters) · Real-time output update behavior"
    }
];

// Create workbook
const wb = XLSX.utils.book_new();
const ws = XLSX.utils.json_to_sheet(testCases);
XLSX.utils.book_append_sheet(wb, ws, "TestCases");

// Write the Excel file
XLSX.writeFile(wb, "IT3040_TestCases.xlsx");
console.log("Excel file generated successfully!");