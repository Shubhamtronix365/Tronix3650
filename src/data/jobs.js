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
    responsibilities: [
      'Architect new hardware-software systems from initial feasibility study through bench validation.',
      'Select sensors, actuators, power stages, and compute modules with clear BOM and thermal margins.',
      'Build automated bench test rigs to characterize reliability, drift, and edge-case failure modes.',
      'Document schematics, firmware interfaces, and assembly procedures for repeatable lab builds.',
    ],
    qualifications: [
      'B.E. / B.Tech in Electronics, Mechatronics, Instrumentation, or equivalent hands-on hardware portfolio.',
      'Strong fundamentals in analog/digital circuit debugging using oscilloscopes and logic analyzers.',
      'Experience taking at least one multidisciplinary hardware prototype from concept to working demo.',
    ],
    tools: ['Oscilloscope & Logic Analyzer', 'KiCad / Altium', 'C / C++ & Python', 'Lab Bench Power & Load'],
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
    responsibilities: [
      'Develop forward/inverse kinematics and trajectory planners for multi-axis robotic arms and mobile bases.',
      'Tune PID / FOC closed-loop motor controllers for stepper, BLDC, and servo actuators.',
      'Integrate encoders, IMUs, limit switches, and vision/range sensors into deterministic control pipelines.',
      'Collaborate with mechanical and PCB engineers on harness routing, joint backlash, and payload limits.',
    ],
    qualifications: [
      'B.E. / B.Tech in Robotics, Mechanical, Electronics, or demonstrable robotics build portfolio.',
      'Proficiency in C++ or Python and familiarity with ROS2 / serial actuator protocols (CAN, RS-485, UART).',
      'Hands-on experience calibrating physical actuators and debugging real-time motion systems.',
    ],
    tools: ['ROS2', 'C++ / Python', 'CAN / RS-485 / PWM', 'BLDC & Stepper Drives'],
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
    responsibilities: [
      'Write clean, modular bare-metal and FreeRTOS firmware for ESP32, STM32, and AVR/ARM targets.',
      'Implement reliable peripheral drivers (SPI, I2C, UART, ADC, PWM, CAN) and OTA/bootloader flows.',
      'Design industrial IoT telemetry pipelines over MQTT, HTTP, or Modbus with offline buffering.',
      'Perform board bring-up alongside hardware engineers using JTAG/SWD debuggers and protocol analyzers.',
    ],
    qualifications: [
      'B.E. / B.Tech in E&TC, Electrical, Computer Engineering, or proven embedded firmware projects.',
      'Strong command of Embedded C/C++ memory management, interrupts, and hardware registers.',
      'Experience reading IC datasheets and debugging communication buses with a logic analyzer.',
    ],
    tools: ['STM32CubeIDE / ESP-IDF', 'FreeRTOS', 'JTAG / SWD', 'MQTT / Modbus'],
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
    responsibilities: [
      'Capture hierarchical schematics and maintain verified component libraries with accurate footprints and 3D STEP models.',
      'Route 2- to 6-layer mixed-signal and power PCBs with proper ground planes, creepage/clearance, and thermal vias.',
      'Generate Gerber, drill, pick-and-place, and BOM packages ready for fabrication and SMT assembly.',
      'Support first-article bring-up, impedance/power rail checks, and revision ECOs.',
    ],
    qualifications: [
      'Degree or diploma in Electronics Engineering with a portfolio of fabricated PCB designs.',
      'Fluency in KiCad or Altium Designer, including DRC/ERC rule configuration.',
      'Working knowledge of buck/boost converters, ESD protection, and EMI/EMC layout practices.',
    ],
    tools: ['KiCad / Altium Designer', 'Gerber / BOM / PnP', 'Mixed-Signal & Power Layout', 'Multimeter & Scope'],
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
    responsibilities: [
      'Solder and rework 0402/0603 passives, QFN/TQFP ICs, and through-hole connectors under microscope.',
      'Build custom crimped wiring harnesses, sensor leads, and enclosure panel wiring cleanly.',
      'Perform visual inspection, continuity checks, and initial power-on smoke tests on assembled boards.',
      'Maintain ESD-safe workstations, solder paste/flux stock, and lab component inventory.',
    ],
    qualifications: [
      'ITI / Diploma in Electronics or equivalent hands-on PCB assembly and rework experience.',
      'Steady hand-soldering and hot-air rework skills with attention to solder joint quality.',
      'Ability to read assembly drawings, polarity markings, and basic circuit schematics.',
    ],
    tools: ['Stereo Microscope', 'Hot-Air Rework Station', 'Crimping & Harness Tools', 'Digital Multimeter'],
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
    responsibilities: [
      'Prepare STL/STEP files, orient parts for strength, and slice print jobs for FDM and SLA printers.',
      'Tune print profiles for PLA, PETG, ABS, TPU, and carbon-filled filaments to hold dimensional tolerances.',
      'Perform printer calibration, nozzle/bed maintenance, support removal, and heat-set insert installation.',
      'Track print queue priorities, filament inventory, and post-processing quality checks.',
    ],
    qualifications: [
      'Diploma / Technical certification or strong hands-on background operating FDM/SLA printers.',
      'Familiarity with slicers (PrusaSlicer, Bambu Studio, Cura, or ChiTuBox) and basic CAD cleanup.',
      'Understanding of print orientation, overhangs, clearances, and mechanical fit.',
    ],
    tools: ['FDM & SLA Printers', 'PrusaSlicer / Bambu Studio', 'Calipers & Gauges', 'Heat-Set Insert Press'],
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
    responsibilities: [
      'Design robotic linkages, bearing housings, custom enclosures, and test fixtures in 3D CAD.',
      'Produce 2D manufacturing drawings with tolerances for CNC machining, laser cutting, and sheet metal.',
      'Collaborate with PCB and 3D-printing teams on mounting bosses, cable routing, and thermal airflow.',
      'Assemble physical prototypes, verify fitment, and iterate designs based on bench testing.',
    ],
    qualifications: [
      'B.E. / B.Tech or Diploma in Mechanical / Mechatronics Engineering.',
      'Proficiency in SolidWorks or Autodesk Fusion 360 with assembly motion and interference checks.',
      'Practical knowledge of fasteners, bearings, gears, and DFM for CNC/3D-printed parts.',
    ],
    tools: ['SolidWorks / Fusion 360', '2D GD&T Drawings', 'CNC / Laser / 3D Print DFM', 'Vernier & Micrometer'],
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
    responsibilities: [
      'Identify and qualify leads across engineering colleges, industrial R&D teams, and automation clients.',
      'Conduct requirement discovery calls and coordinate with engineers to scope custom proposals.',
      'Prepare commercial quotations, follow up on active pipelines, and maintain accurate CRM records.',
      'Represent Tronix365 labs and training programs during campus visits and client demonstrations.',
    ],
    qualifications: [
      'Graduate in Engineering, Business, or Commerce with strong technical curiosity.',
      'Clear written and spoken communication in English, Hindi, and Marathi.',
      'Prior B2B, EdTech, or hardware/industrial sales experience is a strong plus.',
    ],
    tools: ['CRM & Pipeline Tracking', 'Proposal & Quote Prep', 'Client Demos'],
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
    responsibilities: [
      'Plan and execute digital campaigns for Tronix365 internships, robotics workshops, and hardware store products.',
      'Work directly with lab engineers to turn real builds into clear case studies, demos, and visual posts.',
      'Manage social channels, landing-page copy updates, and campaign conversion analytics.',
      'Support event outreach, campus partnerships, and product launch collateral.',
    ],
    qualifications: [
      'Degree in Marketing, Media, Engineering, or equivalent portfolio of technical/product campaigns.',
      'Ability to translate electronics and robotics concepts into accurate, engaging copy.',
      'Experience with analytics tracking, social distribution, and content calendars.',
    ],
    tools: ['Campaign Analytics', 'Content & Copywriting', 'Social & Outreach Tools'],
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
    responsibilities: [
      'Complete structured lab modules covering Arduino, ESP32, sensor interfacing, and motor control.',
      'Design, solder, and test a working embedded or IoT hardware project under mentor supervision.',
      'Learn schematic capture, basic PCB layout principles, and serial/cloud telemetry debugging.',
      'Present a documented working prototype at the end of the 45-day cohort.',
    ],
    qualifications: [
      'Students or recent graduates in E&TC, Electronics, Electrical, Robotics, Mechanical, or CS/IT.',
      'Curiosity for hands-on hardware, coding, and troubleshooting at the lab bench.',
      'Available for on-site lab sessions in Pune (Vadgaon Budruk).',
    ],
    tools: ['Arduino / ESP32', 'KiCad Basics', 'Soldering Station', 'IoT Cloud Telemetry'],
    status: 'open',
    externalRoute: '/internship',
  },
];

export function filterRolesByDepartment(jobs, department) {
  if (!department || department === 'All') return jobs;
  return jobs.filter((job) => job.department === department);
}
