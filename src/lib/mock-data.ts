import type { Medicine, Disease, NewsArticle } from "@/types";

export const medicines: Medicine[] = [
    {
        id: '1',
        name: 'Dolo-650',
        company: 'Micro Labs Ltd',
        price: '₹30.9',
        imageUrl: 'https://i-cf65.gskstatic.com/content/dam/cf-consumer-healthcare/panadol/en_in/adult/productshots/crocin-650/Crocin-650-new-pack-2022-455x455.png',
    },
    {
        id: '2',
        name: 'Crocin Advance',
        company: 'GSK',
        price: '₹25.00',
        imageUrl: 'https://i-cf65.gskstatic.com/content/dam/cf-consumer-healthcare/panadol/en_in/adult/productshots/crocin-advance-500mg-and-650mg/Crocin-Advance-455x455.png',
    },
    {
        id: '3',
        name: 'Brufen 400',
        company: 'Abbott',
        price: '₹14.5',
        imageUrl: '', // No image available
    },
    {
        id: '4',
        name: 'Lisinopril 10mg',
        company: 'Zydus Cadila',
        price: '₹7.25',
        imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/1/KM/EX/LM/43739762/lisinopril-10-mg-tablets.jpg',
    },
    {
        id: '5',
        name: 'Metformin 500mg',
        company: 'Sun Pharma',
        price: '₹19.5',
        imageUrl: 'https://www.empr.com/wp-content/uploads/sites/7/2018/12/5118f6734c384906b98a834e3404db4f-metformin_1399066.jpg',
    },
    {
        id: '6',
        name: 'Cetirizine 10mg',
        company: 'Dr. Reddy\'s',
        price: '₹21.0',
        imageUrl: 'https://5.imimg.com/data5/ANDROID/Default/2021/4/NB/HX/BV/49148339/product-jpeg-500x500.jpg',
    },
];

export const diseases: Disease[] = [
    {
        id: '1',
        name: 'Influenza (Flu)',
        symptoms: 'Fever, cough, sore throat, muscle aches, fatigue.',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Influenza_virus_particle.jpg/640px-Influenza_virus_particle.jpg',
    },
    {
        id: '2',
        name: 'Common Cold',
        symptoms: 'Runny nose, sneezing, sore throat, cough.',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Symptoms_of_common_cold.png/640px-Symptoms_of_common_cold.png',
    },
    {
        id: '3',
        name: 'Hypertension',
        symptoms: 'Often has no symptoms. If severe, can cause headaches.',
        imageUrl: '', // No image available
    },
    {
        id: '4',
        name: 'Diabetes Mellitus',
        symptoms: 'Increased thirst, frequent urination, hunger, fatigue.',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Diabetes_types.png',
    },
    {
        id: '5',
        name: 'Asthma',
        symptoms: 'Shortness of breath, chest tightness, wheezing.',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Asthma.jpg/640px-Asthma.jpg',
    },
    {
        id: '6',
        name: 'Malaria',
        symptoms: 'Fever, chills, headache, nausea and vomiting.',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/Plasmodium_falciparum_01.png',
    },
];

export const latestNews: NewsArticle[] = [
    {
        id: '1',
        title: 'Breakthrough in Cancer Research: New Drug Shows Promise',
        source: 'Global Health Times',
        published_at: '2 hours ago',
        snippet: 'A new experimental drug has shown remarkable results in early trials for treating aggressive forms of lung cancer...',
        imageUrl: 'https://picsum.photos/seed/news1/600/400',
        articleUrl: 'https://www.globalhealthtimes.com'
    },
    {
        id: '2',
        title: 'The Rise of Telemedicine: How Healthcare is Changing',
        source: 'TechMed Today',
        published_at: '5 hours ago',
        snippet: 'The pandemic accelerated the adoption of telemedicine, and its benefits are becoming more apparent than ever...',
        imageUrl: null, // Test fallback
        articleUrl: 'https://www.techmedtoday.com'
    },
    {
        id: '3',
        title: 'Mental Health Awareness: Breaking the Stigma',
        source: 'Wellness Weekly',
        published_at: '1 day ago',
        snippet: 'Experts discuss the importance of open conversations about mental health and new resources available to the public...',
        imageUrl: 'https://picsum.photos/seed/news3/600/400',
        articleUrl: 'https://www.wellnessweekly.com'
    },
    {
        id: '4',
        title: 'AI in Diagnostics: Faster and More Accurate Than Ever',
        source: 'Future of Medicine',
        published_at: '2 days ago',
        snippet: 'Artificial intelligence is revolutionizing medical diagnostics, with algorithms now able to detect diseases from scans...',
        imageUrl: null, // Test fallback
        articleUrl: 'https://www.futureofmedicine.com'
    },
    {
        id: '5',
        title: 'Nutrition and Immunity: What to Eat to Stay Healthy',
        source: 'The Daily Nutritionist',
        published_at: '3 days ago',
        snippet: 'A deep dive into the foods that can boost your immune system and help protect you from common illnesses...',
        imageUrl: 'https://picsum.photos/seed/news5/600/400',
        articleUrl: 'https://www.dailynutritionist.com'
    },
    {
        id: '6',
        title: 'New Guidelines for Blood Pressure Management Released',
        source: 'Cardiology Journal',
        published_at: '4 days ago',
        snippet: 'The American Heart Association has released new guidelines that could change how doctors treat hypertension...',
        imageUrl: 'https://picsum.photos/seed/news6/600/400',
        articleUrl: 'https://www.cardiologyjournal.com'
    },
];
