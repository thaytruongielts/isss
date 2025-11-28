import { Topic } from './types';

export const topics: Topic[] = [
  // --- Prompt 1 Data ---
  {
    id: 1,
    category: "People",
    title: "Describe a person you admire",
    cueCard: "Describe a person you admire. You should say: who this person is, how you know this person, what this person is like, and explain why you admire this person.",
    vocabMatrix: [
      { prompt: "Who this person is", focus: "Who", items: ["A role model", "A source of inspiration", "My biological mother/father", "A renowned figure"] },
      { prompt: "How you know this person", focus: "How/When", items: ["Bumped into", "Crossed paths with", "Since I was knee-high to a grasshopper", "Maintained a bond"] },
      { prompt: "What this person is like", focus: "What (Traits)", items: ["Down-to-earth", "Charismatic", "Resilient", "Have a heart of gold", "Strong-willed"] },
      { prompt: "Why you admire this person", focus: "Why", items: ["Look up to", "Emulate", "Profound impact", "Instill in me"] }
    ],
    samples: [
      "The person I look up to the most is my mother, who has always been a source of inspiration for me throughout my upbringing.",
      "Despite being a successful entrepreneur, she remains incredibly down-to-earth and treats everyone with genuine kindness.",
      "I really want to emulate her resilience because she taught me how to bounce back from failures."
    ]
  },
  {
    id: 2,
    category: "Places",
    title: "Describe a quiet place you like to go to",
    cueCard: "Describe a quiet place you like to go to. You should say: where it is, how often you go there, what you do there, and explain why you like it.",
    vocabMatrix: [
      { prompt: "Where it is", focus: "Where", items: ["Tucked away in", "Located on the outskirts", "Off the beaten track", "A hidden gem"] },
      { prompt: "How often / When you go", focus: "When", items: ["Once in a blue moon", "On a regular basis", "Whenever I need a getaway", "To escape the hustle and bustle"] },
      { prompt: "What you do there", focus: "What (Action)", items: ["Unwind", "Recharge my batteries", "Reflect on myself", "Immerse myself in nature"] },
      { prompt: "Why you like it", focus: "Why", items: ["Tranquility", "A sanctuary", "Peace of mind", "Breath of fresh air"] }
    ],
    samples: [
      "It is a small coffee shop tucked away in a narrow alley, far from the busy streets of the city center.",
      "I usually go there to escape the hustle and bustle of city life and just enjoy my own company.",
      "This place acts as my personal sanctuary where I can fully recharge my batteries after a nerve-racking week at work."
    ]
  },
  {
    id: 3,
    category: "Objects",
    title: "Describe a piece of technology you use often",
    cueCard: "Describe a piece of technology you use often. You should say: what it is, how long you have had it, what you use it for, and explain why it is important to you.",
    vocabMatrix: [
      { prompt: "What it is", focus: "What", items: ["Indispensable tool", "State-of-the-art device", "Cutting-edge technology", "Compact and portable"] },
      { prompt: "How long you have had it", focus: "When", items: ["For donkey’s years", "Since it was first launched", "Saved up for months to buy"] },
      { prompt: "What you use it for", focus: "What (Function)", items: ["Surf the internet", "Stream movies", "Boost productivity", "Keep in touch with"] },
      { prompt: "Why it is important", focus: "Why", items: ["Can't imagine life without it", "Integral part of my daily routine", "A real life-saver"] }
    ],
    samples: [
      "My laptop is an indispensable tool that helps me handle all my study assignments and work tasks efficiently.",
      "I have utilized this device on a daily basis to keep in touch with my family who lives overseas.",
      "To be honest, it is an integral part of my life, serving as both a workstation and an entertainment hub."
    ]
  },
  {
    id: 4,
    category: "Activities",
    title: "Describe a skill you would like to learn",
    cueCard: "Describe a skill you would like to learn. You should say: what the skill is, why you want to learn it, how you would learn it, and explain how difficult you think it would be.",
    vocabMatrix: [
      { prompt: "What the skill is", focus: "What", items: ["Public speaking", "Coding/Programming", "Playing a musical instrument", "Master a foreign language"] },
      { prompt: "Why you want to learn it", focus: "Why", items: ["Broaden my horizons", "Enhance employability", "Step out of my comfort zone", "A sense of accomplishment"] },
      { prompt: "How you would learn it", focus: "How (Method)", items: ["Enroll in a course", "Self-taught", "Watch tutorials", "Hands-on practice"] },
      { prompt: "How difficult it would be", focus: "How (Feeling)", items: ["Steep learning curve", "Challenging but rewarding", "Piece of cake", "Requires dedication"] }
    ],
    samples: [
      "I have always harbored a dream to master the art of public speaking to become more confident.",
      "I plan to enroll in an intensive course and practice in front of a mirror to hone my skills.",
      "Although it might have a steep learning curve at first, I believe acquiring this skill will significantly enhance my employability."
    ]
  },
  {
    id: 5,
    category: "Abstract",
    title: "Describe a goal you want to achieve",
    cueCard: "Describe a goal you want to achieve. You should say: what the goal is, what you need to do to achieve it, when you hope to achieve it, and explain why it is important to you.",
    vocabMatrix: [
      { prompt: "What the goal is", focus: "What", items: ["Long-term goal", "Achieve financial freedom", "A milestone", "One of the items on my bucket list"] },
      { prompt: "What you need to do", focus: "How", items: ["Work flat out", "Discipline myself", "Make a concrete plan", "Put in the effort"] },
      { prompt: "When you hope to achieve", focus: "When", items: ["In the foreseeable future", "Within the next 5 years", "As soon as possible"] },
      { prompt: "Why it is important", focus: "Why", items: ["Give me a sense of purpose", "Prove myself", "Turn my dream into reality"] }
    ],
    samples: [
      "My ultimate ambition is to achieve financial freedom before I turn 40, which is a significant milestone for me.",
      "To make this happen, I have to discipline myself and work flat out to build multiple streams of income.",
      "Achieving this goal would not only give me a sense of accomplishment but also allow me to support my family better."
    ]
  },
  // --- Prompt 2 Data ---
  {
    id: 6,
    category: "People",
    title: "Describe a famous person you would like to meet",
    cueCard: "Describe a famous person you would like to meet. You should say: who this person is, why you want to meet them, what you would say to them, and explain why this person is famous.",
    vocabMatrix: [
      { prompt: "Who this person is", focus: "Who", items: ["A household name", "A globally acclaimed actor/singer", "A philanthropist"] },
      { prompt: "Why you want to meet", focus: "Why", items: ["Be starstruck", "Pick his/her brain", "Admire his/her dedication"] },
      { prompt: "What you would say", focus: "What (Action)", items: ["Express my gratitude", "Ask for an autograph", "Take a selfie"] }
    ],
    samples: [
      "He is a household name in the music industry, known not just for his talent but also as a philanthropist.",
      "I would definitely be starstruck if I saw him, but I’d love the chance to pick his brain about his songwriting process.",
      "If I met him in the flesh, I would simply express my gratitude for how his music helped me through tough times."
    ]
  },
  {
    id: 7,
    category: "People",
    title: "Describe a family member you spend time with",
    cueCard: "Describe a family member you spend a lot of time with. You should say: who this person is, what you do together, why you spend time together, and explain your relationship.",
    vocabMatrix: [
      { prompt: "Who this person is", focus: "Who", items: ["My sibling/cousin", "We are like two peas in a pod", "My confidant"] },
      { prompt: "What you do together", focus: "What (Action)", items: ["Binge-watch movies", "Confide in each other", "Share ups and downs"] },
      { prompt: "Why you spend time", focus: "Why", items: ["Strong bond", "Understand me inside out", "Unconditional love"] }
    ],
    samples: [
      "My sister and I are like two peas in a pod; we share the same taste in music and fashion.",
      "We often spend our weekends binge-watching our favorite series and confiding in each other about our personal lives.",
      "I cherish our time together because she understands me inside out and supports me with unconditional love."
    ]
  },
  {
    id: 8,
    category: "People",
    title: "Describe a teacher who has influenced you",
    cueCard: "Describe a teacher who has influenced you. You should say: who the teacher is, what was special about them, how they influenced you, and explain why you remember them.",
    vocabMatrix: [
      { prompt: "Who/Subject", focus: "Who", items: ["A dedicated mentor", "Enthusiastic", "Have a knack for teaching"] },
      { prompt: "What was special", focus: "What (Trait)", items: ["Innovative teaching methods", "Sense of humor", "Treat students as equals"] },
      { prompt: "How influenced you", focus: "How (Impact)", items: ["Ignite my passion for", "Shape my personality", "Encouraging"] }
    ],
    samples: [
      "Mr. John had a real knack for teaching English, making every lesson engaging and fun.",
      "What set him apart was his innovative teaching methods, which helped ignite my passion for literature.",
      "He significantly shaped my personality by teaching me to be critical and curious about the world."
    ]
  },
  {
    id: 9,
    category: "Places",
    title: "Describe a place you visited on vacation",
    cueCard: "Describe a place you visited on vacation. You should say: where it is, when you went there, what you did there, and explain why you liked or disliked it.",
    vocabMatrix: [
      { prompt: "Where/When", focus: "Where", items: ["A coastal city", "Stunning landscape", "Breathtaking view"] },
      { prompt: "What you did", focus: "What", items: ["Go sightseeing", "Sample local cuisine", "Stroll along the beach"] },
      { prompt: "Why liked/disliked", focus: "Why", items: ["A memorable experience", "Hospitality of the locals", "Tourist trap"] }
    ],
    samples: [
      "Last summer, I traveled to Da Nang, a coastal city famous for its breathtaking views and bridges.",
      "We spent most of our time sampling local cuisine and strolling along the beach at sunset.",
      "I was particularly impressed by the hospitality of the locals, making it a truly memorable experience."
    ]
  },
  {
    id: 10,
    category: "Places",
    title: "Describe a historical building you have visited",
    cueCard: "Describe a historical building you have visited. You should say: where it is, what it looks like, what it is used for now, and explain what you learned from visiting it.",
    vocabMatrix: [
      { prompt: "Where/What looks like", focus: "Where/What", items: ["Architectural masterpiece", "Ancient structure", "Stand the test of time"] },
      { prompt: "What used for", focus: "What (Function)", items: ["Tourist attraction", "Cultural heritage site", "Preserve history"] },
      { prompt: "What learned", focus: "What (Lesson)", items: ["Gain insight into", "Rich history", "Ancestors"] }
    ],
    samples: [
      "The Temple of Literature is an architectural masterpiece that has stood the test of time for centuries.",
      "It serves as a cultural heritage site where visitors can gain insight into Vietnam's feudal education system.",
      "Visiting this place helped me appreciate the rich history and values preserved by our ancestors."
    ]
  },
  {
    id: 11,
    category: "Places",
    title: "Describe a library you have visited",
    cueCard: "Describe a library you have visited. You should say: where it is, what it looks like, what facilities it has, and explain why you liked or disliked it.",
    vocabMatrix: [
      { prompt: "Where/Looks like", focus: "Where", items: ["Spacious and well-lit", "Filled with rows of books", "Modern facilities"] },
      { prompt: "What facilities", focus: "What", items: ["Digital archives", "Quiet study zones", "Extensive collection"] },
      { prompt: "Why liked/disliked", focus: "Why", items: ["Studious atmosphere", "Enhance concentration", "A goldmine of information"] }
    ],
    samples: [
      "The university library is incredibly spacious and houses an extensive collection of academic journals.",
      "I love the studious atmosphere there, which really helps to enhance my concentration when preparing for exams.",
      "It is truly a goldmine of information for anyone looking to do in-depth research."
    ]
  },
  {
    id: 12,
    category: "Objects",
    title: "Describe a gift you received that was special",
    cueCard: "Describe a gift you received that was special. You should say: what the gift was, who gave it to you, what the occasion was, and explain why it was special.",
    vocabMatrix: [
      { prompt: "What/Who gave", focus: "What/Who", items: ["A token of appreciation", "Handmade item", "Thoughtful gesture"] },
      { prompt: "Occasion", focus: "When", items: ["Birthday bash", "Graduation ceremony", "Farewell party"] },
      { prompt: "Why special", focus: "Why", items: ["Sentimental value", "Cherish it", "Remind me of"] }
    ],
    samples: [
      "On my 18th birthday, my best friend gave me a handmade photo album as a token of appreciation for our friendship.",
      "It was such a thoughtful gesture that completely took me by surprise during my farewell party.",
      "Although it wasn't expensive, it holds great sentimental value, and I will cherish it forever."
    ]
  },
  {
    id: 13,
    category: "Objects",
    title: "Describe your favorite piece of clothing",
    cueCard: "Describe your favorite piece of clothing. You should say: what it is, where you bought it, how often you wear it, and explain why it is your favorite.",
    vocabMatrix: [
      { prompt: "What/Where bought", focus: "What", items: ["A formal suit/dress", "Casual wear", "Picked it up at a boutique"] },
      { prompt: "How often wear", focus: "When", items: ["On special occasions", "Mix and match", "Go-to outfit"] },
      { prompt: "Why favorite", focus: "Why", items: ["Boost my confidence", "Comfortable yet stylish", "Never goes out of fashion"] }
    ],
    samples: [
      "My go-to outfit is a vintage denim jacket that I picked up at a boutique in Tokyo.",
      "I love to mix and match it with different accessories, making it suitable for both casual outings and dates.",
      "It makes me feel comfortable yet stylish, and denim simply never goes out of fashion."
    ]
  },
  {
    id: 14,
    category: "Objects",
    title: "Describe a book you read recently",
    cueCard: "Describe a book you read recently. You should say: what it is, who wrote it, what the story is about, and explain why you liked it.",
    vocabMatrix: [
      { prompt: "What/Who wrote", focus: "What", items: ["A best-seller", "Non-fiction/Fiction", "A page-turner"] },
      { prompt: "Story about", focus: "What (Content)", items: ["Plot twist", "Protagonist", "Revolve around"] },
      { prompt: "Why liked", focus: "Why", items: ["Thought-provoking", "Hooked from the first page", "Valuable lessons"] }
    ],
    samples: [
      "I recently finished 'The Alchemist', a global best-seller that is truly a page-turner.",
      "The story revolves around a young shepherd seeking his destiny, filled with meaningful metaphors.",
      "I was hooked from the first page because the book is incredibly thought-provoking and inspiring."
    ]
  },
  {
    id: 15,
    category: "Activities",
    title: "Describe a time you helped someone",
    cueCard: "Describe a time you helped someone. You should say: who you helped, why you helped them, how you helped them, and explain how you felt about it.",
    vocabMatrix: [
      { prompt: "Who/Why helped", focus: "Who/Why", items: ["An elderly person", "Struggling with", "Out of kindness"] },
      { prompt: "How helped", focus: "How", items: ["Give someone a hand", "Do a favor", "Guide them"] },
      { prompt: "How felt", focus: "How (Feeling)", items: ["A sense of fulfillment", "Gratitude", "Make someone's day"] }
    ],
    samples: [
      "I saw an elderly person struggling with heavy grocery bags, so I decided to stop and give her a hand.",
      "I simply helped her carry the bags to her car out of kindness, without expecting anything in return.",
      "Seeing her smile gave me a deep sense of fulfillment, knowing that a small act could make someone's day."
    ]
  },
  {
    id: 16,
    category: "Activities",
    title: "Describe a party that you enjoyed",
    cueCard: "Describe a party that you enjoyed. You should say: whose party it was, where it was held, what you did there, and explain why you enjoyed it.",
    vocabMatrix: [
      { prompt: "Whose/Where", focus: "Who/Where", items: ["Throw a party", "A cozy atmosphere", "Housewarming party"] },
      { prompt: "What did", focus: "What", items: ["Have a blast", "Catch up with old friends", "Feast on"] },
      { prompt: "Why enjoyed", focus: "Why", items: ["Let my hair down", "Lively vibe", "Memorable"] }
    ],
    samples: [
      "My best friend decided to throw a housewarming party last month, creating a really cozy atmosphere for everyone.",
      "We had a blast singing karaoke and feasting on homemade dishes.",
      "It was a great opportunity to let my hair down after work and catch up with old friends."
    ]
  },
  {
    id: 17,
    category: "Activities",
    title: "Describe a long journey you went on",
    cueCard: "Describe a long journey you went on. You should say: where you went, how you traveled, who you went with, and explain why you remember this journey.",
    vocabMatrix: [
      { prompt: "Where/How", focus: "Where", items: ["A road trip", "Off the beaten track", "Scenic route"] },
      { prompt: "Who with", focus: "Who", items: ["Travel companions", "Best buddies", "Solo trip"] },
      { prompt: "Why remember", focus: "Why", items: ["Exhausting but worthwhile", "Once-in-a-lifetime experience", "Broaden my mind"] }
    ],
    samples: [
      "We went on a road trip to the northern mountains, taking a scenic route that offered amazing views.",
      "My travel companions and I took turns driving to keep everyone fresh during the long hours.",
      "Although the journey was exhausting, it was worthwhile because the destination was truly off the beaten track."
    ]
  },
  {
    id: 18,
    category: "Abstract",
    title: "Describe a website you use often",
    cueCard: "Describe a website you use often. You should say: what website it is, what you use it for, how often you use it, and explain why you find it useful.",
    vocabMatrix: [
      { prompt: "What website", focus: "What", items: ["Search engine", "Social networking site", "E-commerce platform"] },
      { prompt: "Use for", focus: "What (Function)", items: ["Keep up to date with news", "Entertainment purposes", "Online shopping"] },
      { prompt: "Why useful", focus: "Why", items: ["User-friendly interface", "A wealth of knowledge", "Convenient and time-saving"] }
    ],
    samples: [
      "YouTube is the website I visit most often, primarily for entertainment purposes and learning new skills.",
      "It provides a wealth of knowledge through countless tutorials and documentaries.",
      "I love its user-friendly interface, which makes it incredibly convenient to find exactly what I need."
    ]
  },
  {
    id: 19,
    category: "Abstract",
    title: "Describe an advertisement you remember",
    cueCard: "Describe an advertisement you remember. You should say: what it was for, where you saw it, what happened in it, and explain why you remember it.",
    vocabMatrix: [
      { prompt: "What/Where saw", focus: "What", items: ["Commercial", "Pop-up ad", "Catchy jingle"] },
      { prompt: "What happened", focus: "What (Content)", items: ["Visually stunning", "Convey a message", "Celebrity endorsement"] },
      { prompt: "Why remember", focus: "Why", items: ["Persuasive", "Leave a lasting impression", "Resonate with me"] }
    ],
    samples: [
      "I saw a TV commercial for a soft drink that featured a really catchy jingle.",
      "It wasn't just about the product; the ad conveyed a meaningful message about family reunions during Tet.",
      "The story really resonated with me, which is why it left a lasting impression in my mind."
    ]
  },
  {
    id: 20,
    category: "Abstract",
    title: "Describe a wild animal you are interested in",
    cueCard: "Describe a wild animal you are interested in. You should say: what it looks like, where it lives, what it eats, and explain why you are interested in it.",
    vocabMatrix: [
      { prompt: "What looks like", focus: "What", items: ["Majestic creature", "Distinctive features", "Predator"] },
      { prompt: "Where lives/eats", focus: "Where", items: ["Natural habitat", "Ecosystem", "Endangered species"] },
      { prompt: "Why interesting", focus: "Why", items: ["Fascinating behavior", "Symbol of strength", "Need conservation"] }
    ],
    samples: [
      "I have always been fascinated by the tiger, a majestic creature that is known as a top predator.",
      "Sadly, they are now an endangered species due to the destruction of their natural habitat.",
      "I find them interesting because they are a symbol of strength and play a crucial role in the ecosystem."
    ]
  }
];