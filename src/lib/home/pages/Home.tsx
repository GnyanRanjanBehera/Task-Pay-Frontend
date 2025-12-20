
import { Shield, Sparkles, Wallet, CheckCircle } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Card, CardContent } from "../../../components/ui/card";
import { motion } from "framer-motion";
export default function Home() {
    return (
        <div className="min-h-screen bg-background text-foreground overflow-hidden">

            {/* Hero Section */}
            <section className="relative py-28 px-6 text-center flex flex-col items-center justify-center">
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold tracking-tight"
                >
                    Work. Verify. Get Paid.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="mt-6 max-w-2xl text-lg md:text-xl text-muted-foreground"
                >
                    Task Pay connects buyers and sellers with secure task-based payments
                    using escrow-style protection.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="mt-10 flex gap-4"
                >
                    <Button size="lg" className="rounded-2xl text-lg px-6">
                        Post a Task
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-2xl text-lg px-6">
                        Find Work
                    </Button>
                </motion.div>
            </section>

            {/* Features Section */}
            <section className="py-24 px-6">
                <h2 className="text-4xl font-bold text-center mb-16">
                    How Task Pay Works
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {[
                        {
                            title: "Secure Escrow Payment",
                            desc: "Buyer funds are safely locked until the task is completed and approved.",
                            icon: <Wallet className="w-10 h-10" />,
                        },
                        {
                            title: "Task Verification",
                            desc: "Sellers submit work, buyers verify and approve before payment release.",
                            icon: <CheckCircle className="w-10 h-10" />,
                        },
                        {
                            title: "Trusted & Protected",
                            desc: "Multi-layer security ensures safe transactions for both parties.",
                            icon: <Shield className="w-10 h-10" />,
                        },
                    ].map((f, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                            viewport={{ once: true }}
                        >
                            <Card className="bg-card/70 backdrop-blur-xl border-border rounded-2xl shadow-lg">
                                <CardContent className="p-8 text-center">
                                    <div className="flex justify-center mb-6 text-primary">
                                        {f.icon}
                                    </div>
                                    <h3 className="text-2xl font-semibold mb-3">{f.title}</h3>
                                    <p className="text-muted-foreground">{f.desc}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-28 px-6 text-center bg-card/50 backdrop-blur-lg border-t border-border">
                <h2 className="text-4xl font-bold">Get Paid Only When Work Is Done</h2>
                <p className="mt-4 max-w-xl mx-auto text-muted-foreground text-lg">
                    No delays. No disputes. Task Pay ensures fair payment for real work.
                </p>

                <Button size="lg" className="mt-8 px-8 text-lg rounded-2xl">
                    Start Using Task Pay
                </Button>
            </section>

            {/* Why Choose Task Pay */}
            <section className="py-24 px-6">
                <h2 className="text-4xl font-bold text-center mb-12">
                    Why Choose Task Pay?
                </h2>

                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 text-muted-foreground">
                    {[
                        "Fair payment system for buyers and sellers",
                        "Escrow-style fund blocking",
                        "Transparent task approval flow",
                        "Fast and secure payment release",
                    ].map((text, i) => (
                        <div key={i}>
                            <h3 className="text-2xl font-semibold mb-3 flex items-center gap-2">
                                <Sparkles className="w-6 h-6 text-primary" />
                                {text}
                            </h3>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="py-10 text-center text-muted-foreground border-t border-border">
                © {new Date().getFullYear()} Task Pay. All rights reserved.
            </footer>
        </div>
    );
}