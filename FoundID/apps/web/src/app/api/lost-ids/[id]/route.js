import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request, { params }) {
  try {
    const { id } = params;
    const result = await sql`SELECT * FROM lost_ids WHERE id = ${id}`;
    
    if (result.length === 0) {
      return Response.json({ error: 'Lost ID not found' }, { status: 404 });
    }
    
    return Response.json(result[0]);
  } catch (error) {
    console.error('Error fetching lost ID:', error);
    return Response.json({ error: 'Failed to fetch lost ID' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    const session = await auth();
    if (!session?.user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = params;
    const body = await request.json();
    const { status } = body;

    if (!status) {
      return Response.json({ error: 'Status is required' }, { status: 400 });
    }

    const result = await sql`
      UPDATE lost_ids 
      SET status = ${status}, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING *
    `;

    if (result.length === 0) {
      return Response.json({ error: 'Lost ID not found' }, { status: 404 });
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error updating lost ID:', error);
    return Response.json({ error: 'Failed to update lost ID' }, { status: 500 });
  }
}