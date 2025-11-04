// config.js - Configuration et base de données des questions

const Config = {
    // Timer settings
    EXAM_TIME_LIMIT: 30, // seconds per question in exam mode
    AUTO_PROGRESS_DELAY: 3500, // milliseconds before auto-advancing
    
    // Score requirements
    CERTIFICATE_THRESHOLD: 70, // percentage needed for certificate
    
    // Categories
    categories: [
        {
            id: 0,
            name: "Roots & Early Return (1882–1897)",
            description: "First Aliyah and early Jewish return",
            icon: "📜"
        },
        {
            id: 1,
            name: "Violence, Self-Defense & British Betrayal (1834–1939)",
            description: "Arab violence and Jewish self-defense",
            icon: "⚔️"
        },
        {
            id: 2,
            name: "Israel's Birth & Survival (1947–1948)",
            description: "UN partition and Independence War",
            icon: "🏛️"
        },
        {
            id: 3,
            name: "The Six-Day War & Aftermath (1967–Present)",
            description: "1967 victory and peace offers",
            icon: "✡️"
        },
        {
            id: 4,
            name: "The Current Climate",
            description: "October 7 and current challenges",
            icon: "🔥"
        }
    ],
    
    // Ranks based on score
    ranks: [
        { min: 0, max: 10, name: "Apprentice", description: "Beginning your journey of knowledge" },
        { min: 11, max: 20, name: "Scholar", description: "Developing understanding of history" },
        { min: 21, max: 30, name: "Haganah", description: "Ready to defend with facts" },
        { min: 31, max: 40, name: "IDF Soldier", description: "Armed with truth and knowledge" },
        { min: 41, max: 50, name: "Mossad Operative", description: "Master of intelligence and information" }
    ],
    
    // Messages based on score percentage
    getResultMessage(percentage) {
        if (percentage >= 90) {
            return '🌟 Outstanding! You have mastered the knowledge. True Mossad Operative level!';
        } else if (percentage >= 80) {
            return '⭐ Excellent work! You have strong understanding. IDF Elite status!';
        } else if (percentage >= 70) {
            return '✨ Great job! You passed with distinction. Certificate earned!';
        } else if (percentage >= 60) {
            return '💪 Good effort! You\'re close to certification. Review and try again!';
        } else if (percentage >= 50) {
            return '📚 Keep studying! Focus on the sections you struggled with.';
        } else {
            return '🎯 Don\'t give up! Every warrior starts as an apprentice. Study and return stronger!';
        }
    }
};

