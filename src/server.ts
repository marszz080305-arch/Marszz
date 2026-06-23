import express, { Request, Response } from 'express';
import cors from "cors";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { pool } from "./db";
import { adminAuthConfig, publicDbConfig } from "./env";
import type { AdminActivity, HouseOfWorship, NewsItem, RegionStat, ReligiousSchool, WorshipMember } from "./types";

const app = express();
const PORT = 5000;

type DatabaseError = Error & {
  code?: string;
  errno?: number;
  sqlMessage?: string;
};

const getDatabaseErrorMessage = (error: unknown): string => {
  if (error instanceof Error) {
    const dbError = error as DatabaseError;
    const code = dbError.code ? ` (${dbError.code})` : "";
    const detail = dbError.sqlMessage ?? dbError.message;

    return `${detail}${code}`;
  }

  return "Unknown database error";
};

// Middleware to parse JSON
app.use(cors({ origin: true }));
app.use(express.json({ limit: "25mb" }));

// Simple hello world endpoint
app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/api/test-db', async (req: Request, res: Response) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT 1 AS status');

    res.status(200).json({
      success: true,
      config: publicDbConfig,
      data: rows[0],
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Database connection failed. Pastikan MySQL XAMPP berjalan dan konfigurasi .env sudah benar.',
      config: publicDbConfig,
      error: getDatabaseErrorMessage(error),
    });
  }
});

app.post('/api/admin/login', (req: Request<unknown, unknown, { username?: string; password?: string }>, res: Response) => {
  const username = req.body.username?.trim() ?? "";
  const password = req.body.password ?? "";

  if (username === adminAuthConfig.username && password === adminAuthConfig.password) {
    res.json({
      success: true,
      data: {
        name: adminAuthConfig.displayName,
        username: adminAuthConfig.username,
      },
    });
    return;
  }

  res.status(401).json({
    success: false,
    message: "Username atau password admin tidak sesuai.",
  });
});

const toHouseOfWorship = (row: RowDataPacket, members: WorshipMember[] = []): HouseOfWorship => ({
  id: row.id,
  name: row.name,
  type: row.type,
  religion: row.religion,
  address: row.address,
  leader: row.leader ?? "",
  contact: row.contact ?? "",
  capacity: Number(row.capacity ?? 0),
  coordinates: {
    x: Number(row.x_coord ?? 0),
    y: Number(row.y_coord ?? 0),
    lat: row.lat === null ? undefined : Number(row.lat),
    lng: row.lng === null ? undefined : Number(row.lng),
  },
  image: row.image_url ?? "",
  description: row.description ?? "",
  establishedYear: Number(row.established_year ?? 0),
  status: row.status,
  members,
});

const toWorshipMember = (row: RowDataPacket): WorshipMember => ({
  id: row.id,
  worshipId: row.worship_id,
  name: row.name,
  birthPlace: row.birth_place ?? "",
  birthDate: row.birth_date ?? "",
  address: row.address ?? "",
  occupation: row.occupation ?? "",
  education: row.education ?? "",
});

const toSchool = (row: RowDataPacket): ReligiousSchool => ({
  id: row.id,
  name: row.name,
  type: row.type,
  religion: row.religion,
  address: row.address,
  principal: row.principal ?? "",
  contact: row.contact ?? "",
  accreditation: row.accreditation,
  studentsCount: Number(row.students_count ?? 0),
  teachersCount: Number(row.teachers_count ?? 0),
  coordinates: {
    x: Number(row.x_coord ?? 0),
    y: Number(row.y_coord ?? 0),
    lat: row.lat === null ? undefined : Number(row.lat),
    lng: row.lng === null ? undefined : Number(row.lng),
  },
  image: row.image_url ?? "",
  status: row.status,
});

const toNewsItem = (row: RowDataPacket): NewsItem => ({
  id: row.id,
  title: row.title,
  summary: row.summary ?? "",
  content: row.content ?? "",
  category: row.category,
  date: row.date,
  author: row.author ?? "",
  image: row.image_url ?? "",
  views: Number(row.views ?? 0),
});

const toActivity = (row: RowDataPacket): AdminActivity => ({
  id: row.id,
  type: row.type,
  target: row.target,
  message: row.message,
  time: row.time ?? "",
  operator: row.operator,
});

