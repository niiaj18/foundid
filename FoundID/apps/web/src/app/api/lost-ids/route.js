import sql from "@/app/api/utils/sql";
import { auth } from "@/auth";

export async function GET(request) {
  try {
    const url = new URL(request.url);
    const search = url.searchParams.get('search') || '';
    const status = url.searchParams.get('status') || 'available';

    let query = `
      SELECT * FROM lost_ids 
      WHERE status = $1
    `;
    let params = [status];

    if (search) {
      query += ` AND (
        LOWER(student_id) LIKE LOWER($2) OR
        LOWER(student_name) LIKE LOWER($2) OR
        LOWER(faculty) LIKE LOWER($2) OR
        LOWER(location_found) LIKE LOWER($2)
      )`;
      params.push(`%${search}%`);
    }

    query += ` ORDER BY created_at DESC`;

    const lostIds = await sql(query, params);
    return Response.json(lostIds);
  } catch (error) {
    console.error('Error fetching lost IDs:', error);
    return Response.json({ error: 'Failed to fetch lost IDs' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const session = await auth();
    if (!session?.user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      student_id,
      student_name,
      student_email,
      student_phone,
      faculty,
      year_of_study,
      description,
      location_found,
      date_found,
      finder_name,
      finder_email,
      finder_phone
    } = body;

    if (!student_id || !student_name || !location_found || !finder_name) {
      return Response.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const result = await sql`
      INSERT INTO lost_ids (
        student_id, student_name, student_email, student_phone,
        faculty, year_of_study, description, location_found,
        date_found, finder_name, finder_email, finder_phone,
        reported_by_user_id
      ) VALUES (
        ${student_id}, ${student_name}, ${student_email}, ${student_phone},
        ${faculty}, ${year_of_study}, ${description}, ${location_found},
        ${date_found || new Date().toISOString().split('T')[0]}, 
        ${finder_name}, ${finder_email}, ${finder_phone},
        ${session.user.id}
      ) RETURNING *
    `;

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error creating lost ID report:', error);
    return Response.json({ error: 'Failed to create report' }, { status: 500 });
  }
}