/**
 * OracleForge - Learning Platform Engine
 * Complete Curriculum: Oracle SQL Fundamentals + Pharmacy ERD Architecture
 * 50 Interactive Challenges: 42 Dedicated Concept Tasks + 8 Multi-Concept Practical Exam Mixes (16% exam weight).
 */

// 1. Theme Management (Light and Dark only; implicitly defaults to system preference)
function getSystemPreference() {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

let userThemeChoice = localStorage.getItem('oracleforge_theme'); // null if never explicitly chosen

function applyCurrentTheme() {
  const activeTheme = userThemeChoice || getSystemPreference();
  document.documentElement.setAttribute('data-theme', activeTheme);

  const themeLabel = document.getElementById('theme-label');
  const themeIcon = document.getElementById('theme-icon');

  if (themeLabel) {
    themeLabel.textContent = activeTheme === 'dark' ? 'Dark Mode' : 'Light Mode';
  }
  if (themeIcon) {
    themeIcon.textContent = activeTheme === 'dark' ? '🌙' : '☀️';
  }
}

function toggleTheme() {
  const currentActive = document.documentElement.getAttribute('data-theme') || getSystemPreference();
  const nextTheme = currentActive === 'dark' ? 'light' : 'dark';
  userThemeChoice = nextTheme;
  localStorage.setItem('oracleforge_theme', nextTheme);
  applyCurrentTheme();
}

// React dynamically to OS system theme changes if user hasn't set an explicit override
if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
    if (!userThemeChoice) {
      applyCurrentTheme();
    }
  });
}

// 2. Navigation & Module Tabs (5 Modules)
let activeModule = 'module1';
let activeLabFilter = 'all';

function switchModule(modKey) {
  activeModule = modKey;

  // Header tab buttons
  for (let i = 1; i <= 5; i++) {
    const btn = document.getElementById(`tab-btn-module${i}`);
    if (btn) btn.classList.toggle('active', modKey === `module${i}`);
  }

  // Content viewport views
  for (let i = 1; i <= 5; i++) {
    const view = document.getElementById(`module-view-${i}`);
    if (view) view.classList.toggle('active', modKey === `module${i}`);
  }

  // Sidebar module lists
  for (let i = 1; i <= 5; i++) {
    const sbar = document.getElementById(`sidebar-module${i}`);
    if (sbar) sbar.classList.toggle('active', modKey === `module${i}`);
  }
}

function filterLab(filterKey) {
  activeLabFilter = filterKey;

  const chips = ['all', 'module1', 'module2', 'module3', 'module4', 'module5', 'exam'];
  chips.forEach(c => {
    const el = document.getElementById(`chip-${c}`);
    if (el) el.classList.toggle('active', filterKey === c);
  });

  renderTasks();
}

// 3. User Progress Persistence
let completedTasks = new Set();
try {
  const saved = localStorage.getItem('oracleforge_completed_tasks');
  if (saved) {
    completedTasks = new Set(JSON.parse(saved));
  }
} catch (e) {
  console.warn('Could not read completed tasks from localStorage', e);
}

function saveProgress() {
  try {
    localStorage.setItem('oracleforge_completed_tasks', JSON.stringify([...completedTasks]));
  } catch (e) {
    console.warn('Could not save completed tasks to localStorage', e);
  }
  updateProgressUI();
}

function updateProgressUI() {
  const total = tasksDatabase.length;
  const done = completedTasks.size;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  const pPercent = document.getElementById('progress-percent');
  const pFill = document.getElementById('progress-fill');
  const pCount = document.getElementById('progress-count');

  if (pPercent) pPercent.textContent = `${percent}%`;
  if (pFill) pFill.style.width = `${percent}%`;
  if (pCount) pCount.textContent = `${done} of ${total} challenges completed`;
}

