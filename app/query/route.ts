import postgres from 'postgres';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

async function listInvoices() {
  // Using a tagged template literal for a clean, injection-safe query
  const data = await sql`
    SELECT invoices.amount, customers.name
    FROM invoices
    JOIN customers ON invoices.customer_id = customers.id
    WHERE invoices.amount = 666;
  `;

  return data;
}

export async function GET() {
  try {
    const invoices = await listInvoices();
    
    // Success: Return the data
    return Response.json(invoices);
  } catch (error) {
    console.error('Database Error:', error);
    
    // Failure: Return a 500 status
    return Response.json(
      { error: 'Failed to fetch invoices' }, 
      { status: 500 }
    );
  }
}