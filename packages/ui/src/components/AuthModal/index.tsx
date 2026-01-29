"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MagneticButton } from "../MagneticButton";
import { useAuth } from "@riiqx/features";

export const AuthModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    const { signIn, signUp, isLoading } = useAuth();
    const [view, setView] = useState<'signin' | 'signup'>('signin');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');

        if (view === 'signin') {
            const { error } = await signIn(email);
            if (error) setMessage(error.message);
            else {
                setMessage('Check your email for login link!');
                setTimeout(onClose, 2000);
            }
        } else {
            const { error } = await signUp(email, password);
            if (error) setMessage(error.message);
            else {
                setMessage('Account created! Please check email to verify.');
                setTimeout(onClose, 2000);
            }
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="fixed inset-0 m-auto w-full max-w-md h-fit bg-background border border-border p-8 z-[70] rounded-2xl shadow-2xl"
                    >
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-display font-bold uppercase">
                                {view === 'signin' ? 'Access Account' : 'Join RIIQX'}
                            </h2>
                            <button onClick={onClose} className="hover:text-accent font-mono">CLOSE</button>
                        </div>

                        {message && (
                            <div className="mb-4 p-3 bg-surface border border-accent/20 text-accent text-sm">
                                {message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-1 text-secondary">Email</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-surface border border-border p-3 focus:border-primary outline-none transition-colors"
                                    required
                                />
                            </div>

                            {/* Password only often needed for direct execution, but using Magic Link for SignIn reduces friction. 
                                However, RIIQX plan asked for Email/Password. Let's include it for SignUp.
                            */}
                            {/* Allow password for both for now to be explicit */}
                            <div>
                                <label className="block text-xs uppercase tracking-widest mb-1 text-secondary">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-surface border border-border p-3 focus:border-primary outline-none transition-colors"
                                    required
                                />
                            </div>

                            <MagneticButton className="w-full flex justify-center py-4 bg-primary text-background font-bold tracking-widest mt-6">
                                {isLoading ? 'PROCESSING...' : (view === 'signin' ? 'ENTER' : 'CREATE')}
                            </MagneticButton>
                        </form>

                        <div className="mt-6 text-center text-sm text-secondary">
                            {view === 'signin' ? "Don't have access? " : "Already have access? "}
                            <button
                                onClick={() => { setView(view === 'signin' ? 'signup' : 'signin'); setMessage(''); }}
                                className="underline hover:text-primary"
                            >
                                {view === 'signin' ? 'Apply Now' : 'Sign In'}
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