const toRegionStat = (row: RowDataPacket): RegionStat => ({
  id: row.id,
  region: row.region,
  mosques: Number(row.mosques ?? 0),
  christianChurches: Number(row.christian_churches ?? 0),
  catholicChurches: Number(row.catholic_churches ?? 0),
  hinduTemples: Number(row.hindu_temples ?? 0),
  buddhistTemples: Number(row.buddhist_temples ?? 0),
  confucianTemples: Number(row.confucian_temples ?? 0),
  schools: Number(row.schools ?? 0),
  harmonyIndex: Number(row.harmony_index ?? 0),
});

const runDatabaseAction = async (res: Response, action: () => Promise<void>) => {
  try {
    await action();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Database operation failed. Pastikan database agama sudah dimigrasikan dan MySQL XAMPP berjalan.",
      error: getDatabaseErrorMessage(error),
    });
  }
};

app.get('/api/app-data', async (req: Request, res: Response) => {
  await runDatabaseAction(res, async () => {
    const [worshipRows] = await pool.query<RowDataPacket[]>('SELECT * FROM houses_of_worship ORDER BY created_at DESC');
    const [memberRows] = await pool.query<RowDataPacket[]>("SELECT id, worship_id, name, birth_place, DATE_FORMAT(birth_date, '%Y-%m-%d') AS birth_date, address, occupation, education FROM worship_members ORDER BY created_at ASC");
    const [schoolRows] = await pool.query<RowDataPacket[]>('SELECT * FROM religious_schools ORDER BY created_at DESC');
    const [newsRows] = await pool.query<RowDataPacket[]>("SELECT id, title, summary, content, category, DATE_FORMAT(date, '%Y-%m-%d') AS date, author, image_url, views FROM news_items ORDER BY date DESC, created_at DESC");
    const [regionRows] = await pool.query<RowDataPacket[]>('SELECT * FROM region_stats ORDER BY region ASC');
    const [activityRows] = await pool.query<RowDataPacket[]>('SELECT * FROM admin_activities ORDER BY created_at DESC LIMIT 100');
    const [settingRows] = await pool.query<RowDataPacket[]>('SELECT setting_key, setting_value FROM app_settings');

    const membersByWorship = memberRows.reduce<Record<string, WorshipMember[]>>((acc, row) => {
      const member = toWorshipMember(row);
      acc[member.worshipId] = [...(acc[member.worshipId] ?? []), member];
      return acc;
    }, {});

    res.json({
      success: true,
      data: {
        worships: worshipRows.map(row => toHouseOfWorship(row, membersByWorship[row.id] ?? [])),
        schools: schoolRows.map(toSchool),
        news: newsRows.map(toNewsItem),
        regions: regionRows.map(toRegionStat),
        activities: activityRows.map(toActivity),
        settings: Object.fromEntries(settingRows.map(row => [row.setting_key, row.setting_value ?? ""])),
      },
    });
  });
});

app.put('/api/settings/:key', async (req: Request<{ key: string }, unknown, { value: string }>, res: Response) => {
  await runDatabaseAction(res, async () => {
    await pool.execute(
      `INSERT INTO app_settings (setting_key, setting_value)
       VALUES (?, ?)
       ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
      [req.params.key, req.body.value ?? ""],
    );

    res.json({ success: true, data: { key: req.params.key, value: req.body.value ?? "" } });
  });
});

app.put('/api/worships/:id', async (req: Request<{ id: string }, unknown, HouseOfWorship>, res: Response) => {
  await runDatabaseAction(res, async () => {
    const item = req.body;
    const connection = await pool.getConnection();

    try {
      await connection.beginTransaction();
      await connection.execute(
        `INSERT INTO houses_of_worship
          (id, name, type, religion, address, leader, contact, capacity, x_coord, y_coord, lat, lng, image_url, description, established_year, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
          name = VALUES(name),
          type = VALUES(type),
          religion = VALUES(religion),
          address = VALUES(address),
          leader = VALUES(leader),
          contact = VALUES(contact),
          capacity = VALUES(capacity),
          x_coord = VALUES(x_coord),
          y_coord = VALUES(y_coord),
          lat = VALUES(lat),
          lng = VALUES(lng),
          image_url = VALUES(image_url),
          description = VALUES(description),
          established_year = VALUES(established_year),
          status = VALUES(status)`,
        [
          item.id,
          item.name,
          item.type,
          item.religion,
          item.address,
          item.leader,
          item.contact,
          item.capacity,
          item.coordinates.x,
          item.coordinates.y,
          item.coordinates.lat ?? null,
          item.coordinates.lng ?? null,
          item.image,
          item.description,
          item.establishedYear,
          item.status,
        ],
      );

      await connection.execute('DELETE FROM worship_members WHERE worship_id = ?', [item.id]);

      for (const member of item.members ?? []) {
        if (!member.name.trim()) continue;
        await connection.execute(
          `INSERT INTO worship_members
            (id, worship_id, name, birth_place, birth_date, address, occupation, education)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            member.id,
            item.id,
            member.name,
            member.birthPlace,
            member.birthDate || null,
            member.address,
            member.occupation,
            member.education,
          ],
        );
      }

      await connection.commit();
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }

    res.json({ success: true, data: item });
  });
});

