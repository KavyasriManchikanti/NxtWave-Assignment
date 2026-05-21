import { styles } from "./styles";
import InputField from "./InputField";
import SelectField from "./SelectField";

export default function BillingForm() {
  return (
    <div style={styles.billingForm}>
      <button style={styles.backLink}>← Back to plans</button>
      <div style={styles.formCard}>
        <h2 style={styles.formTitle}>Review your details</h2>
        <h3 style={styles.sectionTitle}>Billing Information</h3>

        <div style={styles.fieldRow}>
          <InputField label="Company Name" placeholder="abhigyan" half />
          <InputField label="Email" placeholder="abhigyan.pandey@getreelax.com" half />
        </div>

        <div style={styles.fieldRow}>
          <InputField label="GST Number" placeholder="GST Number" optional half />
          <InputField label="PAN Number" placeholder="PAN Number" optional half />
        </div>

        <div style={styles.fieldRow}>
          <InputField label="Premise/House no." placeholder="Premise/House no." half />
          <InputField label="Street" placeholder="Street" half />
        </div>

        <div style={styles.fieldRow}>
          <SelectField label="State" placeholder="Select state" />
          <SelectField label="City" placeholder="Select city" />
        </div>

        <div style={styles.fieldRow}>
          <InputField label="Country" placeholder="India" half />
          <InputField label="Pin Code" placeholder="Pincode" half />
        </div>

        <div style={styles.formActions}>
          <button style={styles.cancelBtn}>Cancel</button>
          <button style={styles.saveBtn}>Save Details</button>
        </div>
      </div>
    </div>
  );
}
