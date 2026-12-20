import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConstantService {

  constructor() { }

  private resourceUrlBase : string = "https://resource.webthinker.net";
  public webthinkerUri: string = "https://www.webthinker.net";
  public FORM_MAX_FILE_UPLOAD_SIZE: number = 2097152;
  public SANDCAT_URL: string = "https://school.sandcatapp.ir";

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
    themeUri: this.resourceUrlBase + "/rayaSchool/themes_v2_4/",
    reportThemeUri: this.resourceUrlBase + "/rayaSchool/reportcardThemes_v7/",
    textToLogoUri: this.resourceUrlBase + "/services/TextToLogo.aspx",
    authenticationUri: this.webthinkerUri + "/wbutility/AuthenticateUser.aspx",
    webformUrl: this.webthinkerUri +"/wbutility/showForm.aspx",
    manaUrl: this.webthinkerUri +"/wbutility/showForm.aspx",
    openWeatherMapUri: "https://openweathermap.org/img/w/",
    taddaborLink: "http://tadabbor.org/?page=tadabbor",
  };

  public holidays = ["1405/07/03",
                "1405/07/10",
                "1405/07/17",
                "1405/07/24",
                "1405/08/01",
                "1405/08/08",
                "1405/08/15",
                "1405/08/22",
                "1405/08/29",
                "1405/09/06",
                "1405/09/13",
                "1405/09/20",
                "1405/09/27",
                "1405/10/02",
                "1405/10/04",
                "1405/10/11",
                "1405/10/16",
                "1405/10/18",
                "1405/10/25",
                "1405/11/02",
                "1405/11/04",
                "1405/11/09",
                "1405/11/16",
                "1405/11/22",
                "1405/11/23",
                "1405/11/30",
                "1405/12/07",
                "1405/12/09",
                "1405/12/14",
                "1405/12/19",
                "1405/12/20",
                "1405/12/21",
                "1405/12/28",
                "1405/12/29",
                "1406/01/01",
                "1406/01/02",
                "1406/01/03",
                "1406/01/04",
                "1406/01/06",
                "1406/01/12",
                "1406/01/13",
                "1406/01/14",
                "1406/01/20",
                "1406/01/27",
                "1406/02/03",
                "1406/02/10",
                "1406/02/17",
                "1406/02/24",
                "1406/02/27",
                "1406/02/31",
                "1406/03/04",
                "1406/03/07",
                "1406/03/14",
                "1406/03/15",
                "1406/03/21",
                "1406/03/25",
                "1406/03/26",
                "1406/03/28",
                "1406/04/04",
                "1406/04/11",
                "1406/04/18",
                "1406/04/25",
                "1406/05/01",
                "1406/05/03",
                "1406/05/08",
                "1406/05/11",
                "1406/05/12",
                "1406/05/15",
                "1406/05/20",
                "1406/05/22",
                "1406/05/29",
                "1406/06/05",
                "1406/06/12",
                "1406/06/19",
                "1406/06/26"];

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
      timeout: "زمان پاسخ دهی به پايان رسيد. لطفا بعدا دوباره سعی کنيد",
      timeouExam: "زمان پاسخ دهی به پايان رسيده است.",
      inactiveExam: "آزمون فعال نيست",
      invalidExam: "چنين آزمونی وجود ندارد",
      answerTimePassed: "زمان شما به اتمام رسيده است. لطفا پاسخها را ارسال کنيد",
      answerSubmitted: "پاسخهای شما با موفقيت ارسال شدند",
      largeFormFileSelected: "سايز فايل ارسالی نمی تواند بيشتر از دو مگابايت باشد",
      paymentRequired: "پرداخت انجام نشده است",
      ncodeReuired: "کد ملی را وارد نکرده ايد"
  };
  
  public images = {
      exam: {
        maxwidth: 700, 
        maxheight: 1000, 
        quality: 65 ,
        sizelimit: 5
      },
      personely: { 
        maxwidth: 200, 
        maxheight: 300, 
        quality: 65 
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
    hadisIcon: {class: "Icon", url: "hadis.webp", title: "حديث روز"},
    jokeIcon: {class: "Icon", url: "joke.webp", title: "لطيفه روز"},
    verboseIcon: {class: "Icon", url: "verbose.webp", title: "ضرب المثل"},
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
