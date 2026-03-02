import { query } from '../db';

/**
 * Monthly enrollments by specific course category.
 * Grouped by Year, Month, and Category.
 */
export async function getMonthlyEnrollments(filters?: { year?: string; category?: string }) {
  let whereClause = '';
  const params: any[] = [];

  if (filters?.year) {
    whereClause += ' AND t.Year = ?';
    params.push(filters.year);
  }
  if (filters?.category) {
    whereClause += ' AND c.Category = ?';
    params.push(filters.category);
  }

  const sql = `
    SELECT 
      t.Year, 
      t.MonthName, 
      c.Category, 
      COUNT(e.EnrollmentID) AS TotalEnrollments 
    FROM Course_Enrollments e 
    JOIN Courses c ON e.CourseID = c.CourseID 
    JOIN TimeDim t ON e.TimeID = t.TimeID 
    WHERE 1=1 ${whereClause}
    GROUP BY t.Year, t.MonthName, c.Category 
    ORDER BY t.Year, t.Month, c.Category;
  `;
  return query(sql, params);
}

/**
 * Instructor-wise revenue aggregation using WITH ROLLUP.
 * Provides totals for each instructor and a grand total.
 */
export async function getInstructorRevenue(filters?: { instructorID?: string; startDate?: string; endDate?: string }) {
  let whereClause = ' WHERE 1=1';
  const params: any[] = [];

  if (filters?.instructorID) {
    whereClause += ' AND i.InstructorID = ?';
    params.push(filters.instructorID);
  }
  if (filters?.startDate) {
    whereClause += ' AND t.Date >= ?';
    params.push(filters.startDate);
  }
  if (filters?.endDate) {
    whereClause += ' AND t.Date <= ?';
    params.push(filters.endDate);
  }

  const sql = `
    SELECT 
      i.InstructorName, 
      SUM(e.Revenue) AS TotalRevenue 
    FROM Course_Enrollments e 
    JOIN Instructors i ON e.InstructorID = i.InstructorID 
    JOIN TimeDim t ON e.TimeID = t.TimeID
    ${whereClause}
    GROUP BY i.InstructorName WITH ROLLUP;
  `;
  return query(sql, params);
}

/**
 * Multi-dimensional analysis (simulated cube).
 * Combines Student, Course, and Time (Year).
 */
export async function getCubeAnalysis(filters?: { studentName?: string; courseName?: string; year?: string }) {
  let whereClause = '';
  const params: any[] = [];

  if (filters?.studentName) {
    whereClause += ' AND s.FullName LIKE ?';
    params.push(`%${filters.studentName}%`);
  }
  if (filters?.courseName) {
    whereClause += ' AND c.CourseName = ?';
    params.push(filters.courseName);
  }
  if (filters?.year) {
    whereClause += ' AND t.Year = ?';
    params.push(filters.year);
  }

  const sql = `
    SELECT 
      s.FullName, 
      c.CourseName, 
      t.Year, 
      COUNT(e.EnrollmentID) AS EnrollmentCount 
    FROM Course_Enrollments e 
    JOIN Students s ON e.StudentID = s.StudentID 
    JOIN Courses c ON e.CourseID = c.CourseID 
    JOIN TimeDim t ON e.TimeID = t.TimeID 
    WHERE 1=1 ${whereClause}
    GROUP BY 
      t.Year,
      c.CourseName,
      s.FullName
    WITH ROLLUP;
  `;
  return query(sql, params);
}

/**
 * Pivot enrollment status per course.
 * Uses manual pivoting with CASE statements.
 */
export async function getEnrollmentStatus(filters?: { courseID?: string; category?: string; year?: string }) {
  let whereClause = ' WHERE 1=1';
  const params: any[] = [];

  if (filters?.courseID) {
    whereClause += ' AND c.CourseID = ?';
    params.push(filters.courseID);
  }
  if (filters?.category) {
    whereClause += ' AND c.Category = ?';
    params.push(filters.category);
  }
  if (filters?.year) {
    whereClause += ' AND t.Year = ?';
    params.push(filters.year);
  }

  const sql = `
    SELECT 
      c.CourseName, 
      SUM(CASE WHEN e.EnrollmentStatus = 'Completed' THEN 1 ELSE 0 END) AS Completed, 
      SUM(CASE WHEN e.EnrollmentStatus = 'Ongoing' THEN 1 ELSE 0 END) AS Ongoing, 
      SUM(CASE WHEN e.EnrollmentStatus = 'Dropped' THEN 1 ELSE 0 END) AS Dropped 
    FROM Course_Enrollments e 
    JOIN Courses c ON e.CourseID = c.CourseID 
    JOIN TimeDim t ON e.TimeID = t.TimeID
    ${whereClause}
    GROUP BY c.CourseName;
  `;
  return query(sql, params);
}

/**
 * Platform-wide overview metrics.
 */
export async function getOverviewMetrics(filters?: { year?: string; category?: string }) {
  let whereClause = ' WHERE 1=1';
  const params: any[] = [];

  if (filters?.year) {
    whereClause += ' AND t.Year = ?';
    params.push(filters.year);
  }
  if (filters?.category) {
    whereClause += ' AND c.Category = ?';
    params.push(filters.category);
  }

  const sql = `
    SELECT 
      COUNT(DISTINCT e.StudentID) AS UniqueStudents,
      COUNT(DISTINCT e.CourseID) AS ActiveCourses,
      SUM(e.Revenue) AS TotalRevenue,
      ROUND(SUM(CASE WHEN e.EnrollmentStatus = 'Completed' THEN 1 ELSE 0 END) / COUNT(e.EnrollmentID) * 100, 1) AS CompletionRate
    FROM Course_Enrollments e
    JOIN TimeDim t ON e.TimeID = t.TimeID
    JOIN Courses c ON e.CourseID = c.CourseID
    ${whereClause};
  `;
  
  const results = await query(sql, params) as any[];
  return results[0];
}
