import React, { useState } from "react";

export function Button({
    children = "Click me",
    variant = "primary", // "primary" | "outline" | "ghost" | "danger" | "success" | "secondary"
    size = "md", // "sm" | "md" | "lg"
    pill = false,
    loading = false,
    disabled = false,
    icon = null,
    onClick,
    style = {},
}) {
    const [hovered, setHovered] = useState(false);

    const base = {
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        fontFamily: "inherit",
        fontWeight: 500,
        cursor: disabled || loading ? "not-allowed" : "pointer",
        opacity: disabled ? 0.42 : 1,
        transition: "opacity 0.12s, transform 0.1s, filter 0.12s",
        filter: hovered && !disabled ? "brightness(0.92)" : "none",
        border: "none",
        outline: "none",
        whiteSpace: "nowrap",
        borderRadius: pill ? 999 : size === "sm" ? 6 : size === "lg" ? 10 : 8,
        padding:
        size === "sm" ? "5px 12px" : size === "lg" ? "11px 26px" : "8px 18px",
        fontSize: size === "sm" ? 12.5 : size === "lg" ? 16 : 14,
    };

    const variants = {
        primary: { background: "#378ADD", color: "#fff" },
        success: { background: "#1D9E75", color: "#fff" },
        danger: { background: "#E24B4A", color: "#fff" },
        outline: {
            background: "transparent",
            border: "1.5px solid #378ADD",
            color: "#185FA5",
        },
        ghost: {
            background: hovered ? "#f3f4f6" : "transparent",
            color: "#111",
            filter: "none",
        },
        secondary: {
            background: "#f3f4f6",
            color: "#111",
            border: "0.5px solid #ddd",
        },
    };

    return (
        <button
            style={{ ...base, ...variants[variant], ...style }}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onClick={!disabled && !loading ? onClick : undefined}
            disabled={disabled}
        >
            {loading && <Spinner />}
            {!loading && icon}
            {children}
        </button>
    );
}

function Spinner() {
    return (
        <span
            style={{
                width: 13,
                height: 13,
                borderRadius: "50%",
                border: "2px solid rgba(255,255,255,0.35)",
                borderTopColor: "#fff",
                animation: "spin 0.7s linear infinite",
                flexShrink: 0,
            }}
        />
    );
}
