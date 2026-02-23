import styles from './TechBadge.module.css';

type TechBadgeProps = {
  name: string;
  color: string;
};

export default function TechBadge({ name, color }: TechBadgeProps) {
  return (
    <span className={`${styles.techBadge} ${color}`}>
      {name}
    </span>
  );
}