// Questions Database - Complete with all 50 questions
const QuestionsDB = {
    0: [ // Section 1 - Roots & Early Return
        {
            id: 'roots_001',
            question: "When does Israel's modern reestablishment truly begin?",
            options: ["1948, with the Declaration of Independence", "1917, with the Balfour Declaration", "1882, with the First Aliyah", "1897, with the First Zionist Congress"],
            correct: 2,
            explanation: "The First Aliyah (1882–1903) marked the start of mass Jewish return, decades before Israel's independence or Herzl's Zionism.",
            source: "Jewish Virtual Library – Aliyah",
            hint: "Think about when Jews actually started returning in large numbers, not when political movements began."
        },
        {
            id: 'roots_002',
            question: "What was the main driver of the First Aliyah?",
            options: ["British encouragement under the Mandate", "Zionist political lobbying in Europe", "Pogroms and antisemitism in Russia & Romania", "Promises of wealth in the Middle East"],
            correct: 2,
            explanation: "The First Aliyah was grassroots. Jews fled Russian and Romanian pogroms, seeking safety in their ancestral homeland.",
            source: "Encyclopedia Britannica – First Aliyah",
            hint: "What was happening to Jews in Eastern Europe in the 1880s?"
        },
        {
            id: 'roots_003',
            question: "Roughly how many people lived in Ottoman Palestine in 1882?",
            options: ["1 million", "800,000", "450,000–500,000", "200,000"],
            correct: 2,
            explanation: "The population was around 450,000–500,000, less than 10 people per square kilometer. There was enough space to fit every single Jew who wanted to move there without displacing a single Arab.",
            source: "Jewish Virtual Library – Demographics",
            hint: "The land was quite sparsely populated at this time."
        },
        {
            id: 'roots_004',
            question: "By the early 1880s, which city already had a Jewish majority?",
            options: ["Hebron", "Jaffa", "Jerusalem", "Safed"],
            correct: 2,
            explanation: "By the 1880s, Jews had become the majority in Jerusalem — showing a strong presence even before political Zionism.",
            source: "Jewish Virtual Library – Jerusalem: Demographic History",
            hint: "Think about the most important religious city for Jews."
        },
        {
            id: 'roots_005',
            question: "What percentage of land sold to Jews before 1947 came from Arabs living in Palestine?",
            options: ["10%", "25%", "50%", "75%"],
            correct: 1,
            explanation: "About 25% of Jewish-purchased land was sold by local Arabs; ~75% came from absentee landlords in Beirut, Damascus, and Cairo. If Jews were truly seen as foreign colonizers or ethnic cleansers, why did so many local Arabs willingly sell them land?",
            source: "Jewish Virtual Library – Myths & Facts: Land Purchase",
            hint: "Most sellers weren't even living in Palestine."
        },
        {
            id: 'roots_006',
            question: "Which event convinced Theodor Herzl that Jews would never be safe in Europe without a homeland?",
            options: ["The Russian pogroms of 1881", "The Dreyfus Affair in France, 1894", "The First World War", "The British Mandate, 1917"],
            correct: 1,
            explanation: "Covering the Dreyfus Affair as a journalist, Herzl saw the venom of antisemitism and concluded that Jews needed their own state.",
            source: "Encyclopedia Britannica – Theodor Herzl",
            hint: "What happened in France that shocked a Jewish journalist?"
        },
        {
            id: 'roots_007',
            question: "When was the First Zionist Congress held?",
            options: ["1882", "1894", "1897", "1903"],
            correct: 2,
            explanation: "Herzl convened the First Zionist Congress in Basel in 1897, launching political Zionism in an organized form.",
            source: "Jewish Virtual Library – First Zionist Congress",
            hint: "It happened after Herzl witnessed the Dreyfus Affair."
        },
        {
            id: 'roots_008',
            question: "What does the First Aliyah prove about anti-Israel accusations?",
            options: ["That Jews were colonial settlers sent by Britain", "That Jews migrated before political Zionism and the British Mandate for survival", "That Palestinians invited Jews to farm their land, only to betrayed and massacred by Zionists", "That Israel was founded as a British colony"],
            correct: 1,
            explanation: "The First Aliyah predates both Herzl's Zionism and the British Mandate. Jews returned for survival, not colonial conquest.",
            source: "Jewish Virtual Library – Aliyah",
            hint: "Consider the timeline - what came first?"
        },
        {
            id: 'roots_009',
            question: "How many Jews lived in Palestine around 1882, at the start of the First Aliyah?",
            options: ["5,000–10,000", "20,000–40,000", "60,000–80,000", "100,000+"],
            correct: 1,
            explanation: "Estimates place the Jewish population at ~20,000–40,000, out of a total ~450,000–500,000. This was a significant local presence, especially given that Jews made up only about 0.2% of the global population at the time.",
            source: "Encyclopedia Britannica – First Aliyah",
            hint: "There was already a notable Jewish presence before the First Aliyah."
        },
        {
            id: 'roots_010',
            question: "Why did Jews choose this land as a safe haven in 1882?",
            options: ["Because Britain promised them autonomy", "Because it was sparsely populated and historically theirs", "Because it was the wealthiest region in the Middle East", "Because the Ottoman government offered free land grants"],
            correct: 1,
            explanation: "Jews returned because the land was underpopulated, it was historically their homeland, and it offered an escape from centuries of European antisemitism.",
            source: "Jewish Virtual Library – First Aliyah",
            hint: "Think about both practical and historical reasons."
        }
    ],
    
    1: [ // Section 2 - Violence, Self-Defense & British Betrayal
        {
            id: 'violence_001',
            question: "What attack on Jews happened during the 1834 Peasants' Revolt?",
            options: ["Jaffa Massacre", "Safed Massacre", "Damascus Blood Libel", "Nebi Musa Riots"],
            correct: 1,
            explanation: "In 1834, Arab mobs in Safed looted and burned the Jewish quarter, killing Jews. This happened nearly 50 years before the First Aliyah — proof violence preceded Zionism.",
            source: "Historical records of 1834 Peasants' Revolt",
            hint: "This happened long before modern Zionism even existed."
        },
        {
            id: 'violence_002',
            question: "What did the riots of 1920, 1921, and 1929 all have in common?",
            options: ["They were inspired by Jewish immigration", "They were sparked by Jewish land seizures", "They were massacres of defenseless Jews that went unanswered, accelerating the creation of Jewish defense groups", "The British protected Jews during the massacres"],
            correct: 2,
            explanation: "In 1920 (Jerusalem), 1921 (Jaffa), and 1929 (Hebron/Safed), Arabs carried out massacres against Jews. In 1929, many of the victims were long-established, non-Zionist Jewish communities who had lived in the region since well before the First Aliyah (1882). The British authorities failed to protect them, which accelerated the development of organized Jewish defense forces such as the Haganah.",
            source: "Historical documentation of British Mandate period",
            hint: "The British failure to protect Jews led to something new being created."
        },
        {
            id: 'violence_003',
            question: "What Jewish defense force was formed after the 1920 Nebi Musa riots in Jerusalem?",
            options: ["Irgun", "Mossad", "Haganah", "IDF"],
            correct: 2,
            explanation: "In response to the Nebi Musa riots of 1920—when British forces failed to protect Jews in Jerusalem—Jewish leaders organized the Haganah ('The Defense'). It was designed to provide community-based protection against ongoing violence. Over time, the Haganah expanded into a national defense organization and later served as the foundation of the Israel Defense Forces (IDF) in 1948.",
            source: "History of the Haganah organization",
            hint: "'The Defense' in Hebrew."
        },
        {
            id: 'violence_004',
            question: "Who emerged as the main instigator of anti-Jewish violence in the 1930s?",
            options: ["Faisal bin Hussein", "Haj Amin al-Husseini", "Musa Alami", "Nashashibi Clan"],
            correct: 1,
            explanation: "The Grand Mufti of Jerusalem, Haj Amin al-Husseini, emerged as the central instigator of anti-Jewish violence during the 1930s. He played a leading role in inciting the 1929 riots and the 1936–39 Arab Revolt, orchestrating violence not only against Jews but also against rival Arab groups such as the Nashashibi clan. Later, Husseini actively collaborated with Nazi Germany, met with Hitler in 1941, and helped recruit over 20,000 Muslims into SS divisions in the Balkans.",
            source: "Benny Morris, 1948: A History of the First Arab-Israeli War",
            hint: "He later met with Hitler."
        },
        {
            id: 'violence_005',
            question: "What wider impact did Haj Amin al-Husseini have on Jews outside Palestine?",
            options: ["He coined the term 'Palestinian' as a way to identify local Arabs", "He spread antisemitic propaganda and incited pogroms across the Middle East, contributing to the flight and expulsion of Jews from Arab lands", "He built the ADS (Arab Development Society) Farm to help orphans and 'refugees' in Jordan", "He was the first 'Palestinian' to graduate from Cambridge University"],
            correct: 1,
            explanation: "Al-Husseini spread antisemitic propaganda throughout the Arab world, directly influencing events such as the Farhud pogrom in Baghdad (1941). His alliance with Nazi Germany and incitement in Arab capitals helped fuel hostility toward Jewish communities across the Middle East. In the decades that followed, ~800,000 Jews fled or were expelled from Arab countries.",
            source: "Edwin Black, Farhud: Roots of the Arab-Nazi Alliance",
            hint: "His influence extended far beyond Palestine."
        },
        {
            id: 'violence_006',
            question: "What was the Arab Revolt of 1936–1939?",
            options: ["A protest against the Jordanian Government", "An uprising against Jews and the British", "A Zionist uprising against Britain", "A German-backed uprising"],
            correct: 1,
            explanation: "The Arab Revolt was a violent campaign against both Jews and the British, proving coexistence under Arab majority rule was impossible.",
            source: "Historical records of the Arab Revolt",
            hint: "It targeted two groups simultaneously."
        },
        {
            id: 'violence_007',
            question: "What did the 1937 Peel Commission recommend?",
            options: ["One Arab state only", "Partition into a Jewish and an Arab state", "Expulsion of Arabs from Palestine", "British withdrawal without plan"],
            correct: 1,
            explanation: "The Peel Commission said Jews and Arabs could not coexist under one state. They proposed partition: ~17% for Jews, over 80% for Arabs, and a small British zone.",
            source: "Peel Commission Report, 1937",
            hint: "The first official partition proposal."
        },
        {
            id: 'violence_008',
            question: "How much of the population were Jews at the time of the Peel Commission, and how much land were they offered?",
            options: ["10% of population, 50% of land", "30% of population, 17% of land", "50% of population, 30% of land", "17% of population, 30% of land"],
            correct: 1,
            explanation: "Jews were ~30% of the population but offered only 17% of the land. Still, they accepted — desperate for a state — while Arabs rejected.",
            source: "Peel Commission demographic data",
            hint: "They were offered less land than their population percentage."
        },
        {
            id: 'violence_009',
            question: "What did the 1939 White Paper do at the height of the Holocaust?",
            options: ["Increase Jewish immigration to 500,000 over five years and promise a Jewish state within five years", "Cap Jewish immigration at 75,000 over five years and promise an Arab state within ten years", "Recognize Jewish statehood and ensure the expulsion of Arabs by 1948", "Provide the Haganah with high-grade weapons and military training"],
            correct: 1,
            explanation: "The 1939 White Paper, issued by the British government, limited Jewish immigration to 75,000 over five years and rejected the idea of a Jewish state. Instead, it promised independence for an Arab-majority Palestine within ten years. This policy came at a devastating time for European Jews seeking refuge from the Holocaust.",
            source: "British White Paper, 1939",
            hint: "This happened while Jews were trying to escape Nazi Germany."
        },
        {
            id: 'violence_010',
            question: "What does the White Paper prove about claims that Jews were 'colonial partners' with Britain?",
            options: ["That Jews actually controlled the British", "That Britain betrayed the Jews under Arab pressure, not partnering with them", "That Britain gave Jews extra weapons and ammunition", "That Zionism was a British plot"],
            correct: 1,
            explanation: "Britain shut the doors of Palestine to Jews during the Holocaust. This shows Jews were betrayed — not colonial collaborators.",
            source: "Analysis of British Mandate policies",
            hint: "Actions during the Holocaust reveal true intentions."
        }
    ],
    
    2: [ // Section 3 - Israel's Birth & Survival
        {
            id: 'birth_001',
            question: "What did the United Nations propose in 1947?",
            options: ["To partition the land into a Jewish and an Arab state", "To give all of 'Palestine' to the Arabs", "To establish Jerusalem as the Jewish capital immediately", "To delay partition until after WWII"],
            correct: 0,
            explanation: "On November 29, 1947, the UN voted to partition the land into a Jewish state, an Arab state, and an international zone for Jerusalem.",
            source: "UN Resolution 181, 1947",
            hint: "The UN tried to create two states."
        },
        {
            id: 'birth_002',
            question: "How did the Jews respond to the 1947 UN Partition Plan?",
            options: ["They rejected it, demanding more land", "They accepted it, despite the small territory", "They ignored it and prepared for war", "They asked Britain to stay in power"],
            correct: 1,
            explanation: "Jews accepted partition — grateful for a state of their own after centuries of persecution — even though the borders were unfavorable.",
            source: "Jewish Agency response to UN Partition",
            hint: "They were desperate for any state after the Holocaust."
        },
        {
            id: 'birth_003',
            question: "How did the Arabs respond to the UN Partition Plan?",
            options: ["They accepted, but with conditions", "They rejected it outright and started a war", "They proposed their own two-state solution", "They asked the British to mediate further"],
            correct: 1,
            explanation: "The Arab leadership rejected partition completely, unwilling to accept any Jewish state.",
            source: "Arab Higher Committee response, 1947",
            hint: "Their response was immediate and violent."
        },
        {
            id: 'birth_004',
            question: "What event marked the beginning of the 1947–1948 Civil War in Mandate Palestine?",
            options: ["The British withdrawal", "The Hebron massacre", "An Arab attack killing Jewish civilians", "The declaration of Israeli independence"],
            correct: 2,
            explanation: "On November 30, 1947 — one day after the UN vote — Arabs killed 18 Jewish civilians, triggering a civil war within Mandate Palestine.",
            source: "Historical records of November 30, 1947",
            hint: "It happened the day after the UN vote."
        },
        {
            id: 'birth_005',
            question: "Why was there urgency for Jews to win the internal conflict before May 1948?",
            options: ["The British had promised them weapons", "They knew surrounding Arab armies would invade after independence", "They wanted to seize more territory before the Arab-Israeli began", "They feared a Soviet attack"],
            correct: 1,
            explanation: "Jews knew that once independence was declared, they'd be invaded. Even the CIA predicted Israel would be crushed. That urgency drove them to secure territory during the civil war.",
            source: "CIA assessment, 1948",
            hint: "Multiple Arab armies were preparing to invade."
        },
        {
            id: 'birth_006',
            question: "What portion of the Jewish fighting force at the time were Holocaust survivors?",
            options: ["Less than 10%", "About one-third", "About one-half", "Nearly all"],
            correct: 1,
            explanation: "Roughly one-third of Jewish fighters were Holocaust survivors, carrying unimaginable trauma yet forced into another existential war.",
            source: "IDF historical archives",
            hint: "Many had just arrived from Europe's death camps."
        },
        {
            id: 'birth_007',
            question: "Did Israel have a top-down policy of mass displacement of Arabs in 1948?",
            options: ["Yes, every Arab village was expelled", "No, archives show Ben-Gurion sometimes ordered Arabs to stay", "Yes, the British forced Jews to expel Arabs", "No, but Arabs voluntarily left in fear"],
            correct: 1,
            explanation: "Archival evidence shows Ben-Gurion insisted some Arabs remain if they hadn't joined revolts. There was no race- or religion-based expulsion policy.",
            source: "Israeli state archives",
            hint: "The archives reveal a more complex reality."
        },
        {
            id: 'birth_008',
            question: "When Israel declared independence on May 15, 1948, what happened immediately?",
            options: ["Britain launched airstrikes", "The Arab League invaded from all sides", "The UN recognized Israel unanimously", "Jerusalem was annexed by the UN"],
            correct: 1,
            explanation: "On May 15, 1948, the armies of Egypt, Syria, Jordan, Lebanon, and Iraq invaded, intent on destroying the newborn state.",
            source: "Historical records of May 15, 1948",
            hint: "Five armies attacked simultaneously."
        },
        {
            id: 'birth_009',
            question: "What were the main motivations of Arab states in attacking Israel in 1948?",
            options: ["To protect Palestinians only", "To expand their own territories (Jordan → West Bank, Egypt → Gaza/Negev, Syria → Galilee)", "To support a joint Arab federation", "To prevent British control"],
            correct: 1,
            explanation: "Arab states used the war to pursue their own geopolitical goals. Jordan annexed the West Bank, Egypt occupied Gaza, and Syria eyed the Galilee.",
            source: "Analysis of 1948 Arab invasion",
            hint: "Each country had its own territorial ambitions."
        },
        {
            id: 'birth_010',
            question: "Why is Israel's victory in 1948 often one of the greatest underdog stories in modern history?",
            options: ["Because Israel was heavily armed by Britain", "Because Jews had just emerged from the Holocaust", "Because Israel was supported militarily by the U.S. and USSR at the same time", "Because Arabs had stronger military capabilities and better weaponry than the zionists"],
            correct: 1,
            explanation: "Against all odds — outnumbered, under-armed, and carrying Holocaust trauma — Israel defeated five invading Arab armies and secured its survival.",
            source: "Military analysis of 1948 war",
            hint: "Consider what the Jewish people had just been through."
        }
    ],
    
    3: [ // Section 4 - The Six-Day War & Aftermath
        {
            id: 'sixday_001',
            question: "On the eve of the Six-Day War in 1967, what was the regional situation Israel faced?",
            options: ["Arab states massed 250,000 troops on its borders and blockaded Israeli shipping routes", "Israel launched surprise attacks with no provocation", "Israel's population was nearly double that of surrounding Arab states", "The U.N. guaranteed Israel's security and borders"],
            correct: 0,
            explanation: "In May–June 1967, Egypt expelled U.N. peacekeepers, blockaded the Straits of Tiran (Israel's lifeline to Asia), and joined with Syria, Jordan, and Iraq in massing hundreds of thousands of troops and tanks on Israel's borders. Israel's population of just 2.5 million faced annihilation — a reality often ignored when the war is portrayed as purely Israeli aggression.",
            source: "Israeli testimonies from 1967",
            hint: "Israel was surrounded and blockaded."
        },
        {
            id: 'sixday_002',
            question: "What decisive military move did Moshe Dayan order to begin the Six-Day War?",
            options: ["An invasion of Gaza", "A surprise strike destroying Egypt's air force", "A naval blockade of Syria", "A tank offensive into Jordan"],
            correct: 1,
            explanation: "Israel struck first, wiping out Egypt's air force on the ground. This bold move ensured air superiority and turned the tide immediately.",
            source: "IDF military archives",
            hint: "Air superiority was crucial."
        },
        {
            id: 'sixday_003',
            question: "How confident was Egypt's leader Gamal Abdel Nasser before the war?",
            options: ["He considered surrendering", "He privately begged Israel for peace", "He was seen laughing with his pilots days before Israel destroyed his air force", "He publicly warned Egyptians to flee Cairo"],
            correct: 2,
            explanation: "Nasser was so confident of victory he was laughing with his pilots the day before Israel's preemptive strike destroyed their entire air fleet.",
            source: "Egyptian military documentation",
            hint: "Overconfidence led to disaster."
        },
        {
            id: 'sixday_004',
            question: "After the Six-Day War, how did Israel respond to its stunning territorial victories?",
            options: ["It annexed all conquered lands immediately", "It offered to return the land in exchange for peace", "It refused all negotiations", "It expelled every Arab from the territories"],
            correct: 1,
            explanation: "Israel offered to return captured land in exchange for peace, showing it wasn't seeking conquest but survival and coexistence.",
            source: "Israeli diplomatic archives",
            hint: "Israel wanted peace more than territory."
        },
        {
            id: 'sixday_005',
            question: "What was the Khartoum Resolution of 1967, also known as 'The Three No's'?",
            options: ["No war, no hate, no extremism", "No peace, no recognition, no compromise with Israel", "No settlements, no refugees, no negotiations", "No occupation, no borders, no armistice"],
            correct: 1,
            explanation: "Arab leaders declared 'No peace, no recognition, and no compromise' — rejecting Israel's peace offer outright.",
            source: "Khartoum Resolution, 1967",
            hint: "Three rejections that defined the conflict."
        },
        {
            id: 'sixday_006',
            question: "Why is the 'No compromise' part of the Khartoum Resolution especially telling?",
            options: ["It shows Arabs wanted bigger borders", "It proves the conflict wasn't about land, but about rejecting Jewish statehood", "It referred only to Jerusalem, not the whole land", "It was meant as a temporary position"],
            correct: 1,
            explanation: "Israel offered land back, but Arabs said 'No compromise.' This reveals it wasn't about borders — it was about rejecting Israel's existence.",
            source: "Analysis of Khartoum Resolution",
            hint: "Even with land offered back, they said no compromise."
        },
        {
            id: 'sixday_007',
            question: "After 1967, Israel had complete military control over Palestinians. What does their population trend prove?",
            options: ["That Israel reduced the population to near zero", "That the Palestinian population grew by over 300% under Israeli control", "That Israel forced Palestinians to leave for Jordan", "That genocide was successfully carried out"],
            correct: 1,
            explanation: "Despite total military dominance, the Palestinian population grew more than 300% since 1967 — the opposite of genocide.",
            source: "UN demographic statistics",
            hint: "Population growth contradicts genocide claims."
        },
        {
            id: 'sixday_008',
            question: "How does this population growth compare to claims that Israel is committing genocide?",
            options: ["It disproves them — genocides don't result in population growth", "It supports them — growth is irrelevant", "It shows Israel's policies don't affect Palestinians", "It's only due to foreign aid"],
            correct: 0,
            explanation: "No genocide in history has produced population growth with the supposed perpetrator having total and absolute military control. Palestinian demographics disprove genocide claims.",
            source: "Comparative genocide studies",
            hint: "Genocide and population growth are incompatible."
        },
        {
            id: 'sixday_009',
            question: "Even in the current war (post-October 7, 2023), what do Hamas-influenced sources admit about the population?",
            options: ["It has been completely eliminated", "It has decreased only about 6%", "It has grown by 20%", "It has remained exactly the same"],
            correct: 1,
            explanation: "Even Hamas-linked sources estimate only about a 6% population decrease since October 7 — a figure nowhere near comparable to historic genocides carried out by powers with Israel's level of military dominance and control. Moreover, Gaza is one of the most densely populated areas on earth, with roughly 15,000 people per square mile.",
            source: "Gaza Health Ministry data",
            hint: "Even hostile sources admit minimal population change."
        },
        {
            id: 'sixday_010',
            question: "Why does the 1967 war remain such a pivotal example in defending Israel?",
            options: ["Because Israel conquered the entire Middle East", "Because it showed Israel was not seeking land, but peace — and that Arab rejection was absolute", "Because Israel was armed by the U.N.", "Because it created the refugee problem"],
            correct: 1,
            explanation: "Israel offered everything back after victory. Arabs refused with the 'Three No's.' This demonstrates the conflict is about rejection of Jewish sovereignty, not borders.",
            source: "Historical analysis of 1967 war aftermath",
            hint: "The post-war offers reveal true intentions."
        }
    ],
    
    4: [ // Section 5 - The Current Climate
        {
            id: 'current_001',
            question: "In 2022, what did Palestinian Islamic Jihad propose to Hamas?",
            options: ["A peace treaty with Israel", "A joint terrorist attack against Israel", "A ceasefire to end violence", "An economic partnership"],
            correct: 1,
            explanation: "PIJ proposed a terrorist attack. Hamas refused, and Israel mistakenly saw this as a sign of good faith.",
            source: "Intelligence reports, 2022",
            hint: "It was a proposal for violence."
        },
        {
            id: 'current_002',
            question: "How did Israel respond after Hamas rejected PIJ's 2022 proposal?",
            options: ["They tightened checkpoints", "They allowed thousands more Gazans to enter Israel daily for work", "They launched a preemptive strike", "They canceled peace talks"],
            correct: 1,
            explanation: "Believing Hamas might be softening, Israel expanded work permits. In reality, it was a decoy to lower Israel's guard.",
            source: "Israeli security analysis",
            hint: "Israel tried to show good faith."
        },
        {
            id: 'current_003',
            question: "What pattern is seen when Israel reduces checkpoints and restrictions?",
            options: ["Terrorism increases", "Terrorism decreases", "Nothing changes", "International support for Israel increases"],
            correct: 0,
            explanation: "Every time restrictions are loosened, terrorism rises. Every time they are tightened, terrorism falls.",
            source: "Israeli security statistics",
            hint: "There's a clear correlation."
        },
        {
            id: 'current_004',
            question: "What percentage of Israel's citizens are Arab, and what rights do they have?",
            options: ["5%, with limited civil rights", "20%, with full citizenship rights including voting and healthcare", "35%, but barred from parliament", "50%, but restricted in religious practice"],
            correct: 1,
            explanation: "Roughly 20% of Israel's citizens are Arab. They vote, serve in parliament, work across all sectors (including law, medicine, and academia), and enjoy full freedom of religion.",
            source: "Israeli Central Bureau of Statistics",
            hint: "They have the same rights as Jewish citizens."
        },
        {
            id: 'current_005',
            question: "Which of the following demonstrates Israel's protections for freedom of religion?",
            options: ["Muslims are barred from public prayer", "Only Jewish holidays are officially recognized", "Airports and public institutions provide designated Muslim prayer areas", "Christian clergy cannot operate schools or churches"],
            correct: 2,
            explanation: "Israel guarantees religious freedom. Muslim prayer areas exist in airports and institutions; churches, mosques, and synagogues operate freely; and all recognized religious groups enjoy state protections.",
            source: "Israeli Ministry of Religious Services",
            hint: "Religious freedom is protected."
        },
        {
            id: 'current_006',
            question: "Which foreign country has donated the most money to U.S. universities in recent decades?",
            options: ["Israel", "Qatar", "Saudi Arabia", "China"],
            correct: 1,
            explanation: "According to U.S. Department of Education records, Qatar has donated more than $4.7 billion to American universities, far exceeding Israel's contributions. This flips the common myth that Israel dominates U.S. higher education funding — in reality, Gulf states like Qatar and Saudi Arabia are the largest foreign donors.",
            source: "U.S. Department of Education records",
            hint: "It's a Gulf state, not Israel."
        },
        {
            id: 'current_007',
            question: "What tragic event illustrates how deeply antisemitism has spread, even among former coexistence advocates?",
            options: ["Bombing of Tel Aviv", "Murder of Sarah and Yaron, young Israelis, in a Holocaust museum", "Burning of the ADS Farm", "Assassination of Rabin"],
            correct: 1,
            explanation: "Sarah and Yaron, former AJC Access members who fought for coexistence, were murdered simply for being Israeli — inside a Holocaust museum.",
            source: "Incident report, Holocaust museum",
            hint: "The location makes it especially tragic."
        },
        {
            id: 'current_008',
            question: "How does Israel's system differ from apartheid South Africa?",
            options: ["Arabs cannot vote or serve in government", "Jews and Arabs must live in segregated neighborhoods", "Arabs in Israel have full voting rights and representation in parliament", "Interfaith marriages are illegal"],
            correct: 2,
            explanation: "Arab citizens of Israel vote, serve in the Knesset, practice their religion freely, and are leaders in medicine, academia, and law. This is fundamentally different from apartheid South Africa's legally enforced segregation.",
            source: "Comparative analysis of Israeli and apartheid systems",
            hint: "Arabs participate fully in Israeli democracy."
        },
        {
            id: 'current_009',
            question: "What percentage of doctors in Israel are Arab?",
            options: ["5%", "10%", "17%", "25%"],
            correct: 2,
            explanation: "Arabs make up around 20% of Israel's population and are disproportionately represented in medicine — nearly one in five doctors in Israel is Arab. Far from being excluded, Arab citizens are integral to Israel's healthcare system and society.",
            source: "Israeli Medical Association statistics",
            hint: "It's close to their percentage of the population."
        },
        {
            id: 'current_010',
            question: "Why have some UNRWA school buildings become controversial during the conflict?",
            options: ["UNRWA blocked aid for political reasons", "Hamas used them as weapons storage", "UNRWA refused to evacuate civilians", "UNRWA banned access to journalists"],
            correct: 1,
            explanation: "UNRWA itself has confirmed rockets were found inside vacant UNRWA school buildings, which it strongly condemned as violations of the neutrality of its premises. This undermines claims that UNRWA had no responsibility or awareness of militant exploitation of its infrastructure.",
            source: "UNRWA official statements",
            hint: "Weapons were found in supposedly neutral buildings."
        }
    ]
};

// Export for global use
window.Config = Config;
window.QuestionsDB = QuestionsDB;