// 4. Task Database: 50 Challenges (42 Concepts + 8 Multi-Concept Practical Exam Mixes)
const tasksDatabase = [
  // --- MODULE 1: DDL & PHARMACY ERD SCHEMA (8 tasks) ---
  {
    id: 1,
    moduleId: 'module1',
    category: 'DDL: Admin Connection',
    title: 'Task 1: Establish DBA Session',
    desc: 'Log in as the administrative user <strong>system</strong> with password <code>manager123</code> into your database session.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^connect\s+system\/manager123$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Connect format: <code>CONNECT username/password;</code>' };
    }
  },
  {
    id: 2,
    moduleId: 'module1',
    category: 'DDL: Account Lifecycle',
    title: 'Task 2: Unlock Human Resources Schema',
    desc: 'The sample HR account is locked after database creation. Unlock it and set its access password to <code>hr</code> in a single statement.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^alter\s+user\s+hr\s+identified\s+by\s+hr\s+account\s+unlock$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>ALTER USER ... IDENTIFIED BY ... ACCOUNT UNLOCK;</code>' };
    }
  },
  {
    id: 3,
    moduleId: 'module1',
    category: 'DDL: User Provisioning',
    title: 'Task 3: Provision Pharmacy Workspace',
    desc: 'Create a new schema user named <strong>Pharmacy</strong> with password <code>pharmacy</code>, then grant that user full database administration (DBA) permissions.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;+$/, '');
      const hasCreate = /create\s+user\s+pharmacy\s+identified\s+by\s+pharmacy/i.test(clean);
      const hasGrant = /grant\s+dba\s+to\s+pharmacy/i.test(clean);
      if (hasCreate && hasGrant) return { ok: true };
      return { ok: false, msg: 'Execute <code>CREATE USER</code> followed by <code>GRANT DBA TO</code>.' };
    }
  },
  {
    id: 4,
    moduleId: 'module1',
    category: 'DDL: Drop User',
    title: 'Task 4: Cascade Schema Removal',
    desc: 'Permanently remove user <strong>Section1</strong> and wipe out all tables and objects owned by this user account.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^drop\s+user\s+section1\s+cascade$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Remember to use the <code>CASCADE</code> option when dropping a user who owns objects.' };
    }
  },
  {
    id: 5,
    moduleId: 'module1',
    category: 'DDL: CREATE TABLE & DEFAULT',
    title: 'Task 5: Define Department Table with Auto Timestamp',
    desc: 'Create table <strong>dept</strong> containing department number (2 digits), department name (up to 14 characters), location (up to 13 characters), and creation date which automatically defaults to the system current date.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      if (/create\s+table\s+dept\b/i.test(clean) && /deptno\s+number\s*\(\s*2\s*\)/i.test(clean) && /dname\s+varchar2\s*\(\s*14\s*\)/i.test(clean) && /create_date\s+date\s+default\s+sysdate/i.test(clean)) {
        return { ok: true };
      }
      return { ok: false, msg: 'Check data types and verify the default date clause: <code>DATE DEFAULT SYSDATE</code>.' };
    }
  },
  {
    id: 6,
    moduleId: 'module1',
    category: 'DDL: Pharmacy ERD Schema',
    title: 'Task 6: Implement Drug Entity with Composite Key',
    desc: 'Create the <strong>Drug</strong> table from the Pharmacy ERD. It requires trade name (100 chars), formula (100 chars), and company name (100 chars). The primary key must be composite spanning both trade name and company name. Also establish a foreign key named <code>fk_drug_company</code> on company name referencing <code>Pharm_Company(cname)</code>.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      const hasTable = /create\s+table\s+drug\b/i.test(clean);
      const hasPK = /primary\s+key\s*\(\s*trade_name\s*,\s*cname\s*\)/i.test(clean);
      const hasFK = /constraint\s+fk_drug_company\s+foreign\s+key\s*\(\s*cname\s*\)\s+references\s+pharm_company\s*\(\s*cname\s*\)/i.test(clean);
      if (hasTable && hasPK && hasFK) return { ok: true };
      return { ok: false, msg: 'Define table Drug with composite PK <code>PRIMARY KEY (trade_name, cname)</code> and FK constraint <code>fk_drug_company</code>.' };
    }
  },
  {
    id: 7,
    moduleId: 'module1',
    category: 'DDL: ALTER TABLE Add & Constraints',
    title: 'Task 7: Enforce Age Bounds on Patient Records',
    desc: 'Alter the existing <strong>Patient</strong> table to add a check constraint named <code>chk_age</code> ensuring patient age is between 0 and 120 years inclusive.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/alter\s+table\s+patient\s+add\s+constraint\s+chk_age\s+check\s*\(\s*age\s*>=\s*0\s+and\s+age\s*<=\s*120\s*\)/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>ALTER TABLE Patient ADD CONSTRAINT chk_age CHECK (age &gt;= 0 AND age &lt;= 120);</code>' };
    }
  },
  {
    id: 8,
    moduleId: 'module1',
    category: 'DDL: DROP Constraints & Cascade',
    title: 'Task 8: Sever Referential Integrity on Table Drop',
    desc: 'Drop the <strong>Prescription</strong> table completely, automatically removing any dependent foreign key constraints referencing it.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^drop\s+table\s+prescription\s+cascade\s+constraints$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>DROP TABLE Prescription CASCADE CONSTRAINTS;</code>' };
    }
  },

  // --- MODULE 2: BASIC DATA RETRIEVAL (6 tasks) ---
  {
    id: 9,
    moduleId: 'module2',
    category: 'DML: Ingestion & Inspection',
    title: 'Task 9: Inspect Table Architecture',
    desc: 'Check the column specifications, nullability rules, and data types of the <strong>departments</strong> table using the standard inspection command.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^(desc|describe)\s+departments$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use <code>DESC departments;</code> or <code>DESCRIBE departments;</code>' };
    }
  },
  {
    id: 10,
    moduleId: 'module2',
    category: 'DML: Arithmetic & Aliases',
    title: 'Task 10: Calculate Annual Earnings with Custom Label',
    desc: 'Display employee last name, current salary, and their computed annual package (12 times salary plus a 100 bonus). Format the calculated column header exactly as <strong>Annual Compensation</strong> with preserved casing and spaces.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      const hasSelect = /select\s+last_name\s*,\s*salary\s*,\s*12\s*\*\s*salary\s*\+\s*100\s+(as\s+)?\"Annual Compensation\"/i.test(clean);
      const hasFrom = /from\s+employees/i.test(clean);
      if (hasSelect && hasFrom) return { ok: true };
      return { ok: false, msg: 'Calculate <code>12 * salary + 100</code> and enclose the title in double quotes: <code>"Annual Compensation"</code>.' };
    }
  },
  {
    id: 11,
    moduleId: 'module2',
    category: 'DML: Concatenation Operator',
    title: 'Task 11: Format Descriptive Employee Profiles',
    desc: 'Produce a single sentence output from the <strong>employees</strong> table combining the first name, last name, and job title in the format: <em>[First] [Last] is a [JobId]</em>. Label the output column as <strong>Employee Details</strong>.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      if (/select\s+first_name\s*\|\|\s*' '\s*\|\|\s*last_name\s*\|\|\s*' is a '\s*\|\|\s*job_id\s+(as\s+)?\"Employee Details\"\s+from\s+employees/i.test(clean)) {
        return { ok: true };
      }
      return { ok: false, msg: 'Join fields using pipe concatenation: <code>first_name || \' \' || last_name || \' is a \' || job_id AS "Employee Details"</code>.' };
    }
  },
  {
    id: 12,
    moduleId: 'module2',
    category: 'DML: Alternative Quote Operator',
    title: 'Task 12: Literal Quote Handling Without Escaping',
    desc: 'Using Oracle\'s <code>q</code> quoting mechanism with square brackets <code>[]</code>, produce output from <strong>departments</strong> displaying department name, the text <code> Department\'s Manager Id: </code>, and manager ID, titled as <strong>Department Info</strong>.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      if (/select\s+department_name\s*\|\|\s*q'\[\s*Department's\s+Manager\s+Id:\s*\]'\s*\|\|\s*manager_id\s+(as\s+)?\"Department Info\"\s+from\s+departments/i.test(clean)) {
        return { ok: true };
      }
      return { ok: false, msg: 'Use the quote mechanism: <code>q\'[ Department\'s Manager Id: ]\'</code>.' };
    }
  },
  {
    id: 13,
    moduleId: 'module2',
    category: 'DML: Duplicate Elimination',
    title: 'Task 13: Extract Unique Department Identifiers',
    desc: 'List all departments where staff are currently assigned, stripping out any repeated or redundant department IDs.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^select\s+distinct\s+department_id\s+from\s+employees$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use <code>SELECT DISTINCT department_id FROM employees;</code>' };
    }
  },
  {
    id: 14,
    moduleId: 'module2',
    category: 'DML: Multi-Column DISTINCT',
    title: 'Task 14: Distinct Role Deployments',
    desc: 'Show every unique combination of department and job role present across the staff records.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^select\s+distinct\s+department_id\s*,\s*job_id\s+from\s+employees$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>SELECT DISTINCT department_id, job_id FROM employees;</code>' };
    }
  },

  // --- MODULE 3: RESTRICTING & SORTING (7 tasks) ---
  {
    id: 15,
    moduleId: 'module3',
    category: 'DML: Range Filtering',
    title: 'Task 15: Filter by Salary Range',
    desc: 'Retrieve employee last names and salaries for all workers earning between 2,500 and 3,500 inclusive.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+last_name\s*,\s*salary\s+from\s+employees\s+where\s+salary\s+between\s+2500\s+and\s+3500/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Filter with: <code>WHERE salary BETWEEN 2500 AND 3500</code>' };
    }
  },
  {
    id: 16,
    moduleId: 'module3',
    category: 'DML: Set Membership',
    title: 'Task 16: Identify Team Members by Manager Group',
    desc: 'Show the employee ID, last name, salary, and manager ID for staff members who report directly to managers 100, 101, or 201.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+employee_id\s*,\s*last_name\s*,\s*salary\s*,\s*manager_id\s+from\s+employees\s+where\s+manager_id\s+in\s*\(\s*100\s*,\s*101\s*,\s*201\s*\)/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Filter with membership set: <code>WHERE manager_id IN (100, 101, 201)</code>' };
    }
  },
  {
    id: 17,
    moduleId: 'module3',
    category: 'DML: Wildcards & Pattern Matching',
    title: 'Task 17: Locate Second-Letter Character Pattern',
    desc: 'Find all employees whose last name has the lowercase letter \'o\' at the second character position.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+last_name\s+from\s+employees\s+where\s+last_name\s+like\s+'_o%'/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use wildcard underscore and percent: <code>WHERE last_name LIKE \'_o%\'</code>' };
    }
  },
  {
    id: 18,
    moduleId: 'module3',
    category: 'DML: Escape Identifier',
    title: 'Task 18: Search Literal Underscore Characters',
    desc: 'Query staff whose job title contains the literal text <code>SA_</code>. Use the backslash <code>\\</code> as an explicit escape character so Oracle does not treat the underscore as a single-character wildcard.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+employee_id\s*,\s*last_name\s*,\s*job_id\s+from\s+employees\s+where\s+job_id\s+like\s+'%sa\\_%'\s+escape\s+'\\'/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Syntax: <code>WHERE job_id LIKE \'%SA\\_%\' ESCAPE \'\\\'</code>' };
    }
  },
  {
    id: 19,
    moduleId: 'module3',
    category: 'DML: Null Verification',
    title: 'Task 19: Find Executives Without Managers',
    desc: 'Show the last name and manager ID of any company employee who does not have an assigned manager.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+last_name\s*,\s*manager_id\s+from\s+employees\s+where\s+manager_id\s+is\s+null/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Check null values with <code>WHERE manager_id IS NULL</code>.' };
    }
  },
  {
    id: 20,
    moduleId: 'module3',
    category: 'DML: Sorting & Aliases',
    title: 'Task 20: Hierarchical Sort by Department and Income',
    desc: 'Show employee last name, department ID, and their calculated annual earnings (salary * 12 labeled as <code>annsal</code>). Sort the records primarily by department ID ascending, and secondarily by annual earnings descending.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+last_name\s*,\s*department_id\s*,\s*salary\s*\*\s*12\s+annsal\s+from\s+employees\s+order\s+by\s+department_id(\s+asc)?\s*,\s*annsal\s+desc/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Order clause: <code>ORDER BY department_id ASC, annsal DESC</code>' };
    }
  },
  {
    id: 21,
    moduleId: 'module3',
    category: 'SQL*Plus Substitution',
    title: 'Task 21: Parameterized Runtime Query',
    desc: 'Write an interactive query that prompts the user for a department ID using a single ampersand variable named <code>dept_id</code>, returning employee ID, last name, and salary.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+employee_id\s*,\s*last_name\s*,\s*salary\s+from\s+employees\s+where\s+department_id\s*=\s*&dept_id/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Prompt variable: <code>WHERE department_id = &amp;dept_id;</code>' };
    }
  },

  // --- MODULE 4: SINGLE-ROW FUNCTIONS (11 tasks) ---
  {
    id: 22,
    moduleId: 'module4',
    category: 'Functions: Case Conversion',
    title: 'Task 22: Casing Format Transformations',
    desc: 'From <strong>employees</strong>, display last name converted completely to lowercase, first name converted completely to uppercase, and email with only initial capital letters.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+lower\s*\(\s*last_name\s*\)\s*,\s*upper\s*\(\s*first_name\s*\)\s*,\s*initcap\s*\(\s*email\s*\)\s+from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Apply <code>LOWER(last_name), UPPER(first_name), INITCAP(email)</code>.' };
    }
  },
  {
    id: 23,
    moduleId: 'module4',
    category: 'Functions: String Joining',
    title: 'Task 23: Concatenate Literal Tokens',
    desc: 'Use Oracle\'s <code>CONCAT</code> function to join the strings <code>\'Oracle\'</code> and <code>\'Database\'</code> using the <strong>dual</strong> table.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+concat\s*\(\s*'oracle'\s*,\s*'database'\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>SELECT CONCAT(\'Oracle\', \'Database\') FROM dual;</code>' };
    }
  },
  {
    id: 24,
    moduleId: 'module4',
    category: 'Functions: Substrings',
    title: 'Task 24: Forward and Reverse Text Slicing',
    desc: 'From the string <code>\'HelloWorld\'</code>, extract the first 5 characters starting from the beginning, and in a second column extract 5 characters counting backwards from the 5th character from the end.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+substr\s*\(\s*'helloworld'\s*,\s*1\s*,\s*5\s*\)\s*,\s*substr\s*\(\s*'helloworld'\s*,\s*-5\s*,\s*5\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>SUBSTR(\'HelloWorld\', 1, 5)</code> and <code>SUBSTR(\'HelloWorld\', -5, 5) FROM dual;</code>' };
    }
  },
  {
    id: 25,
    moduleId: 'module4',
    category: 'Functions: String Length',
    title: 'Task 25: Measure Name Character Count',
    desc: 'Display employee last name alongside the total count of letters contained in that surname.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+last_name\s*,\s*length\s*\(\s*last_name\s*\)\s+from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>SELECT last_name, LENGTH(last_name) FROM employees;</code>' };
    }
  },
  {
    id: 26,
    moduleId: 'module4',
    category: 'Functions: Substring Position',
    title: 'Task 26: Reverse Substring Search (Negative Index)',
    desc: 'Find the starting character position of the word <code>\'test\'</code> inside <code>\'test_app_test\'</code>, scanning backwards from the end of the string (starting position -1).',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+instr\s*\(\s*'test_app_test'\s*,\s*'test'\s*,\s*-1\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>SELECT INSTR(\'test_app_test\', \'test\', -1) FROM dual;</code>' };
    }
  },
  {
    id: 27,
    moduleId: 'module4',
    category: 'Functions: Padding',
    title: 'Task 27: Align Compensation with Star Padding',
    desc: 'Format employee salaries to a fixed width of 10 characters: first left-padded with asterisks (*), and second right-padded with asterisks (*).',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+lpad\s*\(\s*salary\s*,\s*10\s*,\s*'\*'\s*\)\s*,\s*rpad\s*\(\s*salary\s*,\s*10\s*,\s*'\*'\s*\)\s+from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use <code>LPAD(salary, 10, \'*\')</code> and <code>RPAD(salary, 10, \'*\')</code>.' };
    }
  },
  {
    id: 28,
    moduleId: 'module4',
    category: 'Functions: String Substitution',
    title: 'Task 28: Substitute Substring Tokens',
    desc: 'Replace every occurrence of the letter \'J\' with \'BL\' in the string <code>\'JACK and JUE\'</code> using <strong>dual</strong>.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+replace\s*\(\s*'jack and jue'\s*,\s*'j'\s*,\s*'bl'\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>SELECT REPLACE(\'JACK and JUE\', \'J\', \'BL\') FROM dual;</code>' };
    }
  },
  {
    id: 29,
    moduleId: 'module4',
    category: 'Functions: Character Trimming',
    title: 'Task 29: Strip Bounding Characters',
    desc: 'Trim the character \'H\' from both edges of the literal string <code>\'HelloWorldH\'</code>.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+trim\s*\(\s*'h'\s+from\s+'helloworldh'\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>SELECT TRIM(\'H\' FROM \'HelloWorldH\') FROM dual;</code>' };
    }
  },
  {
    id: 30,
    moduleId: 'module4',
    category: 'Functions: Numeric Rounding',
    title: 'Task 30: Multi-Precision Number Rounding',
    desc: 'Round the decimal number <code>45.923</code>: first to 2 decimal places, second to the nearest whole integer, and third to the nearest ten (negative precision -1).',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+round\s*\(\s*45\.923\s*,\s*2\s*\)\s*,\s*round\s*\(\s*45\.923\s*,\s*0\s*\)\s*,\s*round\s*\(\s*45\.923\s*,\s*-1\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Call <code>ROUND(45.923, 2), ROUND(45.923, 0), ROUND(45.923, -1) FROM dual;</code>' };
    }
  },
  {
    id: 31,
    moduleId: 'module4',
    category: 'Functions: Numeric Truncation & Modulus',
    title: 'Task 31: Number Truncation & Remainder Extraction',
    desc: 'Truncate <code>45.923</code> to 2 decimal places without rounding, and in a second column calculate the remainder of <code>1600</code> divided by <code>300</code>.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+trunc\s*\(\s*45\.923\s*,\s*2\s*\)\s*,\s*mod\s*\(\s*1600\s*,\s*300\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Call: <code>SELECT TRUNC(45.923, 2), MOD(1600, 300) FROM dual;</code>' };
    }
  },
  {
    id: 32,
    moduleId: 'module4',
    category: 'Functions: Calendar Navigation',
    title: 'Task 32: Calendar Intervals & Target Dates',
    desc: 'From <strong>dual</strong>, compute the number of months between <code>\'01-SEP-05\'</code> and <code>\'11-JAN-04\'</code>, project the date 8 months after <code>\'31-JAN-96\'</code>, and find the final day of February 1995.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasMonths = /months_between\s*\(\s*'01-sep-05'\s*,\s*'11-jan-04'\s*\)/i.test(clean);
      const hasAdd = /add_months\s*\(\s*'31-jan-96'\s*,\s*8\s*\)/i.test(clean);
      const hasLast = /last_day\s*\(\s*'01-feb-95'\s*\)/i.test(clean);
      if (hasMonths && hasAdd && hasLast && /from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use MONTHS_BETWEEN, ADD_MONTHS, and LAST_DAY in your query.' };
    }
  },

  // --- MODULE 5: REPORTING AGGREGATED DATA (10 tasks) ---
  {
    id: 33,
    moduleId: 'module5',
    category: 'Group Functions: Statistical Overview',
    title: 'Task 33: Departmental Salary Metrics',
    desc: 'Compute the average, total sum, minimum, and maximum salaries for all workers holding sales representative positions (job IDs ending with <code>REP</code>).',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasFuncs = /avg\s*\(\s*salary\s*\)/i.test(clean) && /sum\s*\(\s*salary\s*\)/i.test(clean) && /min\s*\(\s*salary\s*\)/i.test(clean) && /max\s*\(\s*salary\s*\)/i.test(clean);
      const hasWhere = /where\s+job_id\s+like\s+'%rep'/i.test(clean);
      if (hasFuncs && hasWhere) return { ok: true };
      return { ok: false, msg: 'Use AVG, SUM, MIN, MAX on salary and filter <code>WHERE job_id LIKE \'%REP\'</code>.' };
    }
  },
  {
    id: 34,
    moduleId: 'module5',
    category: 'Group Functions: Date & Character',
    title: 'Task 34: Chronological and Alphabetical Boundaries',
    desc: 'Find the earliest and latest hire dates, along with the first and last employee last names alphabetically across the company.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasDate = /min\s*\(\s*hire_date\s*\)/i.test(clean) && /max\s*\(\s*hire_date\s*\)/i.test(clean);
      const hasName = /min\s*\(\s*last_name\s*\)/i.test(clean) && /max\s*\(\s*last_name\s*\)/i.test(clean);
      if (hasDate && hasName && /from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use MIN and MAX on both hire_date and last_name.' };
    }
  },
  {
    id: 35,
    moduleId: 'module5',
    category: 'Group Functions: Row Counting',
    title: 'Task 35: Headcount for Department 50',
    desc: 'Count the total number of employee records belonging to department 50, including any null or duplicate entries.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+count\s*\(\s*\*\s*\)\s+from\s+employees\s+where\s+department_id\s*=\s*50/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>SELECT COUNT(*) FROM employees WHERE department_id = 50;</code>' };
    }
  },
  {
    id: 36,
    moduleId: 'module5',
    category: 'Group Functions: Non-Null Counting',
    title: 'Task 36: Tally Active Commission Earners',
    desc: 'Count how many employees in department 80 actually earn a commission (excluding any with null commission).',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+count\s*\(\s*commission_pct\s*\)\s+from\s+employees\s+where\s+department_id\s*=\s*80/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use <code>COUNT(commission_pct)</code> with <code>WHERE department_id = 80</code>.' };
    }
  },
  {
    id: 37,
    moduleId: 'module5',
    category: 'Group Functions: Distinct Counting',
    title: 'Task 37: Count Active Operational Departments',
    desc: 'Determine how many different distinct department IDs are currently assigned to employees.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+count\s*\(\s*distinct\s+department_id\s*\)\s+from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>SELECT COUNT(DISTINCT department_id) FROM employees;</code>' };
    }
  },
  {
    id: 38,
    moduleId: 'module5',
    category: 'Group Functions: NVL Substitution',
    title: 'Task 38: Real Commission Average with Null Treatment',
    desc: 'Write a query that displays two calculations: 1) the average commission percentage among commission earners only; and 2) the true average commission across all company employees by treating null commissions as 0.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasAvg = /avg\s*\(\s*commission_pct\s*\)/i.test(clean);
      const hasNvl = /avg\s*\(\s*nvl\s*\(\s*commission_pct\s*,\s*0\s*\)\s*\)/i.test(clean);
      if (hasAvg && hasNvl && /from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Compare <code>AVG(commission_pct)</code> against <code>AVG(NVL(commission_pct, 0))</code>.' };
    }
  },
  {
    id: 39,
    moduleId: 'module5',
    category: 'GROUP BY: Single Column',
    title: 'Task 39: Group Salaries by Department',
    desc: 'Calculate the average employee salary grouped by department ID.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+department_id\s*,\s*avg\s*\(\s*salary\s*\)\s+from\s+employees\s+group\s+by\s+department_id/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Use: <code>SELECT department_id, AVG(salary) FROM employees GROUP BY department_id;</code>' };
    }
  },
  {
    id: 40,
    moduleId: 'module5',
    category: 'GROUP BY: Multi-Column',
    title: 'Task 40: Multi-Level Partitioning by Department and Role',
    desc: 'Show the average salary broken down by both department ID and job role, ordered by department ID.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasSelect = /select\s+department_id\s*,\s*job_id\s*,\s*avg\s*\(\s*salary\s*\)\s+from\s+employees/i.test(clean);
      const hasGroup = /group\s+by\s+department_id\s*,\s*job_id/i.test(clean);
      const hasOrder = /order\s+by\s+department_id/i.test(clean);
      if (hasSelect && hasGroup && hasOrder) return { ok: true };
      return { ok: false, msg: 'Group by both columns: <code>GROUP BY department_id, job_id ORDER BY department_id;</code>' };
    }
  },
  {
    id: 41,
    moduleId: 'module5',
    category: 'HAVING: Group Filtering',
    title: 'Task 41: Filter Departments by Maximum Salary Threshold',
    desc: 'Show department IDs and their highest salary earned, restricting results to departments where that maximum salary exceeds 10,000.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasSelect = /select\s+department_id\s*,\s*max\s*\(\s*salary\s*\)\s+from\s+employees/i.test(clean);
      const hasGroup = /group\s+by\s+department_id/i.test(clean);
      const hasHaving = /having\s+max\s*\(\s*salary\s*\)\s*>\s*10000/i.test(clean);
      if (hasSelect && hasGroup && hasHaving) return { ok: true };
      return { ok: false, msg: 'Filter aggregate results with: <code>HAVING MAX(salary) &gt; 10000</code>' };
    }
  },
  {
    id: 42,
    moduleId: 'module5',
    category: 'Group Functions: Nesting',
    title: 'Task 42: Highest Departmental Salary Average',
    desc: 'Find the single highest average salary figure across all company departments.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+max\s*\(\s*avg\s*\(\s*salary\s*\)\s*\)\s+from\s+employees\s+group\s+by\s+department_id/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Nest group functions: <code>SELECT MAX(AVG(salary)) FROM employees GROUP BY department_id;</code>' };
    }
  },

  // --- PRACTICAL EXAM SYNTHESIS MIXES (8 tasks = 16% weight) ---
  {
    id: 43,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 1',
    title: 'Exam Challenge 1: Construct Prescription Entity with Composite FK',
    desc: '<strong>[Weight: 2%]</strong> Implement the <strong>Prescription</strong> table from the Pharmacy ERD. Include primary key <code>pre_id NUMBER PRIMARY KEY</code>, <code>pre_date DATE</code>, <code>quantity NUMBER</code>, <code>patient_ssn NUMBER</code>, <code>doctor_dssn NUMBER</code>, <code>pharmacy_name VARCHAR2(100)</code>, <code>drug_trade_name VARCHAR2(100)</code>, <code>drug_cname VARCHAR2(100)</code>, and define the table-level composite foreign key constraint named <code>fk_presc_drug</code> linking <code>(drug_trade_name, drug_cname)</code> to <code>Drug(trade_name, cname)</code>.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      const hasTable = /create\s+table\s+prescription\b/i.test(clean);
      const hasPK = /pre_id\s+number\s+primary\s+key/i.test(clean);
      const hasCompositeFK = /constraint\s+fk_presc_drug\s+foreign\s+key\s*\(\s*drug_trade_name\s*,\s*drug_cname\s*\)\s+references\s+drug\s*\(\s*trade_name\s*,\s*cname\s*\)/i.test(clean);
      if (hasTable && hasPK && hasCompositeFK) return { ok: true };
      return { ok: false, msg: 'Ensure composite FK constraint is defined: <code>CONSTRAINT fk_presc_drug FOREIGN KEY (drug_trade_name, drug_cname) REFERENCES Drug(trade_name, cname)</code>.' };
    }
  },
  {
    id: 44,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 2',
    title: 'Exam Challenge 2: Ingest Valid Prescription Record',
    desc: '<strong>[Weight: 2%]</strong> Insert a complete prescription into <strong>Prescription</strong>: prescription ID 3001, issued on September 21, 2025 (using <code>TO_DATE</code> with format <code>\'YYYY-MM-DD\'</code>), quantity 4, patient SSN 2001, doctor DSSN 1001, pharmacy <code>\'El-Salam Pharmacy - Branch 1\'</code>, drug trade name <code>\'Panadol 500mg\'</code>, and company <code>\'Pharco (1)\'</code>.',
    starter: '',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasInsert = /insert\s+into\s+prescription\s+values/i.test(clean);
      const hasDate = /to_date\s*\(\s*'2025-09-21'\s*,\s*'yyyy-mm-dd'\s*\)/i.test(clean);
      const hasStrings = /'el-salam pharmacy - branch 1'/i.test(clean) && /'panadol 500mg'/i.test(clean) && /'pharco \(1\)'/i.test(clean);
      if (hasInsert && hasDate && hasStrings) return { ok: true };
      return { ok: false, msg: 'Verify parameters and date formatting: <code>TO_DATE(\'2025-09-21\', \'YYYY-MM-DD\')</code>.' };
    }
  },
  {
    id: 45,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 3',
    title: 'Exam Challenge 3: Schema Maintenance & Unique Constraints',
    desc: '<strong>[Weight: 2%]</strong> Write two maintenance statements for table <strong>Doctor</strong>: first add column <code>email VARCHAR2(100)</code>, and second add a table constraint named <code>uq_doctor_name</code> ensuring doctor names are completely unique.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      const hasAdd = /alter\s+table\s+doctor\s+add\s*\(?\s*email\s+varchar2\s*\(\s*100\s*\)\s*\)?/i.test(clean);
      const hasUQ = /alter\s+table\s+doctor\s+add\s+constraint\s+uq_doctor_name\s+unique\s*\(\s*name\s*\)/i.test(clean);
      if (hasAdd && hasUQ) return { ok: true };
      return { ok: false, msg: 'Write: <code>ALTER TABLE Doctor ADD (email VARCHAR2(100));</code> and <code>ALTER TABLE Doctor ADD CONSTRAINT uq_doctor_name UNIQUE (name);</code>' };
    }
  },
  {
    id: 46,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 4',
    title: 'Exam Challenge 4: Staff Compensation Report with Normalized Filtering',
    desc: '<strong>[Weight: 2%]</strong> Show employee ID, uppercase last name aliased as <code>"SURNAME"</code>, and an annual salary figure calculated as <code>12 * (salary + 500)</code> labeled as <code>"Adjusted Compensation"</code>. Filter for workers whose job title contains the word <code>clerk</code> (regardless of casing) and whose basic salary falls between 2,000 and 4,000. Order the final report by adjusted compensation descending.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      const hasSelect = /upper\s*\(\s*last_name\s*\)\s+(as\s+)?\"SURNAME\"/i.test(clean);
      const hasMath = /12\s*\*\s*\(\s*salary\s*\+\s*500\s*\)\s+(as\s+)?\"Adjusted Compensation\"/i.test(clean);
      const hasWhere = /where\s+lower\s*\(\s*job_id\s*\)\s+like\s+'%clerk%'/i.test(clean) && /salary\s+between\s+2000\s+and\s+4000/i.test(clean);
      const hasOrder = /order\s+by\s+\"Adjusted Compensation\"\s+desc/i.test(clean);
      if (hasSelect && hasMath && hasWhere && hasOrder) return { ok: true };
      return { ok: false, msg: 'Check LOWER(job_id) LIKE \'%clerk%\', BETWEEN 2000 AND 4000, and ORDER BY "Adjusted Compensation" DESC.' };
    }
  },
  {
    id: 47,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 5',
    title: 'Exam Challenge 5: Reverse String Indexing, Padding & Remainder',
    desc: '<strong>[Weight: 2%]</strong> For staff in departments 50 or 80, display their last name left-padded to 15 characters with dashes (-), the position of the letter \'A\' found searching backwards from the end of their email address, and the remainder of their salary divided by 1000 labeled as <code>"Remainder"</code>.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      const hasLpad = /lpad\s*\(\s*last_name\s*,\s*15\s*,\s*'-'\s*\)/i.test(clean);
      const hasInstr = /instr\s*\(\s*email\s*,\s*'a'\s*,\s*-1\s*\)/i.test(clean);
      const hasMod = /mod\s*\(\s*salary\s*,\s*1000\s*\)\s+(as\s+)?\"Remainder\"/i.test(clean);
      const hasIn = /department_id\s+in\s*\(\s*50\s*,\s*80\s*\)/i.test(clean);
      if (hasLpad && hasInstr && hasMod && hasIn) return { ok: true };
      return { ok: false, msg: 'Use LPAD(last_name, 15, \'-\'), INSTR(email, \'A\', -1), MOD(salary, 1000), and WHERE department_id IN (50, 80).' };
    }
  },
  {
    id: 48,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 6',
    title: 'Exam Challenge 6: Career Milestones & Date Projections',
    desc: '<strong>[Weight: 2%]</strong> For all employees who receive a commission, display their last name, their rounded total months of company tenure as <code>"Tenure Months"</code>, the date exactly 6 months after they were hired labeled as <code>"Review Date"</code>, and the final calendar day of their hire month labeled as <code>"End of Month"</code>.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      const hasRound = /round\s*\(\s*months_between\s*\(\s*sysdate\s*,\s*hire_date\s*\)\s*,\s*0\s*\)\s+(as\s+)?\"Tenure Months\"/i.test(clean);
      const hasAdd = /add_months\s*\(\s*hire_date\s*,\s*6\s*\)\s+(as\s+)?\"Review Date\"/i.test(clean);
      const hasLast = /last_day\s*\(\s*hire_date\s*\)\s+(as\s+)?\"End of Month\"/i.test(clean);
      const hasNull = /commission_pct\s+is\s+not\s+null/i.test(clean);
      if (hasRound && hasAdd && hasLast && hasNull) return { ok: true };
      return { ok: false, msg: 'Use ROUND(MONTHS_BETWEEN(SYSDATE, hire_date), 0), ADD_MONTHS(hire_date, 6), and LAST_DAY(hire_date).' };
    }
  },
  {
    id: 49,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 7',
    title: 'Exam Challenge 7: Departmental Payroll Threshold Analysis',
    desc: '<strong>[Weight: 2%]</strong> Query job IDs and total payroll (sum of salaries aliased as <code>PayRoll</code>) from employees. Exclude any non-sales rep roles (job IDs ending with <code>REP</code>), group the records by job title, restrict to job groups where total expenditure exceeds 13,000, and sort results by total payroll ascending.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      const hasSelect = /select\s+job_id\s*,\s*sum\s*\(\s*salary\s*\)\s+(as\s+)?payroll\s+from\s+employees/i.test(clean);
      const hasWhere = /where\s+job_id\s+not\s+like\s+'%rep'/i.test(clean);
      const hasGroup = /group\s+by\s+job_id/i.test(clean);
      const hasHaving = /having\s+sum\s*\(\s*salary\s*\)\s*>\s*13000/i.test(clean);
      const hasOrder = /order\s+by\s+sum\s*\(\s*salary\s*\)/i.test(clean);
      if (hasSelect && hasWhere && hasGroup && hasHaving && hasOrder) return { ok: true };
      return { ok: false, msg: 'Structure with WHERE job_id NOT LIKE \'%REP\', GROUP BY job_id, HAVING SUM(salary) &gt; 13000, and ORDER BY SUM(salary).' };
    }
  },
  {
    id: 50,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 8',
    title: 'Exam Challenge 8: Group Volume & Comprehensive Commission Metrics',
    desc: '<strong>[Weight: 2%]</strong> Show department IDs, total staff count labeled as <code>"Total Staff"</code>, and true average commission (substituting 0 for null commissions) labeled as <code>"Average Commission"</code>. Group by department ID and filter for departments that employ at least 5 staff and have an overall average commission greater than 0. Sort the output by average commission descending.',
    starter: '',
    validate: (code) => {
      const clean = code.trim();
      const hasSelect = /select\s+department_id\s*,\s*count\s*\(\s*\*\s*\)\s+(as\s+)?\"Total Staff\"\s*,\s*avg\s*\(\s*nvl\s*\(\s*commission_pct\s*,\s*0\s*\)\s*\)\s+(as\s+)?\"Average Commission\"\s+from\s+employees/i.test(clean);
      const hasGroup = /group\s+by\s+department_id/i.test(clean);
      const hasHaving = /having\s+count\s*\(\s*\*\s*\)\s*>=\s*5\s+and\s+avg\s*\(\s*nvl\s*\(\s*commission_pct\s*,\s*0\s*\)\s*\)\s*>\s*0/i.test(clean);
      const hasOrder = /order\s+by\s+\"Average Commission\"\s+desc/i.test(clean);
      if (hasSelect && hasGroup && hasHaving && hasOrder) return { ok: true };
      return { ok: false, msg: 'Include COUNT(*), AVG(NVL(commission_pct, 0)), HAVING COUNT(*) &gt;= 5 AND AVG(NVL(commission_pct, 0)) &gt; 0, and ORDER BY "Average Commission" DESC.' };
    }
  }
];

