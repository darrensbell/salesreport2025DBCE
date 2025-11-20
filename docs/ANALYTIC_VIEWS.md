
# DBCE_SALES ANALYTIC VIEWS SUMMARY

### 1. dbce_sales.event_daily_kpis
Per event, per transaction_date daily summary.
Gives:
*   `tickets_sold`
*   `comp_tickets`
*   `gross_value`
*   `average_ticket_price`
*   `cumulative_tickets_sold` (to date)
*   `cumulative_gross_value` (to date)

**Use this as the core daily fact table for charts and reports.**

### 2. dbce_sales.event_forecasting_inputs
Forecasting friendly version of the daily KPIs.
Per event, per transaction_date it adds:
*   `rolling_7d_tickets` and `rolling_28d_tickets`
*   `rolling_7d_gross` and `rolling_28d_gross`
*   `avg_daily_tickets` and `avg_daily_gross`
*   `tickets_velocity_index` and `gross_velocity_index` (today vs average day for that event)

**Use this for velocity charts and AI forecasting inputs.**

### 3. dbce_sales.price_band_booking_window
Per event, price_band_name, performance_date, show_time, transaction_date.
Calculates booking window `days_out` = performance_date minus transaction_date
Buckets booking window into:
*   0 or less
*   1
*   2 to 7
*   8 to 14
*   15 to 28
*   29 plus

For each combination it gives:
*   `tickets_sold`
*   `comp_tickets`
*   `gross_value`
*   `average_ticket_price`

**Use this to see how each price band sells at different distances from performance.**

### 4. dbce_sales.price_band_elasticity_summary
Summarises the above view.
Per event, per price_band_name, per days_out_bucket it gives:
*   `tickets_sold`
*   `gross_value`

**Use this as an elasticity grid for price bands by booking window.**

### 5. dbce_sales.channel_quality_metrics
Per event, per channel_name.
Calculates:
*   `tickets_sold`
*   `comp_tickets`
*   `gross_value`
*   `average_ticket_price`
*   `total_tickets_sold` and `total_gross_value` for the event
*   `tickets_share_percent`
*   `gross_share_percent`

**Use this to compare channels on volume, money, and share of business.**

### 6. dbce_sales.showtime_patterns
Per event, per show_time (eg MAT, EVE) using dbce_sales.shows for capacity.
Gives:
*   `venue_name`
*   `venue_total_capacity`
*   `performance_capacity` (ticket_qty_available)
*   `performance_count`
*   `tickets_sold`
*   `comp_tickets`
*   `total_tickets`
*   `gross_value`
*   `average_ticket_price`
*   `average_occupancy_percent`

**Use this to compare matinees vs evenings, and show_time patterns.**

### 7. dbce_sales.event_dow_sales_patterns
Per event, per transaction_dow (day of week of booking).
Gives:
*   `tickets_sold`
*   `comp_tickets`
*   `gross_value`
*   `average_ticket_price`
*   `total_tickets_sold` and `total_gross_value` for the event
*   `tickets_share_percent`
*   `gross_share_percent`

**Use this to see which days of the week people actually buy, and how strong those days are.**

### 8. dbce_sales.performance_occupancy_by_event_date_showtime
Per event, performance_date, show_time, with capacity from dbce_sales.shows.
Gives:
*   `venue_name`
*   `venue_total_capacity`
*   `performance_capacity` (ticket_qty_available)
*   `tickets_sold`
*   `comp_tickets`
*   `total_tickets`
*   `gross_value`
*   `occupancy_percent`

**Use this as the main performance level occupancy view.**

### 9. dbce_sales.weighted_atp_by_days_out
Per event, per days_out_bucket (same buckets as above).
Gives:
*   `tickets_sold`
*   `gross_value`
*   `weighted_atp` (gross_value divided by tickets_sold per bucket)

**Use this to see how ATP behaves at different booking windows.**

### 10. dbce_sales.heatmap_sales_by_week_and_dow
Builds a performance_week number per event (week 1 starts at first performance date).
Per event, per performance_week, per performance_dow (Mon, Tue etc) it gives:
*   `tickets_sold`
*   `comp_tickets`
*   `gross_value`

**Use this to drive a heatmap of performance week versus day of week.**

### 11. dbce_sales.heatmap_price_band_by_performance_week
Also builds performance_week per event.
Per event, per performance_week, per price_band_name it gives:
*   `tickets_sold`
*   `comp_tickets`
*   `gross_value`

**Use this to see how price bands perform by show week.**

### 12. dbce_sales.event_daily_trend_breaks
Trend break and anomaly detection over daily KPIs.
Per event, per transaction_date it includes:
*   `tickets_sold` and `gross_value`
*   `rolling_7d_tickets_avg` and `rolling_7d_tickets_stddev`
*   `rolling_7d_gross_avg` and `rolling_7d_gross_stddev`
*   `tickets_z_score` and `gross_z_score`
*   `tickets_is_anomaly` and `gross_is_anomaly` (true if roughly more than 2 standard deviations from the 7 day mean)

**Use this to flag days where sales or gross are unusually high or low.**

### 13. dbce_sales.event_booking_window_funnel
Booking window funnel per event.
From performance_date minus transaction_date it buckets into the same days_out buckets as above.
Per event, per days_out_bucket it gives:
*   `tickets_sold`
*   `gross_value`
*   `total_tickets_sold` and `total_gross_value` for the event
*   `tickets_share_percent`
*   `gross_share_percent`

**Use this as a funnel chart: what share of tickets and income come from each booking window band.**
