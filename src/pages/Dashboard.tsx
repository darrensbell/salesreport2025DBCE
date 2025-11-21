// This component displays the dashboard with all the stat cards.
import { useEffect, useState } from 'react';
import { getSalesData, getShowsData } from '../services/dataService';
import StatCard from '../components/StatCard';
import styles from '../styles/Dashboard.module.css';
import { Show, Sale } from '../types/data';

const Dashboard = () => {
    const [totalBoxOffice, setTotalBoxOffice] = useState(0);
    const [totalTicketsSold, setTotalTicketsSold] = useState(0);
    const [occupancy, setOccupancy] = useState(0);
    const [overallATP, setOverallATP] = useState(0);
    const [ticketsRemaining, setTicketsRemaining] = useState(0);
    const [daysToPerformance, setDaysToPerformance] = useState(0);
    const [lastDayGross, setLastDayGross] = useState(0);
    const [lastDayTickets, setLastDayTickets] = useState(0);
    const [lastDayATP, setLastDayATP] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            const sales = await getSalesData();
            const shows = await getShowsData();

            if (sales && shows) {
                // Lifetime Totals
                const totalRevenue = sales.reduce((acc: number, sale: Sale) => acc + sale.price, 0);
                const totalTickets = sales.length;
                setTotalBoxOffice(totalRevenue);
                setTotalTicketsSold(totalTickets);

                const totalCapacity = shows.reduce((acc: number, show: Show) => acc + show.capacity, 0);
                setOccupancy((totalTickets / totalCapacity) * 100);
                setOverallATP(totalRevenue / totalTickets);
                setTicketsRemaining(totalCapacity - totalTickets);

                // Days to first show
                const firstShowDate = shows.length > 0 ? new Date(shows[0].show_date) : new Date();
                const today = new Date();
                const timeDiff = firstShowDate.getTime() - today.getTime();
                setDaysToPerformance(Math.ceil(timeDiff / (1000 * 3600 * 24)));

                // Yesterday's Sales
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                const yesterdaySales = sales.filter((sale: Sale) => new Date(sale.sale_date).toDateString() === yesterday.toDateString());
                const yesterdayRevenue = yesterdaySales.reduce((acc: number, sale: Sale) => acc + sale.price, 0);
                const yesterdayTickets = yesterdaySales.length;

                setLastDayGross(yesterdayRevenue);
                setLastDayTickets(yesterdayTickets);
                setLastDayATP(yesterdayTickets > 0 ? yesterdayRevenue / yesterdayTickets : 0);
            }
        };

        fetchData();
    }, []);

    return (
        <div className={styles.dashboard}>
            <StatCard title="Total Box Office" value={`£${totalBoxOffice.toLocaleString()}`} subtitle="Lifetime Total" />
            <StatCard title="Total Tickets Sold" value={totalTicketsSold.toLocaleString()} subtitle="Lifetime Total" />
            <StatCard title="% Occupancy" value={`${occupancy.toFixed(1)}%`} subtitle="Based on capacity" />
            <StatCard title="Overall ATP" value={`£${overallATP.toFixed(2)}`} subtitle="Avg. Ticket Price" />
            <StatCard title="Tickets Remaining" value={ticketsRemaining.toLocaleString()} subtitle="Across all shows" />
            <StatCard title="Days to Performance" value={daysToPerformance} subtitle="Until first show" />
            <StatCard title="Last Day Gross" value={`£${lastDayGross.toLocaleString()}`} subtitle="Yesterday's Sales" />
            <StatCard title="Last Day Tickets" value={lastDayTickets} subtitle="Yesterday's Sales" />
            <StatCard title="Last Day ATP" value={`£${lastDayATP.toFixed(2)}`} subtitle="Yesterday's Sales" />
        </div>
    );
};

export default Dashboard;
