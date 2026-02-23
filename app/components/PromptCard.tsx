import styles from './PromptCard.module.css';

type PromptCardProps = {
  title: string;
  description: string;
};

export default function PromptCard({ title, description }: PromptCardProps) {
  return (
    <div className={styles.promptCard}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
    </div>
  );
}