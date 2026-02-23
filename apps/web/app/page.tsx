import styles from "./page.module.css";
import { Button } from "@repo/ui/button";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Books Management</h1>
        <p>Manage your personal book collection with ease</p>
        <div className={styles.ctas}>
          <Button appName="books-management">Login</Button>
          <Button appName="books-management">Sign up</Button>
        </div>
      </main>
    </div>
  );
}
