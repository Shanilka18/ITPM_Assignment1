const { test, expect } = require('@playwright/test');

// test.use({ headless: false });
// test.setTimeout(120000);

const testCases = [
    {
        id: 'Pos_Fun_0001',
        input: 'api kanna yanavaa',
        expected: 'අපි කන්න යනවා'
    },
    {
        id: 'Pos_Fun_0002',
        input: 'suba udhaeesanak!',
        expected: 'සුබ උදෑසනක්!'
    },
    {
        id: 'Pos_Fun_0003',
        input: 'mama heta yanavaa, ee vunaata ikmanata enavaa',
        expected: 'මම හෙට යනවා, ඒ වුනාට ඉක්මනට එනවා'
    },
    {
        id: 'Pos_Fun_0004',
        input: 'meeka api karanne kohomadha?',
        expected: 'මේක අපි කරන්නේ කොහොමද?'
    },
    {
        id: 'Pos_Fun_0005',
        input: 'meeka api karanne kohomadha?',
        expected: 'මේක අපි කරන්නේ කොහොමද?'
    },
    {
        id: 'Pos_Fun_0006',
        input: 'dhaenma dhenna',
        expected: 'දැන්ම දෙන්න'
    },
    {
        id: 'Pos_Fun_0007',
        input: 'mama eeka heta dhenne naee',
        expected: 'මම ඒක හෙට දෙන්නෙ නෑ'
    },
    {
        id: 'Pos_Fun_0008',
        input: 'samaavenna, eeka hithala neveyi karee',
        expected: 'සමාවෙන්න, ඒක හිතල නෙවෙයි කරේ'
    },
    {
        id: 'Pos_Fun_0009',
        input: 'mama eeka heta dhenavaa',
        expected: 'මම ඒක හෙට දෙනවා'
    },
    {
        id: 'Pos_Fun_0010',
        input: 'eeyi, ooka balapan',
        expected: 'ඒයි, ඕක බලපන්'
    },
    {
        id: 'Pos_Fun_0011',
        input: 'hari hari hari api eeka karaa',
        expected: 'හරි හරි හරි අපි ඒක කරා'
    },
    {
        id: 'Pos_Fun_0012',
        input: 'mama dhaen pothak kiyavanavaa',
        expected: 'මම දැන් පොතක් කියවනවා'
    },
    {
        id: 'Pos_Fun_0013',
        input: 'mama anidhdhaa pansal yanavaa',
        expected: 'මම අනිද්දා පන්සල් යනවා'
    },
    {
        id: 'Pos_Fun_0014',
        input: 'ovun paasal yanavaa',
        expected: 'ඔවුන් පාසල් යනවා'
    },
    {
        id: 'Pos_Fun_0015',
        input: 'mata nindha giyaa',
        expected: 'මට නින්ද ගියා'
    },
    {
        id: 'Pos_Fun_0016',
        input: 'mama eLavaLu ganna poLata yanavaa ',
        expected: 'මම එළවළු ගන්න පොළට යනවා'
    },
    {
        id: 'Pos_Fun_0017',
        input: 'api campus yanne bus ekee',
        expected: 'අපි campus යන්නෙ bus එකේ'
    },
    {
        id: 'Pos_Fun_0018',
        input: 'btw, heta api enna oonedha?',
        expected: 'බ්ටw, හෙට අපි එන්න ඕනෙද?'
    },
    {
        id: 'Pos_Fun_0019',
        input: 'sahal 1kg ka mila Rs. 500',
        expected: 'සහල් 1kg ක මිල Rs. 500'
    },
    {
        id: 'Pos_Fun_0020',
        input: 'mata hodhayi,\n oyaata kohomadha?',
        expected: 'මට හොදයි,\nඔයාට කොහොමද?'
    },
    {
        id: 'Pos_Fun_0021',
        input: 'valentine samarannee February 14',
        expected: 'valentine සමරන්නේ February 14'
    },
    {
        id: 'Pos_Fun_0022',
        input: 'mata  raeeta  kanna  idhiaappa  oonee',
        expected: 'මට  රෑට  කන්න  ඉදිආප්ප  ඕනේ'
    },
    {
        id: 'Pos_Fun_0023',
        input: 'api harima sarala jiivitha baevin, sarala vaakYA pamaNak balaaporoththu venna',
        expected: 'අපි හරිම සරල ජීවිත බැවින්, සරල වාක්‍ය පමණක් බලාපොරොත්තු වෙන්න '
    },
    {
        id: 'Pos_Fun_0024',
        input: 'paasal avasan venne 1.30 PM',
        expected: 'පාසල් අවසන් වෙන්නෙ 1.30 PM'
    },
    {
        id: 'Neg_Fun_0001',
        input: '"www.mobitel.com" mee link eka click karala balanna',
        expected: '"www.mobitel.com" මේ link එක click කරල බලන්න'
    },
    {
        id: 'Neg_Fun_0002',
        input: 'karuNaakarala mage sampuurNa nama eyaata kiyanna',
        expected: 'කරුණාකරලා මගෙ සම්පූර්ණ නම එයාට කියන්න'
    },
    {
        id: 'Neg_Fun_0003',
        input: 'hetaapiennenaee',
        expected: 'හෙටඅපිඑන්නෙනෑ'
    },
    {
        id: 'Neg_Fun_0004',
        input: 'pi vala agaya 3.14 vee',
        expected: 'pi වල අගය 3.14 වේ'
    },
    {
        id: 'Neg_Fun_0005',
        input: 'Engalantha kaNdaayama samaga mee vana vita paevaethvena thunveani ekdhina cricket tharagayeedhi siya mangala shathakaya vaarthaa kiriimata pawan rathnayake samath vuu athara ohu pandhu 104 kin ohugee shathakaya vaarthaa kala athara eyata hatharee pahara 10 k saha hayee pahara 1 k aethulath viya. Emenma mee vana vita Sri Lanka kandaayama kaduLu 8 k dhaevii lakunu 285 k labaa sitinavaa',
        expected: 'එන්ගලන්ත කණ්ඩායම සමග මේ වන විට පැවැත්වෙන තුන්වේනි එක්දින cricket තරගයේදි සිය මන්ගල ශතකය වාර්තා කිරීමට පවන් රත්නයකෙ සමත් වූ අතර ඔහු පන්දු 104 කින් ඔහුගේ ශතකය වාර්තා කල අතර එයට හතරේ පහර 10 ක් සහ හයේ පහර 1 ක් ඇතුලත් විය. එමෙන්ම මේ වන විට Sri Lanka කන්ඩායම කඩුළු 8 ක් දැවී ලකුනු 285 ක් ලබා සිටිනවා'
    },
    {
        id: 'Neg_Fun_0006',
        input: 'aegee nama Shanilka',
        expected: 'ඇගේ නම ශනිල්කා'
    },
    {
        id: 'Neg_Fun_0007',
        input: 'dhaenma courseweb balanna',
        expected: 'දැන්ම courseweb බලන්න'
    },
    {
        id: 'Neg_Fun_0008',
        input: 'mama paper ekee part (ii) karanavaa',
        expected: 'මම paper එකේ part (ii) කරනවා'
    },
    {
        id: 'Neg_Fun_0009',
        input: 'siraavata, gaemmak thamayi machan',
        expected: 'සිරාවට, ගැම්මක් තමයි මචං'
    },
    {
        id: 'Neg_Fun_0010',
        input: 'PV = nRT yodhaa mee prashnaya visadhanna',
        expected: 'PV = nRT යොදා මේ ප්‍රශ්නය විසදන්න'
    },
    {
        id: 'Pos_UI_0001',
        input: 'aeya wedding ekata yanna suudhaanam viya',
        expected: 'ඇය wedding එකට යන්න සූදානම් විය'
    },
]

test.describe("SwiftTranslator - Positive functional tests", () => {
  for (const tc of testCases) {
    test(`${tc.id}`, async ({ page }) => {
      await page.goto("https://www.swifttranslator.com/");

      const inputBox = page.getByRole("textbox", {
        name: "Input Your Singlish Text Here.",
      });

      await inputBox.fill(tc.input);

      await expect(page.getByText(tc.expected)).toBeVisible();
    });
  }
});