// 5. Render Tasks into the Interactive Arena
function renderTasks() {
  const container = document.getElementById('tasks-container');
  if (!container) return;

  const filtered = tasksDatabase.filter(t => {
    if (activeLabFilter === 'all') return true;
    if (activeLabFilter === 'exam') return t.moduleId === 'exam';
    return t.moduleId === activeLabFilter;
  });

  container.innerHTML = '';

  filtered.forEach(t => {
    const isDone = completedTasks.has(t.id);
    const card = document.createElement('div');
    card.className = `task-card ${isDone ? 'completed' : ''}`;
    card.id = `task-card-${t.id}`;

    card.innerHTML = `
      <div class="task-card-header">
        <div>
          <span class="task-category">${t.category}</span>
          <h3 class="task-title">${t.title}</h3>
        </div>
        <span class="task-status-badge ${isDone ? 'badge-success' : 'badge-pending'}" id="status-badge-${t.id}">
          ${isDone ? '✓ Solved' : 'Pending'}
        </span>
      </div>
      <p class="task-desc">${t.desc}</p>
      <div class="editor-wrapper">
        <textarea id="editor-${t.id}" class="sql-textarea" rows="4" spellcheck="false" placeholder="-- Type your Oracle SQL statement here...">${t.starter}</textarea>
        <div class="editor-actions">
          <button class="btn-run" onclick="executeTask(${t.id})">▶ Execute SQL</button>
          <button class="btn-reset" onclick="resetTask(${t.id})">↺ Reset</button>
        </div>
      </div>
      <div id="feedback-${t.id}" class="task-feedback" style="display: none;"></div>
    `;

    container.appendChild(card);
  });

  updateProgressUI();
}

