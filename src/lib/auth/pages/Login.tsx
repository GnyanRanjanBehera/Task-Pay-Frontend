import { useState, useRef } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";

export default function Login() {
    const [step, setStep] = useState<"mobile" | "otp">("mobile");
    const [mobile, setMobile] = useState("");
    const [otp, setOtp] = useState<string[]>(["", "", "", ""]);

    // ✅ Correct ref type
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    const sendOtp = () => {
        if (mobile.length !== 10) {
            alert("Enter valid mobile number");
            return;
        }

        // 🔐 API call to send OTP

        setStep("otp");

        // focus first OTP box
        setTimeout(() => {
            inputRefs.current[0]?.focus();
        }, 100);
    };

    const handleOtpChange = (value: string, index: number) => {
        if (!/^\d?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < 3) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const verifyOtp = () => {
        const otpValue = otp.join("");

        if (otpValue.length !== 4) {
            alert("Enter complete OTP");
            return;
        }

        // 🔐 API call to verify OTP
        alert("OTP Verified ✅");
    };







    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-md"
            >
                {/* Heading */}
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold">
                        Welcome to <span className="text-primary">Task Pay</span>
                    </h1>
                    <p className="mt-3 text-muted-foreground">
                        Complete tasks. Get paid securely.
                    </p>
                </div>

                {/* Card */}
                <Card className="rounded-2xl shadow-xl">
                    <CardHeader className="text-center">
                        <motion.h2
                            key={step}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4 }}
                            className="text-2xl font-semibold"
                        >
                            {step === "mobile" ? "Login with Mobile Number" : "Verify OTP"}
                        </motion.h2>

                        <p className="text-sm text-muted-foreground mt-2">
                            {step === "mobile"
                                ? "We’ll send a 4-digit OTP to your mobile"
                                : `Enter OTP sent to +91 ${mobile}`}
                        </p>
                    </CardHeader>

                    <CardContent className="space-y-6 mt-4">
                        {/* MOBILE STEP */}
                        {step === "mobile" && (
                            <>
                                <div className="space-y-2">
                                    <Label>Mobile Number</Label>
                                    <Input
                                        placeholder="Enter 10 digit mobile number"
                                        value={mobile}
                                        onChange={(e) =>
                                            setMobile(e.target.value.replace(/\D/g, ""))
                                        }
                                        maxLength={10}
                                    />
                                </div>

                                <Button className="w-full rounded-xl" onClick={sendOtp}>
                                    Send OTP
                                </Button>
                            </>
                        )}

                        {/* OTP STEP */}
                        {step === "otp" && (
                            <>
                                <div className="flex justify-center gap-3">
                                    {otp.map((digit, index) => (
                                        <Input
                                            key={index}
                                            ref={(el) => {
                                                inputRefs.current[index] = el;
                                            }}
                                            value={digit}
                                            onChange={(e) =>
                                                handleOtpChange(e.target.value, index)
                                            }
                                            onKeyDown={(e) => handleKeyDown(e, index)}
                                            maxLength={1}
                                            className="w-14 h-14 text-center text-xl font-semibold"
                                        />
                                    ))}
                                </div>

                                <Button className="w-full rounded-xl" onClick={verifyOtp}>
                                    Verify & Continue
                                </Button>

                                <button
                                    onClick={() => setStep("mobile")}
                                    className="text-sm text-muted-foreground hover:underline w-full text-center"
                                >
                                    Change mobile number
                                </button>
                            </>
                        )}
                    </CardContent>
                </Card>

                {/* Footer */}
                <p className="text-xs text-muted-foreground text-center mt-6">
                    By continuing, you agree to Task Pay’s Terms & Privacy Policy
                </p>
            </motion.div>
        </div>
    );
}