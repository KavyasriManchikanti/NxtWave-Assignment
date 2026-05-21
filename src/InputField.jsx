import { styles } from "./styles";

export default function InputField({ label, placeholder, optional, half }) {
  return (
    <div style={{ ...styles.fieldWrapper, width: half ? "calc(50% - 6px)" : "100%" }}>
      <label style={styles.fieldLabel}>
        {label}{" "}
        {optional && <span style={styles.optional}>(Optional)</span>}
      </label>
      <input style={styles.input} type="text" placeholder={placeholder} />
    </div>
  );
}
