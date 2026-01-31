import { test, expect } from '@playwright/test';

test.describe('Sinhala Transliteration - 36 Test Cases', () => {

    const testCases = [

        // ================= POSITIVE FUNCTIONAL (Pos_Fun_0001 - Pos_Fun_0025) =================
        {
            id: "Pos_Fun_0001",
            name: "Convert simple daily action sentence",
            input: "oyaata eeka lassanayi",
            expected: "ඔයාට ඒක ලස්සනයි",
            category: "Daily language usage · Simple sentence · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0002",
            name: "Convert compound sentence with contrast",
            input: "api gedhara yanavaa, namuth mama kalin kaeema gannavaa.",
            expected: "අපි ගෙදර යනවා, නමුත් මම කලින් කෑම ගන්නවා.",
            category: "Daily language usage · Compound sentence · M (31–299 characters)"
        },
        {
            id: "Pos_Fun_0003",
            name: "Convert complex conditional sentence",
            input: "oya enavaanam mama hithanna oone.",
            expected: "ඔය එනවානම් මම හිතන්න ඕනෙ.",
            category: "Daily language usage · Complex sentence · M (31–299 characters)"
        },
        {
            id: "Pos_Fun_0004",
            name: "Convert interrogative question form",
            input: "oyaa kohomadha inne?",
            expected: "ඔයා කොහොමද ඉන්නේ?",
            category: "Greeting / request / response · Interrogative (question) · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0005",
            name: "Convert imperative command form",
            input: "issarahata enna hithanna.",
            expected: "ඉස්සරහට එන්න හිතන්න.",
            category: "Daily language usage · Imperative (command) · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0006",
            name: "Convert positive present tense sentence",
            input: "mama dhaen enavaa",
            expected: "මම දැන් එනවා",
            category: "Daily language usage · Present tense · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0007",
            name: "Convert negative sentence form",
            input: "mama ehema karanne naehae.",
            expected: "මම එහෙම කරන්නේ නැහැ.",
            category: "Daily language usage · Negation (negative form) · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0008",
            name: "Convert common greeting phrase",
            input: "suba udhaeesanak!",
            expected: "සුබ උදෑසනක්!",
            category: "Greeting / request / response · Simple sentence · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0009",
            name: "Convert polite request sentence",
            input: "karuNaakaralaa mata poddak udhavvak karanna puluvandha?",
            expected: "කරුණාකරලා මට පොඩ්ඩක් උදව්වක් කරන්න පුලුවන්ද?",
            category: "Greeting / request / response · Polite request · M (31–299 characters)"
        },
        {
            id: "Pos_Fun_0010",
            name: "Convert informal spoken request",
            input: "ela machan, eeka karanna.",
            expected: "එල මචන්, ඒක කරන්න.",
            category: "Slang / informal language · Informal phrase · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0011",
            name: "Convert frequently used daily expression",
            input: "mata bayayi.",
            expected: "මට බයයි.",
            category: "Daily language usage · Frequently used expression · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0012",
            name: "Convert multi-word phrase pattern",
            input: "mata hariyata vaeda karanna oonee.",
            expected: "මට හරියට වැඩ කරන්න ඕනේ.",
            category: "Word combination / phrase pattern · Multi-word expression · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0013",
            name: "Convert joined words without spaces",
            input: "mamapansalatayanavaa",
            expected: "මමපන්සලටයනවා",
            category: "Formatting (spaces / line breaks / paragraph) · Joined words without spaces · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0014",
            name: "Convert repeated words for emphasis",
            input: "tika tika balanna.",
            expected: "ටික ටික බලන්න.",
            category: "Word combination / phrase pattern · Repeated words for emphasis · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0015",
            name: "Convert past tense sentence",
            input: "api iiyee gedhara giyaa.",
            expected: "අපි ඊයේ ගෙදර ගියා.",
            category: "Daily language usage · Past tense · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0016",
            name: "Convert future tense sentence",
            input: "api heta pusthakaalayata yamu.",
            expected: "අපි හෙට පුස්තකාලයට යමු.",
            category: "Daily language usage · Future tense · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0017",
            name: "Convert negation expression with verb",
            input: "mata eeka karanna baehae.",
            expected: "මට ඒක කරන්න බැහැ.",
            category: "Daily language usage · Negation (negative form) · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0018",
            name: "Convert plural pronoun usage",
            input: "oyaalaa yamu.",
            expected: "ඔයාලා යමු.",
            category: "Pronoun variation (I/you/we/they) · Plural form · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0019",
            name: "Convert sentence with English technical term",
            input: "WiFi connection eka hariyata thiyenavaa.",
            expected: "WiFi connection එක හරියට තියෙනවා.",
            category: "Mixed Singlish + English · English technical term · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0020",
            name: "Convert sentence with place name",
            input: "eyaa eyaage malli ekka colombo yanavaa kivvaa",
            expected: "එයා එයාගෙ මල්ලි එක්ක colombo යනවා කිව්වා",
            category: "Names / places / common English words · Place name · M (31–299 characters)"
        },
        {
            id: "Pos_Fun_0021",
            name: "Convert sentence with English abbreviations",
            input: "mata SMS ekak yavanna oone.",
            expected: "මට SMS එකක් යවන්න ඕනෙ.",
            category: "Mixed Singlish + English · English abbreviations · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0022",
            name: "Convert sentence with punctuation marks",
            input: "oyaata kohomadha?",
            expected: "ඔයාට කොහොමද?",
            category: "Interrogative (question) · Interrogative (question) · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0023",
            name: "Convert currency and time format sentence",
            input: "mama oyaata heta 8.00 AM Rs. 5000 dhennam.",
            expected: "මම ඔයාට හෙට 8.00 AM Rs. 5000 දෙන්නම්.",
            category: "Punctuation / numbers · Currency, date formats · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0024",
            name: "Handle mixed abbreviations and symbols",
            input: "PIN#9999 OTP#0000",
            expected: "PIN#9999 OTP#0000",
            category: "Mixed Singlish + English · Mixed abbreviations / symbols · S (≤30 characters)"
        },
        {
            id: "Pos_Fun_0025",
            name: "Convert long paragraph style input",
            input: "Mama dhaen office yanavaa, poddak traffic nisaa parakku veyi. Oyaa ara mail eka hariyata check karala balanna oone, eken thamaa office work eka ikmanata complete karala report eka hadhanna puluvan. Api passe havasa 2.00 ta vithara loku meeting ekak thiyenavaa, eekata kalin meeka ivara karaganna puluvan nam loku dheyak. Boss check karana nisaa haemadheyakma hariyatama thiyenavadha kiyala balanna. Monava hari prashnayak aavoth mata call ekak dhenna, man drive karana gaman inne. Files tika attach karanna amathaka karanna epaa. Api meeting ekedhi aluth project eka gaena kathaa karamu. Thank you.",
            expected: "මම දැන් office යනවා, පොඩ්ඩක් traffic නිසා පරක්කු වෙයි. ඔයා අර mail එක හරියට check කරල බලන්න ඕනෙ, එකෙන් තමා office work එක ඉක්මනට complete කරල report එක හදන්න පුලුවන්. අපි පස්සෙ හවස 2.00 ට විතර ලොකු meeting එකක් තියෙනවා, ඒකට කලින් මේක ඉවර කරගන්න පුලුවන් නම් ලොකු දෙයක්. Boss check කරන නිසා හැමදෙයක්ම හරියටම තියෙනවද කියල බලන්න. මොනව හරි ප්‍රශ්නයක් ආවොත් මට call එකක් දෙන්න, man drive කරන ගමන් ඉන්නේ. Files ටික attach කරන්න අමතක කරන්න එපා. අපි meeting එකෙදි අලුත් project එක ගැන කතා කරමු. Thank you.",
            category: "Formatting (spaces / line breaks / paragraph) · Paragraph-style input · L (≥300 characters)"
        },

        // ================= POSITIVE UI (Pos_UI_0001) =================
        {
            id: "Pos_UI_0001",
            name: "Verify Sinhala output clears when input text is deleted",
            input: "oyaata kohomadha?",
            expected: "",
            category: "Empty/cleared input handling · Simple sentence · S (≤30 characters)",
            isUIClearTest: true
        },

        // ================= NEGATIVE FUNCTIONAL (Neg_Fun_0001 - Neg_Fun_0008) =================
        {
            id: "Neg_Fun_0001",
            name: "Convert mixed Singlish verb phrase with partial transliteration",
            input: "man aevidhinna yanavaa",
            expected: "මං ඇවිදින්න යනවා",
            category: "Mixed Singlish + English · Present tense · S (≤30 characters)",
            expectedToFail: true
        },
        {
            id: "Neg_Fun_0002",
            name: "Convert informal slang command with English abbreviation",
            input: "machan msg ekak dhaapan",
            expected: "මචන් msg එකක් දාපන්",
            category: "Slang / informal language · Imperative (command) · S (≤30 characters)",
            expectedToFail: true
        },
        {
            id: "Neg_Fun_0003",
            name: "Fail to convert slang with excessive character repetition",
            input: "elaaaa machaaaaan",
            expected: "එල මචාන්",
            category: "Slang / informal language · Simple sentence · S (≤30 characters)",
            expectedToFail: true
        },
        {
            id: "Neg_Fun_0004",
            name: "Fail to convert sentence with incorrect verb spelling",
            input: "mama gedara inne",
            expected: "මම ගෙදර ඉන්නේ",
            category: "Typographical error handling · Present tense · S (≤30 characters)",
            expectedToFail: true
        },
        {
            id: "Neg_Fun_0005",
            name: "Fail to handle excessive spacing properly",
            input: "mama    heta    yanavaa",
            expected: "මම හෙට යනවා",
            category: "Formatting (spaces / line breaks / paragraph) · Multiple spaces · S(≤30 characters)",
            expectedToFail: true
        },
        {
            id: "Neg_Fun_0006",
            name: "Convert informal long slang command with English abbreviation",
            input: "thnx machan api yanavaa. api gihin msg ekak dhaannam.",
            expected: "thnx මචන් අපි යනවා. අපි ගිහින් msg එකක් දාන්නම්",
            category: "Slang / informal language · Repeated words · M (31–299 characters)",
            expectedToFail: true
        },
        {
            id: "Neg_Fun_0007",
            name: "Fail to convert sentence with incorrect verb spelling",
            input: "mama yaapanee yanawaa",
            expected: "මම යාපනේ යනවා",
            category: "Typographical error handling · Present tense · S (≤30 characters)",
            expectedToFail: true
        },
        {
            id: "Neg_Fun_0008",
            name: "Fail to normalize mixed case Singlish input",
            input: "MaMa GeDaRa YaNaVaA",
            expected: "මම ගෙදර යනවා",
            category: "Typographical error handling · Simple sentence · S (≤30 characters)",
            expectedToFail: true
        },

        // ================= NEGATIVE UI (Neg_UI_0001 - Neg_UI_0002) =================
        {
            id: "Neg_UI_0001",
            name: "Fail to maintain stable output while deleting input text",
            input: "oyaata kohomadha?",
            expected: "stable",
            category: "Empty/cleared input handling · Simple sentence · S (≤30 characters)",
            isUIStabilityTest: true,
            expectedToFail: true
        },
        {
            id: "Neg_UI_0002",
            name: "Fail to update output in real time during fast typing",
            input: "mama gedara yanavaa",
            expected: "realtime",
            category: "Daily language usage · Simple sentence · S (≤30 characters)",
            isUIRealtimeTest: true,
            expectedToFail: true
        }

    ];

    for (const tc of testCases) {
        const testFn = tc.expectedToFail ? test.fail : test;

        testFn(`${tc.id} - ${tc.name}`, async ({ page }) => {

            // 1. Navigate to the Swift Translator website
            await page.goto('https://www.swifttranslator.com/');

            // 2. Select the Singlish input textarea
            const inputArea = page.getByPlaceholder('Input Your Singlish Text Here.');
            const inputSelector = 'textarea[placeholder="Input Your Singlish Text Here."]';

            // 3. Clear and type input text
            await page.fill(inputSelector, '');
            await inputArea.click();

            const text = tc.input;
            const CHUNK = 200; // characters per chunk to avoid Playwright typing timeouts

            if (text.length === 0) {
                // nothing to type
            } else if (text.length <= CHUNK) {
                await inputArea.type(text, { delay: 35 });
            } else {
                for (let i = 0; i < text.length; i += CHUNK) {
                    const chunk = text.slice(i, i + CHUNK);
                    await inputArea.type(chunk, { delay: 25 });
                    await page.waitForTimeout(100);
                }
            }

            // Ensure compositionend/input events fired
            await page.evaluate((sel) => {
                const el = document.querySelector(sel) as HTMLTextAreaElement | null;
                if (!el) return;
                el.dispatchEvent(new CompositionEvent('compositionend', { bubbles: true, cancelable: true, data: el.value }));
                el.dispatchEvent(new Event('input', { bubbles: true }));
            }, inputSelector);

            // 4. Select the output box
            const outputBox = page.locator('.card:has-text("Sinhala") .bg-slate-50');

            // 5. Special handling for UI test cases

            // UI Clear Test (Pos_UI_0001)
            if (tc.isUIClearTest) {
                // Wait for initial output to appear
                await expect(outputBox).not.toBeEmpty({ timeout: 5000 });

                // Clear the input using the Clear button
                const clearLocator = page.getByRole('button', { name: /clear/i });
                try {
                    await clearLocator.first().click();
                } catch (err) {
                    // Fallback: select-all + delete
                    await inputArea.click();
                    const modifier = process.platform === 'darwin' ? 'Meta' : 'Control';
                    await page.keyboard.press(`${modifier}+A`);
                    await page.keyboard.press('Backspace');
                }

                // Verify output is cleared
                await page.waitForTimeout(500);
                const output = await outputBox.textContent();
                console.log(`Running: ${tc.id} | Output after clear: "${output}"`);
                expect(output?.trim() || "").toBe("");
                return;
            }

            // UI Stability Test (Neg_UI_0001)
            if (tc.isUIStabilityTest) {
                // Wait for initial output
                await page.waitForTimeout(2000);
                const initialOutput = await outputBox.textContent();

                // Start deleting characters one by one and observe flashing
                let flickerDetected = false;
                for (let i = 0; i < 5; i++) {
                    await inputArea.press('Backspace');
                    await page.waitForTimeout(100);
                    const currentOutput = await outputBox.textContent();

                    // Check for unexpected changes (flashing)
                    if (currentOutput !== initialOutput && currentOutput?.length! > 0) {
                        flickerDetected = true;
                    }
                }

                console.log(`Running: ${tc.id} | Flicker detected: ${flickerDetected}`);
                expect(flickerDetected).toBe(false); // This will fail if flickering is detected
                return;
            }

            // UI Realtime Test (Neg_UI_0002)
            if (tc.isUIRealtimeTest) {
                // Type very fast and measure lag
                const startTime = Date.now();
                await inputArea.type(text, { delay: 10 }); // Very fast typing

                // Wait for output to update
                await expect(outputBox).not.toBeEmpty({ timeout: 5000 });
                const endTime = Date.now();
                const lag = endTime - startTime;

                console.log(`Running: ${tc.id} | Lag time: ${lag}ms`);
                expect(lag).toBeLessThan(1000); // Output should update within 1 second
                return;
            }

            // 6. Standard test: Wait for translation and verify
            await expect(outputBox).toContainText(tc.expected, { timeout: 10000 });

            const output = await outputBox.textContent();
            console.log(`Running: ${tc.id} | Result: ${output}`);

            expect(output).toContain(tc.expected);
        });
    }

});