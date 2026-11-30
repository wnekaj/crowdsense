/* =========================================================================
   CROWDSENSE — LAUNCH SCHEDULE · LAUNCH: MON 20 JULY 2026
   All figures verified against raw tables; each day's reveal cites its
   own source.

   Scheduling: each question carries a "date" (YYYY-MM-DD, London time) and
   runs on exactly that day. Two undated entries cover the rest:
     taster   — marked taster: true, runs on the days before launch only.
     backup   — the fallback for any day after launch that has no dated
                question, so the game never goes blank if the bank runs dry.
   Past days are re-scored from their saved guesses, so a question that has
   already been played must never change: pin it to its date before
   swapping the backup.

   Email-only fields, both optional and ignored by the game:
     teaser — the short hook used in the daily email's subject line. If a
              question has none, email.html derives one from the question
              text, which is safe but usually too long for a subject.
     fact   — the reveal sentence after the percentage, e.g. "of Brits
              say ...". Only needed when the question doesn't begin
              "What percentage of ...", since email.html otherwise builds
              this from the question itself.
   ========================================================================= */

var CS_QUESTIONS = [

  /* ---------- TASTER (the days before launch, and only those) ---------- */
  {
    date: "",
    taster: true,
    question: "What percentage of Brits agreed Andy Burnham would be an improvement on Keir Starmer as Prime Minister?",
    answer: 49,
    source: "Public First poll of 2,013 UK adults, 26–29 June 2026",
    teaser: "Is Burnham an upgrade on Starmer?"
  },

  /* ---------- BACKUP (any day after launch with no dated question) ------- */
  {
    date: "",
    question: "What percentage of Brits say they have a Boots Advantage Card?",
    answer: 62,
    source: "Public First poll of 2,015 UK adults, 16–30 January 2026",
    teaser: "How many Brits carry a Boots card?"
  },

  {
    date: "2026-07-20",  // Day 1
    question: "What percentage of the public think Andy Burnham will be a good leader?",
    answer: 40,
    source: "Public First poll of 2,013 UK adults, 26–29 June 2026",
    teaser: "How many back Burnham as leader?"
  },
  {
    date: "2026-07-21",  // Day 2
    question: "What percentage of Brits agree that talking politics on a first date is usually a bad idea?",
    answer: 62,
    source: "Public First poll of 2,045 UK adults, 19–22 January 2026",
    teaser: "Is politics a first-date dealbreaker?"
  },
  {
    date: "2026-07-22",  // Day 3
    question: "What percentage of the public say they have travelled outside of Europe?",
    answer: 76,
    source: "Public First poll of 3,025 UK adults, 13–15 March 2026",
    teaser: "How many Brits have left Europe?"
  },
  {
    date: "2026-07-23",  // Day 4
    question: "What percentage of British adults say they gamble at least once a week?",
    answer: 25,
    source: "Public First poll of 2,076 UK adults, 29 May – 2 June 2026",
    teaser: "How many Brits gamble every week?"
  },
  {
    date: "2026-07-24",  // Day 5
    question: "What percentage of Brits say they're currently registered on a dating app or website?",
    answer: 12,
    source: "Public First poll of 2,045 UK adults, 19–22 January 2026",
    teaser: "How many Brits are on dating apps?"
  },
  {
    date: "2026-07-25",  // Day 6
    question: "What percentage of Brits say they'd be willing to volunteer for military service if the UK mainland was invaded?",
    answer: 44,
    source: "Public First poll of 1,983 UK adults, 6–9 March 2026",
    teaser: "Who would sign up if Britain was invaded?"
  },
  {
    date: "2026-07-26",  // Day 7
    question: "What percentage of UK workers said they didn't take a single day off work due to sickness in 2025?",
    answer: 41,
    source: "Public First poll of 1,308 working UK adults, 16–30 January 2026",
    teaser: "How many took no sick days last year?"
  },
  {
    date: "2026-07-27",  // Day 8
    question: "What percentage of Brits think the UK's best days are behind it?",
    answer: 37,
    source: "Public First poll of 3,025 UK adults, 13–15 March 2026",
    teaser: "Are Britain's best days behind it?"
  },
  {
    date: "2026-07-28",  // Day 9
    question: "What percentage of Brits say they have never tried a vape?",
    answer: 72,
    source: "Public First poll of 2,010 UK adults, 21 February – 5 March 2025",
    teaser: "How many have never touched a vape?"
  },
  {
    date: "2026-07-29",  // Day 10
    question: "What percentage of the public have an unfavourable view of Nigel Farage?",
    answer: 49,
    source: "Public First poll of 2,013 UK adults, 26–29 June 2026",
    teaser: "How unpopular is Nigel Farage?"
  },
  {
    date: "2026-07-30",  // Day 11
    question: "What percentage of the public say they tend to buy organic products from the supermarket?",
    answer: 32,
    source: "Public First poll of 3,025 UK adults, 13–15 March 2026",
    teaser: "How many Brits buy organic?"
  },
  {
    date: "2026-07-31",  // Day 12
    question: "What percentage of Brits say they watched or listened to any of Andy Burnham's first speech as Prime Minister outside 10 Downing Street?",
    answer: 55,
    source: "Public First poll of 1,995 UK adults, 24–27 July 2026",
    teaser: "Who watched Burnham's first speech?"
  },
  {
    date: "2026-08-01",  // Day 13
    question: "What percentage of the public say they support allowing new oil and gas exploration in the North Sea?",
    answer: 64,
    source: "Public First poll of 1,995 UK adults, 24–27 July 2026",
    teaser: "Do Brits want more North Sea drilling?"
  },
  {
    date: "2026-08-02",  // Day 14
    question: "What percentage of UK workers say they've been promoted at work in the past year?",
    answer: 30,
    source: "Public First poll of 1,352 working UK adults, 20–26 March 2026",
    teaser: "How many workers got promoted?"
  },
  {
    date: "2026-08-03",  // Day 15
    question: "What percentage of Brits say they smoke every day?",
    answer: 12,
    source: "Public First poll of 2,010 UK adults, 21 February – 5 March 2025",
    teaser: "How many Brits smoke every day?"
  },
  {
    date: "2026-08-04",  // Day 16
    question: "What percentage of **18–34 year-olds** say they have used AI to help write a break-up or rejection message?",
    answer: 10,
    source: "Public First poll of 2,045 UK adults, 19–29 January 2026",
    teaser: "Who's using AI to dump people?"
  },
  {
    date: "2026-08-05",  // Day 17
    question: "What percentage of Brits say it's likely a nuclear weapon will be used in a conflict in the next five years?",
    answer: 44,
    source: "Public First poll of 2,024 UK adults, April 2026",
    teaser: "How many expect a nuclear strike?"
  },
  {
    date: "2026-08-06",  // Day 18
    question: "If a general election were called tomorrow, what percentage of Brits say they would vote Labour?",
    answer: 23,
    source: "Public First poll of 2,183 UK adults, 21–25 July 2026",
    teaser: "How many would vote Labour tomorrow?",
    // question doesn't start "What percentage of ...", so spell the line out
    fact: "of Brits say they would vote Labour if a general election were called tomorrow"
  },
  {
    date: "2026-08-07",  // Day 19
    question: "What percentage of Brits say they have absolutely no plans to start a business in the next five years?",
    answer: 62,
    source: "Public First poll of 4,158 UK adults, 19–29 January 2026",
    teaser: "How many will never start a business?"
  },
  {
    date: "2026-08-08",  // Day 20
    question: "What percentage of Londoners say they've attended a protest in the last year?",
    answer: 13,
    source: "Public First poll of 1,041 London adults, 19–22 June 2026",
    teaser: "How many Londoners are protesting?"
  },
  {
    date: "2026-08-09",  // Day 21
    question: "What percentage of Brits support scrapping the planned digital ID scheme?",
    answer: 67,
    source: "Public First poll of 1,995 UK adults, 24–27 July 2026",
    teaser: "Do Brits want digital ID scrapped?"
  },
  {
    date: "2026-08-10",  // Day 22
    question: "What percentage of Brits support capping bus fares in England at £2?",
    answer: 73,
    source: "Public First poll of 1,995 UK adults, 24–27 July 2026",
    teaser: "How popular is the £2 bus fare cap?"
  },
  {
    date: "2026-08-11",  // Day 23
    question: "What percentage of Brits name levels of immigration as one of the top three issues facing the country?",
    answer: 41,
    source: "Public First poll of 1,995 UK adults, 24–27 July 2026",
    teaser: "How big an issue is immigration?"
  },
  {
    date: "2026-08-12",  // Day 24
    question: "What percentage of Brits say they go to the gym at least once a week?",
    answer: 23,
    source: "Public First poll of 2,015 UK adults, 16–30 January 2026",
    teaser: "How many Brits go to the gym weekly?"
  },
  {
    date: "2026-08-13",  // Day 25
    question: "What percentage of Brits say they have not been ill at all in the past year?",
    answer: 35,
    source: "Public First poll of 2,015 UK adults, 16–30 January 2026",
    teaser: "How many Brits dodged illness all year?"
  },
  {
    date: "2026-08-14",  // Day 26
    question: "What percentage of Brits trust pharmacists to give them accurate medical advice?",
    answer: 79,
    source: "Public First poll of 2,015 UK adults, 16–30 January 2026",
    teaser: "Do Brits trust their pharmacist?"
  },
  {
    date: "2026-08-15",  // Day 27
    question: "What percentage of Brits feel optimistic about the impact of technology on society?",
    answer: 61,
    source: "Public First poll of 5,578 UK adults, 20 March – 2 April 2026",
    teaser: "Are Brits optimistic about tech?"
  },
  {
    date: "2026-08-16",  // Day 28
    question: "What percentage of **UK workers** say they feel confident in their abilities at work?",
    answer: 92,
    source: "Public First poll of 4,118 working UK adults, 20 March – 2 April 2026",
    teaser: "How confident are Brits at work?"
  },
  {
    date: "2026-08-17",  // Day 29
    question: "What percentage of Brits describe themselves as thick-skinned?",
    answer: 44,
    source: "Public First poll of 4,005 UK adults, 24–30 October 2025",
    teaser: "How thick-skinned are Brits?"
  },
  {
    date: "2026-08-18",  // Day 30
    question: "What percentage of Brits say they do not believe in a god or gods?",
    answer: 41,
    source: "Public First poll of 4,005 UK adults, 24–30 October 2025",
    teaser: "How many Brits are non-believers?"
  },
  {
    date: "2026-08-19",  // Day 31
    question: "What percentage of Brits say they always ask if anyone else wants a cup of tea when they make one?",
    answer: 80,
    source: "Public First poll of 4,005 UK adults, 24–30 October 2025",
    teaser: "Do Brits offer you a cuppa?"
  },
  {
    date: "2026-08-20",  // Day 32
    question: "What percentage of Brits say they like to take the mick out of other people?",
    answer: 34,
    source: "Public First poll of 4,005 UK adults, 24–30 October 2025",
    teaser: "How many Brits take the mick?"
  },
  {
    date: "2026-08-21",  // Day 33
    // deliberately the disagree side of the statement, not the agree side
    question: "What percentage of Brits disagree that everyone should buy a round at the pub?",
    answer: 20,
    source: "Public First poll of 4,005 UK adults, 24–30 October 2025",
    teaser: "Who objects to buying a round?"
  },
  {
    date: "2026-08-22",  // Day 34
    question: "What percentage of Brits think families should eat together?",
    answer: 75,
    source: "Public First poll of 4,005 UK adults, 24–30 October 2025",
    teaser: "Should families eat together?"
  },
  {
    date: "2026-08-23",  // Day 35
    question: "What percentage of Brits agree that Britain is the greatest country in the world?",
    answer: 44,
    source: "Public First poll of 4,005 UK adults, 24–30 October 2025",
    teaser: "Is Britain the greatest country?"
  },
  {
    date: "2026-08-24",  // Day 36 — the first multi-part day
    question: "What percentage of Brits say they currently use Instagram?",
    answer: 53,
    source: "Public First poll of 4,005 UK adults, 24–30 October 2025",
    teaser: "How many Brits use Instagram?",
    // MULTI-PART DAY. The same question is put to four groups in turn, each
    // revealed before the next is asked. The day's score is the mean of the
    // four errors, so it sits on the same scale as an ordinary day.
    //   stem   the question asked of every part, written once
    //   parts  label (short, for the score box) · ask (how the category reads
    //          in the question, defaults to label) · answer
    // Part one is the whole population — "All adults" by default — and the
    // heading returns to the neutral "question" above once the day is over.
    stem: "What percentage say they currently use Instagram?",
    // 53 and 49 are read straight off the total and male columns. The tables
    // publish 18-24 / 25-34 and 55-64 / 65+ separately, with no combined
    // bands, so those two are the weighted means of the pairs:
    //   18-34  (82 x 557 + 79 x 681) / 1238 = 80.4  -> 80
    //   55+    (30 x 562 + 17 x 841) / 1403 = 22.2  -> 22
    parts: [
      { label: "All adults", ask: "All adults",       answer: 53 },
      { label: "Men",        ask: "Men",              answer: 49 },
      { label: "18–34s",     ask: "18–34 year-olds",  answer: 80 },
      { label: "55+",        ask: "55s and over",     answer: 22 }
    ]
  },
  {
    date: "2026-08-25",  // Day 37 — back to the standard single-question format
    question: "What percentage of Brits say they have sung the national anthem at a public event in the past year?",
    answer: 40,
    source: "Public First poll of 4,005 UK adults, 24–30 October 2025",
    teaser: "How many Brits sang the anthem this year?",
    // 40 is the net of the four recency bands in the total column, which the
    // tables publish separately rather than as a running total:
    //   past week 5 + past month 10 + past six months 12 + past year 13 = 40
  },
  {
    date: "2026-08-26",  // Day 38
    question: "What percentage of Brits say they have ever ridden in a fully self-driving car?",
    answer: 17,
    // 17 is "yes, multiple times" 7 + "yes, once" 10.
    // Asked of 1,180 of the 2,051 (weighted), a 57.5% split. That sub-sample's
    // age profile matches the full sample's — every band within about one
    // standard error, chi-square 3.98 on 5 df, p = 0.55 — so it reads as a
    // random split rather than a screened group, and the figure carries to
    // all UK adults.
    source: "Public First poll of 1,180 UK adults, 2–9 May 2026",
    teaser: "Who's ridden in a driverless car?"
  },
  {
    date: "2026-08-27",  // Day 39
    question: "What percentage of Brits say they have already had an AI as a friend?",
    answer: 10,
    source: "Public First poll of 2,051 UK adults, 2–9 May 2026",
    teaser: "How many Brits have an AI friend?"
  },
  {
    date: "2026-08-28",  // Day 40
    question: "What percentage of Brits say that someone in a committed relationship using an AI for sexual or intimate interactions is cheating?",
    answer: 53,
    // 53 is "definitely cheating" 27 + "probably cheating" 26
    source: "Public First poll of 2,051 UK adults, 2–9 May 2026",
    teaser: "Is using an AI for intimacy cheating?"
  },
  {
    date: "2026-08-29",  // Day 41
    question: "What percentage of Brits say they have shared political content with friends or family in the past month?",
    answer: 18,
    source: "Public First poll of 2,005 UK adults, 24–28 April 2026",
    teaser: "How many Brits share political content?"
  },
  {
    date: "2026-08-30",  // Day 42
    question: "What percentage of Brits say they have a favourable view of Zack Polanski?",
    answer: 23,
    source: "Public First poll of 2,007 UK adults, 13–17 August 2026",
    teaser: "How popular is Zack Polanski?"
  },
  {
    date: "2026-08-31",  // Day 43
    question: "What percentage of Brits say they have a negative view of Donald Trump?",
    answer: 70,
    // 70 is "negative" 17 + "very negative" 53
    source: "Public First poll of 2,042 UK adults, 6–9 February 2026",
    teaser: "How many Brits view Trump negatively?"
  },
  {
    date: "2026-09-01",  // Day 44
    question: "What percentage of Brits say they would consider travelling to be one of their hobbies or interests?",
    answer: 56,
    // pick-any-that-apply list; travelling came third, behind listening to
    // music 67 and reading 61
    source: "Public First poll of 2,202 UK adults, 13 March – 2 April 2025",
    teaser: "How many Brits call travelling a hobby?"
  },
  {
    date: "2026-09-02",  // Day 45
    question: "What percentage of Brits say they currently consider themselves to be 'sporty'?",
    answer: 36,
    source: "Public First poll of 2,202 UK adults, 13 March – 2 April 2025",
    teaser: "How many Brits think they're sporty?"
  },
  {
    date: "2026-09-03",  // Day 46
    question: "What percentage of Brits agree that they would rather not try than try and fail?",
    answer: 24,
    // the tables print the net: strongly agree 4 + agree 20 = total agree 24
    source: "Public First poll of 2,202 UK adults, 13 March – 2 April 2025",
    teaser: "Would Brits rather not try than fail?"
  },
  {
    date: "2026-09-04",  // Day 47
    question: "What percentage of Brits count fantasy leagues among the sports content they enjoy?",
    answer: 9,
    // from "what type of sports-related content do you enjoy consuming?" — a
    // pick-all list led by live sport 57, final scores 32 and highlights 31
    source: "Public First poll of 2,202 UK adults, 13 March – 2 April 2025",
    teaser: "How many Brits enjoy fantasy leagues?"
  },
  {
    date: "2026-09-05",  // Day 48
    question: "What percentage of Brits say they have watched tennis coverage in the past six months?",
    answer: 25,
    // pick-all list led by football 60; tennis and rugby tie on 25
    source: "Public First poll of 2,202 UK adults, 13 March – 2 April 2025",
    teaser: "How many Brits watched tennis?"
  },
  {
    date: "2026-09-06",  // Day 49
    question: "What percentage of Brits agree that it is silly not to vote in elections?",
    answer: 67,
    // 67 is the total-agree net: strongly agree + somewhat agree. It checks
    // out against the crossbreaks — men 39+26=65 and women 40+28=68 weight
    // to 66.5, the six age bands (55/60/59/66/72/84) to 66.9.
    source: "Public First poll of 3,025 UK adults, 13–16 March 2026",
    teaser: "Is it silly not to vote?"
  },
  {
    date: "2026-09-07",  // Day 50
    question: "What percentage of Brits use the word 'supper' to describe their evening meal?",
    answer: 25,
    // read off the total column. Falls steeply with age: 36 among 25-34s
    // down to 16 among 55-64s.
    source: "Public First poll of 3,025 UK adults, 13–16 March 2026",
    teaser: "How many Brits call it supper?"
  },
  {
    date: "2026-09-08",  // Day 51
    question: "What percentage of Brits say they currently invest in stocks, shares or other financial assets outside a pension?",
    answer: 36,
    // same "which of the following are true for you?" battery as the supper
    // question, so taken as the same poll
    source: "Public First poll of 3,025 UK adults, 13–16 March 2026",
    teaser: "How many Brits invest outside a pension?"
  },
  {
    date: "2026-09-09",  // Day 52
    question: "What percentage of Brits say they go to a local pub or bar at least once a week?",
    answer: 26,
    // net of the four weekly-or-more bands in the total column:
    //   multiple times a day 1 + once a day 2 + multiple times a week 9
    //   + once a week 14 = 26
    // men 33 against women 18 — the widest gender gap in the run so far
    source: "Public First poll of 3,025 UK adults, 13–16 March 2026",
    teaser: "How many Brits go to the pub weekly?"
  },
  {
    date: "2026-09-10",  // Day 53
    question: "What percentage of Brits say they spend time in nature at least once a week?",
    answer: 63,
    // net of the four weekly-or-more bands in the total column:
    //   multiple times a day 10 + once a day 13 + multiple times a week 27
    //   + once a week 13 = 63
    // barely splits by gender: men 64, women 60
    source: "Public First poll of 3,025 UK adults, 13–16 March 2026",
    teaser: "How many Brits get out in nature weekly?"
  },
  {
    date: "2026-09-11",  // Day 54
    question: "What percentage of Brits say they have a favourable view of Kemi Badenoch?",
    answer: 36,
    // Total favourable across all three bands, the usual reading of the
    // scale: very 10 + somewhat 13 + slightly 13 = 36. Against it, neutral
    // 21, total unfavourable 33 (10 + 8 + 15) and don't know 9.
    // If the house convention drops "slightly favourable" it would be 23 —
    // and the Polanski question on 30 August is set at exactly 23, so the
    // two need to be derived the same way before this runs.
    source: "Public First poll of 2,008 UK adults, 13–17 August 2026",
    teaser: "How popular is Kemi Badenoch?"
  },
  {
    date: "2026-09-12",  // Day 55
    question: "What percentage of Brits say maths was their favourite subject at school?",
    answer: 16,
    // read off the total column. The rest: generally liked it 34, neutral 21,
    // generally disliked it 15, least favourite 13, don't know 2.
    source: "Public First poll of 8,021 UK adults, 3–16 October 2025",
    teaser: "How many Brits loved maths at school?"
  },
  {
    date: "2026-09-13",  // Day 56
    question: "What percentage of Brits say they enjoy puzzles?",
    answer: 64,
    // total agree: strongly 24 + somewhat 40 = 64.
    // The statement put to respondents was narrower than the question as
    // worded here: "I enjoy trying difficult puzzles, even if I might not
    // solve them".

    source: "Public First poll of 8,021 UK adults, 3–16 October 2025",
    teaser: "How many Brits enjoy puzzles?"
  },
  {
    date: "2026-09-14",  // Day 57
    question: "What percentage of Brits say they do not trust journalists at all?",
    answer: 33,
    // The scale runs trust completely 5, somewhat trust 23, trust a little 35,
    // do not trust at all 33 — there is no middle distrust band, so 33 is the
    // only clean "don't trust" figure. Any trust at all comes to 63.
    source: "Public First poll of 8,021 UK adults, 3–16 October 2025",
    teaser: "How many Brits distrust journalists?"
  },
  {
    date: "2026-09-15",  // Day 58
    question: "What percentage of Brits agree that the US is a reliable ally?",
    answer: 34,
    // agree net: strongly 9 + agree 25 = 34. More disagree than agree —
    // 23 + 16 = 39 — with 22 neither and 4 don't know.
    // Same poll as the Trump question on 31 August.
    source: "Public First poll of 2,042 UK adults, 6–9 February 2026",
    teaser: "Is the US a reliable ally?"
  },
  {
    date: "2026-09-16",  // Day 59
    question: "What percentage of Brits say the cost of living is one of the top three issues facing the country?",
    answer: 60,
    // far the biggest on the list. Others visible: illegal immigration 37,
    // crime 17, housing 13, taxation 11, leaving the EU 10, pensions 3.
    source: "Public First poll of 4,072 GB adults, 14–19 June 2026",
    teaser: "How big an issue is the cost of living?"
  },
  {
    date: "2026-09-17",  // Day 60
    question: "What percentage of Brits say they would support wind farms being built in the UK?",
    answer: 74,
    // the grid's printed total positive: slightly 16 + somewhat 20 +
    // strongly support 38. Against 12 total negative, for a net of 62.
    // Solar is level on 74; nuclear 49, North Sea drilling 48, coal 32 and
    // fracking 27 sit behind it.
    source: "Public First poll of 4,072 GB adults, 14–19 June 2026",
    teaser: "How many Brits back wind farms?"
  },
  {
    date: "2026-09-18",  // Day 61
    question: "What percentage of Brits say they use cash as a payment method every day?",
    answer: 17,
    // several times a day 10 + once a day 7 = 17.
    // Asked of everyone who uses any payment method rather than of all
    // respondents, which is all but the whole sample — nobody answered
    // "never" to cash. A few times a week is the modal answer, on 29.
    source: "Public First poll of 2,145 UK adults, 30 October – 2 November 2025",
    teaser: "How many Brits use cash daily?"
  },
  {
    date: "2026-09-19",  // Day 62
    question: "What percentage of Brits say a car is their main method of transport on a daily basis?",
    answer: 55,
    // read off the total column. Walking is second on 22, public transport
    // 19, bikes and e-scooters 3. Climbs steeply with age: 31 among 18-24s
    // to 64 among the over-65s.
    source: "Public First poll of 2,003 UK adults, 20–26 June 2025",
    teaser: "How many Brits get around by car?"
  },
  {
    date: "2026-09-20",  // Day 63
    question: "What percentage of Brits say they go on holiday more than once a year?",
    answer: 49,
    // everything more often than "once a year": daily 1 + several times a
    // week 2 + once a week 2 + several times a month 2 + once a month 3
    // + a few times a year 39 = 49.
    // Against it, once a year 34 and never 14.
    source: "Public First poll of 2,003 UK adults, 20–26 June 2025",
    teaser: "How often do Brits go on holiday?"
  },
  {
    date: "2026-09-21",  // Day 64
    question: "What percentage of Brits say they would support extending the smoking ban to outdoor areas of cafes, bars and restaurants?",
    answer: 65,
    // the grid's printed total support: strongly 41 + somewhat 24 = 65,
    // against 20 total oppose. Highest among the over-65s (71) and ABs (73),
    // lowest among C2s (59).
    source: "Public First poll of 2,010 UK adults, 21 February – 5 March 2025",
    teaser: "Should outdoor smoking be banned?"
  },
  {
    date: "2026-09-22",  // Day 65
    question: "What percentage of Brits say they would support higher taxes on alcoholic drinks?",
    answer: 46,
    // the grid's printed total support: strongly 24 + support 22 = 46,
    // against 32 opposed, for a net of 14. Same poll and same scale as the
    // smoking-ban question the day before, where support ran to 65.
    source: "Public First poll of 2,010 UK adults, 21 February – 5 March 2025",
    teaser: "Do Brits back higher alcohol taxes?"
  },
  {
    date: "2026-09-23",  // Day 66
    question: "What percentage of Brits agree that the gap between the poorest and richest families in the UK is too large?",
    answer: 74,
    // Total agree in the total column: strongly 41 + agree 33 = 74, against
    // 8 disagreeing. The 72 on the crosstab's Total Agree row belongs to the
    // Female column, not the total — men are 75, and 75/72 weight to 73.5.
    // Rebuilding the total from the crossbreaks agrees: 73.8 from the six
    // age bands (whose bases sum to the full 2,008) and 73.5 by social grade.
    source: "Public First poll of 2,008 UK adults, 11–14 March 2025",
    teaser: "Is the rich-poor gap too large?"
  },
  {
    date: "2026-09-24",  // Day 67
    question: "What percentage of Brits say they have ever voted Conservative in a UK general election?",
    answer: 46,
    // read off the total column; no 49, can't remember 5. Barely splits by
    // gender (men 47, women 45) but climbs hard with age: 26 among 18-24s,
    // low 40s through the middle bands, 52 among 55-64s.
    source: "Public First poll of 2,011 UK adults, 12–17 September 2025",
    teaser: "How many Brits have ever voted Tory?"
  },
  {
    date: "2026-09-25",  // Day 68
    // Nothing was scheduled for today, so the fallback ran — then the
    // Burnham taster. Pinned here so the backup can change without
    // altering a day that has already been played.
    question: "What percentage of Brits agreed Andy Burnham would be an improvement on Keir Starmer as Prime Minister?",
    answer: 49,
    source: "Public First poll of 2,013 UK adults, 26–29 June 2026",
    teaser: "Is Burnham an upgrade on Starmer?"
  },
  {
    date: "2026-09-26",  // Day 69
    question: "What percentage of Brits say they play one or more musical instruments?",
    answer: 23,
    // read off the total column. Pick-all list: 64 play nothing and sing
    // nothing, 18 sing. Falls steeply with age, 36 among 18-24s to 14 among
    // 55-64s.
    source: "Public First poll of 4,012 UK adults, 26–31 January 2024",
    teaser: "How many Brits play an instrument?"
  },
  {
    date: "2026-09-27",  // Day 70
    question: "What percentage of Brits say they have ever attended a live opera performance?",
    answer: 30,
    // read off the total column: 30 yes, 67 no, 3 not sure. Men and women
    // both 30; by age 25 among 18-24s up to 35 among the over-65s. Same
    // poll as the instruments question.
    source: "Public First poll of 4,012 UK adults, 26–31 January 2024",
    teaser: "How many Brits have been to the opera?"
  },
  {
    date: "2026-09-28",  // Day 71
    question: "What percentage of Brits say they are part of a local 'neighbourhood' WhatsApp group?",
    answer: 22,
    // "Which of the following are true for you and your local neighbourhood?:
    // I am part of a local WhatsApp group", base all respondents. 22 true, 72
    // not true, 6 don't know, read off the first (total) column; the next two
    // columns, 23 and 20, sit either side of it.
    source: "Public First poll of 4,052 UK adults, 31 January – 5 February 2025",
    teaser: "How many Brits are in a local 'neighbourhood' WhatsApp group?"
  },
  {
    date: "2026-09-29",  // Day 72
    question: "What percentage of Brits say they have a positive view of Meghan Markle?",
    answer: 18,
    // "positive" 14 + "very positive" 4 = 18 (men 19, women 18). 47 negative,
    // 31 neither. Positive falls from 33 among 18-24s to 6 among the over-65s.
    source: "Public First poll of 2,020 UK adults, 23–27 April 2025",
    teaser: "How many Brits view Meghan Markle positively?"
  },
  {
    date: "2026-09-30",  // Day 73
    question: "What percentage of Brits agree they are proud of their local neighbourhood?",
    answer: 45,
    // total agree, 8 strongly agree + 37 agree = 45; 35 neither, 18 disagree,
    // 2 don't know. Same poll as the WhatsApp question (28 Sept).
    source: "Public First poll of 4,052 UK adults, 31 January – 5 February 2025",
    teaser: "How many Brits are proud of where they live?"
  },
  {
    date: "2026-10-01",  // Day 74
    question: "What percentage of Brits say they order a takeaway at least once a week?",
    answer: 22,
    // daily 1 + several times a week 7 + once a week 14 = 22 (men 28, women
    // 18). 38 among 18-24s and 45 among 25-34s, down to 5 among the over-65s,
    // 43 of whom never order one. Same 2,003 sample and frequency scale as the
    // holiday question.
    source: "Public First poll of 2,003 UK adults, 20–26 June 2025",
    teaser: "How many Brits order a takeaway every week?"
  },
  {
    date: "2026-10-02",  // Day 75
    question: "What percentage of Brits say they want the government to build a closer relationship with the European Union?",
    answer: 70,
    // figure and fieldwork as supplied; no crosstab seen
    source: "Public First poll of 2,028 UK adults, 13–15 September 2026",
    teaser: "How many Brits want closer ties with the EU?"
  },
  {
    date: "2026-10-04",  // Day 77
    question: "What percentage of Brits think the UK should use its armed forces to defend the Falkland Islands if they were invaded again?",
    answer: 69,
    // definitely should 41 + probably should 28 = 69 (men 75, women 62);
    // 17 should not, 14 don't know. Rises from 51 among 18-24s to 75 among
    // the over-65s. Same poll as the EU question.
    source: "Public First poll of 2,028 UK adults, 13–15 September 2026",
    teaser: "Would Brits defend the Falklands again?"
  },
  {
    date: "2026-10-05",  // Day 78
    question: "What percentage of Brits think the First Past the Post voting system is fair?",
    answer: 57,
    // completely fair 18 + mostly fair 39 = 57; 26 unfair (18 mostly, 8
    // completely), 18 don't know. Respondents were first told how FPTP works.
    // Only the total column seen. Same poll as the Falklands question.
    source: "Public First poll of 2,028 UK adults, 13–15 September 2026",
    teaser: "Do Brits think First Past the Post is fair?"
  },
  {
    date: "2026-10-06",  // Day 79
    question: "What percentage of Brits think Andy Burnham needs to win a general election to give his government legitimacy?",
    answer: 50,
    // read off the total column: 50 say he needs an election, 36 say his
    // government is already legitimate. Respondents were told he became PM
    // on 20 July 2026 after an uncontested Labour leadership contest. Same
    // poll (2,028 unweighted, 2,032 weighted) as the Falklands question.
    source: "Public First poll of 2,028 UK adults, 13–15 September 2026",
    teaser: "Does Burnham need an election to be legitimate?"
  },
  {
    date: "2026-10-07",  // Day 80
    question: "What percentage of Brits say they've heard of the term 'rizz'?",
    answer: 19,
    // figure as supplied; no crosstab seen. Source deliberately doesn't
    // name Public First. The first day of the two-guess game.
    source: "Poll of 1,060 UK adults, 7–10 May 2026",
    teaser: "How many Brits have heard of 'rizz'?"
  },
  {
    date: "2026-10-08",  // Day 81
    question: "What percentage of Brits say they know someone who has a criminal record?",
    answer: 34,
    // 34 yes, 65 no, 1 prefer not to say, read off the first column, taken
    // as the total (the column headings weren't in the screenshot; the next
    // column reads 37). The first day of the wider bands.
    source: "Public First poll of 1,009 UK adults, 15–29 November 2024",
    teaser: "How many Brits know someone with a criminal record?"
  },
  {
    date: "2026-10-09",  // Day 82
    question: "What percentage of Brits say they like listening to music to sleep?",
    answer: 40,
    // "Total Agree" read off the first column, taken as the total: 10
    // strongly, 14 moderately and 17 a little agree (40 after rounding);
    // 43 disagree, 16 neither, 1 don't know. The column headings weren't in
    // the screenshot, and the table doesn't name the pollster.
    source: "Online survey of 4,012 UK adults, 26–31 January 2024",
    teaser: "How many Brits like music to fall asleep to?"
  },
  {
    date: "2026-10-10",  // Day 83
    question: "What percentage of Brits say they would support nuclear power stations being built in the UK?",
    answer: 49,
    // read off the first column, taken as the total (the column headings
    // weren't in the screenshot): slightly 15 + somewhat 15 + strongly
    // support 19 = 49. Oppose 27 (strongly 9, somewhat 8, slightly 10),
    // neither 21, don't know 4. Same grid as the wind farms question on
    // 17 September, whose note has nuclear on 49 from the printed totals.
    source: "Public First poll of 4,072 GB adults, 14–19 June 2026",
    teaser: "How many Brits back nuclear power?"
  },
  {
    date: "2026-10-11",  // Day 84
    question: "What percentage of Brits say they prefer to be the 'little spoon'?",
    answer: 37,
    // little spoon 37, big spoon 34, don't know 29, of all GB adults
    // (people without a partner sit in the don't knows). Asked: "When you
    // and a romantic partner are lying on your sides, with one cuddling the
    // other from behind, do you prefer to be big spoon (the person behind)
    // or little spoon (the person in front)?" YouGov daily question; the
    // source deliberately doesn't name the pollster. Sunday opened on the
    // Boots backup; switched to this at about 2:30am at the owner's request,
    // so anyone who'd already played sees their Boots guess scored here.
    source: "Poll of 6,955 GB adults, 21 May 2026",
    teaser: "How many Brits prefer being the little spoon?"
  },
  {
    date: "2026-10-12",  // Day 85
    question: "What percentage of Brits agree that modern art is meaningless?",
    answer: 26,
    // the printed "Total Agree" off the first column, taken as the total
    // (the column headings weren't in the screenshot): strongly agree 8 +
    // agree 17 (26 after rounding). 40 disagree, 31 neither, 3 don't know,
    // net -15. Same poll as the instruments and opera questions.
    source: "PF Global poll of 4,012 UK adults, 26–31 January 2024",
    teaser: "How many Brits think modern art is meaningless?"
  },
  {
    date: "2026-10-13",  // Day 86
    question: "What percentage of Brits say they'd be unlikely to go to a music festival in future?",
    answer: 41,
    // the printed "Total Unlikely" off the first column, taken as the
    // total: unlikely 18 + very unlikely 23. 37 likely, 21 neither, 0
    // don't know. Asked: "If you were looking for something to do for a
    // day out, how likely would you be to consider ... going to a music
    // festival"; worded "in future" at the owner's request. Same poll as
    // Monday's, both cited as PF Global at the owner's request.
    source: "PF Global poll of 4,012 UK adults, 26–31 January 2024",
    teaser: "How many Brits would skip a music festival?"
  },
  {
    date: "2026-10-14",  // Day 87
    question: "What percentage of Brits say they find history interesting?",
    answer: 77,
    // the printed "Total Agree" in the Total column: strongly agree 36 +
    // agree 41. 9 disagree, 14 neither, net +68. Men 80, women 74; 67
    // among 18-24s up to 81 among 55-64s. Same poll as the modern art and
    // music festival questions.
    source: "PF Global poll of 4,012 UK adults, 26–31 January 2024",
    teaser: "How many Brits find history interesting?"
  },
  {
    date: "2026-10-15",  // Day 88
    question: "What percentage of Brits would rather the government kept taxes low than spent more on public services?",
    answer: 53,
    // "Which of the following is more important to you?": that the
    // government keeps taxes on individuals low 53, that it spends more
    // money on public services 39, don't know 8. Read off the first
    // column, taken as the total (the headings weren't in the screenshot).
    source: "PF Global poll of 2,055 UK adults, 11–15 March 2025",
    teaser: "How many Brits put low taxes first?"
  },
  {
    date: "2026-10-16",  // Day 89
    question: "What percentage of Brits agree that the UK government has no money?",
    answer: 39,
    // the printed "Total Agree" off the first column, taken as the total:
    // strongly agree 12 + agree 27. 34 disagree, 22 neither, 5 don't know,
    // net +5. Same poll as Thursday's.
    source: "PF Global poll of 2,055 UK adults, 11–15 March 2025",
    teaser: "How many Brits think the government has no money?"
  },
  {
    date: "2026-10-17",  // Day 90
    question: "What percentage of Brits agree that France shares our values?",
    answer: 56,
    // "Thinking about France do you agree or disagree with the following?:
    // France shares our values". The printed "Total Agree" off the first
    // column, taken as the total: strongly agree 10 + agree 46. 10
    // disagree, 24 neither, 9 don't know. Same poll as Thursday's.
    source: "PF Global poll of 2,055 UK adults, 11–15 March 2025",
    teaser: "How many Brits think France shares our values?"
  },
  {
    date: "2026-10-18",  // Day 91
    question: "What percentage of Brits say their friends would judge them if they worked in the defence industry?",
    answer: 17,
    // the printed "Total Agree" in the Total column: strongly agree 5 +
    // agree 12. 52 disagree, 23 neither, 7 don't know. 27 among 18-24s and
    // 29 among 25-34s, falling to 5 among the over-65s. Same poll as
    // Thursday's: 2,055 UK adults, online, 11-15 March 2025.
    source: "PF Global poll of 2,055 UK adults, 11–15 March 2025",
    teaser: "Would your friends judge you for working in defence?"
  },
  {
    date: "2026-10-19",  // Day 92
    question: "What percentage of Brits say they have a negative view of Elon Musk?",
    answer: 58,
    // the Total column: very negative 40 + somewhat negative 18. Positive
    // 19 (very 6, somewhat 13), neither 19, don't know 5. Over-65s 81
    // negative (62 very), 18-24s 47. Same poll as 15-18 October.
    source: "PF Global poll of 2,055 UK adults, 11–15 March 2025",
    teaser: "How many Brits have a negative view of Elon Musk?"
  },
  {
    date: "2026-10-20",  // Day 93
    question: "What percentage of Brits agree the UK government should make a number of civil servants redundant to improve efficiency?",
    answer: 51,
    // the printed "Total Agree" in the Total column: strongly agree 18 +
    // agree 33. 18 disagree, 23 neither, 9 don't know, net +33. Reform
    // voters 70, Conservative 61, Lib Dem 54, Labour 45; 32 among 18-24s
    // up to 66 among the over-65s. Same poll as 15-19 October.
    source: "PF Global poll of 2,055 UK adults, 11–15 March 2025",
    teaser: "How many Brits back civil service redundancies?"
  },
  {
    date: "2026-10-21",  // Day 94
    question: "What percentage of Brits say they've heard of Mozart?",
    answer: 81,
    // "Which of the following opera composers have you heard of, if any?
    // Select any which apply", read off the first column, taken as the
    // total (the headings weren't in the screenshot). Mozart 81, then
    // Tchaikovsky 68, Wagner 65, Verdi 59, Handel 57, Rossini 47. Same
    // poll as the opera, modern art and history questions.
    source: "PF Global poll of 4,012 UK adults, 26–31 January 2024",
    teaser: "How many Brits have heard of Mozart?"
  },
  {
    date: "2026-10-22",  // Day 95
    question: "What percentage of Brits say their political views are important to their personality?",
    answer: 33,
    // "Which of the following, if any, would you consider important to your
    // personality and who you are? Select any which apply": "My political
    // interest or views" 33, read off the first column, taken as the total
    // (the next two, likely men and women, are 38 and 27). Music tops the
    // list at 57, then food and drink 52, television 47, movies 44, sports
    // 39, entertainment 36; literature 28, art 20. Same poll as Mozart.
    // Worded "political views ... personality" at the owner's request.
    source: "PF Global poll of 4,012 UK adults, 26–31 January 2024",
    teaser: "How many Brits see politics as part of who they are?"
  },
  {
    date: "2026-10-23",  // Day 96
    question: "What percentage of Brits say they'd be more likely to go to the opera than a football match?",
    answer: 37,
    // "If you were given free tickets to the following, which would you be
    // more likely to attend": opera performance 37, football match 50,
    // don't know 13. Read off the first column, taken as the total (the
    // next two, likely men and women, are 27 and 47). Base: "Question
    // randomly assigned to respondents", so a share of the 4,012. Taken
    // to be the same January 2024 poll as the opera and Mozart questions.
    // "if given free tickets" dropped from the wording at the owner's request.
    source: "PF Global poll of 4,012 UK adults, 26–31 January 2024",
    teaser: "How many Brits would pick the opera over football?"
  },
  {
    date: "2026-10-24",  // Day 97
    question: "What percentage of Brits say they'd be likely to visit an art gallery on a day out?",
    answer: 39,
    // "If you were looking for something to do for a day out, how likely
    // would you be to consider ..." visiting an art gallery (the item, as
    // the owner gave it; the statement was cut off in the screenshot).
    // The printed "Total Likely" in the Total column: very likely 11 +
    // likely 28. 36 unlikely, 25 neither, 1 don't know. Same day-out grid
    // as the music festival question. Saturday opened on the Boots backup;
    // switched to this at about 10:25am at the owner's request, so anyone
    // who'd already played sees their Boots guess scored here.
    source: "PF Global poll of 4,012 UK adults, 26–31 January 2024",
    teaser: "How many Brits would visit an art gallery on a day out?"
  },
  {
    date: "2026-10-25",  // Day 98
    question: "What percentage of Brits class golf as one of their hobbies?",
    answer: 9,
    // "Which of the following would you consider to be hobbies or interests
    // you have? Select any which apply": golf 9, read off the first column,
    // taken as the total (the next two, likely men and women, are 15 and 4).
    // The list is led by movies and cinema 51, football 39, pop music 32
    // and video games 30. The screenshot didn't name the poll, its size or
    // its dates; source to be filled in from the owner. Worded "class golf
    // as one of their hobbies" at the owner's request.
    source: "Poll of UK adults",
    teaser: "How many Brits count golf as a hobby?"
  },
  {
    date: "2026-10-26",  // Day 99
    question: "What percentage of Brits say they have a back-up stockpile of drinking water in case of a water outage?",
    answer: 28,
    // "Does your household have the following things in place in the event
    // that the UK were involved in a conflict or came under attack?: Stored
    // drinking water in case mains water is disrupted". Yes 28, no 70,
    // don't know 3, read off the first column, taken as the total (the
    // headings weren't in the screenshot). Worded as the owner gave it. The
    // fieldwork box gives 1,981 UK adults; the same 6-9 March poll is cited
    // as 1,983 on 25 July.
    source: "PF Global poll of 1,981 UK adults, 6–9 March 2026",
    teaser: "How many Brits have stockpiled drinking water?"
  },
  {
    date: "2026-10-27",  // Day 100
    question: "What percentage of Brits say they're more likely to do their food shop online than in person?",
    answer: 18,
    // food and groceries: the printed "Total Positive" (always buy online 6
    // + mostly buy online 13; 19 before rounding). Equally likely 26,
    // mostly in person 24, always in person 30 (total in person 54), never
    // buy 1. PF Global poll for the Startup Coalition; the client isn't
    // named in the source.
    source: "PF Global poll of 1,906 UK adults, 24–27 September 2026",
    teaser: "How many Brits do their food shop online?"
  },
  {
    date: "2026-10-28",  // Day 101
    question: "What percentage of Brits say the cost of living is one of the top three issues facing the country?",
    answer: 68,
    // "Which of the following do you think are the most important issues
    // facing the country at this time? Please select up to three." Cost of
    // living 68, then immigration 41, the NHS 36, the economy 33, crime 19,
    // housing 16, taxation 15. Single (total) column, weighted base 1,995.
    // The same question ran on 16 September from the June poll, answer 60;
    // repeated at the owner's request.
    source: "PF Global poll of 1,995 UK adults, 24–27 July 2026",
    teaser: "How many Brits put the cost of living in their top three?"
  },
  {
    date: "2026-10-29",  // Day 102
    question: "What percentage of Brits say they've sold something on an online marketplace like Vinted or Facebook Marketplace in the last 12 months?",
    answer: 33,
    // "In the last twelve months, have you sold anything through any of the
    // following?": "A second-hand or resale app (e.g. Vinted, Depop, eBay,
    // Facebook Marketplace)" 33 in the Total column. 43 among 18-24s down
    // to 26 among the over-65s; women 38, men 28. Same Startup Coalition
    // poll as the food shop question.
    source: "PF Global poll of 1,906 UK adults, 24–27 September 2026",
    teaser: "How many Brits have sold on Vinted or Marketplace?"
  },
  {
    date: "2026-10-30",  // Day 103
    question: "What percentage of Brits say fine dining is one of their hobbies?",
    answer: 16,
    // the same hobbies list as the golf question on 25 October: "Fine-
    // dining" 16, read off the first column, taken as the total (the next
    // two, likely men and women, are 14 and 18). Tied with tennis; above
    // sciences 15 and cricket 13. Source as for golf, pending the poll's
    // details from the owner.
    source: "Poll of UK adults",
    teaser: "How many Brits count fine dining as a hobby?"
  },
  {
    date: "2026-10-31",  // Day 104
    question: "What percentage of Brits think people should be free to live their lives as they choose, so long as they don't harm others?",
    answer: 85,
    // "Do you agree or disagree with the following?: People should be free
    // to live their lives as they choose, so long as they don't harm
    // others." Strongly agree 42 + agree 43, read off the first column,
    // taken as the total. Neither 11, disagree 3 (2 + strongly 1), don't
    // know 1. Same October 2025 poll as the August questions on 4,005.
    source: "PF Global poll of 4,005 UK adults, 24–30 October 2025",
    teaser: "How many Brits back 'live and let live'?"
  },
  {
    date: "2026-11-01",  // Day 105
    question: "What percentage of Brits think crime is more to do with society than individuals themselves?",
    answer: 51,
    // "To what extent do you agree with the following statements?: The
    // causes of crime are rooted more in wider society than in individuals
    // themselves". Somewhat agree 38 + strongly agree 13, in a single
    // (total) column with base 1,999. Neither 30, disagree 19 (somewhat 14
    // + strongly 5). Worded as the owner gave it. Public First poll for
    // Community Union and Serco; the clients aren't named in the source.
    source: "PF Global poll of 1,999 UK adults, 7–10 July 2026",
    teaser: "How many Brits blame society for crime?"
  },
  {
    date: "2026-11-02",  // Day 106
    question: "What percentage of Brits say they use YouTube at least once a day?",
    answer: 54,
    // "How often do you use the following services and platforms?:
    // YouTube", read off the first column, taken as the total: over 20
    // times a day 6 + 11-20 times 5 + 6-10 times 10 + 2-5 times 19 + once
    // a day 14 = 54 (the next two, likely men and women, sum to 63 and
    // 48). Multiple times a week 17; never 6. Public First poll for Google
    // (PF1375); the client isn't named in the source.
    source: "PF Global poll of 2,017 UK adults, 20–26 March 2026",
    teaser: "How many Brits use YouTube every day?"
  },
  {
    date: "2026-11-03",  // Day 107
    question: "What percentage of Brits think AI is making people less intelligent?",
    answer: 59,
    // figure as supplied by the owner: "59 per cent agree to some extent
    // that 'AI is making people less intelligent'" (total agree). No
    // tables, fieldwork dates or "UK" in what was given; source worded as
    // supplied.
    source: "PF Global survey of 2,000 adults",
    teaser: "How many Brits think AI is dumbing us down?"
  },
  {
    date: "2026-11-04",  // Day 108
    question: "What percentage of Brits think the current state pension is too generous?",
    answer: 4,
    // "Do you think the current state pension is too generous, about right,
    // or too low?" Total column: too generous 4, about right 38, too low
    // 50, don't know 9. PF Global Omnibus (October) for POLITICO UK.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits think the state pension is too generous?"
  },
  {
    date: "2026-11-05",  // Day 109
    question: "What percentage of Brits say they plan to buy Grand Theft Auto 6?",
    answer: 36,
    // "Which of the following statements best applies to you?" Total column:
    // plan to buy it but not as soon as it releases 19 + plan to buy it on
    // release 12 + already pre-ordered 5 = 36. Don't plan to buy 56, don't
    // know 8. The owner's "plan to play" is worded "plan to buy" to match.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits plan to buy GTA 6?"
  },
  {
    date: "2026-11-06",  // Day 110
    question: "What percentage of Brits correctly identified Ed Miliband as the Foreign Secretary?",
    answer: 25,
    // "Foreign Secretary?" (asked to name the holder from a list), Total
    // column: Ed Miliband 25, then Shabana Mahmood and Yvette Cooper 8 each,
    // Wes Streeting 5; don't know 42. September Omni for POLITICO.
    source: "PF Global poll of 2,007 UK adults, 4–8 September 2026",
    teaser: "How many Brits know who the Foreign Secretary is?"
  },
  {
    date: "2026-11-07",  // Day 111
    question: "What percentage of Brits support the state pension triple lock?",
    answer: 59,
    // The question first explained the triple lock (pensions rise by the
    // highest of inflation, average wage growth or 2.5%). Total column:
    // strongly support 27 + somewhat support 32. Oppose 11, neither 23,
    // don't know 7. Same October Omnibus as the 4 November question.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits back the triple lock?"
  },
  {
    date: "2026-11-08",  // Day 112
    question: "What percentage of Brits say they'd find it difficult to pay their housing costs, such as rent or a mortgage?",
    answer: 23,
    // "How easy or difficult do you think it would be to... pay for your
    // current accommodation / housing costs (e.g. rent, mortgage)". Total
    // column: quite difficult 15 + very difficult 8. Easy 47, neither 27,
    // don't know 3.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits struggle to cover their rent or mortgage?"
  },
  {
    date: "2026-11-09",  // Day 113
    question: "What percentage of Brits say they've spoken to a stranger while playing an online video game?",
    answer: 38,
    // "How recently have you done the following, if ever?: Spoken to someone
    // you didn't know before while playing a video game". Total column: 62
    // never, so 38 ever (last two days 6, week 8, month 8, six months 5,
    // year 3, over a year 8).
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits have chatted to strangers while gaming?"
  },
  {
    date: "2026-11-10",  // Day 114
    question: "What percentage of Brits say they have a conversation with a neighbour at least once a week?",
    answer: 55,
    // "How often do you speak to your neighbour(s), beyond saying hello?"
    // Total column: every day or almost 11 + multiple times a week 27 + once
    // a week 17 = 55. Never 7.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits chat to a neighbour every week?"
  },
  {
    date: "2026-11-11",  // Day 115
    question: "What percentage of Brits say they feel pessimistic about the UK economy?",
    answer: 60,
    // "How optimistic or pessimistic do you feel about... the state of the
    // UK economy". Total column: quite pessimistic 32 + very pessimistic 28.
    // Optimistic 20, neither 19, don't know 2.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits are gloomy about the economy?"
  },
  {
    date: "2026-11-12",  // Day 116
    question: "What percentage of Brits say they'd find it easy to cover an emergency expense of £500?",
    answer: 45,
    // "How easy or difficult do you think it would be to... cover an
    // emergency expense of around £500". Total column: very easy 20 + quite
    // easy 25. Difficult 36, neither 16, don't know 2.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits could cover a £500 emergency?"
  },
  {
    date: "2026-11-13",  // Day 117
    question: "What percentage of Brits think climate change is the single most important issue of our time?",
    answer: 14,
    // "How seriously do you take the issue of climate change?" Total column:
    // the single most important issue of our time 14; one of the most
    // important 35; a concern but other issues matter more right now 33; not
    // that much of a concern 7; not a concern at all 6; don't know 4.
    source: "PF Global poll of 2,028 UK adults, 13–15 September 2026",
    teaser: "How many Brits put climate change above everything?"
  },
  {
    date: "2026-11-14",  // Day 118
    question: "What percentage of Brits think it's almost certain that AI will destroy humanity?",
    answer: 12,
    // "In your view, is there any risk that advanced AI will destroy
    // humanity?" Total column: "This is almost certain to happen" 12. No
    // risk 7, very small 22, moderate 28, significant 22, don't know 10. The
    // owner's "certain" is worded "almost certain" to match.
    source: "PF Global poll of 2,028 UK adults, 13–15 September 2026",
    teaser: "How many Brits think AI will almost certainly destroy us?"
  },
  {
    date: "2026-11-15",  // Day 119
    question: "What percentage of Brits say they feel very confident about public speaking?",
    answer: 18,
    // "How confident are you in your ability to do them well?: When speaking
    // or presenting to a group of people". Total column: very confident 18,
    // somewhat 33, not very 25, not at all 21, don't know 3. Men 21, women
    // 14. Public First poll for the Richmond Project; the client isn't
    // named in the source. Same poll as the maths and puzzles questions in
    // September.
    source: "PF Global poll of 8,021 UK adults, 3–16 October 2025",
    teaser: "How many Brits are very confident public speakers?"
  },
  {
    date: "2026-11-16",  // Day 120
    question: "What percentage of Brits say they play Sudoku or similar number puzzles every day or nearly every day?",
    answer: 10,
    // "How often do you usually do each of the following?: Play number-based
    // puzzles or games (e.g. Sudoku, logic puzzles)". Total column: every
    // day or nearly every day 10; most days (3-4 times a week) 13; once or
    // twice a week 21; never 18. Men and women both 10. Same poll as the
    // 15 November question.
    source: "PF Global poll of 8,021 UK adults, 3–16 October 2025",
    teaser: "How many Brits do a Sudoku every day?"
  },
  {
    date: "2026-11-17",  // Day 121
    question: "What percentage of Brits say public transport is good in their local area?",
    answer: 57,
    // figure as supplied by the owner (no table seen): PF Global, 2,016
    // adults, 9-14 July 2026.
    source: "PF Global poll of 2,016 UK adults, 9–14 July 2026",
    teaser: "How many Brits rate their local public transport?"
  },
  {
    date: "2026-11-18",  // Day 122
    question: "What percentage of Brits think the upsides of hotter weather outweigh the downsides?",
    answer: 20,
    // "Thinking about the recent hotter weather, which of the following comes
    // closest to your view?" Total column: the upsides (such as warmer sunnier
    // summers and more British wine) outweigh the downsides 20; the downsides
    // (such as overheating and droughts) outweigh the upsides 45; about even
    // 29; don't know 7. September Omni for POLITICO.
    source: "PF Global poll of 2,007 UK adults, 4–8 September 2026",
    teaser: "How many Brits think hotter weather does more good than harm?"
  },
  {
    date: "2026-11-19",  // Day 123
    question: "What percentage of Brits correctly worked out a 15% tip on a £48 restaurant bill?",
    answer: 60,
    // "Michela's restaurant bill comes to £48. She wants to leave a 15% tip.
    // How much should Michela leave?" Total column: £7.20 (right) 60; £6.20
    // 24; £9.60 4; £8.60 2; don't know 9. Richmond Project poll, as for the
    // public speaking and Sudoku questions.
    source: "PF Global poll of 8,021 UK adults, 3–16 October 2025",
    teaser: "Could Brits work out a 15% tip on £48?"
  },
  {
    date: "2026-11-20",  // Day 124
    question: "What percentage of Brits would scrap council tax if they could abolish one tax?",
    answer: 29,
    // "If you could abolish one of the following taxes, which, if any, would
    // you choose to abolish?" Total column: council tax 29 (top), inheritance
    // tax 22, VAT 14, fuel duty 12, stamp duty 7, capital gains tax 4; none 4,
    // don't know 6. October Omnibus for POLITICO UK.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits would scrap council tax?"
  },
  {
    date: "2026-11-21",  // Day 125
    question: "What percentage of Brits agree the world is becoming a more dangerous place?",
    answer: 82,
    // "Do you agree or disagree with the following?: The world is becoming a
    // more dangerous place". Total column: strongly agree 42 + agree 40.
    // Neither 11, disagree 5, don't know 2. Public First for Politico (UK).
    source: "PF Global poll of 2,028 UK adults, 13–15 September 2026",
    teaser: "How many Brits think the world is getting more dangerous?"
  },
  {
    date: "2026-11-22",  // Day 126
    question: "What percentage of Brits say they turn to an AI tool first when looking something up?",
    answer: 16,
    // "When you look for information or start researching something, which
    // of the following do you usually do first?" Total column: use an AI tool
    // 16; a search engine such as Google 60; ask someone 8; social media 7; a
    // book or printed material 6; don't know 2. October Omnibus.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits ask AI before Google?"
  },
  {
    date: "2026-11-23",  // Day 127
    question: "What percentage of Brits say they like it when politicians show emotion during speeches?",
    answer: 57,
    // "Which of the following comes closer to your view?" Total column: "I
    // like it when politicians show emotion during speeches, as it shows
    // they genuinely care..." 57; "Politicians shouldn't show emotion during
    // speeches, as it can seem like a performance..." 32; don't know 11.
    // October Omnibus for POLITICO UK.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits like politicians to show emotion?"
  },
  {
    date: "2026-11-24",  // Day 128
    question: "What percentage of Brits say they trust doctors completely?",
    answer: 34,
    // "To what extent do you trust or distrust these people or
    // organisations?: Doctors". Total column: trust completely 34, somewhat
    // 47, a little 15, not at all 3. Richmond Project poll; the same grid
    // gave the journalists question in September (scientists 26 completely,
    // teachers 22, MPs 4).
    source: "PF Global poll of 8,021 UK adults, 3–16 October 2025",
    teaser: "How many Brits trust doctors completely?"
  },
  {
    date: "2026-11-25",  // Day 129
    question: "What percentage of Brits say they currently provide unpaid care for a family member or friend?",
    answer: 24,
    // "Which of the following are true for you?: I currently provide unpaid
    // care for a family member or friend". Total column: true for me 24,
    // not true 73, don't know 3. October Omnibus for POLITICO UK.
    source: "PF Global poll of 2,050 UK adults, 2–5 October 2026",
    teaser: "How many Brits are unpaid carers?"
  },
  {
    date: "2026-11-26",  // Day 130
    question: "What percentage of Brits say they don't own or have regular access to a car or motorbike?",
    answer: 23,
    // "No, I do not own or have regular access to either of these" 23, the
    // single (total) column, base 2,011. A petrol / diesel car or
    // motorcycle 69; an electric car or motorcycle 11 (multi-choice, so
    // these overlap). The table names no pollster; its weighting note is
    // Public First's. Fieldwork 17-20 November 2025.
    source: "PF Global poll of 2,011 UK adults, 17–20 November 2025",
    teaser: "How many Brits get by without a car?"
  },
  {
    date: "2026-11-27",  // Day 131
    question: "What percentage of Brits say they currently play sport?",
    answer: 45,
    // "Do you currently participate in any sports activities?" Total column:
    // occasionally engage in casual sports 26 + regularly participate 16 +
    // heavily involved 3 = 45; do not currently participate 52, don't know
    // 3. Worded "play" at the owner's request. Friday opened on the Boots
    // backup; switched to this at about 6am at the owner's request.
    source: "PF Global poll of 2,010 UK adults, 3 December 2024",
    teaser: "How many Brits still play sport?"
  },
  {
    date: "2026-11-28",  // Day 132
    question: "What percentage of Brits say they have a strong network of friends?",
    answer: 46,
    // "To what extent do you feel this statement applies to you?: I have a
    // strong network of friends". The printed "Total Agree" in the Total
    // column: strongly agree 11 + agree 35. Disagree 30, neither 23. Highest
    // among the over-65s (54) and 18-24s (52), lowest among 45-54s (37).
    // Same poll as Friday's.
    source: "PF Global poll of 2,010 UK adults, 3 December 2024",
    teaser: "How many Brits have a strong network of friends?"
  },
  {
    date: "2026-11-29",  // Day 133
    question: "What percentage of Brits support cameras that track car number plates, including their own, to catch criminals?",
    answer: 56,
    // "Would you support or oppose installing advanced cameras that track
    // people's car number plates, including your own, in order to catch
    // criminals and track suspects for crime?" Total column: strongly
    // support 21 + support 35. Neither 20, oppose 9, strongly oppose 8,
    // don't know 6. Public First for Politico (UK).
    source: "PF Global poll of 2,028 UK adults, 13–15 September 2026",
    teaser: "Would you let cameras track your number plate?"
  },
  {
    date: "2026-11-30",  // Day 134
    question: "What percentage of Brits correctly worked out when a train leaving at 14:35 would arrive after a 1 hour 35 minute journey?",
    answer: 83,
    // "A train leaves at 14:35. The journey takes 1 hour and 35 minutes.
    // What time will the train arrive at its destination?" Total column:
    // 16:10 (right) 83; 16:15 6; 16:00 5; 16:20 4; don't know 2. Richmond
    // Project poll, as for the 15% tip question.
    source: "PF Global poll of 8,021 UK adults, 3–16 October 2025",
    teaser: "How many Brits can work out when the train gets in?"
  },
  {
    date: "2026-12-01",  // Day 135
    question: "What percentage of Brits think food made in the UK is safer than food made in China?",
    answer: 68,
    // "Which of the following comes closest to your view?" Total column:
    // food made in the UK is safer 68; food made in China is safer 6;
    // equally safe 13; don't know 13. Public First for Politico (UK).
    source: "PF Global poll of 2,028 UK adults, 13–15 September 2026",
    teaser: "How many Brits trust UK food over Chinese food?"
  }

  /* ---------- SPARES (verified, unscheduled — slot in when needed) ----------
  ,{
    date: "",
    question: "What percentage of Brits say they'd feel responsible for protecting their family if a war broke out?",
    answer: 90,
    source: "Public First poll of 1,983 UK adults, 6–9 March 2026",
    teaser: "Who'd protect their family in a war?"
  }
  ------------------------------------------------------------------------------- */
];
