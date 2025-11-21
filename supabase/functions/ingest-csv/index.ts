import { serve } from 'https://deno.land/std@0.177.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.44.2'
import Papa from 'https://esm.sh/papaparse@5.3.2'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const supabaseKey = Deno.env.get('SUPABASE_ANON_KEY')!

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const supabase = createClient(supabaseUrl, supabaseKey, {
    db: { schema: 'dbce_sales' },
  })

  const csv = await req.text()
  const { data: parsed } = Papa.parse(csv, {
    header: true,
    skipEmptyLines: true,
  })

  const transformedData = parsed.map((row: any) => {
    const newRow: { [key: string]: any } = {}

    // Convert all header keys from 'Title Case' to 'snake_case'
    for (const key in row) {
      if (row[key] !== null && row[key] !== undefined) {
        const snakeKey = key.trim().replace(/\s+/g, '_').toLowerCase()
        newRow[snakeKey] = row[key]
      }
    }

    // 1. Generate sales_id (mandatory field)
    const salesIdSource = `${row['Transaction Completed Date Time']}-${row['Event Name']}-${row['Sold Tickets']}-${row['Sold Gross Value']}`
    newRow.sales_id = salesIdSource

    // 2. Transaction Date
    const transactionDateTime = new Date(row['Transaction Completed Date Time'])
    if (!isNaN(transactionDateTime.getTime())) {
      newRow.transaction_date = transactionDateTime.toISOString().split('T')[0]
      newRow.transaction_dow = [
        'SUNDAY',
        'MONDAY',
        'TUESDAY',
        'WEDNESDAY',
        'THURSDAY',
        'FRIDAY',
        'SATURDAY',
      ][transactionDateTime.getDay()]
    }

    // 3. Performance Date
    const performanceDateTime = new Date(row['Performance Date Time'])
    if (!isNaN(performanceDateTime.getTime())) {
      newRow.performance_date = performanceDateTime.toISOString().split('T')[0]
    }

    // 4. Correctly map Matinee/Evening to show_time
    const performanceStartTime = row['Performance Start Time']
    if (performanceStartTime) {
      const [hours] = performanceStartTime.split(':').map(Number)
      if (hours >= 13 && hours <= 16) {
        newRow.show_time = 'Matinee'
      } else if (hours > 16 && hours < 24) {
        newRow.show_time = 'Evening'
      }
    }

    // 5. ATP (Average Ticket Price)
    const soldGrossValue = parseFloat(row['Sold Gross Value'])
    const soldTickets = parseInt(row['Sold Tickets'])
    if (soldTickets > 0 && !isNaN(soldGrossValue)) {
      newRow.atp = soldGrossValue / soldTickets
    } else {
      newRow.atp = 0
    }

    return newRow
  })

  const { data, error } = await supabase.from('sales').insert(transformedData)

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 400,
    })
  }

  return new Response(JSON.stringify(data), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    status: 200,
  })
})
