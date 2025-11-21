import styles from '../styles/StatCard.module.css';

interface StatCardProps {
    title: string;
    value: string | number;
    subtitle: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, subtitle }) => {
    return (
        <div className={styles.statCard}>
            <h3>{title}</h3>
            <p>{value}</p>
            <div className={styles.subtitle}>{subtitle}</div>
        </div>
    );
};

export default StatCard;
