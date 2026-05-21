import { useState } from "react";
import { styles } from "./styles";

export default function OrderSummary() {
  const [selectedCoupon, setSelectedCoupon] = useState("WELCOME20");
  const [couponInput, setCouponInput] = useState("");

  const coupons = [
    { code: "WELCOME20", desc: "20% off on your first month" },
    { code: "ANNUAL50", desc: "50% off on annual plans" },
  ];

  return (
    <div style={styles.orderSummary}>
      <h2 style={styles.summaryTitle}>Order Summary</h2>

      {/* Plan Box */}
      <div style={styles.planBox}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: "2px", whiteSpace: "nowrap" }}>
            <span style={styles.planPrice}>₹4,999</span>
            <span style={styles.planPer}>/month</span>
          </div>
          <div style={styles.planCredits}>Includes 5,000 credits/mo.</div>
        </div>
        <div style={styles.planBadgeWrap}>
          <div style={styles.planBadgeLabel}>SELECTED PLAN</div>
          <div style={styles.planBadgeName}>Startup</div>
        </div>
      </div>

      {/* Upgrade to Growth Plan */}
      <button style={styles.growthBtn}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 8 12 12 14 14" />
        </svg>
        Upgrade to Growth Plan
      </button>

      {/* Wallet */}
      <div style={styles.walletRow}>
        <span style={styles.walletIcon}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2">
            <rect x="2" y="7" width="20" height="14" rx="2" />
            <path d="M16 3H8L2 7h20z" />
          </svg>
        </span>
        <div style={styles.walletInfo}>
          <div style={styles.walletLabel}>Wallet Balance</div>
          <div style={styles.walletAmt}>₹500.00 available</div>
        </div>
        <button style={styles.applyLink}>Apply</button>
      </div>

      <div style={styles.divider} />

      {/* Coupon Section */}
      <div style={styles.couponSection}>
        <div style={styles.couponHeader}>
          <span style={styles.couponIcon}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2">
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
              <line x1="7" y1="7" x2="7.01" y2="7" />
            </svg>
          </span>
          <span style={styles.couponLabel}>Apply Coupon</span>
          <span style={styles.chevronUp}>∧</span>
        </div>

        {/* Coupon Input Row */}
        <div style={styles.couponInputRow}>
          <input
            style={styles.couponInput}
            type="text"
            placeholder="Enter coupon code"
            value={couponInput}
            onChange={(e) => setCouponInput(e.target.value)}
          />
          <button style={{
            background: "none",
            border: "none",
            borderLeft: "1px solid #E5E7EB",
            color: "#2563EB",
            fontWeight: 600,
            fontSize: "12px",
            cursor: "pointer",
            padding: "8px 12px",
            whiteSpace: "nowrap",
          }}>
            Apply
          </button>
        </div>

        {/* Coupon Options */}
        {coupons.map((c) => {
          const active = selectedCoupon === c.code;
          return (
            <div
              key={c.code}
              style={{
                ...styles.couponOption,
                border: active ? "1.5px solid #2563EB" : "1.5px solid #E5E7EB",
                background: active ? "#EFF6FF" : "#fff",
              }}
              onClick={() => setSelectedCoupon(c.code)}
            >
              <span style={styles.couponCode}>{c.code}</span>
              <span style={styles.couponDesc}>{c.desc}</span>
              <span
                style={{
                  ...styles.radioCircle,
                  border: active ? "5px solid #2563EB" : "1.5px solid #D1D5DB",
                  background: "#fff",
                }}
              />
            </div>
          );
        })}
      </div>

      <div style={styles.divider} />

      {/* Totals */}
      <div style={styles.totalsSection}>
        <div style={styles.totalRow}>
          <span style={styles.totalLabel}>Subtotal</span>
          <span style={styles.totalValue}>₹14,999.00</span>
        </div>
        <div style={styles.totalRow}>
          <span style={styles.totalLabel}>Tax (18% GST)</span>
          <span style={styles.totalValue}>₹1,079.64</span>
        </div>
      </div>

      <div style={styles.grandTotalRow}>
        <span style={styles.grandLabel}>Total due today</span>
        <span style={styles.grandValue}>16,078.64</span>
      </div>

      <button style={styles.proceedBtn}>Proceed to Payment</button>
    </div>
  );
}