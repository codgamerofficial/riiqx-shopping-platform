// Storage interface

// import AsyncStorage from '@react-native-async-storage/async-storage'; // Assuming installed in mobile or passed in? 
// For shared package simplicity, we might need an abstract storage interface or platform specific file.
// Since 'features' is pure TS, it doesn't know about RN.
// Strategy: Keep store.ts generic. Mobile app will need to configure the storage.

// Actually, "localStorage" in store.ts will crash on Mobile/Server. 
// We need a platform-agnostic storage wrapper.

export const createNoopStorage = () => {
    return {
        getItem: (_name: string) => {
            return Promise.resolve(null);
        },
        setItem: (_name: string, _value: string) => {
            return Promise.resolve();
        },
        removeItem: (_name: string) => {
            return Promise.resolve();
        },
    };
};
