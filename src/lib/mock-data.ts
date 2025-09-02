import type { Medicine, Disease, NewsArticle } from "@/types";

export const medicines: Medicine[] = [
    {
        id: '1',
        name: 'Paracetamol 500mg',
        company: 'Apex Pharmaceuticals',
        price: '$5.99',
        imageUrl: 'https://picsum.photos/seed/paracetamol/400/300',
    },
    {
        id: '2',
        name: 'Ibuprofen 200mg',
        company: 'Stellar Health',
        price: '$8.49',
        imageUrl: 'https://picsum.photos/seed/ibuprofen/400/300',
    },
    {
        id: '3',
        name: 'Amoxicillin 250mg',
        company: 'Horizon Therapeutics',
        price: '$12.00',
        imageUrl: 'https://picsum.photos/seed/amoxicillin/400/300',
    },
    {
        id: '4',
        name: 'Lisinopril 10mg',
        company: 'Vertex Meds',
        price: '$7.25',
        imageUrl: 'https://picsum.photos/seed/lisinopril/400/300',
    },
    {
        id: '5',
        name: 'Metformin 500mg',
        company: 'Quantum Pharma',
        price: '$9.80',
        imageUrl: 'https://picsum.photos/seed/metformin/400/300',
    },
    {
        id: '6',
        name: 'Cetirizine 10mg',
        company: 'AllergyCare Inc.',
        price: '$11.50',
        imageUrl: 'https://picsum.photos/seed/cetirizine/400/300',
    },
];

export const diseases: Disease[] = [
    {
        id: '1',
        name: 'Influenza (Flu)',
        symptoms: 'Fever, cough, sore throat, muscle aches, fatigue.',
        imageUrl: 'https://picsum.photos/400/300',
    },
    {
        id: '2',
        name: 'Common Cold',
        symptoms: 'Runny nose, sneezing, sore throat, cough.',
        imageUrl: 'https://picsum.photos/400/300',
    },
    {
        id: '3',
        name: 'Hypertension',
        symptoms: 'Often has no symptoms. If severe, can cause headaches.',
        imageUrl: 'https://picsum.photos/400/300',
    },
    {
        id: '4',
        name: 'Type 2 Diabetes',
        symptoms: 'Increased thirst, frequent urination, hunger, fatigue.',
        imageUrl: 'https://picsum.photos/400/300',
    },
    {
        id: '5',
        name: 'Asthma',
        symptoms: 'Shortness of breath, chest tightness, wheezing.',
        imageUrl: 'https://picsum.photos/400/300',
    },
    {
        id: '6',
        name: 'Migraine',
        symptoms: 'Severe headache, often on one side, with nausea.',
        imageUrl: 'https://picsum.photos/400/300',
    },
];

export const latestNews: NewsArticle[] = [
    {
        id: '1',
        title: 'Breakthrough in Cancer Research: New Drug Shows Promise',
        source: 'Global Health Times',
        published_at: '2 hours ago',
        snippet: 'A new experimental drug has shown remarkable results in early trials for treating aggressive forms of lung cancer...',
        imageUrl: 'https://picsum.photos/600/400',
    },
    {
        id: '2',
        title: 'The Rise of Telemedicine: How Healthcare is Changing',
        source: 'TechMed Today',
        published_at: '5 hours ago',
        snippet: 'The pandemic accelerated the adoption of telemedicine, and its benefits are becoming more apparent than ever...',
        imageUrl: 'https://picsum.photos/600/400',
    },
    {
        id: '3',
        title: 'Mental Health Awareness: Breaking the Stigma',
        source: 'Wellness Weekly',
        published_at: '1 day ago',
        snippet: 'Experts discuss the importance of open conversations about mental health and new resources available to the public...',
        imageUrl: 'https://picsum.photos/600/400',
    },
    {
        id: '4',
        title: 'AI in Diagnostics: Faster and More Accurate Than Ever',
        source: 'Future of Medicine',
        published_at: '2 days ago',
        snippet: 'Artificial intelligence is revolutionizing medical diagnostics, with algorithms now able to detect diseases from scans...',
        imageUrl: 'https://picsum.photos/600/400',
    },
    {
        id: '5',
        title: 'Nutrition and Immunity: What to Eat to Stay Healthy',
        source: 'The Daily Nutritionist',
        published_at: '3 days ago',
        snippet: 'A deep dive into the foods that can boost your immune system and help protect you from common illnesses...',
        imageUrl: 'https://picsum.photos/600/400',
    },
    {
        id: '6',
        title: 'New Guidelines for Blood Pressure Management Released',
        source: 'Cardiology Journal',
        published_at: '4 days ago',
        snippet: 'The American Heart Association has released new guidelines that could change how doctors treat hypertension...',
        imageUrl: 'https://picsum.photos/600/400',
    },
];
