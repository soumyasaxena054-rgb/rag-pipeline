import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config"

const client = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
});


await client.createCollection("bollywoodPlayer", {
    vectors: { size: 384, distance: "Cosine" },
});

const bollywoodSongs = [
    // HAPPY & FEEL-GOOD
    {
        id: 1,
        title: "Love You Zindagi",
        movie: "Dear Zindagi",
        singer: "Jasleen Royal",
        mood: ["happy", "positive", "self-love", "uplifting"],
        energy: "medium",
        category: "happy",
        description: "A feel-good song about loving life and embracing its little moments."
    },
    {
        id: 2,
        title: "Ilahi",
        movie: "Yeh Jawaani Hai Deewani",
        singer: "Arijit Singh",
        mood: ["happy", "feel-good", "travel", "freedom"],
        energy: "high",
        category: "happy",
        description: "A cheerful song about travelling, exploring life and enjoying freedom."
    },
    {
        id: 3,
        title: "Gallan Goodiyaan",
        movie: "Dil Dhadakne Do",
        singer: "Yohani, Sukhwinder Singh, Shankar Mahadevan, Manish J. Tipu",
        mood: ["happy", "party", "family", "celebration"],
        energy: "high",
        category: "happy",
        description: "An energetic family celebration song that makes everyone dance."
    },
    {
        id: 4,
        title: "Aaj Kal Zindagi",
        movie: "Wake Up Sid",
        singer: "Shankar Mahadevan",
        mood: ["happy", "optimistic", "fresh-start"],
        energy: "medium",
        category: "happy",
        description: "A refreshing song about discovering happiness in everyday life."
    },
    {
        id: 5,
        title: "Kho Gaye Hum Kahan",
        movie: "Baar Baar Dekho",
        singer: "Jasleen Royal, Prateek Kuhad",
        mood: ["calm", "dreamy", "relaxed"],
        energy: "low",
        category: "happy",
        description: "A mellow, dreamy song for peaceful and relaxed moments."
    },

    // PARTY & DANCE
    {
        id: 6,
        title: "Kala Chashma",
        movie: "Baar Baar Dekho",
        singer: "Amar Arshi, Badshah, Neha Kakkar",
        mood: ["party", "dance", "energetic", "celebration"],
        energy: "high",
        category: "party",
        description: "A high-energy dance track perfect for parties and celebrations."
    },
    {
        id: 7,
        title: "Kar Gayi Chull",
        movie: "Kapoor & Sons",
        singer: "Badshah, Fazilpuria, Sukriti Kakar, Neha Kakkar",
        mood: ["party", "fun", "dance", "confidence"],
        energy: "high",
        category: "party",
        description: "A fun party anthem for dancing and enjoying with friends."
    },
    {
        id: 8,
        title: "Abhi Toh Party Shuru Hui Hai",
        movie: "Khoobsurat",
        singer: "Badshah, Aastha Gill",
        mood: ["party", "celebration", "energetic"],
        energy: "high",
        category: "party",
        description: "A lively party anthem for celebrations and nightlife."
    },
    {
        id: 9,
        title: "Badtameez Dil",
        movie: "Yeh Jawaani Hai Deewani",
        singer: "Benny Dayal, Shefali Alvares",
        mood: ["party", "dance", "carefree", "fun"],
        energy: "high",
        category: "party",
        description: "A playful dance number for carefree party moods."
    },
    {
        id: 10,
        title: "Jhoome Jo Pathaan",
        movie: "Pathaan",
        singer: "Arijit Singh, Sukriti Kakar",
        mood: ["party", "dance", "confidence", "energetic"],
        energy: "high",
        category: "party",
        description: "A stylish dance track with a confident and celebratory vibe."
    },
    {
        id: 11,
        title: "Aankh Marey",
        movie: "Simmba",
        singer: "Neha Kakkar, Mika Singh, Kumar Sanu",
        mood: ["party", "dance", "fun", "celebration"],
        energy: "high",
        category: "party",
        description: "A playful Bollywood party number with infectious dance energy."
    },
    {
        id: 12,
        title: "London Thumakda",
        movie: "Queen",
        singer: "Labh Janjua, Sonu Kakkar, Neha Kakkar",
        mood: ["wedding", "party", "happy", "celebration"],
        energy: "high",
        category: "party",
        description: "A joyful wedding celebration song full of infectious energy."
    },

    // LOVE & ROMANCE (POSITIVE ONLY)
    {
        id: 13,
        title: "Tum Se Hi",
        movie: "Jab We Met",
        singer: "Mohit Chauhan",
        mood: ["love", "romantic", "peaceful", "dreamy"],
        energy: "medium",
        category: "love",
        description: "A beautiful romantic song expressing the happiness of being in love."
    },
    {
        id: 14,
        title: "Kesariya",
        movie: "Brahmastra",
        singer: "Arijit Singh",
        mood: ["love", "romantic", "dreamy", "affection"],
        energy: "medium",
        category: "love",
        description: "A melodious celebration of romantic love and affection."
    },
    {
        id: 15,
        title: "Raabta",
        movie: "Agent Vinod",
        singer: "Arijit Singh",
        mood: ["love", "romantic", "soulful"],
        energy: "medium",
        category: "love",
        description: "A soulful romantic song about a special connection between two people."
    },
    {
        id: 16,
        title: "Tera Hone Laga Hoon",
        movie: "Ajab Prem Ki Ghazab Kahani",
        singer: "Atif Aslam, Alisha Chinai",
        mood: ["love", "romantic", "happy", "crush"],
        energy: "medium",
        category: "love",
        description: "A cheerful romantic song about falling in love."
    },
    {
        id: 17,
        title: "Raatan Lambiyan",
        movie: "Shershaah",
        singer: "Jubin Nautiyal, Asees Kaur",
        mood: ["love", "romantic", "dreamy"],
        energy: "low",
        category: "love",
        description: "A tender romantic melody expressing affection and togetherness."
    },
    {
        id: 18,
        title: "Nazm Nazm",
        movie: "Bareilly Ki Barfi",
        singer: "Arko",
        mood: ["love", "romantic", "soft", "peaceful"],
        energy: "low",
        category: "love",
        description: "A gentle romantic song with a warm and affectionate feeling."
    },

    // MOTIVATIONAL & INSPIRATIONAL
    {
        id: 19,
        title: "Kar Har Maidaan Fateh",
        movie: "Sanju",
        singer: "Sukhwinder Singh, Shreya Ghoshal",
        mood: ["motivation", "determination", "strength", "inspiration"],
        energy: "high",
        category: "motivational",
        description: "An inspiring anthem about overcoming obstacles and never giving up."
    },
    {
        id: 20,
        title: "Zinda",
        movie: "Bhaag Milkha Bhaag",
        singer: "Siddharth Mahadevan",
        mood: ["motivation", "fitness", "confidence", "determination"],
        energy: "high",
        category: "motivational",
        description: "A powerful motivational song about pushing your limits."
    },
    {
        id: 21,
        title: "Aashayein",
        movie: "Iqbal",
        singer: "KK",
        mood: ["motivation", "hope", "dreams", "inspiration"],
        energy: "medium",
        category: "motivational",
        description: "An uplifting song about believing in your dreams and possibilities."
    },
    {
        id: 22,
        title: "Lakshya",
        movie: "Lakshya",
        singer: "Shankar Mahadevan",
        mood: ["motivation", "focus", "ambition", "determination"],
        energy: "high",
        category: "motivational",
        description: "A powerful anthem about finding your purpose and achieving your goals."
    },
    {
        id: 23,
        title: "Apna Time Aayega",
        movie: "Gully Boy",
        singer: "Ranveer Singh",
        mood: ["motivation", "confidence", "ambition", "success"],
        energy: "high",
        category: "motivational",
        description: "A confidence-building anthem about working hard for success."
    },
    {
        id: 24,
        title: "Brothers Anthem",
        movie: "Brothers",
        singer: "Vishal Dadlani",
        mood: ["motivation", "strength", "fitness", "determination"],
        energy: "high",
        category: "motivational",
        description: "An intense motivational track for workouts and overcoming challenges."
    },

    // MOOD UPLIFTERS & GOOD VIBES
    {
        id: 25,
        title: "Phir Se Ud Chala",
        movie: "Rockstar",
        singer: "Mohit Chauhan",
        mood: ["freedom", "travel", "uplifting", "adventure"],
        energy: "medium",
        category: "mood-uplifter",
        description: "A liberating song about freedom, adventure and exploring life."
    },
    {
        id: 26,
        title: "Patakha Guddi",
        movie: "Highway",
        singer: "Nooran Sisters",
        mood: ["freedom", "energy", "spiritual", "uplifting"],
        energy: "high",
        category: "mood-uplifter",
        description: "A powerful and energetic song celebrating freedom and individuality."
    },
    {
        id: 27,
        title: "Sooraj Ki Baahon Mein",
        movie: "Zindagi Na Milegi Dobara",
        singer: "Dominique Cerejo, Clinton Cerejo, Loy Mendonsa",
        mood: ["happy", "summer", "friendship", "good-vibes"],
        energy: "high",
        category: "mood-uplifter",
        description: "A sunshine-filled song about enjoying life with friends."
    },
    {
        id: 28,
        title: "Safarnama",
        movie: "Tamasha",
        singer: "Lucky Ali",
        mood: ["travel", "peaceful", "exploration", "self-discovery"],
        energy: "low",
        category: "mood-uplifter",
        description: "A peaceful song about discovering yourself through life's journey."
    },
    {
        id: 29,
        title: "Khaabon Ke Parinday",
        movie: "Zindagi Na Milegi Dobara",
        singer: "Alyssa Mendonsa, Mohit Chauhan",
        mood: ["freedom", "happy", "travel", "carefree"],
        energy: "medium",
        category: "mood-uplifter",
        description: "A beautiful feel-good song about freedom, friendship and living in the moment."
    },
    {
        id: 30,
        title: "Aazaadiyan",
        movie: "Udaan",
        singer: "Amit Trivedi, Neuman Pinto",
        mood: ["freedom", "hope", "dreams", "inspiration"],
        energy: "medium",
        category: "mood-uplifter",
        description: "An uplifting song about independence and the courage to follow your dreams."
    }
];

const points = bollywoodSongs.map((song, idx) => ({
    id: idx,
    vector: {
        text: `${song.title} ${song.singer}`,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    payload: {
        title: song.title,
        movie: song.movie,
        singer: song.singer,
        mood: song.mood,
        energy: song.energy,
        category: song.category,
        description: song.description

    },
}));

await client.upsert("bollywoodPlayer", { points });
