import { createClient } from "@supabase/supabase-js";

export const supabase= createClient(
    'https://sjfzasqmvhsbpzotijoh.supabase.co', 
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNqZnphc3FtdmhzYnB6b3Rpam9oIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3MjM1MDIsImV4cCI6MjA5MjI5OTUwMn0.vyka0GE0bB5qx6316Rx5CyvwP7q0NYyWyecFQcQi_jQ'

)