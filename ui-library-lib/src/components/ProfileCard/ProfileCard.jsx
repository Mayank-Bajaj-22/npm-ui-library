import React, { useState } from "react";

export function ProfileCard({
    name = "Sofia Reyes",
    role = "Product Designer",
    bio = "Crafting interfaces that feel effortless. 6 years turning complex problems into clean pixels.",
    initials = "SR",
    avatarBg = "#EEEDFE",
    avatarColor = "#3C3489",
    accentColor = "#7F77DD",
    accentLight = "#EEEDFE",
    coverColor = "#EEEDFE",
    status = "available",
    tags = ["UI/UX", "Figma", "Prototyping"],
    stats = [
        { label: "Projects", value: "148" },
        { label: "Followers", value: "32k" },
        { label: "Rating", value: "4.9★" },
    ],
    width = 280,
}) {
    const [followed, setFollowed] = useState(false);
    const [saved, setSaved] = useState(false);
    const [hovered, setHovered] = useState(false);

    const statusMap = {
        available: { color: "#1D9E75", label: "Available" },
        busy: { color: "#888780", label: "Busy" },
        offline: { color: "#ccc", label: "Offline" },
    };
    const s = statusMap[status] || statusMap.available;

    const card = {
        width,
        borderRadius: 20,
        background: "var(--color-background-primary, #fff)",
        border: hovered
            ? `1px solid ${accentColor}`
            : "0.5px solid rgba(0,0,0,0.1)",
        overflow: "hidden",
        fontFamily: "inherit",
        transition: "transform 0.2s, border-color 0.2s",
        transform: hovered ? "translateY(-4px)" : "none",
    };

    const body = { padding: "0 20px 20px" };

    const avatarWrap = {
        marginTop: -28,
        marginBottom: 12,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
    };

    const avatarStyle = {
        width: 56,
        height: 56,
        borderRadius: "50%",
        border: "3px solid #fff",
        background: avatarBg,
        color: avatarColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 18,
        fontWeight: 500,
    };

    const tagStyle = (i) => ({
        fontSize: 11,
        fontWeight: 500,
        padding: "3px 9px",
        borderRadius: 999,
        background: i % 2 === 0 ? accentLight : "#f3f4f6",
        color: i % 2 === 0 ? accentColor : "#555",
    });

    const statsRow = {
        display: "flex",
        borderTop: "0.5px solid rgba(0,0,0,0.08)",
        borderBottom: "0.5px solid rgba(0,0,0,0.08)",
        margin: "0 0 16px",
    };

    const statCell = (last) => ({
        flex: 1,
        textAlign: "center",
        padding: "10px 0",
        borderRight: last ? "none" : "0.5px solid rgba(0,0,0,0.08)",
    });

    const primaryBtn = {
        flex: 1,
        height: 34,
        borderRadius: 9,
        fontSize: 13,
        fontWeight: 500,
        cursor: "pointer",
        border: "none",
        fontFamily: "inherit",
        background: followed ? accentLight : accentColor,
        color: followed ? accentColor : "#fff",
        transition: "background 0.15s, color 0.15s",
    };

    const msgBtn = {
        flex: 1,
        height: 34,
        borderRadius: 9,
        fontSize: 13,
        fontWeight: 500,
        cursor: "pointer",
        background: accentLight,
        color: accentColor,
        border: "none",
        fontFamily: "inherit",
    };

    const saveBtn = {
        width: 34,
        height: 34,
        borderRadius: 9,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: saved ? accentColor : "transparent",
        border: `1px solid ${saved ? accentColor : "rgba(0,0,0,0.15)"}`,
        color: saved ? "#fff" : "#888",
        transition: "background 0.15s, border-color 0.15s, color 0.15s",
        flexShrink: 0,
    };

    return (
        <div
            style={card}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Cover */}
            <div style={{ height: 80, background: coverColor, overflow: "hidden" }}>
                <svg
                width="100%"
                height="80"
                viewBox="0 0 280 80"
                xmlns="http://www.w3.org/2000/svg"
                >
                    <circle cx="30" cy="20" r="40" fill={accentColor} opacity="0.2" />
                    <circle cx="250" cy="60" r="50" fill={accentColor} opacity="0.15" />
                    <circle cx="140" cy="10" r="28" fill={accentColor} opacity="0.25" />
                </svg>
            </div>

            {/* Body */}
            <div style={body}>
                {/* Avatar + status */}
                <div style={avatarWrap}>
                    <div style={avatarStyle}>{initials}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                        <div
                            style={{
                                width: 9,
                                height: 9,
                                borderRadius: "50%",
                                background: s.color,
                                border: "2px solid #fff",
                            }}
                        />
                            <span style={{ fontSize: 11, color: s.color }}>{s.label}</span>
                    </div>
                </div>

                {/* Name + role */}
                <p
                    style={{
                        fontSize: 16,
                        fontWeight: 500,
                        color: "#111",
                        marginBottom: 2,
                    }}
                >
                    {name}
                </p>
                <p style={{ fontSize: 12.5, color: "#777", marginBottom: 12 }}>
                    {role}
                </p>

                {/* Bio */}
                <p
                    style={{
                        fontSize: 13,
                        color: "#666",
                        lineHeight: 1.55,
                        marginBottom: 14,
                    }}
                >
                    {bio}
                </p>

                {/* Tags */}
                <div
                    style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 6,
                        marginBottom: 16,
                    }}
                >
                    {tags.map((t, i) => (
                        <span key={t} style={tagStyle(i)}>
                            {t}
                        </span>
                    ))}
                </div>

                {/* Stats */}
                <div style={statsRow}>
                    {stats.map((st, i) => (
                        <div key={st.label} style={statCell(i === stats.length - 1)}>
                            <div style={{ fontSize: 15, fontWeight: 500, color: "#111" }}>
                                {st.value}
                            </div>
                            <div style={{ fontSize: 11, color: "#888", marginTop: 1 }}>
                                {st.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Actions */}
                <div style={{ display: "flex", gap: 8 }}>
                    <button style={primaryBtn} onClick={() => setFollowed((f) => !f)}>
                        {followed ? "Following" : "Follow"}
                    </button>
                    <button style={msgBtn}>Message</button>
                    <button style={saveBtn} onClick={() => setSaved((s) => !s)}>
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                            d="M7 1.5l1.6 3.2 3.6.5-2.6 2.5.6 3.6L7 9.4l-3.2 1.9.6-3.6L2 5.2l3.6-.5z"
                            fill={saved ? "currentColor" : "none"}
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinejoin="round"
                        />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProfileCard;
