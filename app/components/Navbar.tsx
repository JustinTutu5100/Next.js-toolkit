import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <h1 className={styles.navbarTitle}>AI Toolkit</h1>
      <div className={styles.navLinks}>
        <a href="/" className={styles.navLink}>Home</a>
        <a href="/demo" className={styles.navLink}>Demo</a>
        <a href="/prompts" className={styles.navLink}>Prompts</a>
        <a href="/toolkit" className={styles.navLink}>Toolkit</a>
      </div>
    </nav>
  );
}