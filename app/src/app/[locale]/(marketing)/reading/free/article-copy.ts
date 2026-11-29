/**
 * Long-form copy for the free-reading landing page.
 *
 * English and Farsi only. Arabic keeps the short picker that was already
 * shipping; these strings are not message-bundle keys, so they do not have
 * to exist in ar.json.
 *
 * Tone is self-reflection. The draw is a cryptographic shuffle and the
 * "future" position is momentum, not a prediction.
 */

export type ArticleHref = '/love-tarot' | '/yes-or-no' | '/career-tarot';

export type Inline = string | { href: ArticleHref; label: string };

export type FreeReadingArticle = {
  sections: { heading: string; paragraphs: Inline[][] }[];
  faq: { question: string; answer: string }[];
};

const en: FreeReadingArticle = {
  sections: [
    {
      heading: 'A free tarot reading you can start without signing up',
      paragraphs: [
        [
          'This page is a three-card tarot reading you can draw immediately. You choose a topic, you may write a question, and you turn over three cards. What comes back is one short narrative that reads those cards together. It is here for self-reflection. It is not a forecast, a diagnosis, or a claim that anyone can see your future.',
        ],
        [
          'You do not need an account, an email address, or a payment method to draw. The cards are shuffled in your browser with a cryptographic random source, the same family of tools used when a result has to be unpredictable. Nothing on this page looks up a profile and then picks a card to match it. If you come back later, you get a new shuffle, not a replay of the last one.',
        ],
        [
          'There is a fair-use limit so the reading stays available to other people: three free readings in a twenty-four hour window from the same connection. That is the whole gate in front of the draw. An account is optional, and it is for saving a history, not for unlocking the cards on this page.',
        ],
      ],
    },
    {
      heading: 'How the three positions work',
      paragraphs: [
        [
          'The spread is Past, Present, and Future. Those names are three angles on one situation. They are not a calendar, and the third card is not a date.',
        ],
        [
          'Past is what you are already carrying into the question. It might be a decision you made, a hope you have not said out loud, or a habit that keeps the same scene repeating. It is useful when you notice you have been telling the story as if it started today. A past card does not prove that an old event caused the present one. It asks whether that theme is still in the room.',
        ],
        [
          'Present is the stance you are in right now, including the part that is easy to skip. A card here often describes attention more than events: what you are protecting, what you are rushing, and what you are calling confusion when it is actually a choice you have not made. If the present card and your own week do not recognize each other, say so. A reflective reading that never misses is not being honest.',
        ],
        [
          'Future is the direction that stance is already pointing. Read it as momentum. If nothing in your approach changes, this is the kind of scene the current pattern leans toward. It is not a promise that an event will happen, and it is not a reason to stop deciding for yourself. If the picture is one you do not want, the useful question is what in the present card you would have to do differently. The future card does not lock the week.',
        ],
        [
          'Reversals are part of the draw. A reversed card is not the opposite of its upright meaning. Here it usually marks a theme that is blocked, turned inward, or not ready to be acted on. The narrative says which of those fits the question you asked, instead of handing you a reversed keyword and leaving you to guess.',
        ],
      ],
    },
    {
      heading: 'Asking a question the reading can actually reflect',
      paragraphs: [
        [
          'A useful question is specific, and it is about you. "What am I not seeing in this job search?" gives the three cards a situation to describe. "When will I get the offer, and for what salary?" asks for facts the cards do not have. The reading can help you notice how you are holding the search. It cannot see an inbox, a hiring manager, or next month.',
        ],
        [
          'For a yes-or-no question, ask one decision. "Should I send the message I have been rewriting?" is a decision. "Will they love me?" is a guess about another person\'s mind, and this reading will not pretend to know it. The three cards then work as the considerations around your decision: what led here, what is true now, and what this choice leans toward if you keep the approach you described. You still choose. The reading is a structured pause, not a verdict you are required to obey.',
        ],
        [
          'Leave the question blank if you want a general reading. The narrative stays with the cards and with the topic you picked, without inventing a crisis you did not bring. Write in ordinary language. You do not need tarot vocabulary, a birth date, or anyone else\'s name. If the question is longer than a few sentences, cut it down to the decision in front of you. A long question usually hides two questions, and a three-card spread holds one of them well.',
        ],
      ],
    },
    {
      heading: 'Love, work, and a straight yes or no',
      paragraphs: [
        [
          'The same three-card shape is used for every topic on this page. The topic tells the interpretation which part of your life to stay with, so a love question is not answered with advice about money, and a career question is not turned into a story about romance.',
        ],
        [
          'If the question is about a relationship, draw it here, then read the longer guide to how these cards tend to describe closeness, distance, and repair. That guide is the ',
          { href: '/love-tarot', label: 'love tarot' },
          ' page. It is background for the same deck, not a different kind of magic, and it will not tell you what the other person is thinking either.',
        ],
        [
          'If the question is about work, study, or a change of direction, the ',
          { href: '/career-tarot', label: 'career tarot' },
          ' page explains how a three-card spread sits next to larger layouts when a decision has more than one moving part. Use this free reading for the decision that is actually in front of you this week. Use the longer guide when you want the map of the positions before you draw.',
        ],
        [
          'If you want a single lean rather than a story, the ',
          { href: '/yes-or-no', label: 'yes or no' },
          ' page explains how to treat a short answer without turning it into a rule. You can still draw the three cards from this page with the yes-or-no topic. The narrative will aim at the decision and say what the lean is resting on, which is usually more useful than the word yes or the word no by itself.',
        ],
        [
          'A general reading is the right choice when you do not want to force the week into one category. People often notice, while reading it, that the "general" question was about work or about a relationship after all. You can draw again later with the sharper topic. You do not have to pretend the first question was the real one.',
        ],
      ],
    },
    {
      heading: 'What you are reading when the story appears',
      paragraphs: [
        [
          'The interpretation is one narrative across all three cards. It is not three dictionary entries pasted in a row, and it is not a list of keywords with your name dropped in. The writing looks for a thread: how the past card pressures the present one, and how the present card makes the future card more or less likely as a direction.',
        ],
        [
          'Read it once without deciding anything. Then ask two plain questions in your own words. "What in this is already true of my week?" and "What would I do in the next two days if I took this seriously?" If you cannot answer the first with a real detail, the reading did not land. That happens. Draw later with a clearer question rather than pulling cards until you get the picture you wanted. That habit turns the deck into a search for reassurance, which is the opposite of what this page is for.',
        ],
        [
          'The story will sometimes sound confident. Confidence of tone is not evidence. Treat any sentence that feels exact as information about your own attention: it named something you recognize. Treat any sentence that feels imported as noise. You are allowed to disagree with a card. The draw is random. The meaning is the conversation you have with it, not a fact the shuffle proved.',
        ],
        [
          'This reading will not tell you what another person thinks, whether someone will stay, or whether a job will be offered. It will not time an event. If you need a medical, legal, financial, or mental-health decision, talk to a qualified person. The cards are a mirror for reflection. They are not a substitute for advice from someone who is actually responsible for that advice.',
        ],
      ],
    },
    {
      heading: 'What is included, and what is not',
      paragraphs: [
        [
          'The reading on this page is free. There is no account wall in front of the draw and no payment form at the end of it. You see the three cards and the narrative in the same visit.',
        ],
        [
          'An optional free account is a different thing. It keeps a history and includes a small daily credit balance for other spreads, including a single card and the horseshoe. It does not add follow-up questions. Follow-up questions, where you stay inside one reading and ask again, belong to the paid plans. Pro and Premium each include two follow-up questions per reading at no extra credit. Every follow-up after those two costs one credit from the monthly allowance. The free plan, and this page, do not include them.',
        ],
        [
          'If the fair-use limit is reached, the page says so and invites you to come back later or to create an account. It does not pretend the limit is unlimited. Three readings a day is enough to sit with a real question. It is not enough to keep shuffling until the cards agree with you, which is a good limit to have.',
        ],
      ],
    },
    {
      heading: 'A short way to use the result',
      paragraphs: [
        [
          'After the narrative, write one sentence that starts with "This reminds me of" and one that starts with "I could". Stop there. If you want a second look at the same cards, read them again tomorrow and see which sentence still feels true. The cards will not have changed. Your reading of them might, which is usually the point of doing this at all.',
        ],
        [
          'When a card is one you already know, resist the urge to replace the narrative with the meaning you memorized. The point of reading three cards together is the relationship between them. A hopeful card in the past and a heavy card in the present is a different story from the same two cards swapped. Let the positions do that work before you reach for a glossary.',
        ],
        [
          'If you want the traditional meaning of a single card after the reading, the card pages on this site are a reference, not a correction of the narrative. A dictionary meaning is general. The story on this page is trying to stay with the question you asked. Hold the general meaning lightly if it fights the specific story, and notice which one you trust more. That preference is information too: it shows what you were hoping the cards would say.',
        ],
      ],
    },
  ],
  faq: [
    {
      question: 'Is this free tarot reading actually free?',
      answer:
        'Yes. You can draw a three-card reading on this page without paying and without creating an account. There is a fair-use limit of three readings in twenty-four hours from the same connection, so the service stays available. Hitting that limit is not a paywall on the cards you already drew.',
    },
    {
      question: 'Do I need to sign up?',
      answer:
        'No. The draw and the narrative do not ask for an email address. An account is optional. It saves a history and includes a small daily credit balance for other spreads. It is not required to use this page.',
    },
    {
      question: 'What spread is the free reading?',
      answer:
        'It is always three cards: Past, Present, and Future. You can aim them at a general question, love, career, or a yes-or-no decision. The positions stay the same. The topic only tells the narrative which part of your life to stay with.',
    },
    {
      question: 'Are the cards random?',
      answer:
        'Yes. The shuffle runs in your browser with a cryptographic random source. The cards are not chosen from a profile, a quiz, or a script that already knows the answer you want. A later visit is a new shuffle.',
    },
    {
      question: 'Can I ask about love, work, or a yes-or-no decision?',
      answer:
        'Yes. Pick that topic before you draw, and put the actual decision in the question if you have one. The love, career, and yes-or-no guides on this site explain how to read those topics without treating the cards as a verdict. This page uses the same three-card draw for all of them.',
    },
    {
      question: 'Is this a prediction?',
      answer:
        'No. The future position describes the direction of your current stance if nothing changes. It does not time an event, read another person\'s mind, or replace medical, legal, financial, or mental-health advice. Use it as a prompt for noticing, and disagree with it when it does not match your week.',
    },
  ],
};

