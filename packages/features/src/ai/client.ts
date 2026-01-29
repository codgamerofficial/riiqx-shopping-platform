import { create } from 'zustand';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
}

interface AIState {
    isOpen: boolean;
    messages: Message[];
    isLoading: boolean;
    toggleChat: () => void;
    sendMessage: (content: string) => Promise<void>;
    addMessage: (message: Message) => void;
}

// Mock RIIQX Persona Responses
const MOCK_RESPONSES = [
    "The RIIQX collection is designed for those who dare to stand out. What specifically catches your eye?",
    "Our latest drop features heavyweight cotton and architectural silhouettes. A perfect choice for the modern vanguard.",
    "I can assist you with sizing, styling, or navigating the archives. The choice is yours.",
    "Excellent taste. That piece is one of our most coveted.",
    "Silence is loud. But your outfit should scream. Let me guide you to our statement pieces."
];

export const useAI = create<AIState>((set, get) => ({
    isOpen: false,
    messages: [
        {
            id: 'welcome',
            role: 'assistant',
            content: "Welcome to RIIQX. I am your specialized shopping assistant. How may I elevate your experience today?"
        }
    ],
    isLoading: false,
    toggleChat: () => set((state) => ({ isOpen: !state.isOpen })),
    addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
    sendMessage: async (content) => {
        const { addMessage } = get();

        // User Message
        addMessage({ id: Date.now().toString(), role: 'user', content });

        set({ isLoading: true });

        // Simulate Network Delay
        setTimeout(() => {
            const randomResponse = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
            addMessage({
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: randomResponse
            });
            set({ isLoading: false });
        }, 1500);
    }
}));