function executeTask(id) {
  const task = tasksDatabase.find(t => t.id === id);
  if (!task) return;

  const editor = document.getElementById(`editor-${id}`);
  const feedback = document.getElementById(`feedback-${id}`);
  const badge = document.getElementById(`status-badge-${id}`);
  const card = document.getElementById(`task-card-${id}`);

  if (!editor || !feedback) return;

  const userCode = editor.value;
  const result = task.validate(userCode);

  feedback.style.display = 'block';

  if (result.ok) {
    feedback.className = 'task-feedback feedback-success';
    feedback.innerHTML = `<strong>✓ Perfect Execution!</strong> Statement verified and complies with Oracle Database standards.`;
    completedTasks.add(id);
    saveProgress();

    if (badge) {
      badge.className = 'task-status-badge badge-success';
      badge.textContent = '✓ Solved';
    }
    if (card) {
      card.classList.add('completed');
    }
  } else {
    feedback.className = 'task-feedback feedback-error';
    feedback.innerHTML = `<strong>✗ Execution Check:</strong> ${result.msg}`;
  }
}

function resetTask(id) {
  const task = tasksDatabase.find(t => t.id === id);
  if (!task) return;

  const editor = document.getElementById(`editor-${id}`);
  const feedback = document.getElementById(`feedback-${id}`);
  const badge = document.getElementById(`status-badge-${id}`);
  const card = document.getElementById(`task-card-${id}`);

  if (editor) editor.value = task.starter;
  if (feedback) {
    feedback.style.display = 'none';
    feedback.innerHTML = '';
  }
  completedTasks.delete(id);
  saveProgress();

  if (badge) {
    badge.className = 'task-status-badge badge-pending';
    badge.textContent = 'Pending';
  }
  if (card) {
    card.classList.remove('completed');
  }
}

// 6. Initialization
document.addEventListener('DOMContentLoaded', () => {
  // Initialize theme
  applyCurrentTheme();

  // Attach theme toggle listener
  const toggleBtn = document.getElementById('theme-toggle-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }

  // Render initial tasks
  renderTasks();
});