const fa: FreeReadingArticle = {
  sections: [
    {
      heading: 'فال تاروت رایگانی که بدون ثبت‌نام شروع می‌شود',
      paragraphs: [
        [
          'این صفحه یک خوانش سه‌کارتی است که همان لحظه می‌توانید بکشید. موضوع را انتخاب می‌کنید، اگر بخواهید سؤالی می‌نویسید، و سه کارت را برمی‌گردانید. آنچه برمی‌گردد یک روایت کوتاه است که هر سه کارت را با هم می‌خواند. این متن برای خوداندیشی است. پیش‌بینی نیست، تشخیص نیست، و ادعایی ندارد که کسی آیندهٔ شما را می‌بیند.',
        ],
        [
          'برای کشیدن کارت به حساب، ایمیل یا پرداخت نیاز ندارید. کارت‌ها در مرورگر شما با یک منبع تصادفی رمزنگاری‌شده بر زده می‌شوند؛ همان خانواده از ابزارها که وقتی نتیجه باید غیرقابل‌پیش‌بینی باشد به کار می‌رود. این صفحه پروفایلی را نگاه نمی‌کند تا کارتی مطابق آن انتخاب کند. اگر بعداً برگردید، بر زدن تازه‌ای می‌گیرید، نه تکرار همان خوانش قبلی.',
        ],
        [
          'برای اینکه خوانش برای دیگران هم در دسترس بماند، یک سقف استفادهٔ منصفانه هست: سه خوانش رایگان در یک بازهٔ بیست‌وچهارساعته از همان اتصال. این تنها مانعی است که جلوی کشیدن کارت قرار دارد. ساختن حساب اختیاری است و برای نگه داشتن تاریخچه است، نه برای باز کردن کارت‌های همین صفحه.',
        ],
      ],
    },
    {
      heading: 'سه جایگاه چطور کار می‌کنند',
      paragraphs: [
        [
          'گسترش این صفحه گذشته، حال و آینده است. این نام‌ها سه زاویه به یک موقعیت‌اند. تقویم نیستند و کارت سوم یک تاریخ نیست.',
        ],
        [
          'گذشته چیزی است که از قبل با خودتان به سؤال آورده‌اید. ممکن است تصمیمی باشد که گرفته‌اید، امیدی که بلند نگفته‌اید، یا عادتی که همان صحنه را تکرار می‌کند. وقتی متوجه می‌شوید داستان را طوری تعریف کرده‌اید که انگار از امروز شروع شده، این جایگاه به کار می‌آید. کارت گذشته ثابت نمی‌کند یک اتفاق قدیمی علت وضعیت امروز است. می‌پرسد آیا آن مضمون هنوز در اتاق هست یا نه.',
        ],
        [
          'حال موضعی است که همین حالا در آن ایستاده‌اید، از جمله بخشی که راحت نادیده گرفته می‌شود. کارت اینجا اغلب توجه را وصف می‌کند نه رویداد را: از چه چیزی محافظت می‌کنید، به چه چیزی شتاب می‌دهید، و چه چیزی را سردرگمی می‌نامید در حالی که در واقع انتخابی است که هنوز نکرده‌اید. اگر کارت حال و هفتهٔ واقعی شما یکدیگر را به جا نیاوردند، همان را بگویید. خوانشی که هرگز خطا نمی‌کند صادق نیست.',
        ],
        [
          'آینده جهتی است که همین موضع از قبل به آن اشاره دارد. آن را به‌عنوان شتاب بخوانید. اگر در رویکردتان چیزی عوض نشود، این همان نوع صحنه‌ای است که الگوی فعلی به سمتش متمایل است. قول نیست که رخدادی اتفاق می‌افتد، و دلیلی نیست که تصمیم را از خودتان بگیرید. اگر تصویر چیزی است که نمی‌خواهید، سؤال مفید این است که در کارت حال چه چیزی را باید جور دیگری انجام دهید. کارت آینده هفته را قفل نمی‌کند.',
        ],
        [
          'کارت معکوس بخشی از کشیدن است. معکوس بودن، معنیِ وارونهٔ کارت ایستاده نیست. اینجا معمولاً مضمونی را نشان می‌دهد که مسدود است، به درون برگشته، یا هنوز آمادهٔ عمل نیست. روایت می‌گوید کدام‌یک با سؤالی که پرسیده‌اید می‌خواند، به‌جای آنکه یک کلیدواژهٔ معکوس به شما بدهد و حدس را به خودتان بسپارد.',
        ],
      ],
    },
    {
      heading: 'سؤالی که خوانش واقعاً می‌تواند بازتاب دهد',
      paragraphs: [
        [
          'سؤال مفید مشخص است و دربارهٔ خود شماست. «در این جست‌وجوی کار چه چیزی را نمی‌بینم؟» به سه کارت یک موقعیت برای وصف کردن می‌دهد. «کی پیشنهاد می‌رسد و با چه حقوقی؟» واقعیتی را می‌خواهد که کارت‌ها ندارند. خوانش می‌تواند کمک کند ببینید جست‌وجو را چطور در دست گرفته‌اید. صندوق ورودی، مدیر استخدام، یا ماه بعد را نمی‌بیند.',
        ],
        [
          'برای سؤال بله یا خیر، یک تصمیم بپرسید. «پیامی را که مدام بازنویسی می‌کنم بفرستم؟» یک تصمیم است. «آیا او مرا دوست خواهد داشت؟» حدسی دربارهٔ ذهن شخص دیگری است و این خوانش وانمود نمی‌کند آن را می‌داند. سه کارت آن‌گاه ملاحظات دور همان تصمیم‌اند: چه چیزی شما را به اینجا رساند، اکنون چه چیزی راست است، و اگر همین رویکرد را ادامه دهید این انتخاب به کدام سو متمایل است. انتخاب همچنان با شماست. خوانش یک مکث ساخت‌یافته است، نه حکمی که موظف به اطاعت از آن باشید.',
        ],
        [
          'اگر خوانش عمومی می‌خواهید سؤال را خالی بگذارید. روایت با کارت‌ها و با موضوعی که انتخاب کرده‌اید می‌ماند و بحرانی را که نیاورده‌اید اختراع نمی‌کند. به زبان معمولی بنویسید. به واژگان تاروت، تاریخ تولد، یا نام شخص دیگری نیاز ندارید. اگر سؤال بلندتر از چند جمله شد، آن را به تصمیمی که جلوی شماست کوتاه کنید. سؤال بلند معمولاً دو سؤال را پنهان می‌کند و گسترش سه‌کارتی یکی از آن‌ها را خوب نگه می‌دارد.',
        ],
      ],
    },
    {
      heading: 'عشق، کار، و یک بله یا خیر سرراست',
      paragraphs: [
        [
          'برای هر موضوع در این صفحه همان شکل سه‌کارتی به کار می‌رود. موضوع به تفسیر می‌گوید در کدام بخش از زندگی شما بماند، تا سؤال عشق با توصیهٔ مالی جواب داده نشود و سؤال شغل به داستان عاشقانه تبدیل نشود.',
        ],
        [
          'اگر سؤال دربارهٔ یک رابطه است، اینجا بکشید و بعد راهنمای بلندتر را بخوانید که این کارت‌ها نزدیکی، فاصله و ترمیم را چطور وصف می‌کنند. آن راهنما صفحهٔ ',
          { href: '/love-tarot', label: 'تاروت عشق' },
          ' است. زمینهٔ همان دسته است، نه نوع دیگری از قدرت، و آن هم به شما نمی‌گوید طرف مقابل چه فکری می‌کند.',
        ],
        [
          'اگر سؤال دربارهٔ کار، تحصیل، یا تغییر مسیر است، صفحهٔ ',
          { href: '/career-tarot', label: 'تاروت شغلی' },
          ' توضیح می‌دهد گسترش سه‌کارتی کنار چیدمان‌های بزرگ‌تر چطور می‌نشیند وقتی تصمیم بیش از یک جزء متحرک دارد. از این خوانش رایگان برای تصمیمی استفاده کنید که واقعاً همین هفته جلوی شماست. از راهنمای بلندتر وقتی استفاده کنید که پیش از کشیدن، نقشهٔ جایگاه‌ها را می‌خواهید.',
        ],
        [
          'اگر به‌جای داستان یک تمایل کوتاه می‌خواهید، صفحهٔ ',
          { href: '/yes-or-no', label: 'بله یا خیر' },
          ' توضیح می‌دهد جواب کوتاه را چطور بخوانید بدون آنکه آن را به قاعده تبدیل کنید. همچنان می‌توانید سه کارت را از همین صفحه با موضوع بله یا خیر بکشید. روایت به سمت تصمیم می‌رود و می‌گوید این تمایل روی چه چیزی ایستاده است؛ و این معمولاً از خودِ کلمهٔ بله یا خیر مفیدتر است.',
        ],
        [
          'خوانش عمومی وقتی درست است که نمی‌خواهید هفته را به زور در یک دسته جا دهید. خیلی‌ها وسط خواندن متوجه می‌شوند سؤال «عمومی» در واقع دربارهٔ کار یا دربارهٔ یک رابطه بوده است. بعداً می‌توانید با موضوع دقیق‌تر دوباره بکشید. لازم نیست وانمود کنید سؤال اول همان سؤال واقعی بوده است.',
        ],
      ],
    },
    {
      heading: 'وقتی داستان ظاهر می‌شود چه چیزی را می‌خوانید',
      paragraphs: [
        [
          'تفسیر یک روایت است روی هر سه کارت. سه مدخل فرهنگ لغت پشت سر هم نیست و فهرستی از کلیدواژه‌ها با نام شما در میانشان نیست. نوشته به دنبال یک رشته است: کارت گذشته چطور به کارت حال فشار می‌آورد، و کارت حال چطور کارت آینده را به‌عنوان یک جهت محتمل‌تر یا نامحتمل‌تر می‌کند.',
        ],
        [
          'یک بار بخوانید بدون آنکه چیزی را تصمیم بگیرید. بعد دو سؤال ساده را با زبان خودتان بپرسید. «کدام بخش از این همین حالا در هفتهٔ من راست است؟» و «اگر این را جدی بگیرم در دو روز آینده چه کار می‌کنم؟» اگر به سؤال اول با یک جزئیات واقعی جواب ندهید، خوانش ننشسته است. این اتفاق می‌افتد. بعداً با سؤال روشن‌تر بکشید، به‌جای آنکه کارت بکشید تا تصویری را که می‌خواستید بگیرید. آن عادت دسته را به جست‌وجوی دلگرمی تبدیل می‌کند و این صفحه برای آن نیست.',
        ],
        [
          'داستان گاهی مطمئن به نظر می‌رسد. اطمینانِ لحن شاهد نیست. جمله‌ای را که دقیق حس می‌شود اطلاعاتِ توجه خودتان بدانید: چیزی را نام برده که می‌شناسید. جمله‌ای را که وارداتی حس می‌شود نویز بدانید. مجازید با یک کارت مخالف باشید. کشیدن تصادفی است. معنی، گفت‌وگویی است که با آن دارید، نه واقعیتی که بر زدن ثابت کرده باشد.',
        ],
        [
          'این خوانش به شما نمی‌گوید شخص دیگری چه فکر می‌کند، آیا کسی می‌ماند، یا آیا کاری پیشنهاد می‌شود. زمان یک رخداد را تعیین نمی‌کند. اگر به تصمیم پزشکی، حقوقی، مالی، یا سلامت روان نیاز دارید با فرد متخصص حرف بزنید. کارت‌ها آینه‌ای برای تأمل‌اند. جانشین توصیه‌ای نیستند که مسئولیتش با کسی است که واقعاً آن توصیه را می‌دهد.',
        ],
      ],
    },
    {
      heading: 'چه چیزی هست و چه چیزی نیست',
      paragraphs: [
        [
          'خوانش این صفحه رایگان است. دیواری از حساب جلوی کشیدن کارت نیست و در پایان فرم پرداختی نیست. سه کارت و روایت را در همان بازدید می‌بینید.',
        ],
        [
          'حساب رایگانِ اختیاری چیز دیگری است. تاریخچه را نگه می‌دارد و برای گسترش‌های دیگر، از جمله تک‌کارت و نعل اسبی، اعتبار روزانهٔ کوچکی دارد. پرسش تکمیلی اضافه نمی‌کند. پرسش تکمیلی، یعنی ماندن در همان خوانش و دوباره پرسیدن، مال طرح‌های پولی است. حرفه‌ای و ویژه هر کدام در هر خوانش دو پرسش تکمیلی بدون اعتبار اضافه دارند. هر پرسش بعد از آن دو تا، یک اعتبار از سهمیهٔ ماهانه برمی‌دارد. طرح رایگان، و این صفحه، آن را شامل نمی‌شوند.',
        ],
        [
          'اگر به سقف استفادهٔ منصفانه برسید، صفحه همان را می‌گوید و دعوت می‌کند بعداً برگردید یا حساب بسازید. وانمود نمی‌کند سقف نامحدود است. سه خوانش در روز برای نشستن با یک سؤال واقعی کافی است. برای آن کافی نیست که آن‌قدر بر بزنید تا کارت‌ها با شما موافق شوند، و این محدودیت خوبی است.',
        ],
      ],
    },
    {
      heading: 'راه کوتاهی برای استفاده از نتیجه',
      paragraphs: [
        [
          'بعد از روایت، یک جمله بنویسید که با «این یادم می‌آورد» شروع شود و یکی که با «می‌توانم» شروع شود. همان‌جا بایستید. اگر می‌خواهید نگاه دومی به همان کارت‌ها بیندازید، فردا دوباره بخوانیدشان و ببینید کدام جمله هنوز راست حس می‌شود. کارت‌ها عوض نشده‌اند. خواندن شما از آن‌ها شاید عوض شده باشد، و معمولاً اصلِ کار همین است.',
        ],
        [
          'وقتی کارتی را از قبل می‌شناسید، جلوی این وسوسه را بگیرید که روایت را با معنایی که حفظ کرده‌اید عوض کنید. نکتهٔ خواندن سه کارت با هم، رابطهٔ میان آن‌هاست. یک کارت امیدوار در گذشته و یک کارت سنگین در حال، داستانی متفاوت از همان دو کارتِ جابه‌جا شده است. پیش از آنکه سراغ واژه‌نامه بروید، بگذارید جایگاه‌ها این کار را بکنند.',
        ],
        [
          'اگر بعد از خوانش معنی سنتی یک کارت را می‌خواهید، صفحه‌های کارت در این سایت مرجع‌اند، نه تصحیحِ روایت. معنی فرهنگ‌لغتی کلی است. داستان این صفحه سعی می‌کند با سؤالی که پرسیده‌اید بماند. اگر معنی کلی با داستان مشخص درگیر شد، آن را سبک نگه دارید و توجه کنید به کدام‌یک بیشتر اعتماد می‌کنید. آن ترجیح هم اطلاعات است: نشان می‌دهد امید داشتید کارت‌ها چه بگویند.',
        ],
      ],
    },
  ],
  faq: [
    {
      question: 'آیا این فال تاروت رایگان واقعاً رایگان است؟',
      answer:
        'بله. می‌توانید در این صفحه یک خوانش سه‌کارتی بکشید بدون پرداخت و بدون ساختن حساب. سقف استفادهٔ منصفانه سه خوانش در بیست‌وچهار ساعت از همان اتصال است تا سرویس در دسترس بماند. رسیدن به این سقف، دیوار پرداخت روی کارت‌هایی نیست که از قبل کشیده‌اید.',
    },
    {
      question: 'آیا باید ثبت‌نام کنم؟',
      answer:
        'نه. کشیدن کارت و روایت ایمیل نمی‌خواهند. حساب اختیاری است. تاریخچه را ذخیره می‌کند و برای گسترش‌های دیگر اعتبار روزانهٔ کوچکی دارد. برای استفاده از این صفحه لازم نیست.',
    },
    {
      question: 'خوانش رایگان چه گسترشی است؟',
      answer:
        'همیشه سه کارت است: گذشته، حال و آینده. می‌توانید آن‌ها را به سؤال عمومی، عشق، شغل، یا یک تصمیم بله یا خیر بگیرید. جایگاه‌ها همان می‌مانند. موضوع فقط به روایت می‌گوید در کدام بخش از زندگی شما بماند.',
    },
    {
      question: 'آیا کارت‌ها تصادفی‌اند؟',
      answer:
        'بله. بر زدن در مرورگر شما با یک منبع تصادفی رمزنگاری‌شده انجام می‌شود. کارت‌ها از روی پروفایل، آزمون، یا متنی که از قبل جواب دلخواه شما را می‌داند انتخاب نمی‌شوند. بازدید بعدی یک بر زدن تازه است.',
    },
    {
      question: 'می‌توانم دربارهٔ عشق، کار، یا یک تصمیم بله یا خیر بپرسم؟',
      answer:
        'بله. پیش از کشیدن آن موضوع را انتخاب کنید و اگر تصمیم مشخصی دارید آن را در سؤال بنویسید. راهنماهای عشق، شغل، و بله یا خیر در این سایت توضیح می‌دهند آن موضوع‌ها را چطور بخوانید بدون آنکه کارت‌ها را حکم بدانید. این صفحه برای همهٔ آن‌ها همان کشیدن سه‌کارتی را به کار می‌برد.',
    },
    {
      question: 'آیا این یک پیش‌بینی است؟',
      answer:
        'نه. جایگاه آینده جهت موضع فعلی شما را وصف می‌کند اگر چیزی عوض نشود. زمان یک رخداد را تعیین نمی‌کند، ذهن شخص دیگری را نمی‌خواند، و جای مشاورهٔ پزشکی، حقوقی، مالی، یا سلامت روان را نمی‌گیرد. از آن به‌عنوان دعوتی برای متوجه شدن استفاده کنید و وقتی با هفتهٔ شما نمی‌خواند با آن مخالف باشید.',
    },
  ],
};

export const FREE_READING_ARTICLES = { en, fa } as const;

export function articlePlainText(article: FreeReadingArticle): string {
  const parts: string[] = [];
  for (const section of article.sections) {
    parts.push(section.heading);
    for (const paragraph of section.paragraphs) {
      for (const inline of paragraph) {
        parts.push(typeof inline === 'string' ? inline : inline.label);
      }
    }
  }
  for (const item of article.faq) {
    parts.push(item.question, item.answer);
  }
  return parts.join(' ');
}
