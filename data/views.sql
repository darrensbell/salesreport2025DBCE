-- =========================================================
-- ANALYTIC VIEWS FOR dbce_sales
-- Uses existing tables: dbce_sales.sales, dbce_sales.shows
-- No tables are altered or dropped
-- =========================================================


-- 1. Daily KPIs per event and show_time
--    Gives daily and cumulative totals for tickets and gross

create or replace view dbce_sales.event_daily_kpis as
select
  s.event_name,
  s.transaction_date,
  s.show_time,
  sum(s.sold_tickets)                           as tickets_sold,
  sum(s.comp_tickets)                           as comp_tickets,
  sum(s.sold_gross_value)                       as gross_value,
  avg(nullif(s.atp, 0))                         as average_ticket_price,
  sum(sum(s.sold_tickets)) over (
    partition by s.event_name, s.show_time
    order by s.transaction_date
    rows between unbounded preceding and current row
  )                                             as cumulative_tickets_sold,
  sum(sum(s.comp_tickets)) over (
    partition by s.event_name, s.show_time
    order by s.transaction_date
    rows between unbounded preceding and current row
  )                                             as cumulative_comp_tickets,
  sum(sum(s.sold_gross_value)) over (
    partition by s.event_name, s.show_time
    order by s.transaction_date
    rows between unbounded preceding and current row
  )                                             as cumulative_gross_value,
  sum(sum(s.sold_tickets)) over (
    partition by s.event_name, s.show_time
    order by s.transaction_date
    rows between 6 preceding and current row
  )                                             as rolling_7_day_tickets_sold,
  sum(sum(s.sold_gross_value)) over (
    partition by s.event_name, s.show_time
    order by s.transaction_date
    rows between 6 preceding and current row
  )                                             as rolling_7_day_gross_value
from dbce_sales.sales s
where s.transaction_date is not null
group by
  s.event_name,
  s.transaction_date,
  s.show_time;


-- 2. Performance occupancy by event, date, and show_time
--    Uses shows.ticket_qty_available as capacity for that event_name + show_time

create or replace view dbce_sales.performance_occupancy_by_showtime as
select
  s.event_name,
  s.performance_date,
  s.show_time,
  sh.venue_name,
  sh.venue_total_capacity,
  sh.ticket_qty_available                       as performance_capacity,
  sum(s.sold_tickets)                           as tickets_sold,
  sum(s.comp_tickets)                           as comp_tickets,
  sum(s.sold_tickets + s.comp_tickets)          as total_tickets,
  sum(s.sold_gross_value)                       as gross_value,
  case
    when sh.ticket_qty_available is not null
         and sh.ticket_qty_available > 0
    then round(
      100.0 * sum(s.sold_tickets + s.comp_tickets)
      / sh.ticket_qty_available,
      2
    )
    else null
  end                                           as occupancy_percent
from dbce_sales.sales s
left join dbce_sales.shows sh
  on sh.event_name = s.event_name
 and sh.show_time  = s.show_time
where s.performance_date is not null
group by
  s.event_name,
  s.performance_date,
  s.show_time,
  sh.venue_name,
  sh.venue_total_capacity,
  sh.ticket_qty_available;


-- 3. Booking window distribution
--    How far out from performance date people are booking,
--    bucketed into simple bands

create or replace view dbce_sales.booking_window_distribution as
select
  s.event_name,
  s.performance_date,
  s.show_time,
  s.transaction_date,
  (s.performance_date - s.transaction_date)           as days_out,
  case
    when s.performance_date is null
         or s.transaction_date is null
      then 'unknown'
    when (s.performance_date - s.transaction_date) <= 0
      then '0 or less'
    when (s.performance_date - s.transaction_date) = 1
      then '1'
    when (s.performance_date - s.transaction_date) between 2 and 7
      then '2 to 7'
    when (s.performance_date - s.transaction_date) between 8 and 14
      then '8 to 14'
    when (s.performance_date - s.transaction_date) between 15 and 28
      then '15 to 28'
    else '29 plus'
  end                                                 as days_out_bucket,
  sum(s.sold_tickets)                                as tickets_sold,
  sum(s.sold_gross_value)                            as gross_value
from dbce_sales.sales s
group by
  s.event_name,
  s.performance_date,
  s.show_time,
  s.transaction_date,
  days_out;


-- 4. Channel mix by event and transaction date
--    Channel composition for each event per sales day

create or replace view dbce_sales.channel_mix_by_event_date as
select
  s.event_name,
  s.transaction_date,
  s.channel_name,
  sum(s.sold_tickets)                               as tickets_sold,
  sum(s.comp_tickets)                               as comp_tickets,
  sum(s.sold_gross_value)                           as gross_value,
  avg(nullif(s.atp, 0))                             as average_ticket_price
from dbce_sales.sales s
where s.transaction_date is not null
group by
  s.event_name,
  s.transaction_date,
  s.channel_name;


-- 5. Price band mix by event, performance date, and show_time

create or replace view dbce_sales.price_band_mix_by_event_date_showtime as
select
  s.event_name,
  s.performance_date,
  s.show_time,
  s.price_band_name,
  sum(s.sold_tickets)                               as tickets_sold,
  sum(s.comp_tickets)                               as comp_tickets,
  sum(s.sold_gross_value)                           as gross_value,
  avg(nullif(s.atp, 0))                             as average_ticket_price
from dbce_sales.sales s
where s.performance_date is not null
group by
  s.event_name,
  s.performance_date,
  s.show_time,
  s.price_band_name;


-- 6. Lifetime totals per event
--    Simple headline stats per event across all time

create or replace view dbce_sales.event_lifetime_totals as
select
  s.event_name,
  min(s.performance_date)                           as first_performance_date,
  max(s.performance_date)                           as last_performance_date,
  sum(s.sold_tickets)                               as total_tickets_sold,
  sum(s.comp_tickets)                               as total_comp_tickets,
  sum(s.sold_tickets + s.comp_tickets)              as total_tickets_all,
  sum(s.sold_gross_value)                           as total_gross_value,
  avg(nullif(s.atp, 0))                             as average_ticket_price
from dbce_sales.sales s
group by
  s.event_name;
