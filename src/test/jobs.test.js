import { describe, it, expect } from 'vitest';
import { JOBS, DEPARTMENTS, filterRolesByDepartment } from '../data/jobs';

const REQUIRED_TITLES = [
  'R&D Engineer',
  'Robotics Engineer',
  'Embedded Systems Engineer',
  'PCB Design Engineer',
  'Electronics and Soldering Technician',
  '3D Printing Technician',
  'Mechanical Design Engineer',
  'Sales Executive',
  'Marketing Executive',
  'Engineering Intern',
];

describe('Tronix365 Jobs Catalog', () => {
  it('contains all 10 required roles with valid schema fields', () => {
    const titles = JOBS.map((j) => j.title);
    for (const required of REQUIRED_TITLES) {
      expect(titles).toContain(required);
    }
    for (const job of JOBS) {
      expect(job.id).toBeTruthy();
      expect(DEPARTMENTS).toContain(job.department);
      expect(['open', 'interest']).toContain(job.status);
      expect(Array.isArray(job.skills)).toBe(true);
      expect(job.skills.length).toBeGreaterThan(0);
      expect(Array.isArray(job.responsibilities)).toBe(true);
      expect(job.responsibilities.length).toBeGreaterThanOrEqual(3);
      expect(Array.isArray(job.qualifications)).toBe(true);
      expect(job.qualifications.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('filters jobs by department accurately', () => {
    expect(filterRolesByDepartment(JOBS, 'All').length).toBe(JOBS.length);
    const eng = filterRolesByDepartment(JOBS, 'Engineering');
    expect(eng.length).toBeGreaterThan(0);
    expect(eng.every((j) => j.department === 'Engineering')).toBe(true);
  });
});
