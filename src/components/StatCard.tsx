// This component displays a single statistic card.
import styles from './StatCard.module.css';

interface StatCardProps {
    title: string;
    value: string | number;
    subtitle: string;
}

const StatCard = ({ title, value, subtitle }: StatCardProps) => {
    return (
        <div className={styles.statCard}>
            <div className={styles.statCardTitle}>{title}</div>
            <div className={styles.statCardValue}>{value}</div>
            <div className={styles.statCardSubtitle}>{subtitle}</div>
        </div>
    );
};

export default StatCard;
