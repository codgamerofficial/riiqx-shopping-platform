"use client";
import React, { useState } from "react";
import { useAuth, useWishlist } from "@riiqx/features";
import { AuthModal } from "../AuthModal";

export const UserProfile = () => {
    const { user, signOut } = useAuth();
    const { items: wishlistItems } = useWishlist();
    const [isAuthOpen, setAuthOpen] = useState(false);
    const [isProfileOpen, setProfileOpen] = useState(false);

    const handleTrigger = () => {
        if (!user) {
            setAuthOpen(true);
        } else {
            setProfileOpen(!isProfileOpen);
        }
    };

    return (
        <>
            <button onClick={handleTrigger} className="relative group">
                <span className="font-mono text-sm uppercase tracking-widest hover:text-accent transition-colors">
                    {user ? 'ACCOUNT' : 'LOGIN'}
                </span>
                {wishlistItems.length > 0 && !isProfileOpen && (
                    <span className="absolute -top-1 -right-2 w-2 h-2 bg-accent rounded-full" />
                )}
            </button>

            <AuthModal isOpen={isAuthOpen} onClose={() => setAuthOpen(false)} />

            {/* Profile Dropdown */}
            {isProfileOpen && user && (
                <div className="absolute top-16 right-8 w-80 bg-background border border-border p-6 rounded-xl shadow-2xl z-50">
                    <div className="flex justify-between items-center mb-6 pb-4 border-b border-border">
                        <span className="text-xs text-secondary">{user.email}</span>
                        <button onClick={() => setProfileOpen(false)}>✕</button>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h3 className="text-xs uppercase tracking-widest mb-4">Wishlist ({wishlistItems.length})</h3>
                            {wishlistItems.length === 0 ? (
                                <p className="text-sm text-secondary italic">Collection empty.</p>
                            ) : (
                                <div className="space-y-4 max-h-48 overflow-y-auto">
                                    {wishlistItems.map(item => (
                                        <div key={item.handle} className="flex gap-3">
                                            <div className="w-12 h-16 bg-surface">
                                                <img src={item.image} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold">{item.title}</p>
                                                <p className="text-xs text-secondary">{item.price}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <button
                            onClick={() => { signOut(); setProfileOpen(false); }}
                            className="w-full py-2 border border-border hover:bg-surface text-xs uppercase tracking-widest"
                        >
                            Disconnect
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};
