import React, { useState } from "react";

export function Card({
    variant = "default", // "default" | "flat" | "outlined" | "profile" | "stat"
    title = "Card title",
    description = "A short description goes here.",
    badge = null, // { text, bg, color }
    accentColor = "#378ADD",
    footer = null, // Custom footer JSX
    avatar = null, // { initials, bg, color } for profile variant
    name = "",
    role = "",
    statLabel = "",
    statValue = "",
    statChange = "",
    statPositive = true,
    clickable = true,
    style = {},
    children,
}) {
    const [hovered, setHovered] = useState(false);
    const [liked, setLiked] = useState(false);

    const bgMap = {
        default: "var(--color-background-primary)",
        flat: "var(--color-background-secondary)",
        outlined: "transparent",
        profile: "var(--color-background-primary)",
        stat: "var(--color-background-primary)",
    };

    const cardStyle = {
        borderRadius: 12,
        background: bgMap[variant],
        border:
        variant === "flat"
            ? "none"
            : hovered && clickable
            ? `1px solid ${accentColor}`
            : "0.5px solid var(--color-border-tertiary)",
        padding: "1.1rem 1.2rem",
        boxSizing: "border-box",
        transition: "border-color 0.15s, transform 0.15s",
        transform: hovered && clickable ? "translateY(-2px)" : "none",
        cursor: clickable ? "pointer" : "default",
        fontFamily: "inherit",
        ...style,
    };

    if (variant === "profile") {
        return (
            <div
                style={cardStyle}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        marginBottom: 12,
                    }}
                >
                    <div
                        style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background: avatar?.bg || "#E6F1FB",
                        color: avatar?.color || "#185FA5",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 13,
                        fontWeight: 500,
                        }}
                    >
                        {avatar?.initials}
                    </div>
                    <div>
                        <p style={{ margin: 0, fontSize: 14, fontWeight: 500 }}>{name}</p>
                        <p
                            style={{
                                margin: 0,
                                fontSize: 12,
                                color: "var(--color-text-secondary)",
                            }}
                        >
                            {role}
                        </p>
                    </div>
                </div>
                {footer}
            </div>
        );
    }

    if (variant === "stat") {
        return (
            <div
                style={cardStyle}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
            >
                <p
                    style={{
                        margin: 0,
                        fontSize: 12,
                        color: "var(--color-text-secondary)",
                    }}
                >
                    {statLabel}
                </p>
                <p style={{ margin: "4px 0 2px", fontSize: 22, fontWeight: 500 }}>
                    {statValue}
                </p>
                <div
                    style={{
                        display: "flex",
                        gap: 6,
                        alignItems: "center",
                        marginTop: 6,
                    }}
                >
                <span
                    style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: statPositive ? "#1D9E75" : "#E24B4A",
                    }}
                >
                    {statChange}
                </span>
                <span style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>
                    vs last month
                </span>
            </div>
        </div>
        );
    }

    return (
        <div
            style={cardStyle}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {badge && (
                <div
                    style={{
                        display: "inline-block",
                        fontSize: 11,
                        fontWeight: 500,
                        padding: "2px 8px",
                        borderRadius: 6,
                        marginBottom: 10,
                        background: badge.bg,
                        color: badge.color,
                    }}
                >
                    {badge.text}
                </div>
            )}
            <p style={{ margin: "0 0 5px", fontSize: 15, fontWeight: 500 }}>
                {title}
            </p>
            <p
                style={{
                margin: "0 0 14px",
                fontSize: 13,
                color: "var(--color-text-secondary)",
                lineHeight: 1.5,
                }}
            >
                {description}
            </p>
            {children}
            {footer ?? (
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        borderTop: "0.5px solid var(--color-border-tertiary)",
                        paddingTop: 10,
                    }}
                >
                    <button
                        style={{
                        fontSize: 12.5,
                        fontWeight: 500,
                        padding: "4px 12px",
                        borderRadius: 7,
                        background: accentColor,
                        color: "#fff",
                        border: "none",
                        cursor: "pointer",
                        fontFamily: "inherit",
                        }}
                    >
                        Learn more
                    </button>
                    <span
                        onClick={() => setLiked((l) => !l)}
                        style={{
                        fontSize: 16,
                        cursor: "pointer",
                        color: liked ? "#E24B4A" : "#ccc",
                        }}
                    >
                        {liked ? "♥" : "♡"}
                    </span>
                </div>
            )}
        </div>
    );
}
