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
    title: 'Task 1: Connect as Database Administrator',
    desc: 'Write the command to connect to the Oracle database session under the administrative user <code>system</code> with password <code>manager123</code>.',
    starter: 'CONNECT ',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^connect\s+system\/manager123$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected command: <code>CONNECT system/manager123;</code>' };
    }
  },
  {
    id: 2,
    moduleId: 'module1',
    category: 'DDL: Account Lifecycle',
    title: 'Task 2: Unlock Account & Set Password',
    desc: 'Write the DDL statement to reset the password of user <code>hr</code> to <code>hr</code> and unlock the account.',
    starter: 'ALTER USER hr IDENTIFIED BY ',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^alter\s+user\s+hr\s+identified\s+by\s+hr\s+account\s+unlock$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Ensure syntax is <code>ALTER USER hr IDENTIFIED BY hr ACCOUNT UNLOCK;</code>' };
    }
  },
  {
    id: 3,
    moduleId: 'module1',
    category: 'DDL: User Provisioning',
    title: 'Task 3: Provision Pharmacy User & Grant DBA',
    desc: 'Write the two statements to create user <code>Pharmacy</code> identified by password <code>pharmacy</code> and grant the <code>DBA</code> role.',
    starter: 'CREATE USER Pharmacy IDENTIFIED BY pharmacy;\nGRANT ',
    validate: (code) => {
      const clean = code.trim().replace(/;+$/, '');
      const hasCreate = /create\s+user\s+pharmacy\s+identified\s+by\s+pharmacy/i.test(clean);
      const hasGrant = /grant\s+dba\s+to\s+pharmacy/i.test(clean);
      if (hasCreate && hasGrant) return { ok: true };
      return { ok: false, msg: 'Must include <code>CREATE USER Pharmacy IDENTIFIED BY pharmacy;</code> and <code>GRANT DBA TO Pharmacy;</code>' };
    }
  },
  {
    id: 4,
    moduleId: 'module1',
    category: 'DDL: Drop User',
    title: 'Task 4: Drop Schema with CASCADE',
    desc: 'Write the administrative statement to drop user <code>Section1</code> along with all owned database objects.',
    starter: 'DROP USER ',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^drop\s+user\s+section1\s+cascade$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>DROP USER Section1 CASCADE;</code>' };
    }
  },
  {
    id: 5,
    moduleId: 'module1',
    category: 'DDL: CREATE TABLE & DEFAULT',
    title: 'Task 5: Department Table with DEFAULT SYSDATE',
    desc: 'Create table <code>dept</code> with <code>deptno NUMBER(2)</code>, <code>dname VARCHAR2(14)</code>, <code>loc VARCHAR2(13)</code>, and <code>create_date DATE DEFAULT SYSDATE</code>.',
    starter: 'CREATE TABLE dept (\n    deptno NUMBER(2),\n    dname VARCHAR2(14),\n    loc VARCHAR2(13),\n    create_date DATE DEFAULT SYSDATE\n);',
    validate: (code) => {
      const clean = code.trim();
      if (/create\s+table\s+dept\b/i.test(clean) && /deptno\s+number\s*\(\s*2\s*\)/i.test(clean) && /dname\s+varchar2\s*\(\s*14\s*\)/i.test(clean) && /create_date\s+date\s+default\s+sysdate/i.test(clean)) {
        return { ok: true };
      }
      return { ok: false, msg: 'Ensure all 4 columns are declared correctly with <code>DATE DEFAULT SYSDATE</code>.' };
    }
  },
  {
    id: 6,
    moduleId: 'module1',
    category: 'DDL: Pharmacy ERD Schema',
    title: 'Task 6: Drug Table with Composite Primary Key',
    desc: 'Create table <code>Drug</code> with <code>trade_name VARCHAR2(100)</code>, <code>formula VARCHAR2(100)</code>, <code>cname VARCHAR2(100)</code>, a composite table-level primary key on <code>(trade_name, cname)</code>, and foreign key <code>fk_drug_company</code> on <code>cname</code> referencing <code>Pharm_Company(cname)</code>.',
    starter: 'CREATE TABLE Drug (\n    trade_name VARCHAR2(100),\n    formula VARCHAR2(100),\n    cname VARCHAR2(100),\n    PRIMARY KEY (trade_name, cname),\n    CONSTRAINT fk_drug_company FOREIGN KEY (cname) REFERENCES Pharm_Company(cname)\n);',
    validate: (code) => {
      const clean = code.trim();
      const hasTable = /create\s+table\s+drug\b/i.test(clean);
      const hasPK = /primary\s+key\s*\(\s*trade_name\s*,\s*cname\s*\)/i.test(clean);
      const hasFK = /constraint\s+fk_drug_company\s+foreign\s+key\s*\(\s*cname\s*\)\s+references\s+pharm_company\s*\(\s*cname\s*\)/i.test(clean);
      if (hasTable && hasPK && hasFK) return { ok: true };
      return { ok: false, msg: 'Check table name, composite PK <code>(trade_name, cname)</code>, and foreign key constraint <code>fk_drug_company</code>.' };
    }
  },
  {
    id: 7,
    moduleId: 'module1',
    category: 'DDL: ALTER TABLE Add & Constraints',
    title: 'Task 7: ALTER TABLE - Add Column & Check Constraint',
    desc: 'Write the statement to alter <code>Patient</code> to add constraint <code>chk_age</code> requiring <code>(age >= 0 AND age <= 120)</code>.',
    starter: 'ALTER TABLE Patient ADD CONSTRAINT chk_age CHECK (',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/alter\s+table\s+patient\s+add\s+constraint\s+chk_age\s+check\s*\(\s*age\s*>=\s*0\s+and\s+age\s*<=\s*120\s*\)/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>ALTER TABLE Patient ADD CONSTRAINT chk_age CHECK (age &gt;= 0 AND age &lt;= 120);</code>' };
    }
  },
  {
    id: 8,
    moduleId: 'module1',
    category: 'DDL: DROP Constraints & Cascade',
    title: 'Task 8: DROP TABLE with CASCADE CONSTRAINTS',
    desc: 'Write the statement to drop the <code>Prescription</code> table and automatically drop all referential integrity constraints that refer to its primary and unique keys.',
    starter: 'DROP TABLE Prescription ',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^drop\s+table\s+prescription\s+cascade\s+constraints$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>DROP TABLE Prescription CASCADE CONSTRAINTS;</code>' };
    }
  },

  // --- MODULE 2: BASIC DATA RETRIEVAL (6 tasks) ---
  {
    id: 9,
    moduleId: 'module2',
    category: 'DML: Ingestion & Inspection',
    title: 'Task 9: Describe Table Structure with DESC',
    desc: 'Write the SQL*Plus command to describe the structure of the <code>departments</code> table.',
    starter: 'DESC ',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^(desc|describe)\s+departments$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>DESC departments;</code> or <code>DESCRIBE departments;</code>' };
    }
  },
  {
    id: 10,
    moduleId: 'module2',
    category: 'DML: Arithmetic & Aliases',
    title: 'Task 10: Projection with Arithmetic & Quoted Alias',
    desc: 'Select <code>last_name</code>, <code>salary</code>, and an annual compensation calculated as <code>12 * salary + 100</code> with the case-sensitive column alias <code>"Annual Compensation"</code> from <code>employees</code>.',
    starter: 'SELECT last_name, salary, ',
    validate: (code) => {
      const clean = code.trim();
      const hasSelect = /select\s+last_name\s*,\s*salary\s*,\s*12\s*\*\s*salary\s*\+\s*100\s+(as\s+)?\"Annual Compensation\"/i.test(clean);
      const hasFrom = /from\s+employees/i.test(clean);
      if (hasSelect && hasFrom) return { ok: true };
      return { ok: false, msg: 'Ensure calculation is <code>12 * salary + 100</code> and alias is double-quoted <code>"Annual Compensation"</code>.' };
    }
  },
  {
    id: 11,
    moduleId: 'module2',
    category: 'DML: Concatenation Operator',
    title: 'Task 11: Concatenation Operator (||) with Literals',
    desc: 'Select <code>first_name</code> concatenated with a space and <code>last_name</code>, followed by the literal <code>\' is a \'</code> and <code>job_id</code>, aliased as <code>"Employee Details"</code> from <code>employees</code>.',
    starter: 'SELECT first_name || \' \' || last_name || \' is a \' || job_id AS "Employee Details" FROM employees;',
    validate: (code) => {
      const clean = code.trim();
      if (/select\s+first_name\s*\|\|\s*' '\s*\|\|\s*last_name\s*\|\|\s*' is a '\s*\|\|\s*job_id\s+(as\s+)?\"Employee Details\"\s+from\s+employees/i.test(clean)) {
        return { ok: true };
      }
      return { ok: false, msg: 'Check concatenation pipes (<code>||</code>), literals, and double-quoted alias <code>"Employee Details"</code>.' };
    }
  },
  {
    id: 12,
    moduleId: 'module2',
    category: 'DML: Alternative Quote Operator',
    title: 'Task 12: Alternative Quoting Operator q\'[]\'',
    desc: 'Select <code>department_name || q\'[ Department\'s Manager Id: ]\' || manager_id</code> aliased as <code>"Department Info"</code> from <code>departments</code>.',
    starter: 'SELECT department_name || q\'[ Department\'s Manager Id: ]\' || manager_id AS "Department Info" FROM departments;',
    validate: (code) => {
      const clean = code.trim();
      if (/select\s+department_name\s*\|\|\s*q'\[\s*Department's\s+Manager\s+Id:\s*\]'\s*\|\|\s*manager_id\s+(as\s+)?\"Department Info\"\s+from\s+departments/i.test(clean)) {
        return { ok: true };
      }
      return { ok: false, msg: 'Ensure you use the <code>q\'[...]\'</code> quote delimiter operator exactly as shown in Chapter 1.' };
    }
  },
  {
    id: 13,
    moduleId: 'module2',
    category: 'DML: Duplicate Elimination',
    title: 'Task 13: Suppress Duplicates with DISTINCT',
    desc: 'Write a query to retrieve all unique, distinct <code>department_id</code> values from the <code>employees</code> table.',
    starter: 'SELECT DISTINCT ',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^select\s+distinct\s+department_id\s+from\s+employees$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT DISTINCT department_id FROM employees;</code>' };
    }
  },
  {
    id: 14,
    moduleId: 'module2',
    category: 'DML: Multi-Column DISTINCT',
    title: 'Task 14: Distinct Combination of Department & Job',
    desc: 'Write a query to return every distinct combination of <code>department_id</code> and <code>job_id</code> from <code>employees</code>.',
    starter: 'SELECT DISTINCT department_id, job_id FROM employees;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/^select\s+distinct\s+department_id\s*,\s*job_id\s+from\s+employees$/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT DISTINCT department_id, job_id FROM employees;</code>' };
    }
  },

  // --- MODULE 3: RESTRICTING & SORTING (7 tasks) ---
  {
    id: 15,
    moduleId: 'module3',
    category: 'DML: Range Filtering',
    title: 'Task 15: Range Evaluation with BETWEEN',
    desc: 'Select <code>last_name</code> and <code>salary</code> from <code>employees</code> where <code>salary</code> is between 2500 and 3500 inclusive.',
    starter: 'SELECT last_name, salary FROM employees WHERE salary BETWEEN 2500 AND 3500;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+last_name\s*,\s*salary\s+from\s+employees\s+where\s+salary\s+between\s+2500\s+and\s+3500/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>WHERE salary BETWEEN 2500 AND 3500</code>' };
    }
  },
  {
    id: 16,
    moduleId: 'module3',
    category: 'DML: Set Membership',
    title: 'Task 16: Membership Evaluation with IN',
    desc: 'Select <code>employee_id</code>, <code>last_name</code>, <code>salary</code>, and <code>manager_id</code> from <code>employees</code> where <code>manager_id</code> is in <code>(100, 101, 201)</code>.',
    starter: 'SELECT employee_id, last_name, salary, manager_id FROM employees WHERE manager_id IN (100, 101, 201);',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+employee_id\s*,\s*last_name\s*,\s*salary\s*,\s*manager_id\s+from\s+employees\s+where\s+manager_id\s+in\s*\(\s*100\s*,\s*101\s*,\s*201\s*\)/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>WHERE manager_id IN (100, 101, 201)</code>' };
    }
  },
  {
    id: 17,
    moduleId: 'module3',
    category: 'DML: Wildcards & Pattern Matching',
    title: 'Task 17: Pattern Matching with LIKE & Underscore',
    desc: 'Select <code>last_name</code> from <code>employees</code> where the second character of <code>last_name</code> is the letter <code>\'o\'</code>.',
    starter: 'SELECT last_name FROM employees WHERE last_name LIKE \'_o%\';',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+last_name\s+from\s+employees\s+where\s+last_name\s+like\s+'_o%'/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>WHERE last_name LIKE \'_o%\'</code>' };
    }
  },
  {
    id: 18,
    moduleId: 'module3',
    category: 'DML: Escape Identifier',
    title: 'Task 18: Escaping Wildcard Characters with ESCAPE',
    desc: 'Select <code>employee_id</code>, <code>last_name</code>, and <code>job_id</code> from <code>employees</code> where <code>job_id</code> contains the exact substring <code>\'SA_\'</code> using the escape identifier <code>\'\\\'</code>.',
    starter: 'SELECT employee_id, last_name, job_id FROM employees WHERE job_id LIKE \'%SA\\_%\' ESCAPE \'\\\';',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+employee_id\s*,\s*last_name\s*,\s*job_id\s+from\s+employees\s+where\s+job_id\s+like\s+'%sa\\_%'\s+escape\s+'\\'/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Ensure you write: <code>WHERE job_id LIKE \'%SA\\_%\' ESCAPE \'\\\'</code>' };
    }
  },
  {
    id: 19,
    moduleId: 'module3',
    category: 'DML: Null Verification',
    title: 'Task 19: Null Testing with IS NULL',
    desc: 'Select <code>last_name</code> and <code>manager_id</code> from <code>employees</code> where <code>manager_id IS NULL</code>.',
    starter: 'SELECT last_name, manager_id FROM employees WHERE manager_id IS NULL;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+last_name\s*,\s*manager_id\s+from\s+employees\s+where\s+manager_id\s+is\s+null/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>WHERE manager_id IS NULL</code>' };
    }
  },
  {
    id: 20,
    moduleId: 'module3',
    category: 'DML: Sorting & Aliases',
    title: 'Task 20: ORDER BY Multi-Column & Alias',
    desc: 'Select <code>last_name</code>, <code>department_id</code>, and <code>salary * 12 annsal</code> from <code>employees</code>, ordered by <code>department_id ASC</code> and <code>annsal DESC</code>.',
    starter: 'SELECT last_name, department_id, salary * 12 annsal FROM employees ORDER BY department_id ASC, annsal DESC;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+last_name\s*,\s*department_id\s*,\s*salary\s*\*\s*12\s+annsal\s+from\s+employees\s+order\s+by\s+department_id(\s+asc)?\s*,\s*annsal\s+desc/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>ORDER BY department_id ASC, annsal DESC</code>' };
    }
  },
  {
    id: 21,
    moduleId: 'module3',
    category: 'SQL*Plus Substitution',
    title: 'Task 21: Runtime Substitution & Session DEFINE',
    desc: 'Write the SQL*Plus query using substitution variable <code>&dept_id</code> to prompt for a department number when filtering <code>employees</code> on <code>department_id</code>.',
    starter: 'SELECT employee_id, last_name, salary FROM employees WHERE department_id = &dept_id;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+employee_id\s*,\s*last_name\s*,\s*salary\s+from\s+employees\s+where\s+department_id\s*=\s*&dept_id/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected substitution clause: <code>WHERE department_id = &amp;dept_id;</code>' };
    }
  },

  // --- MODULE 4: SINGLE-ROW FUNCTIONS (11 tasks) ---
  {
    id: 22,
    moduleId: 'module4',
    category: 'Functions: Case Conversion',
    title: 'Task 22: Case Normalization with LOWER, UPPER, INITCAP',
    desc: 'Select <code>LOWER(last_name)</code>, <code>UPPER(first_name)</code>, and <code>INITCAP(email)</code> from <code>employees</code>.',
    starter: 'SELECT LOWER(last_name), UPPER(first_name), INITCAP(email) FROM employees;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+lower\s*\(\s*last_name\s*\)\s*,\s*upper\s*\(\s*first_name\s*\)\s*,\s*initcap\s*\(\s*email\s*\)\s+from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Ensure all three case functions are called correctly on their respective columns.' };
    }
  },
  {
    id: 23,
    moduleId: 'module4',
    category: 'Functions: String Joining',
    title: 'Task 23: Join Strings with CONCAT',
    desc: 'Write a query to concatenate <code>\'Oracle\'</code> and <code>\'Database\'</code> using the <code>CONCAT</code> function from <code>dual</code>.',
    starter: 'SELECT CONCAT(\'Oracle\', \'Database\') FROM dual;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+concat\s*\(\s*'oracle'\s*,\s*'database'\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT CONCAT(\'Oracle\', \'Database\') FROM dual;</code>' };
    }
  },
  {
    id: 24,
    moduleId: 'module4',
    category: 'Functions: Substrings',
    title: 'Task 24: SUBSTR with Positive & Negative Indices',
    desc: 'From <code>dual</code>, select <code>SUBSTR(\'HelloWorld\', 1, 5)</code> and <code>SUBSTR(\'HelloWorld\', -5, 5)</code>.',
    starter: 'SELECT SUBSTR(\'HelloWorld\', 1, 5), SUBSTR(\'HelloWorld\', -5, 5) FROM dual;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+substr\s*\(\s*'helloworld'\s*,\s*1\s*,\s*5\s*\)\s*,\s*substr\s*\(\s*'helloworld'\s*,\s*-5\s*,\s*5\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Ensure positive index (1, 5) and negative index (-5, 5) are both tested from dual.' };
    }
  },
  {
    id: 25,
    moduleId: 'module4',
    category: 'Functions: String Length',
    title: 'Task 25: Character Count with LENGTH',
    desc: 'Select <code>last_name</code> and its character length using <code>LENGTH(last_name)</code> from <code>employees</code>.',
    starter: 'SELECT last_name, LENGTH(last_name) FROM employees;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+last_name\s*,\s*length\s*\(\s*last_name\s*\)\s+from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT last_name, LENGTH(last_name) FROM employees;</code>' };
    }
  },
  {
    id: 26,
    moduleId: 'module4',
    category: 'Functions: Substring Position',
    title: 'Task 26: Substring Search with INSTR (Negative Index)',
    desc: 'Use <code>INSTR</code> to search backward for the word <code>\'test\'</code> in <code>\'test_app_test\'</code> starting from the last character (start index <code>-1</code>) from <code>dual</code>.',
    starter: 'SELECT INSTR(\'test_app_test\', \'test\', -1) FROM dual;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+instr\s*\(\s*'test_app_test'\s*,\s*'test'\s*,\s*-1\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT INSTR(\'test_app_test\', \'test\', -1) FROM dual;</code>' };
    }
  },
  {
    id: 27,
    moduleId: 'module4',
    category: 'Functions: Padding',
    title: 'Task 27: Left and Right Padding with LPAD and RPAD',
    desc: 'Select <code>LPAD(salary, 10, \'*\')</code> and <code>RPAD(salary, 10, \'*\')</code> from <code>employees</code>.',
    starter: 'SELECT LPAD(salary, 10, \'*\'), RPAD(salary, 10, \'*\') FROM employees;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+lpad\s*\(\s*salary\s*,\s*10\s*,\s*'\*'\s*\)\s*,\s*rpad\s*\(\s*salary\s*,\s*10\s*,\s*'\*'\s*\)\s+from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT LPAD(salary, 10, \'*\'), RPAD(salary, 10, \'*\') FROM employees;</code>' };
    }
  },
  {
    id: 28,
    moduleId: 'module4',
    category: 'Functions: String Substitution',
    title: 'Task 28: Pattern Replacement with REPLACE',
    desc: 'Write a query using <code>REPLACE</code> to substitute the substring <code>\'J\'</code> with <code>\'BL\'</code> in the string <code>\'JACK and JUE\'</code> from <code>dual</code>.',
    starter: 'SELECT REPLACE(\'JACK and JUE\', \'J\', \'BL\') FROM dual;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+replace\s*\(\s*'jack and jue'\s*,\s*'j'\s*,\s*'bl'\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT REPLACE(\'JACK and JUE\', \'J\', \'BL\') FROM dual;</code>' };
    }
  },
  {
    id: 29,
    moduleId: 'module4',
    category: 'Functions: Character Trimming',
    title: 'Task 29: Strip Characters with TRIM',
    desc: 'Write a query using <code>TRIM</code> to strip leading and trailing <code>\'H\'</code> characters from <code>\'HelloWorldH\'</code> from <code>dual</code>.',
    starter: 'SELECT TRIM(\'H\' FROM \'HelloWorldH\') FROM dual;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+trim\s*\(\s*'h'\s+from\s+'helloworldh'\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT TRIM(\'H\' FROM \'HelloWorldH\') FROM dual;</code>' };
    }
  },
  {
    id: 30,
    moduleId: 'module4',
    category: 'Functions: Numeric Rounding',
    title: 'Task 30: Numeric ROUND with Positive, Zero & Negative Index',
    desc: 'From <code>dual</code>, select <code>ROUND(45.923, 2)</code>, <code>ROUND(45.923, 0)</code>, and <code>ROUND(45.923, -1)</code>.',
    starter: 'SELECT ROUND(45.923, 2), ROUND(45.923, 0), ROUND(45.923, -1) FROM dual;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+round\s*\(\s*45\.923\s*,\s*2\s*\)\s*,\s*round\s*\(\s*45\.923\s*,\s*0\s*\)\s*,\s*round\s*\(\s*45\.923\s*,\s*-1\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Ensure you test rounding with index 2, 0, and -1.' };
    }
  },
  {
    id: 31,
    moduleId: 'module4',
    category: 'Functions: Numeric Truncation & Modulus',
    title: 'Task 31: Numeric TRUNC & MOD Calculations',
    desc: 'From <code>dual</code>, select <code>TRUNC(45.923, 2)</code> and remainder with <code>MOD(1600, 300)</code>.',
    starter: 'SELECT TRUNC(45.923, 2), MOD(1600, 300) FROM dual;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+trunc\s*\(\s*45\.923\s*,\s*2\s*\)\s*,\s*mod\s*\(\s*1600\s*,\s*300\s*\)\s+from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT TRUNC(45.923, 2), MOD(1600, 300) FROM dual;</code>' };
    }
  },
  {
    id: 32,
    moduleId: 'module4',
    category: 'Functions: Calendar Navigation',
    title: 'Task 32: Calendar Functions & Date Rounding',
    desc: 'Select <code>MONTHS_BETWEEN(\'01-SEP-05\', \'11-JAN-04\')</code>, <code>ADD_MONTHS(\'31-JAN-96\', 8)</code>, and <code>LAST_DAY(\'01-FEB-95\')</code> from <code>dual</code>.',
    starter: 'SELECT MONTHS_BETWEEN(\'01-SEP-05\', \'11-JAN-04\'), ADD_MONTHS(\'31-JAN-96\', 8), LAST_DAY(\'01-FEB-95\') FROM dual;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasMonths = /months_between\s*\(\s*'01-sep-05'\s*,\s*'11-jan-04'\s*\)/i.test(clean);
      const hasAdd = /add_months\s*\(\s*'31-jan-96'\s*,\s*8\s*\)/i.test(clean);
      const hasLast = /last_day\s*\(\s*'01-feb-95'\s*\)/i.test(clean);
      if (hasMonths && hasAdd && hasLast && /from\s+dual/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Ensure MONTHS_BETWEEN, ADD_MONTHS, and LAST_DAY are all executed from dual.' };
    }
  },

  // --- MODULE 5: REPORTING AGGREGATED DATA (10 tasks) ---
  {
    id: 33,
    moduleId: 'module5',
    category: 'Group Functions: Statistical Overview',
    title: 'Task 33: Overview Aggregates (AVG, SUM, MIN, MAX)',
    desc: 'Select <code>AVG(salary)</code>, <code>SUM(salary)</code>, <code>MIN(salary)</code>, and <code>MAX(salary)</code> from <code>employees</code> for employees with <code>job_id LIKE \'%REP\'</code>.',
    starter: 'SELECT AVG(salary), SUM(salary), MIN(salary), MAX(salary) FROM employees WHERE job_id LIKE \'%REP\';',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasFuncs = /avg\s*\(\s*salary\s*\)/i.test(clean) && /sum\s*\(\s*salary\s*\)/i.test(clean) && /min\s*\(\s*salary\s*\)/i.test(clean) && /max\s*\(\s*salary\s*\)/i.test(clean);
      const hasWhere = /where\s+job_id\s+like\s+'%rep'/i.test(clean);
      if (hasFuncs && hasWhere) return { ok: true };
      return { ok: false, msg: 'Check AVG, SUM, MIN, MAX calls and filter <code>WHERE job_id LIKE \'%REP\'</code>.' };
    }
  },
  {
    id: 34,
    moduleId: 'module5',
    category: 'Group Functions: Date & Character',
    title: 'Task 34: MIN & MAX on Dates and Strings',
    desc: 'Select <code>MIN(hire_date)</code>, <code>MAX(hire_date)</code>, <code>MIN(last_name)</code>, and <code>MAX(last_name)</code> from <code>employees</code>.',
    starter: 'SELECT MIN(hire_date), MAX(hire_date), MIN(last_name), MAX(last_name) FROM employees;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasDate = /min\s*\(\s*hire_date\s*\)/i.test(clean) && /max\s*\(\s*hire_date\s*\)/i.test(clean);
      const hasName = /min\s*\(\s*last_name\s*\)/i.test(clean) && /max\s*\(\s*last_name\s*\)/i.test(clean);
      if (hasDate && hasName && /from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Ensure MIN and MAX are called on both hire_date and last_name from employees.' };
    }
  },
  {
    id: 35,
    moduleId: 'module5',
    category: 'Group Functions: Row Counting',
    title: 'Task 35: Universal Row Counting with COUNT(*)',
    desc: 'Write a query to count all rows in <code>employees</code> for <code>department_id = 50</code> using <code>COUNT(*)</code>.',
    starter: 'SELECT COUNT(*) FROM employees WHERE department_id = 50;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+count\s*\(\s*\*\s*\)\s+from\s+employees\s+where\s+department_id\s*=\s*50/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT COUNT(*) FROM employees WHERE department_id = 50;</code>' };
    }
  },
  {
    id: 36,
    moduleId: 'module5',
    category: 'Group Functions: Non-Null Counting',
    title: 'Task 36: Column Counting with COUNT(col)',
    desc: 'Write a query to count the non-null values of <code>commission_pct</code> in <code>employees</code> for <code>department_id = 80</code>.',
    starter: 'SELECT COUNT(commission_pct) FROM employees WHERE department_id = 80;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+count\s*\(\s*commission_pct\s*\)\s+from\s+employees\s+where\s+department_id\s*=\s*80/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT COUNT(commission_pct) FROM employees WHERE department_id = 80;</code>' };
    }
  },
  {
    id: 37,
    moduleId: 'module5',
    category: 'Group Functions: Distinct Counting',
    title: 'Task 37: Distinct Non-Null Count with COUNT(DISTINCT)',
    desc: 'Write a query using <code>COUNT(DISTINCT department_id)</code> to count the number of distinct departments in <code>employees</code>.',
    starter: 'SELECT COUNT(DISTINCT department_id) FROM employees;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+count\s*\(\s*distinct\s+department_id\s*\)\s+from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT COUNT(DISTINCT department_id) FROM employees;</code>' };
    }
  },
  {
    id: 38,
    moduleId: 'module5',
    category: 'Group Functions: NVL Substitution',
    title: 'Task 38: Forcing Null Inclusion with NVL in AVG',
    desc: 'Select <code>AVG(commission_pct)</code> and <code>AVG(NVL(commission_pct, 0))</code> from <code>employees</code> to compare non-null vs. all-row averages.',
    starter: 'SELECT AVG(commission_pct), AVG(NVL(commission_pct, 0)) FROM employees;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasAvg = /avg\s*\(\s*commission_pct\s*\)/i.test(clean);
      const hasNvl = /avg\s*\(\s*nvl\s*\(\s*commission_pct\s*,\s*0\s*\)\s*\)/i.test(clean);
      if (hasAvg && hasNvl && /from\s+employees/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT AVG(commission_pct), AVG(NVL(commission_pct, 0)) FROM employees;</code>' };
    }
  },
  {
    id: 39,
    moduleId: 'module5',
    category: 'GROUP BY: Single Column',
    title: 'Task 39: Single-Column Grouping with GROUP BY',
    desc: 'Write a query to select <code>department_id</code> and <code>AVG(salary)</code> from <code>employees</code> grouped by <code>department_id</code>.',
    starter: 'SELECT department_id, AVG(salary) FROM employees GROUP BY department_id;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+department_id\s*,\s*avg\s*\(\s*salary\s*\)\s+from\s+employees\s+group\s+by\s+department_id/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT department_id, AVG(salary) FROM employees GROUP BY department_id;</code>' };
    }
  },
  {
    id: 40,
    moduleId: 'module5',
    category: 'GROUP BY: Multi-Column',
    title: 'Task 40: Multi-Column Grouping and Sorting',
    desc: 'Select <code>department_id</code>, <code>job_id</code>, and <code>AVG(salary)</code> from <code>employees</code>, grouped by <code>department_id, job_id</code> and ordered by <code>department_id</code>.',
    starter: 'SELECT department_id, job_id, AVG(salary) FROM employees GROUP BY department_id, job_id ORDER BY department_id;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasSelect = /select\s+department_id\s*,\s*job_id\s*,\s*avg\s*\(\s*salary\s*\)\s+from\s+employees/i.test(clean);
      const hasGroup = /group\s+by\s+department_id\s*,\s*job_id/i.test(clean);
      const hasOrder = /order\s+by\s+department_id/i.test(clean);
      if (hasSelect && hasGroup && hasOrder) return { ok: true };
      return { ok: false, msg: 'Ensure columns are in GROUP BY (department_id, job_id) and ORDER BY department_id.' };
    }
  },
  {
    id: 41,
    moduleId: 'module5',
    category: 'HAVING: Group Filtering',
    title: 'Task 41: Restricting Groups with HAVING',
    desc: 'Select <code>department_id</code> and <code>MAX(salary)</code> from <code>employees</code> grouped by <code>department_id</code> having <code>MAX(salary) > 10000</code>.',
    starter: 'SELECT department_id, MAX(salary) FROM employees GROUP BY department_id HAVING MAX(salary) > 10000;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasSelect = /select\s+department_id\s*,\s*max\s*\(\s*salary\s*\)\s+from\s+employees/i.test(clean);
      const hasGroup = /group\s+by\s+department_id/i.test(clean);
      const hasHaving = /having\s+max\s*\(\s*salary\s*\)\s*>\s*10000/i.test(clean);
      if (hasSelect && hasGroup && hasHaving) return { ok: true };
      return { ok: false, msg: 'Ensure HAVING clause checks <code>MAX(salary) &gt; 10000</code> after GROUP BY.' };
    }
  },
  {
    id: 42,
    moduleId: 'module5',
    category: 'Group Functions: Nesting',
    title: 'Task 42: Nesting Group Functions: MAX(AVG(salary))',
    desc: 'Write a query to find the maximum average salary across all departments: <code>MAX(AVG(salary))</code> grouped by <code>department_id</code>.',
    starter: 'SELECT MAX(AVG(salary)) FROM employees GROUP BY department_id;',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      if (/select\s+max\s*\(\s*avg\s*\(\s*salary\s*\)\s*\)\s+from\s+employees\s+group\s+by\s+department_id/i.test(clean)) return { ok: true };
      return { ok: false, msg: 'Expected: <code>SELECT MAX(AVG(salary)) FROM employees GROUP BY department_id;</code>' };
    }
  },

  // --- PRACTICAL EXAM SYNTHESIS MIXES (8 tasks = 16% weight) ---
  {
    id: 43,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 1',
    title: 'Exam Challenge 1: Pharmacy Schema - Complete Prescription DDL',
    desc: '<strong>[Weight: 2%]</strong> Write the DDL statement to create the <code>Prescription</code> table with composite FK: <code>pre_id NUMBER PRIMARY KEY</code>, <code>pre_date DATE</code>, <code>quantity NUMBER</code>, <code>patient_ssn NUMBER</code>, <code>doctor_dssn NUMBER</code>, <code>pharmacy_name VARCHAR2(100)</code>, <code>drug_trade_name VARCHAR2(100)</code>, <code>drug_cname VARCHAR2(100)</code>, and composite foreign key constraint <code>fk_presc_drug FOREIGN KEY (drug_trade_name, drug_cname) REFERENCES Drug(trade_name, cname)</code>.',
    starter: 'CREATE TABLE Prescription (\n    pre_id NUMBER PRIMARY KEY,\n    pre_date DATE,\n    quantity NUMBER,\n    patient_ssn NUMBER,\n    doctor_dssn NUMBER,\n    pharmacy_name VARCHAR2(100),\n    drug_trade_name VARCHAR2(100),\n    drug_cname VARCHAR2(100),\n    CONSTRAINT fk_presc_drug FOREIGN KEY (drug_trade_name, drug_cname) REFERENCES Drug(trade_name, cname)\n);',
    validate: (code) => {
      const clean = code.trim();
      const hasTable = /create\s+table\s+prescription\b/i.test(clean);
      const hasPK = /pre_id\s+number\s+primary\s+key/i.test(clean);
      const hasCompositeFK = /constraint\s+fk_presc_drug\s+foreign\s+key\s*\(\s*drug_trade_name\s*,\s*drug_cname\s*\)\s+references\s+drug\s*\(\s*trade_name\s*,\s*cname\s*\)/i.test(clean);
      if (hasTable && hasPK && hasCompositeFK) return { ok: true };
      return { ok: false, msg: 'Ensure <code>Prescription</code> is defined with all columns and the composite foreign key <code>REFERENCES Drug(trade_name, cname)</code>.' };
    }
  },
  {
    id: 44,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 2',
    title: 'Exam Challenge 2: Pharmacy Sample Ingestion with TO_DATE',
    desc: '<strong>[Weight: 2%]</strong> Write the <code>INSERT INTO Prescription VALUES (...)</code> statement to insert record ID <code>3001</code>, date <code>\'2025-09-21\'</code> formatted via <code>TO_DATE(\'2025-09-21\', \'YYYY-MM-DD\')</code>, quantity <code>4</code>, patient SSN <code>2001</code>, doctor DSSN <code>1001</code>, pharmacy name <code>\'El-Salam Pharmacy - Branch 1\'</code>, drug trade name <code>\'Panadol 500mg\'</code>, and company name <code>\'Pharco (1)\'</code>.',
    starter: 'INSERT INTO Prescription VALUES (\n    3001,\n    TO_DATE(\'2025-09-21\', \'YYYY-MM-DD\'),\n    4,\n    2001,\n    1001,\n    \'El-Salam Pharmacy - Branch 1\',\n    \'Panadol 500mg\',\n    \'Pharco (1)\'\n);',
    validate: (code) => {
      const clean = code.trim().replace(/;$/, '');
      const hasInsert = /insert\s+into\s+prescription\s+values/i.test(clean);
      const hasDate = /to_date\s*\(\s*'2025-09-21'\s*,\s*'yyyy-mm-dd'\s*\)/i.test(clean);
      const hasStrings = /'el-salam pharmacy - branch 1'/i.test(clean) && /'panadol 500mg'/i.test(clean) && /'pharco \(1\)'/i.test(clean);
      if (hasInsert && hasDate && hasStrings) return { ok: true };
      return { ok: false, msg: 'Verify table name, <code>TO_DATE(\'2025-09-21\', \'YYYY-MM-DD\')</code>, and all string parameters.' };
    }
  },
  {
    id: 45,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 3',
    title: 'Exam Challenge 3: Evolutionary Schema Maintenance Script',
    desc: '<strong>[Weight: 2%]</strong> Write the two statements to: 1) Alter table <code>Doctor</code> to add column <code>email VARCHAR2(100)</code>; and 2) Alter table <code>Doctor</code> to add a unique constraint named <code>uq_doctor_name</code> on column <code>(name)</code>.',
    starter: 'ALTER TABLE Doctor ADD (email VARCHAR2(100));\nALTER TABLE Doctor ADD CONSTRAINT uq_doctor_name UNIQUE (name);',
    validate: (code) => {
      const clean = code.trim();
      const hasAdd = /alter\s+table\s+doctor\s+add\s*\(?\s*email\s+varchar2\s*\(\s*100\s*\)\s*\)?/i.test(clean);
      const hasUQ = /alter\s+table\s+doctor\s+add\s+constraint\s+uq_doctor_name\s+unique\s*\(\s*name\s*\)/i.test(clean);
      if (hasAdd && hasUQ) return { ok: true };
      return { ok: false, msg: 'Include both <code>ADD (email VARCHAR2(100))</code> and <code>ADD CONSTRAINT uq_doctor_name UNIQUE (name)</code>.' };
    }
  },
  {
    id: 46,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 4',
    title: 'Exam Challenge 4: Case Normalization, Wildcards & Arithmetic Projection',
    desc: '<strong>[Weight: 2%]</strong> Select <code>employee_id</code>, <code>UPPER(last_name)</code> aliased as <code>"SURNAME"</code>, and annual compensation <code>12 * (salary + 500)</code> aliased as <code>"Adjusted Compensation"</code> from <code>employees</code> where <code>LOWER(job_id) LIKE \'%clerk%\'</code> and <code>salary BETWEEN 2000 AND 4000</code>, ordered by <code>"Adjusted Compensation" DESC</code>.',
    starter: 'SELECT employee_id, UPPER(last_name) AS "SURNAME", 12 * (salary + 500) AS "Adjusted Compensation"\nFROM employees\nWHERE LOWER(job_id) LIKE \'%clerk%\' AND salary BETWEEN 2000 AND 4000\nORDER BY "Adjusted Compensation" DESC;',
    validate: (code) => {
      const clean = code.trim();
      const hasSelect = /upper\s*\(\s*last_name\s*\)\s+(as\s+)?\"SURNAME\"/i.test(clean);
      const hasMath = /12\s*\*\s*\(\s*salary\s*\+\s*500\s*\)\s+(as\s+)?\"Adjusted Compensation\"/i.test(clean);
      const hasWhere = /where\s+lower\s*\(\s*job_id\s*\)\s+like\s+'%clerk%'/i.test(clean) && /salary\s+between\s+2000\s+and\s+4000/i.test(clean);
      const hasOrder = /order\s+by\s+\"Adjusted Compensation\"\s+desc/i.test(clean);
      if (hasSelect && hasMath && hasWhere && hasOrder) return { ok: true };
      return { ok: false, msg: 'Check LOWER(job_id), BETWEEN range, arithmetic precedence, and ORDER BY alias DESC.' };
    }
  },
  {
    id: 47,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 5',
    title: 'Exam Challenge 5: Reverse Position Search (Negative INSTR), Padding & Remainder',
    desc: '<strong>[Weight: 2%]</strong> Write a query from <code>employees</code> selecting <code>LPAD(last_name, 15, \'-\')</code>, <code>INSTR(email, \'A\', -1)</code> (reverse search for \'A\' in email), and <code>MOD(salary, 1000)</code> aliased as <code>"Remainder"</code> for employees whose <code>department_id IN (50, 80)</code>.',
    starter: 'SELECT LPAD(last_name, 15, \'-\'), INSTR(email, \'A\', -1), MOD(salary, 1000) AS "Remainder"\nFROM employees\nWHERE department_id IN (50, 80);',
    validate: (code) => {
      const clean = code.trim();
      const hasLpad = /lpad\s*\(\s*last_name\s*,\s*15\s*,\s*'-'\s*\)/i.test(clean);
      const hasInstr = /instr\s*\(\s*email\s*,\s*'a'\s*,\s*-1\s*\)/i.test(clean);
      const hasMod = /mod\s*\(\s*salary\s*,\s*1000\s*\)\s+(as\s+)?\"Remainder\"/i.test(clean);
      const hasIn = /department_id\s+in\s*\(\s*50\s*,\s*80\s*\)/i.test(clean);
      if (hasLpad && hasInstr && hasMod && hasIn) return { ok: true };
      return { ok: false, msg: 'Verify LPAD(last_name, 15, \'-\'), INSTR(email, \'A\', -1), MOD(salary, 1000), and WHERE department_id IN (50, 80).' };
    }
  },
  {
    id: 48,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 6',
    title: 'Exam Challenge 6: Date Calculations, Tenure & Calendar Navigation',
    desc: '<strong>[Weight: 2%]</strong> Select <code>last_name</code>, <code>ROUND(MONTHS_BETWEEN(SYSDATE, hire_date), 0)</code> aliased as <code>"Tenure Months"</code>, <code>ADD_MONTHS(hire_date, 6)</code> aliased as <code>"Review Date"</code>, and <code>LAST_DAY(hire_date)</code> aliased as <code>"End of Month"</code> from <code>employees</code> where <code>commission_pct IS NOT NULL</code>.',
    starter: 'SELECT last_name, ROUND(MONTHS_BETWEEN(SYSDATE, hire_date), 0) AS "Tenure Months", ADD_MONTHS(hire_date, 6) AS "Review Date", LAST_DAY(hire_date) AS "End of Month"\nFROM employees\nWHERE commission_pct IS NOT NULL;',
    validate: (code) => {
      const clean = code.trim();
      const hasRound = /round\s*\(\s*months_between\s*\(\s*sysdate\s*,\s*hire_date\s*\)\s*,\s*0\s*\)\s+(as\s+)?\"Tenure Months\"/i.test(clean);
      const hasAdd = /add_months\s*\(\s*hire_date\s*,\s*6\s*\)\s+(as\s+)?\"Review Date\"/i.test(clean);
      const hasLast = /last_day\s*\(\s*hire_date\s*\)\s+(as\s+)?\"End of Month\"/i.test(clean);
      const hasNull = /commission_pct\s+is\s+not\s+null/i.test(clean);
      if (hasRound && hasAdd && hasLast && hasNull) return { ok: true };
      return { ok: false, msg: 'Verify ROUND(MONTHS_BETWEEN(...)), ADD_MONTHS(..., 6), LAST_DAY(...), and WHERE commission_pct IS NOT NULL.' };
    }
  },
  {
    id: 49,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 7',
    title: 'Exam Challenge 7: The Complete SQL Lifecycle (WHERE, GROUP BY, HAVING, ORDER BY)',
    desc: '<strong>[Weight: 2%]</strong> Select <code>job_id</code> and <code>SUM(salary)</code> aliased as <code>PayRoll</code> from <code>employees</code> where <code>job_id NOT LIKE \'%REP\'</code>, grouped by <code>job_id</code>, restricted to groups having <code>SUM(salary) > 13000</code>, and ordered by <code>SUM(salary) ASC</code>.',
    starter: 'SELECT job_id, SUM(salary) AS PayRoll\nFROM employees\nWHERE job_id NOT LIKE \'%REP\'\nGROUP BY job_id\nHAVING SUM(salary) > 13000\nORDER BY SUM(salary);',
    validate: (code) => {
      const clean = code.trim();
      const hasSelect = /select\s+job_id\s*,\s*sum\s*\(\s*salary\s*\)\s+(as\s+)?payroll\s+from\s+employees/i.test(clean);
      const hasWhere = /where\s+job_id\s+not\s+like\s+'%rep'/i.test(clean);
      const hasGroup = /group\s+by\s+job_id/i.test(clean);
      const hasHaving = /having\s+sum\s*\(\s*salary\s*\)\s*>\s*13000/i.test(clean);
      const hasOrder = /order\s+by\s+sum\s*\(\s*salary\s*\)/i.test(clean);
      if (hasSelect && hasWhere && hasGroup && hasHaving && hasOrder) return { ok: true };
      return { ok: false, msg: 'Ensure query contains WHERE (NOT LIKE \'%REP\'), GROUP BY job_id, HAVING SUM(salary) &gt; 13000, and ORDER BY SUM(salary).' };
    }
  },
  {
    id: 50,
    moduleId: 'exam',
    category: 'Practical Exam: Synthesis 8',
    title: 'Exam Challenge 8: Aggregation with String Normalization & NVL Substitution',
    desc: '<strong>[Weight: 2%]</strong> Select <code>department_id</code>, <code>COUNT(*)</code> aliased as <code>"Total Staff"</code>, and <code>AVG(NVL(commission_pct, 0))</code> aliased as <code>"Average Commission"</code> from <code>employees</code> grouped by <code>department_id</code> having <code>COUNT(*) >= 5</code> and <code>AVG(NVL(commission_pct, 0)) > 0</code>, ordered by <code>"Average Commission" DESC</code>.',
    starter: 'SELECT department_id, COUNT(*) AS "Total Staff", AVG(NVL(commission_pct, 0)) AS "Average Commission"\nFROM employees\nGROUP BY department_id\nHAVING COUNT(*) >= 5 AND AVG(NVL(commission_pct, 0)) > 0\nORDER BY "Average Commission" DESC;',
    validate: (code) => {
      const clean = code.trim();
      const hasSelect = /select\s+department_id\s*,\s*count\s*\(\s*\*\s*\)\s+(as\s+)?\"Total Staff\"\s*,\s*avg\s*\(\s*nvl\s*\(\s*commission_pct\s*,\s*0\s*\)\s*\)\s+(as\s+)?\"Average Commission\"\s+from\s+employees/i.test(clean);
      const hasGroup = /group\s+by\s+department_id/i.test(clean);
      const hasHaving = /having\s+count\s*\(\s*\*\s*\)\s*>=\s*5\s+and\s+avg\s*\(\s*nvl\s*\(\s*commission_pct\s*,\s*0\s*\)\s*\)\s*>\s*0/i.test(clean);
      const hasOrder = /order\s+by\s+\"Average Commission\"\s+desc/i.test(clean);
      if (hasSelect && hasGroup && hasHaving && hasOrder) return { ok: true };
      return { ok: false, msg: 'Verify AVG(NVL(commission_pct, 0)), COUNT(*), HAVING conditions, and ORDER BY alias DESC.' };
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
        <textarea id="editor-${t.id}" class="sql-textarea" rows="4" spellcheck="false">${t.starter}</textarea>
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