app.delete('/api/worships/:id', async (req: Request<{ id: string }>, res: Response) => {
  await runDatabaseAction(res, async () => {
    await pool.execute<ResultSetHeader>('DELETE FROM houses_of_worship WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  });
});

app.put('/api/schools/:id', async (req: Request<{ id: string }, unknown, ReligiousSchool>, res: Response) => {
  await runDatabaseAction(res, async () => {
    const item = req.body;

    await pool.execute(
      `INSERT INTO religious_schools
        (id, name, type, religion, address, principal, contact, accreditation, students_count, teachers_count, x_coord, y_coord, lat, lng, image_url, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        type = VALUES(type),
        religion = VALUES(religion),
        address = VALUES(address),
        principal = VALUES(principal),
        contact = VALUES(contact),
        accreditation = VALUES(accreditation),
        students_count = VALUES(students_count),
        teachers_count = VALUES(teachers_count),
        x_coord = VALUES(x_coord),
        y_coord = VALUES(y_coord),
        lat = VALUES(lat),
        lng = VALUES(lng),
        image_url = VALUES(image_url),
        status = VALUES(status)`,
      [
        item.id,
        item.name,
        item.type,
        item.religion,
        item.address,
        item.principal,
        item.contact,
        item.accreditation,
        item.studentsCount,
        item.teachersCount,
        item.coordinates.x,
        item.coordinates.y,
        item.coordinates.lat ?? null,
        item.coordinates.lng ?? null,
        item.image,
        item.status,
      ],
    );

    res.json({ success: true, data: item });
  });
});

app.delete('/api/schools/:id', async (req: Request<{ id: string }>, res: Response) => {
  await runDatabaseAction(res, async () => {
    await pool.execute<ResultSetHeader>('DELETE FROM religious_schools WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  });
});

app.put('/api/news/:id', async (req: Request<{ id: string }, unknown, NewsItem>, res: Response) => {
  await runDatabaseAction(res, async () => {
    const item = req.body;

    await pool.execute(
      `INSERT INTO news_items
        (id, title, summary, content, category, date, author, image_url, views)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
        title = VALUES(title),
        summary = VALUES(summary),
        content = VALUES(content),
        category = VALUES(category),
        date = VALUES(date),
        author = VALUES(author),
        image_url = VALUES(image_url),
        views = VALUES(views)`,
      [
        item.id,
        item.title,
        item.summary,
        item.content,
        item.category,
        item.date,
        item.author,
        item.image,
        item.views,
      ],
    );

    res.json({ success: true, data: item });
  });
});

app.delete('/api/news/:id', async (req: Request<{ id: string }>, res: Response) => {
  await runDatabaseAction(res, async () => {
    await pool.execute<ResultSetHeader>('DELETE FROM news_items WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  });
});

app.post('/api/news/:id/read', async (req: Request<{ id: string }>, res: Response) => {
  await runDatabaseAction(res, async () => {
    await pool.execute('UPDATE news_items SET views = views + 1 WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  });
});

app.post('/api/activities', async (req: Request<unknown, unknown, AdminActivity>, res: Response) => {
  await runDatabaseAction(res, async () => {
    const item = req.body;

    await pool.execute(
      `INSERT INTO admin_activities (id, type, target, message, time, operator)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [item.id, item.type, item.target, item.message, item.time, item.operator],
    );

    res.json({ success: true, data: item });
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log("Database config:", publicDbConfig);
});

export default app;
