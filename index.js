import { createClient } from '@supabase/supabase-js' 
const supabaseUrl = 'https://pwwtslvwjjydkwpnsalk.supabase.co' 
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB3d3RzbHZ3amp5ZGt3cG5zYWxrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwMTA5NzQsImV4cCI6MjA5MzU4Njk3NH0.AhFLzrdKomNHcjl9fhldEiEaywUXR3MV_y7J7YJwgp4' 
const supabase = createClient(supabaseUrl, supabaseKey) 
async function obtenerEstudiantes() { 
const { data, error } = await supabase 
.from('estudiantes') 
.select('*') 
if (error) { 
console.log('Error:', error) 
} else { 
console.log('Datos:', data) 
} 
} 
obtenerEstudiantes()
