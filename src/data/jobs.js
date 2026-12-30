export const DEPARTMENTS = [
  'All',
  'Engineering',
  'Hardware & Prototyping',
  'Commercial',
  'Internship',
];

export const JOBS = [
  {
    id: 'rd-engineer',
    title: 'R&D Engineer',
    department: 'Engineering',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    description:
      'Lead end-to-end electronics and mechatronic research from proof-of-concept breadboards to field-ready industrial prototypes.',
    skills: ['System Architecture', 'Prototyping', 'Sensor Fusion', 'Test Automation'],
    status: 'interest',
  },
  {
    id: 'robotics-engineer',
    title: 'Robotics Engineer',
    department: 'Engineering',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    description:
      'Design kinematics, motion control loops, and actuator integration for custom robotic manipulators and autonomous platforms.',
    skills: ['Kinematics', 'Motor Control', 'ROS2 / C++', 'Closed-Loop Tuning'],
    status: 'interest',
  },
  {
    id: 'embedded-systems-engineer',
    title: 'Embedded Systems Engineer',
    department: 'Engineering',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    description:
      'Develop deterministic firmware for STM32, ESP32, and industrial microcontrollers with reliable UART, SPI, I2C, and CAN/MQTT telemetry.',
    skills: ['Embedded C/C++', 'ESP32 / STM32', 'RTOS', 'Industrial IoT'],
    status: 'interest',
  },
  {
    id: 'pcb-design-engineer',
    title: 'PCB Design Engineer',
    department: 'Engineering',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    description:
      'Create multi-layer schematics and DFM-ready PCB layouts with clean power distribution, mixed-signal routing, and EMC discipline.',
    skills: ['KiCad / Altium', 'Multi-Layer Layout', 'Power Electronics', 'DFM / BOM'],
    status: 'interest',
  },
  {
    id: 'electronics-soldering-technician',
    title: 'Electronics and Soldering Technician',
    department: 'Hardware & Prototyping',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    description:
      'Assemble, rework, and inspect fine-pitch SMD and through-hole PCBs, wiring harnesses, and bench test fixtures.',
    skills: ['SMD Rework', 'Hot-Air Soldering', 'Multimeter / Scope', 'Harness Assembly'],
    status: 'interest',
  },
  {
    id: '3d-printing-technician',
    title: '3D Printing Technician',
    department: 'Hardware & Prototyping',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    description:
      'Operate FDM and resin additive manufacturing bays to produce precision enclosures, end-effectors, and mechanical jigs.',
    skills: ['FDM / SLA Slicing', 'CAD Prep', 'Material Tuning', 'Post-Processing'],
    status: 'interest',
  },
  {
    id: 'mechanical-design-engineer',
    title: 'Mechanical Design Engineer',
    department: 'Hardware & Prototyping',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    description:
      'Model structural brackets, CNC/sheet-metal housings, and robot linkages with tight tolerance stacks and manufacturability.',
    skills: ['SolidWorks / Fusion 360', 'GD&T', 'CNC & Sheet Metal', 'Mechatronics'],
    status: 'interest',
  },
  {
    id: 'sales-executive',
    title: 'Sales Executive',
    department: 'Commercial',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    description:
      'Build relationships with industrial clients, educational institutions, and R&D partners for custom hardware and training solutions.',
    skills: ['B2B Technical Sales', 'Client Discovery', 'Proposal Prep', 'CRM'],
    status: 'interest',
  },
  {
    id: 'marketing-executive',
    title: 'Marketing Executive',
    department: 'Commercial',
    location: 'Pune, India (On-site)',
    employmentType: 'Full-time',
    description:
      'Communicate Tronix365 engineering projects, hardware kits, and training cohorts through technical storytelling and campaigns.',
    skills: ['Technical Content', 'Digital Campaigns', 'Product Launches', 'Analytics'],
    status: 'interest',
  },
  {
    id: 'engineering-intern',
    title: 'Engineering Intern',
    department: 'Internship',
    location: 'Pune, India (On-site)',
    employmentType: 'Internship',
    description:
      'Hands-on training and lab mentorship across Arduino, ESP32, PCB design, IoT telemetry, and robotics assembly.',
    skills: ['Embedded Basics', 'Arduino / ESP32', 'Soldering', 'Problem Solving'],
    status: 'open',
    externalRoute: '/internship',
  },
];

export function filterRolesByDepartment(jobs, department) {
  if (!department || department === 'All') return jobs;
  return jobs.filter((job) => job.department === department);
}
