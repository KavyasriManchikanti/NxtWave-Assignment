import { styles } from "./styles";

export default function SelectField({ label, placeholder }) {
  return (
    <div style={{ ...styles.fieldWrapper, width: "calc(50% - 6px)" }}>
      <label style={styles.fieldLabel}>{label}</label>
      <div style={styles.selectWrapper}>
        <select style={styles.select} defaultValue="">
          <option value="" disabled>
            {placeholder}
          </option>
        </select>
        <span style={styles.selectArrow}>▾</span>
      </div>
    </div>
  );
}
