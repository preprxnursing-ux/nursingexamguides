import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : process.env.VERCEL
    ? path.join(os.tmpdir(), 'nursing-exam-guides-data')
    : path.join(__dirname, '..', 'data');
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, 'nursing_exam_guides.sqlite');
export const db = new DatabaseSync(dbPath);

export function initSchema() {
  db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS universities (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      short_name TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'University',
      tracks_json TEXT NOT NULL,
      primary_color TEXT NOT NULL,
      secondary_color TEXT NOT NULL,
      accent_color TEXT NOT NULL,
      surface_color TEXT NOT NULL,
      font_style TEXT NOT NULL DEFAULT 'serif-clinical',
      exam_platform TEXT NOT NULL,
      header_subtitle TEXT NOT NULL,
      rubric_title TEXT NOT NULL,
      rubric_columns_json TEXT NOT NULL,
      watermark_text TEXT NOT NULL DEFAULT 'NursingExamGuides.com',
      sort_order INTEGER NOT NULL DEFAULT 100
    );

    CREATE TABLE IF NOT EXISTS courses (
      id TEXT PRIMARY KEY,
      university_id TEXT NOT NULL,
      code TEXT NOT NULL,
      title TEXT NOT NULL,
      program_track TEXT NOT NULL,
      exam_format TEXT NOT NULL DEFAULT 'Proctored Unit & Cumulative Sitting Exam',
      sort_order INTEGER NOT NULL DEFAULT 100,
      FOREIGN KEY (university_id) REFERENCES universities(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS course_units (
      id TEXT PRIMARY KEY,
      course_id TEXT NOT NULL,
      unit_number INTEGER NOT NULL,
      title TEXT NOT NULL,
      exam_type TEXT NOT NULL DEFAULT 'Unit Exam Blueprint',
      topic_domain TEXT NOT NULL,
      focus_tags_json TEXT NOT NULL,
      guide_price REAL NOT NULL DEFAULT 19.99,
      set_price REAL NOT NULL DEFAULT 14.99,
      bundle_price REAL NOT NULL DEFAULT 79.99,
      sort_order INTEGER NOT NULL DEFAULT 100,
      FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      order_number TEXT NOT NULL UNIQUE,
      customer_name TEXT NOT NULL,
      customer_email TEXT NOT NULL,
      cohort_label TEXT NOT NULL DEFAULT 'Cohort 2026',
      promo_code TEXT,
      subtotal REAL NOT NULL,
      discount REAL NOT NULL DEFAULT 0,
      total REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'PAID',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id TEXT PRIMARY KEY,
      order_id TEXT NOT NULL,
      university_id TEXT NOT NULL,
      university_name TEXT NOT NULL,
      course_id TEXT NOT NULL,
      course_code TEXT NOT NULL,
      unit_id TEXT NOT NULL,
      unit_title TEXT NOT NULL,
      product_type TEXT NOT NULL,
      set_letter TEXT,
      sku TEXT NOT NULL,
      title TEXT NOT NULL,
      price REAL NOT NULL,
      quantity INTEGER NOT NULL DEFAULT 1,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS promo_codes (
      code TEXT PRIMARY KEY,
      discount_percent REAL NOT NULL,
      description TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS clinical_lab_overrides (
      exhibit_key TEXT PRIMARY KEY,
      metadata_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);
}
