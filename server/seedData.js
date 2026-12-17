import { db } from './db.js';
import { UNIVERSITIES, COURSE_CATALOG, PROMO_CODES } from '../shared/curriculumData.js';
export { UNIVERSITIES, COURSE_CATALOG, PROMO_CODES };

export function seedDatabase() {
  const countRow = db.prepare('SELECT COUNT(*) as cnt FROM universities').get();
  if (countRow.cnt > 0) {
    return;
  }

  const insertUni = db.prepare(`
    INSERT INTO universities (
      id, name, short_name, category, tracks_json, primary_color, secondary_color,
      accent_color, surface_color, font_style, exam_platform, header_subtitle,
      rubric_title, rubric_columns_json, watermark_text, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertCourse = db.prepare(`
    INSERT INTO courses (id, university_id, code, title, program_track, exam_format, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const insertUnit = db.prepare(`
    INSERT INTO course_units (
      id, course_id, unit_number, title, exam_type, topic_domain, focus_tags_json,
      guide_price, set_price, bundle_price, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const insertPromo = db.prepare(`
    INSERT OR IGNORE INTO promo_codes (code, discount_percent, description, active)
    VALUES (?, ?, ?, 1)
  `);

  db.exec('BEGIN TRANSACTION');
  try {
    for (const uni of UNIVERSITIES) {
      insertUni.run(
        uni.id,
        uni.name,
        uni.short_name,
        uni.category,
        JSON.stringify(uni.tracks),
        uni.primary_color,
        uni.secondary_color,
        uni.accent_color,
        uni.surface_color,
        uni.font_style,
        uni.exam_platform,
        uni.header_subtitle,
        uni.rubric_title,
        JSON.stringify(uni.rubric_columns),
        'NursingExamGuides.com',
        uni.sort_order
      );
    }

    let cOrder = 1;
    for (const course of COURSE_CATALOG) {
      const slugCode = course.code.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const courseId = `${course.university_id}-${slugCode}`;
      insertCourse.run(
        courseId,
        course.university_id,
        course.code,
        course.title,
        course.program_track,
        course.exam_format,
        cOrder++
      );

      for (const unit of course.units) {
        const unitId = `${courseId}-u${unit.unit_number}`;
        const isFinal = unit.unit_number >= 8 && (unit.title.toLowerCase().includes('final') || unit.title.toLowerCase().includes('predictor') || unit.title.toLowerCase().includes('exit'));
        insertUnit.run(
          unitId,
          courseId,
          unit.unit_number,
          unit.title,
          unit.exam_type,
          unit.topic_domain,
          JSON.stringify(unit.focus_tags),
          isFinal ? 24.99 : 19.99,
          isFinal ? 16.99 : 14.99,
          isFinal ? 89.99 : 79.99,
          unit.unit_number
        );
      }
    }

    insertPromo.run('NCLEX15', 15, '15% off any Study Guide or Post-Exam Set');
    insertPromo.run('BUNDLE20', 20, '20% off Complete Unit Mastery Bundles');
    insertPromo.run('GALEN10', 10, '10% Cohort Student Discount');
    insertPromo.run('CHAMBERLAIN10', 10, '10% Chamberlain NR Student Discount');

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}
