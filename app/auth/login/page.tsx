"use client";

import { useState, useEffect } from "react";
import { auth } from "@/lib/firebase";
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from "firebase/auth";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, Phone } from "lucide-react";
import { toast } from "sonner";

export default function LoginPage() {
    const router = useRouter();
    const [step, setStep] = useState<"PHONE" | "OTP">("PHONE");
    const [loading, setLoading] = useState(false);
    const [phoneNumber, setPhoneNumber] = useState("");
    const [otp, setOtp] = useState("");
    const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);

    useEffect(() => {
        // Initialize Recaptcha
        if (!window.recaptchaVerifier) {
            try {
                window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
                    'size': 'invisible',
                    'callback': () => {
                        // reCAPTCHA solved
                        console.log("Recaptcha solved");
                    },
                    'expiry-callback': () => {
                        // reCAPTCHA expired
                        console.log("Recaptcha expired");
                        if (window.recaptchaVerifier) {
                            window.recaptchaVerifier.clear();
                            window.recaptchaVerifier = undefined;
                        }
                    }
                });
            } catch (error) {
                console.error("Recaptcha init error:", error);
            }
        }

        return () => {
            if (window.recaptchaVerifier) {
                try {
                    window.recaptchaVerifier.clear();
                } catch (e) {
                    console.error("Recaptcha clear error:", e);
                }
                window.recaptchaVerifier = undefined;
            }
        };
    }, []);

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Remove spaces, dashes, parentheses
        const cleanNumber = phoneNumber.replace(/\D/g, ""); // "9876543210" or "919876543210"

        if (cleanNumber.length < 10) {
            toast.error("Please enter a valid phone number (10 digits)");
            setLoading(false);
            return;
        }

        // Check if it likely has a country code (length > 10). 
        // For India (10 digits), if length is 12 and starts with 91, it probably has code.
        // If length is 10, prepend +91.
        let formattedNumber = `+${cleanNumber}`;
        if (cleanNumber.length === 10) {
            formattedNumber = `+91${cleanNumber}`;
        }


        try {
            const appVerifier = window.recaptchaVerifier;
            const confirmation = await signInWithPhoneNumber(auth, formattedNumber, appVerifier);
            setConfirmationResult(confirmation);
            setStep("OTP");
            toast.success("OTP sent successfully!");
        } catch (error: any) {
            console.error("Login Error:", error);

            const errorCode = error.code || "UNKNOWN";
            const errorMessage = error.message || "An unknown error occurred";
            const fullError = `${errorCode}: ${errorMessage}`;

            if (errorCode === 'auth/billing-not-enabled') {
                toast.error("Billing Not Enabled", {
                    description: "Enable billing or use a Test Phone Number in Firebase Console."
                });
            } else if (errorCode === 'auth/quota-exceeded') {
                toast.error("SMS Quota Exceeded", {
                    description: "Please use a Test Phone Number."
                });
            } else if (errorCode === 'auth/invalid-app-credential') {
                toast.error("Invalid App Credential", {
                    description: "Add 'localhost' to Authorized Domains in Firebase Console."
                });
            } else if (errorCode === 'auth/too-many-requests') {
                toast.error("Too Many Requests", {
                    description: "Access temporarily blocked. USE A TEST NUMBER to bypass immediately."
                });
            } else {
                toast.error("Login Failed", {
                    description: fullError
                });
            }

            if (window.recaptchaVerifier) {
                window.recaptchaVerifier.clear();
                window.recaptchaVerifier = undefined;
            }
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        if (!confirmationResult) return;

        try {
            const result = await confirmationResult.confirm(otp);
            const user = result.user;
            const idToken = await user.getIdToken();

            // Sync with NextAuth
            const signInResult = await signIn("credentials", {
                idToken,
                redirect: false,
            });

            if (signInResult?.error) {
                throw new Error(signInResult.error);
            }

            toast.success("Logged in successfully!");
            router.push("/");
            router.refresh();
        } catch (error: any) {
            console.error("Verify Error:", error);
            toast.error("Verification Failed", {
                description: error.message || "Invalid OTP or Server Error"
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex h-screen items-center justify-center bg-gray-50">
            <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-10 shadow-lg">
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-900">
                        {step === "PHONE" ? "Welcome Back" : "Verify OTP"}
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        {step === "PHONE"
                            ? "Sign in with your phone number"
                            : `Enter the code sent to ${phoneNumber}`}
                    </p>
                </div>

                <div id="recaptcha-container"></div>

                {step === "PHONE" ? (
                    <form onSubmit={handleSendOtp} className="space-y-6">
                        <div>
                            <label htmlFor="phone" className="sr-only">Phone Number</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Phone className="h-5 w-5 text-gray-400" />
                                </div>
                                <Input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    required
                                    className="pl-10"
                                    placeholder="Enter mobile number"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                />
                            </div>
                        </div>

                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            Send OTP
                        </Button>
                    </form>
                ) : (
                    <form onSubmit={handleVerifyOtp} className="space-y-6">
                        <div>
                            <Input
                                type="text"
                                placeholder="Enter 6-digit OTP"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                className="text-center text-lg tracking-widest"
                                maxLength={6}
                            />
                        </div>
                        <Button type="submit" className="w-full" disabled={loading}>
                            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                            Verify & Login
                        </Button>
                        <button
                            type="button"
                            onClick={() => setStep("PHONE")}
                            className="w-full text-sm text-pink-600 hover:text-pink-500"
                        >
                            Change Phone Number
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

// Add types for window
declare global {
    interface Window {
        recaptchaVerifier: any;
    }
}
