import React, { useState, useRef } from "react";
import { View, Text, TextInput, Pressable, Modal, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { useAI } from "@riiqx/features";

export const ChatInterface = () => {
    const { isOpen, toggleChat, messages, sendMessage, isLoading } = useAI();
    const [inputValue, setInputValue] = useState("");
    const scrollViewRef = useRef<ScrollView>(null);

    const handleSubmit = async () => {
        if (!inputValue.trim()) return;

        const message = inputValue;
        setInputValue("");
        await sendMessage(message);
    };

    return (
        <>
            {/* Floating Trigger Orb */}
            <Pressable
                onPress={toggleChat}
                className="absolute bottom-10 right-6 z-50 w-16 h-16 rounded-full bg-white items-center justify-center shadow-lg"
            >
                <Text className="text-2xl text-black">{isOpen ? "✕" : "⚡"}</Text>
            </Pressable>

            <Modal visible={isOpen} animationType="slide" transparent>
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    className="flex-1 bg-black/50 justify-end"
                >
                    <View className="h-[80%] bg-background rounded-t-3xl border-t border-gray-800 overflow-hidden">
                        {/* Header */}
                        <View className="p-4 border-b border-gray-800 flex-row justify-between items-center bg-surface">
                            <View className="flex-row items-center gap-2">
                                <View className="w-2 h-2 rounded-full bg-green-500" />
                                <Text className="text-xs font-bold text-secondary uppercase tracking-widest">RIIQX_AI</Text>
                            </View>
                            <Pressable onPress={toggleChat}>
                                <Text className="text-primary text-lg">Close</Text>
                            </Pressable>
                        </View>

                        {/* Messages */}
                        <ScrollView
                            ref={scrollViewRef}
                            className="flex-1 p-4"
                            contentContainerStyle={{ gap: 16, paddingBottom: 20 }}
                            onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
                        >
                            {messages.map((msg) => (
                                <View
                                    key={msg.id}
                                    className={`flex-row ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <View
                                        className={`max-w-[80%] p-3 rounded-xl ${msg.role === 'user'
                                                ? 'bg-white rounded-tr-none'
                                                : 'bg-surface border border-gray-800 rounded-tl-none'
                                            }`}
                                    >
                                        <Text className={msg.role === 'user' ? 'text-black' : 'text-white'}>
                                            {msg.content}
                                        </Text>
                                    </View>
                                </View>
                            ))}
                            {isLoading && (
                                <View className="flex-row justify-start">
                                    <View className="bg-surface border border-gray-800 p-3 rounded-xl rounded-tl-none">
                                        <Text className="text-secondary text-xs">Thinking...</Text>
                                    </View>
                                </View>
                            )}
                        </ScrollView>

                        {/* Input */}
                        <View className="p-4 border-t border-gray-800 bg-surface">
                            <View className="flex-row items-center bg-background border border-gray-800 rounded-full px-4 py-2">
                                <TextInput
                                    value={inputValue}
                                    onChangeText={setInputValue}
                                    placeholder="Message..."
                                    placeholderTextColor="#666"
                                    className="flex-1 text-white h-10"
                                    onSubmitEditing={handleSubmit}
                                />
                                <Pressable onPress={handleSubmit} disabled={!inputValue.trim()} className="ml-2">
                                    <Text className="text-primary font-bold text-xl">→</Text>
                                </Pressable>
                            </View>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>
        </>
    );
};
