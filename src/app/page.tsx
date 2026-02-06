"use client";

import { useState, useEffect } from "react";
import Script from "next/script";

declare global {
    interface Window {
        Razorpay: any;
    }
}

const LOADING_STEPS = [
    "Initializing Agentic Secure Protocol...",
    "Creating your dedicated payment room...",
    "Syncing with Razorpay gateway...",
    "Validating secure handshake...",
    "Finalizing neural connection..."
];

export default function Home() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
    });
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
    const [loadingStep, setLoadingStep] = useState(0);
    const [errorMessage, setErrorMessage] = useState("");

    // Cycle through loading messages
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (status === "loading") {
            interval = setInterval(() => {
                setLoadingStep((prev) => (prev + 1) % LOADING_STEPS.length);
            }, 2000);
        } else {
            setLoadingStep(0);
        }
        return () => clearInterval(interval);
    }, [status]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");
        setErrorMessage("");

        try {
            const response = await fetch("https://create2grow.app.n8n.cloud/webhook/68821147-dfe7-4a87-a61f-707efda2b18d", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Failed to initialize registration. Please try again.");
            }

            const text = await response.text();
            if (!text) {
                throw new Error("Empty response from server");
            }
            let data;
            try {
                data = JSON.parse(text);
            } catch (e) {
                throw new Error("Server sent invalid data format (expected JSON).");
            }

            if (
                typeof data.orderId !== "string" ||
                typeof data.key !== "string" ||
                typeof data.amount !== "number"
            ) {
                throw new Error("Invalid response from server. Missing payment details.");
            }

            const options = {
                key: data.key,
                amount: data.amount,
                currency: "INR",
                name: "Create2Grow",
                description: "Master Agentic AI Registration",
                order_id: data.orderId,
                prefill: {
                    name: formData.name,
                    email: formData.email,
                    contact: formData.phone,
                },
                theme: {
                    color: "#3b82f6",
                },
                handler: function (response: any) {
                    setStatus("success");
                },
                modal: {
                    ondismiss: function () {
                        setStatus("idle");
                    },
                },
            };

            const rzp = new (window as any).Razorpay(options);
            rzp.open();
        } catch (error: any) {
            console.error("Submission error:", error);
            setStatus("error");
            setErrorMessage(error.message || "Something went wrong.");
        }
    };

    if (status === "success") {
        return (
            <main style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#050505", padding: "1.5rem" }}>
                <div style={{ maxWidth: "450px", width: "100%", background: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(16, 185, 129, 0.2)", padding: "2.5rem", borderRadius: "20px", textAlign: "center" }}>
                    <h2 style={{ color: "#10b981", marginBottom: "1rem" }}>Registration Successful!</h2>
                    <p style={{ color: "#a1a1aa", marginBottom: "2rem" }}>Thank you! Your payment has been received and your seat is reserved.</p>
                    <a
                        href="https://chat.whatsapp.com/KnXZom0CVbA9pyFHQ6DIvd?mode=gi_t"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ display: "inline-flex", alignItems: "center", gap: "0.75rem", background: "#25d366", color: "#fff", padding: "1rem 2rem", borderRadius: "12px", fontWeight: "700", textDecoration: "none" }}
                    >
                        Join WhatsApp Group
                    </a>
                </div>
            </main>
        );
    }

    return (
        <main style={{ minHeight: "100vh", display: "flex", justifyContent: "center", alignItems: "center", background: "#050505", padding: "1.5rem", position: "relative" }}>
            <Script src="https://checkout.razorpay.com/v1/checkout.js" />

            <style jsx>{`
                .loading-overlay {
                    position: fixed;
                    inset: 0;
                    background: rgba(5, 5, 5, 0.85);
                    backdrop-filter: blur(12px);
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    z-index: 1000;
                    text-align: center;
                }

                .sleek-loader {
                    width: 40px;
                    height: 40px;
                    border: 2px solid rgba(255, 255, 255, 0.1);
                    border-top: 2px solid #3b82f6;
                    border-radius: 50%;
                    animation: spin 0.8s linear infinite;
                    margin-bottom: 2rem;
                }

                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }

                .step-text {
                    color: #fff;
                    font-size: 1rem;
                    font-weight: 400;
                    letter-spacing: 0.02em;
                    margin-bottom: 0.5rem;
                    opacity: 0.9;
                }

                .sub-text {
                    color: rgba(255, 255, 255, 0.4);
                    font-size: 0.75rem;
                    letter-spacing: 0.15em;
                    font-weight: 500;
                    text-transform: uppercase;
                }
            `}</style>

            {status === "loading" && (
                <div className="loading-overlay">
                    <div className="sleek-loader"></div>
                    <div className="step-text">{LOADING_STEPS[loadingStep]}</div>
                    <div className="sub-text">AGENT SECURITY PROTOCOL ACTIVE</div>
                </div>
            )}

            <div style={{ maxWidth: "450px", width: "100%", background: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(255, 255, 255, 0.1)", padding: "2.5rem", borderRadius: "20px", position: "relative" }}>
                <div style={{ textAlign: "center", marginBottom: "2rem" }}>
                    <h1 style={{ color: "#fff", fontSize: "1.75rem", marginBottom: "0.5rem" }}>Master Agentic AI</h1>
                    <p style={{ color: "#a1a1aa" }}>Build the Future of Intelligent Automation</p>

                    <div style={{ margin: "1.5rem 0", padding: "1rem", background: "rgba(59, 130, 246, 0.05)", borderRadius: "12px", border: "1px solid rgba(59, 130, 246, 0.1)" }}>
                        <div style={{ fontSize: "0.875rem", color: "#a1a1aa", marginBottom: "0.25rem" }}>
                            Course Price: <span style={{ textDecoration: "line-through" }}>₹15,000</span> <span style={{ color: "#10b981", fontWeight: "600", marginLeft: "0.5rem" }}>₹7,149</span>
                        </div>
                        <div style={{ fontSize: "1.25rem", fontWeight: "700", color: "#fff", marginTop: "0.5rem" }}>
                            Pay only <span style={{ color: "#3b82f6" }}>₹1,149</span> now to secure seat
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label style={{ fontSize: "0.875rem", color: "#a1a1aa" }}>Full Name</label>
                        <input
                            required
                            type="text"
                            placeholder="Your Name"
                            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", padding: "1rem", borderRadius: "12px", color: "#fff", outline: "none", fontSize: "16px" }}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label style={{ fontSize: "0.875rem", color: "#a1a1aa" }}>Email Address</label>
                        <input
                            required
                            type="email"
                            placeholder="you@example.com"
                            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", padding: "1rem", borderRadius: "12px", color: "#fff", outline: "none", fontSize: "16px" }}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                        <label style={{ fontSize: "0.875rem", color: "#a1a1aa" }}>Phone Number</label>
                        <input
                            required
                            type="tel"
                            placeholder="Mobile Number"
                            style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", padding: "1rem", borderRadius: "12px", color: "#fff", outline: "none", fontSize: "16px" }}
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={status === "loading"}
                        style={{
                            background: "#fff",
                            color: "#000",
                            padding: "1rem",
                            borderRadius: "12px",
                            fontWeight: "700",
                            border: "none",
                            cursor: status === "loading" ? "not-allowed" : "pointer"
                        }}
                    >
                        Secure My Spot
                    </button>

                    {status === "error" && (
                        <p style={{ color: "#ef4444", fontSize: "0.875rem", textAlign: "center" }}>
                            {errorMessage}
                        </p>
                    )}
                </form>
            </div>
        </main>
    );
}
