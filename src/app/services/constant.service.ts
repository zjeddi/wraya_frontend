import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConstantService {

  constructor() { }

  private resourceUrlBase : string = "https://resource.webthinker.net";
  public webthinkerUri: string = "https://www.webthinker.net";
  public FORM_MAX_FILE_UPLOAD_SIZE: number = 2097152;

  public mana = {
    SERVER_URL: "https://my.kidacode.com",
    KIDA_APP_KEY: "@d5syi8hd&!ll4@x$%2j&!w",
    KIDA_PUBLIC_KEY: `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAs6MW9vZ5Lvpe5HF2SJ4s
L2R2Amcdwk8wHTYWv7PanyTR9CZedEO32S1BS9PnF6Z2lhQjN/nntAKNhZyS2ens
tP65uemcb6AXdSwFqy1GK5CqI/U2rdZE31HhbNUOgq8bVO5vRRWP+9kcBbHU9L9j
2+7XZm3APKgW6ByLdk96150FuOFieLqL//7nl3hHbjYu079sIaWIuIny7b4N+xtd
5WXtTcZhc03ASZs6p+0L5vwF6xYSBr+zn5E9+6EVqXdH9c/FCbEfiJHELbwdPj6c
AL5hJckMD+f/21m4aCc/kaL3sWcxrqUdkde3ID0v73RJS4ZU9/wNzkG1hWDOYzW+
5QIDAQAB
-----END PUBLIC KEY-----`
  };

  public links = {
    regLink: "/reg",
    jappLink: "/japp",
    albumLink: "/album/0",
    contactLink: "/contact/contact",
    successLink: "/news/Honour/0",
    fpNewsLink: "/news/FPNews/0"
  };
  
  public timeouts = {
    generalGet: 200000,
    generalPost: 200000,
    authentication: 10000
  };

  public urls = { 
    resourceUri: this.resourceUrlBase + "/rayaSchool",
    iconUri: this.resourceUrlBase + "/rayaSchool/Icon_v1/",
    newsLogoUri: this.resourceUrlBase + "/rayaSchool/Icon_v1/newsLogo/",
    themeUri: this.resourceUrlBase + "/rayaSchool/themes_v1_38/",
    textToLogoUri: this.resourceUrlBase + "/services/TextToLogo.aspx",
    authenticationUri: this.webthinkerUri + "/wbutility/AuthenticateUser.aspx",
    webformUrl: this.webthinkerUri +"/wbutility/showForm.aspx",
    manaUrl: this.webthinkerUri +"/wbutility/showForm.aspx",
    hafezOmenUri: "https://hafez.taktemp.com/fal.htm",
    openWeatherMapUri: "https://openweathermap.org/img/w/",
    googleApiUri: "https://maps.googleapis.com/maps/api/js",
    taddaborLink: "http://tadabbor.org/?page=tadabbor",
  };

  public foods: { [id: number] : any } = {
      1: { id: "GHORME_SABZI", title: "قرمه سبزی", cat: 1 },
      2: { id: "GHEIME_BADEMJAN", title: "قيمه بادمجان", cat: 1 },
      3: { id: "GHEIME_SIBZAMINI", title: "قيمه سيب زمينی", cat: 1 },
      4: { id: "FESENJAN", title: "خورش فسنجان", cat: 1 },
      5: { id: "KARAFS", title: "خورش کرفس", cat: 1 },
      20: { id: "CHELO_KOOBIDEH", title: "چلوکوبيده", cat: 2 },
      21: { id: "CHELO_JOOJEH", title: "چلوجوجه", cat: 2 },
      22: { id: "CHELO_BARG", title: "چلوبرگ", cat: 2 },
      23: { id: "CHELO_VAZIRI", title: "چلو وزيری", cat: 2 },
      24: { id: "CHELO_SHISHLIK", title: "چلو شيشليک", cat: 2 },
      25: { id: "KABAB_TABEH", title: "کباب تابه ای", cat: 2 },
      40: { id: "CHELO_MAHI_GEZELALA", title: "چلو ماهی قزل آلا", cat: 3 },
      41: { id: "GHALYEH_MAHI", title: "قليه ماهی", cat: 3 },
      42: { id: "MEIGOO_POLO", title: "ميگو پلو", cat: 3 },
      60: { id: "CHELO_KAREH", title: "چلوکره", cat: 4 },
      61: { id: "BAGHALIPOLO_GOOSHT", title: "باقالی پلو با گوشت", cat: 4 },
      62: { id: "BAGHALIPOLO_MAHI", title: "باقالی پلو با ماهی", cat: 4 },
      63: { id: "BAGHALIPOLO_MORGH", title: "باقالی پلو با مرغ", cat: 4 },
      64: { id: "LOOBIA_POLO", title: "لوبياپلو", cat: 4 },
      65: { id: "SHIRIN_POLO", title: "شيرين پلو", cat: 4 },
      66: { id: "ADAS_POLO", title: "عدس پلو", cat: 4 },
      67: { id: "RESHTEH_POLO", title: "رشته پلو", cat: 4 },
      68: { id: "CHELO_MAHICHEH", title: "چلو ماهيچه", cat: 4 },
      69: { id: "ZERESHK_POLO", title: "زرشک پلو با مرغ", cat: 4 },
      70: { id: "ALBALOO_POLO", title: "آلبالو پلو", cat: 4 },
      71: { id: "KALAM_POLO", title: "کلم پلو", cat: 4 },
      72: { id: "TAHCHIN", title: "ته چين مرغ", cat: 4 },
      73: { id: "ESTANBOLI", title: "استانبولی", cat: 4 },
      80: { id: "KOOKOO_SABZI", title: "کوکو سبزی", cat: 5 },
      81: { id: "KOOKOO_SIBZAMINI", title: "کوکو سيب زمينی", cat: 5 },
      82: { id: "KASHK_BADEMJAN", title: "کشک بادمجان", cat: 5 },
      83: { id: "DOLMEH", title: "دلمه", cat: 5 },
      100: { id: "MAKARANI", title: "ماکارانی", cat: 6 },
      101: { id: "PASTA", title: "پاستا", cat: 6 },
      102: { id: "LAZANIA", title: "لازانيا", cat: 6 },
      103: { id: "NOODEL", title: "نودل", cat: 6 },
      104: { id: "MAC_CHIZ", title: "ماکارانی و پنير", cat: 6 },
      105: { id: "PASTA_RAVIOLI", title: "پاستا راويولی", cat: 6 },
      106: { id: "MAKARANI_GHARCH", title: "ماکارانی با قارچ", cat: 6 },
      120: { id: "SOUP", title: "سوپ", cat: 7 },
      121: { id: "SOUP_JO", title: "سوپ جو", cat: 7 },
      122: { id: "SOUP_SHIR", title: "سوپ شير", cat: 7 },
      123: { id: "SOUP_RESHTEH", title: "سوپ رشته", cat: 7 },
      124: { id: "DAAL_ADAS", title: "دال عدس", cat: 7 },
      125: { id: "ADASI", title: "عدسی", cat: 7 },
      126: { id: "KHORAK_LOOBIA", title: "خوراک لوبيا", cat: 7 },
      127: { id: "ASH_RESHTEH", title: "آش رشته", cat: 7 },
      128: { id: "ASH_SHOLEGHALAMKAR", title: "آش شله قلمکار", cat: 7 },
      129: { id: "ASH_JO", title: "آش جو", cat: 7 },
      130: { id: "ASH_DOOGH", title: "آش دوغ", cat: 7 },
      131: { id: "ASH_GOJEH", title: "آش گوجه", cat: 7 },
      140: { id: "ABGOOSHT", title: "آبگوشت", cat: 8 },
      141: { id: "KOOFTEH_TABRIZI", title: "کوفته تبريزی", cat: 8 },
      142: { id: "MIRZA_GHASEMI", title: "ميرزا قاسمی", cat: 8 },
      143: { id: "BAGHALA_GHATOGH", title: "باقلا قاتق", cat: 8 },
      160: { id: "SHINSEL", title: "شينسل مرغ", cat: 9 },
      161: { id: "NUGHET_MORGH", title: "ناگت مرغ", cat: 9 },
      162: { id: "FILEH_SOKHARI", title: "فيله سوخاری", cat: 9 },
      163: { id: "MORGH_SIBZAMINI_SOKHARI", title: "مرغ سوخاری با سیب زمینی", cat: 9 },
      180: { id: "EGG_OMLET", title: "املت", cat: 10 },
      181: { id: "OMLET_CHEESE", title: "املت و پنير", cat: 10 },
      182: { id: "EGG_NIMROO", title: "تخم مرغ نيمرو", cat: 10 },
      183: { id: "EGG_ABPAZ", title: "تخم مرغ آبپز", cat: 10 },
      184: { id: "EGG_TOAST", title: "تخم مرغ با تست", cat: 10 },
      185: { id: "SOBHANEH_ENGLISI", title: "صبحانه انگليسی", cat: 10 },
      200: { id: "FILEH_MORGH_SANDWICH", title: "ساندويچ فيله مرغ", cat: 11 },
      201: { id: "KOTLET_SANDWICH", title: "ساندويچ کتلت", cat: 11 },
      202: { id: "KOOKOO_SABZI_SANDWICH", title: "ساندويچ کوکوسبزی", cat: 11 },
      203: { id: "KOOKOO_SIBZAMINI_SANDWICH", title: "ساندويچ کوکو سيب زمينی", cat: 11 },
      204: { id: "SHAVERMA_MORGH", title: "شاورما مرغ", cat: 11 },
      205: { id: "MORGH_GHARCH_SANDWICH", title: "ساندويچ مرغ و قارچ", cat: 11 },
      206: { id: "HAMBERGER_SANDWICH", title: "ساندويچ همبرگر", cat: 11 },
      220: { id: "GOOSHT_GARCH_SIBZAMINI_KHORAK", title: "خوراک گوشت و قارچ و سیب زمینی", cat: 12 },
      240: { id: "PIZZA", title: "پيتزا", cat: 13 },
      260: { id: "SAMBOOSEH", title: "سمبوسه", cat: 18 },
      261: { id: "BURK", title: "بورک", cat: 18 },
      262: { id: "KAMPIR", title: "کمپير", cat: 18 },
      280: { id: "BAGHLAVA", title: "باقلوا", cat: 18 },
      281: { id: "KNAFEH", title: "کنافه", cat: 18 },
      300: { id: "SALAD", title: "سالاد", cat: 20 },
      301: { id: "SALAD_FASL", title: "سالاد فصل", cat: 20 },
      302: { id: "SALAD_SHIRAZI", title: "سالاد شيرازی", cat: 20 },
      303: { id: "SALAD_OLVIEH", title: "سالاد الويه", cat: 20 },
      304: { id: "SALAD_SEZAR", title: "سالاد سزار", cat: 20 },
      305: { id: "SALAD_MORGH", title: "سالاد مرغ", cat: 20 },
      306: { id: "SALAD_MAKARANI", title: "سالاد ماکارانی", cat: 20 },
      307: { id: "SALAD_ANDONEZI", title: "سالاد اندونزی", cat: 20 },
  };

  public holidays = ["1404/07/04",
                "1404/07/11",
                "1404/07/18",
                "1404/07/25",
                "1404/08/02",
                "1404/08/09",
                "1404/08/16",
                "1404/08/23",
                "1404/08/30",
                "1404/09/03",
                "1404/09/07",
                "1404/09/14",
                "1404/09/21",
                "1404/09/28",
                "1404/10/05",
                "1404/10/12",
                "1404/10/13",
                "1404/10/19",
                "1404/10/26",
                "1404/10/27",
                "1404/11/03",
                "1404/11/10",
                "1404/11/15",
                "1404/11/17",
                "1404/11/22",
                "1404/11/24",
                "1404/12/01",
                "1404/12/08",
                "1404/12/15",
                "1404/12/20",
                "1404/12/22",
                "1404/12/29",
                "1405/01/01",
                "1405/01/02",
                "1405/01/03",
                "1405/01/04",
                "1405/01/07",
                "1405/01/12",
                "1405/01/13",
                "1405/01/14",
                "1405/01/21",
                "1405/01/25",
                "1405/01/28",
                "1405/02/04",
                "1405/02/11",
                "1405/02/18",
                "1405/02/25",
                "1405/03/01",
                "1405/03/07",
                "1405/03/08",
                "1405/03/14",
                "1405/03/15",
                "1405/03/22",
                "1405/03/29",
                "1405/04/04",
                "1405/04/05",
                "1405/04/12",
                "1405/04/19",
                "1405/04/26",
                "1405/05/02",
                "1405/05/09",
                "1405/05/13",
                "1405/05/16",
                "1405/05/21",
                "1405/05/23",
                "1405/05/30",
                "1405/05/31",
                "1405/06/06",
                "1405/06/09",
                "1405/06/13",
                "1405/06/20",
                "1405/06/27"];

  public messages = {
      success: "تغييرات با موفقيت اِعمال شد",
      successMsg: "پيام با موفقيت اِرسال شد",
      successDelete: "حذف داده با موفقيت انجام شد",
      error: "خطايی رخ داد. لطفا دوباره سعی نماييد",
      incompleteForm: "ابتدا داده ها را وارد نماييد",
      noImageFfile: "ابتدا فايل تصوير را انتخاب کنيد",
      weekPassword: "گذرواژه ضعيفی را انتخاب کرده ايد",
      wrongPassword: "گذرواژه صحيحی را وارد نماييد",
      unmatchPassword: "گذرواژه جديد و تکرار آن يکسان نيستند",
      oldPassword: "گذرواژه نميتواند همان گذرواژه فعلی باشد",
      wrongCaptcha: "متن کد تصويری را اشتباه وارد کرده ايد",
      wrongLogin: "کد يا گذرواژه اشتباه",
      captchaError: "مقدار عبارت رياضی اشتباه است",
      loginFirstToVote: "برای شرکت در نظرسنجی ابتدا وارد سايت شويد" ,
      noOptionSelected: "ابتدا گزينه ای را انتخاب نماييد",
      timeout: "زمان پاسخدهی به پايان رسيد. لطفا بعدا دوباره سعی کنيد",
      inactiveExam: "آزمون فعال نيست",
      invalidExam: "چنين آزمونی وجود ندارد",
      answerTimePassed: "زمان شما به اتمام رسيده است. لطفا پاسخها را ارسال کنيد",
      answerSubmitted: "پاسخهای شما با موفقيت ارسال شدند",
      largeFormFileSelected: "سايز فايل ارسالی نمی تواند بيشتر از دو مگابايت باشد"
  };
  
  public images = {
      exam: {
        maxwidth: 1000, 
        maxheight: 1400, 
        quality: 65 
      },
      personely: { 
        maxwidth: 200, 
        maxheight: 300, 
        quality: 60 
      },
      maxHtmlSize: 512000,
      emptyImage: this.urls.resourceUri + "/images/nophoto.svg",
      noThumbnail: this.urls.resourceUri + "/images/nothumbnail.png",
      imageGalleryIcon: this.urls.resourceUri + "/images/imageGallery.png",
      baloon: this.urls.resourceUri + "/tools/baloon.webp",
      pdfIcon: this.urls.iconUri + "/FileIcons/pdf.svg",
      docIcon: this.urls.iconUri + "/FileIcons/doc.png",
      zipIcon: this.urls.iconUri + "/FileIcons/zip.svg",
      xlsIcon: this.urls.iconUri + "/FileIcons/xls.svg",
      swfIcon: this.urls.iconUri + "/FileIcons/swf.png",
      mp3Icon: this.urls.iconUri + "/FileIcons/mp3.svg",
      aviIcon: this.urls.iconUri + "/FileIcons/avi.png"
  };

  public icons = {
    besmArabi: {class: "BesmArabic", url: "besm1.svg", title: "به نام خدا"},
    besmFarsi: {class: "BesmFarsi", url: "besm2.svg", title: "به نام خدا"},
    salavat: {class: "Salavat", url: "salavat1.svg", title: "عبارت صلوات"},
    ayehIcon: {class: "Icon", url: "tadabbor_quran.webp", title: "تدبر در قرآن"},
    farajPray: {class: "FarajPray", url: "doafaraj.webp", title: "دعای فرج"},
    hadisIcon: {class: "Icon", url: "hadis.webp", title: "حديث روز"},
    yearPoem: {class: "YearPoem", url: "yearpoem04.webp", title: "شعار سال"},
    jokeIcon: {class: "Icon", url: "joke.webp", title: "لطيفه روز"},
    VerboseIcon: {class: "Icon", url: "verbose.webp", title: "ضرب المثل"},
    mashahirIcon: {class: "Icon", url: "mashahir.png", title: "مشاهير"},
    baloonIcon: {class: "Icon", url: "baloon.webp", title: "تبريک تولد"},
    quranNewsIcon: {class: "Icon", url: "qurannews.webp", title: "اخبار قرآنی"},
    eduNewsIcon: {class: "Icon", url: "edunews.webp", title: "اخبار آموزش و پرورش"},
    itNewsIcon: {class: "Icon", url: "artnews.webp", title: "اخبار فن آوری"},
    sportNewsIcon: {class: "Icon", url: "sportnews.webp", title: "اخبار ورزشی"},
    foodNewsIcon: {class: "Icon", url: "foodnews.webp", title: "اخبار تغذيه و آشپزی"},
    artNewsIcon: {class: "Icon", url: "artnews.webp", title: "اخبار هنری"},
    sanjeshNewsIcon: {class: "Icon", url: "sanjeshnews.webp", title: "اخبار سازمان سنجش"},
    sresearchNewsIcon: {class: "Icon", url: "studentresearchnews.webp", title: "پژوهشهای دانش آموزی"},
    kidNewsIcon: {class: "Icon", url: "kidnews.webp", title: "اخبار کودک و نوجوان"},
    healthNewsIcon: {class: "Icon", url: "healthnews.webp", title: "اخبار پزشکی و سلامت"}
  };

  public colors = {
      successBgColor: "#D0F5A9",
      errorBgColor: "#F5BCA9"
  };
}
