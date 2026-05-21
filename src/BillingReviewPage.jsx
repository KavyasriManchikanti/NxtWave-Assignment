import { styles } from "./styles";
import TopNav from "./TopNav";
import BillingForm from "./BillingForm";
import OrderSummary from "./OrderSummary";

export default function BillingReviewPage() {
  return (
    <div style={styles.page}>
      <div style={styles.appWrapper}>
        <TopNav />
        <div style={styles.content}>
          <BillingForm />
          <OrderSummary />
        </div>
      </div>
    </div>
  );
}
