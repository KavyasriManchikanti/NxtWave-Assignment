import { useState } from "react";
import { styles } from "./styles";

export default function TopNav() {
  const [focused, setFocused] = useState(false);

  return (
    <div style={styles.topNav}>
      <div style={styles.searchWrapper}>
        <input
          style={{
            ...styles.searchInput,
            border: focused ? "1px solid #2563EB" : "1px solid #E5E7EB",
            outline: "none",
          }}
          type="text"
          placeholder="Find influencers to collaborate with"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <span style={styles.searchIcon}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </span>
      </div>
      <div style={styles.navActions}>
        <button style={styles.upgradeBtn}>⚡ Upgrade</button>
        <button style={styles.createBtn}>+ Create Campaign</button>
        <div style={styles.avatar}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2.5">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <span style={styles.menuIcon}>☰</span>
      </div>
    </div>
  );
}