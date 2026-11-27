/**
 * OracleForge - Learning Platform Engine
 * Covers every individual feature (41 dedicated topic tasks) + 7 Comprehensive Exam Mixed Challenges (15% exam track).
 * Total: 48 tasks.
 */

// 1. Theme Management (Only Light and Dark; implicitly defaults to system theme)
function getSystemPreference() {
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

let userThemeChoice = localStorage.getItem("oracleforge_theme"); // null if never explicitly chosen

function applyCurrentTheme() {
  const activeTheme = userThemeChoice || getSystemPreference();
  document.documentElement.setAttribute("data-theme", activeTheme);

  const themeLabel = document.getElementById("theme-label");
  const themeIcon = document.getElementById("theme-icon");

  if (themeLabel) {
    themeLabel.textContent = activeTheme === "dark" ? "Dark Mode" : "Light Mode";
  }
  if (themeIcon) {
    themeIcon.textContent = activeTheme === "dark" ? "🌙" : "☀️";
  }
}

function toggleTheme() {
  const currentActive = document.documentElement.getAttribute("data-theme") || getSystemPreference();
  const nextTheme = currentActive === "dark" ? "light" : "dark";
  userThemeChoice = nextTheme;
  localStorage.setItem("oracleforge_theme", nextTheme);
  applyCurrentTheme();
}

// Listen for OS system theme changes dynamically if user hasn't hardcoded an override
if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (!userThemeChoice) {
      applyCurrentTheme();
    }
  });
}

// 2. Module Navigation (1: DDL, 2: DML, 3: Functions, 4: Group Functions)
let activeModule = "module1";
let activeLabFilter = "all";

function switchModule(modKey) {
  activeModule = modKey;

  // Update header tab active states
  const t1 = document.getElementById("tab-btn-module1");
  const t2 = document.getElementById("tab-btn-module2");
  const t3 = document.getElementById("tab-btn-module3");
  const t4 = document.getElementById("tab-btn-module4");
  if (t1) t1.classList.toggle("active", modKey === "module1");
  if (t2) t2.classList.toggle("active", modKey === "module2");
  if (t3) t3.classList.toggle("active", modKey === "module3");
  if (t4) t4.classList.toggle("active", modKey === "module4");

  // Update content view visibility
  const v1 = document.getElementById("module-view-1");
  const v2 = document.getElementById("module-view-2");
  const v3 = document.getElementById("module-view-3");
  const v4 = document.getElementById("module-view-4");
  if (v1) v1.classList.toggle("active", modKey === "module1");
  if (v2) v2.classList.toggle("active", modKey === "module2");
  if (v3) v3.classList.toggle("active", modKey === "module3");
  if (v4) v4.classList.toggle("active", modKey === "module4");

  // Update sidebar curriculum visibility
  const s1 = document.getElementById("sidebar-module1");
  const s2 = document.getElementById("sidebar-module2");
  const s3 = document.getElementById("sidebar-module3");
  const s4 = document.getElementById("sidebar-module4");
  if (s1) s1.classList.toggle("active", modKey === "module1");
  if (s2) s2.classList.toggle("active", modKey === "module2");
  if (s3) s3.classList.toggle("active", modKey === "module3");
  if (s4) s4.classList.toggle("active", modKey === "module4");

  // Filter tasks to match selected module
  filterLab(modKey);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function filterLab(filterKey) {
  activeLabFilter = filterKey;

  const c1 = document.getElementById("chip-mod1");
  const c2 = document.getElementById("chip-mod2");
  const c3 = document.getElementById("chip-mod3");
  const c4 = document.getElementById("chip-mod4");
  const cEx = document.getElementById("chip-exam");
  const cAll = document.getElementById("chip-all");

  if (c1) c1.classList.toggle("active", filterKey === "module1");
  if (c2) c2.classList.toggle("active", filterKey === "module2");
  if (c3) c3.classList.toggle("active", filterKey === "module3");
  if (c4) c4.classList.toggle("active", filterKey === "module4");
  if (cEx) cEx.classList.toggle("active", filterKey === "exam");
  if (cAll) cAll.classList.toggle("active", filterKey === "all");

  renderTasks();
}

// Helper clean string
function cleanSql(sql) {
  return sql.replace(/\s+/g, " ").trim().replace(/;\s*$/, "");
}

// 3. Complete Task Master Database (48 Tasks Total)
const tasks = [
  // ==========================================
  // MODULE 1: DDL & ADMIN (Tasks 1 - 7)
  // ==========================================
  {
    id: 1,
    module: "module1",
    category: "DDL: Admin Connection",
    title: "Task 1: Connect as Database Administrator",
    description: "Write the Oracle command to connect to the database as user <code>system</code> with password <code>manager</code>.",
    placeholder: "-- Enter connect command...",
    solution: "CONNECT system/manager;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^connect\s+system\/manager$/i.test(clean)) {
        return { ok: true, msg: "✓ Accurate! Administrative session established for user system." };
      }
      return { ok: false, msg: "Check syntax. Expected: <code>CONNECT system/manager;</code>" };
    }
  },
  {
    id: 2,
    module: "module1",
    category: "DDL: Account Lifecycle",
    title: "Task 2: Unlock Account & Set Password",
    description: "Write the command to unlock the sample user <code>hr</code> and set its password to <code>hr</code>.",
    placeholder: "-- Enter ALTER USER command...",
    solution: "ALTER USER hr IDENTIFIED BY hr ACCOUNT UNLOCK;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^alter\s+user\s+hr\s+identified\s+by\s+hr\s+account\s+unlock$/i.test(clean)) {
        return { ok: true, msg: "✓ Correct! Account hr is unlocked and identified by password hr." };
      }
      return { ok: false, msg: "Expected: <code>ALTER USER hr IDENTIFIED BY hr ACCOUNT UNLOCK;</code>" };
    }
  },
  {
    id: 3,
    module: "module1",
    category: "DDL: User Provisioning",
    title: "Task 3: Create User & Grant DBA Privileges",
    description: "Write the statements to create a user named <code>john</code> with password <code>pass123</code>, and grant the <code>dba</code> role to <code>john</code>.",
    placeholder: "-- Enter CREATE USER and GRANT statements...",
    solution: "CREATE USER john IDENTIFIED BY pass123;\nGRANT dba TO john;",
    validate: (input) => {
      const stmts = input.split(";").map(s => cleanSql(s)).filter(s => s.length > 0);
      const hasCreate = stmts.some(s => /^create\s+user\s+john\s+identified\s+by\s+pass123$/i.test(s));
      const hasGrant = stmts.some(s => /^grant\s+dba\s+to\s+john$/i.test(s));
      if (hasCreate && hasGrant) return { ok: true, msg: "✓ Perfect! User john created and granted the dba administrative role." };
      return { ok: false, msg: "Must include both: <code>CREATE USER john IDENTIFIED BY pass123;</code> and <code>GRANT dba TO john;</code>" };
    }
  },
  {
    id: 4,
    module: "module1",
    category: "DDL: Drop User",
    title: "Task 4: Drop User with CASCADE",
    description: "Write the statement to drop user <code>john</code> and automatically remove all of their schema objects.",
    placeholder: "-- Enter DROP USER command...",
    solution: "DROP USER john CASCADE;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^drop\s+user\s+john\s+cascade$/i.test(clean)) return { ok: true, msg: "✓ Correct! Schema john and all dependent objects removed via CASCADE." };
      return { ok: false, msg: "Expected: <code>DROP USER john CASCADE;</code>" };
    }
  },
  {
    id: 5,
    module: "module1",
    category: "DDL: CREATE TABLE",
    title: "Task 5: Table Definition with Data Types & Constraints",
    description: "Create table <code>students</code> with:<br/>• <code>student_id NUMBER(4) PRIMARY KEY</code><br/>• <code>student_name VARCHAR2(50) NOT NULL</code><br/>• <code>enrollment_date DATE</code>",
    placeholder: "-- Enter CREATE TABLE statement...",
    solution: "CREATE TABLE students (\n    student_id NUMBER(4) PRIMARY KEY,\n    student_name VARCHAR2(50) NOT NULL,\n    enrollment_date DATE\n);",
    validate: (input) => {
      const clean = cleanSql(input);
      if (!/^create\s+table\s+students\s*\(/i.test(clean)) return { ok: false, msg: "Statement must start with <code>CREATE TABLE students ( ... )</code>" };
      if (!/student_id\s+number\s*\(\s*4\s*\)(\s+constraint\s+\w+)?\s+primary\s+key/i.test(clean)) return { ok: false, msg: "Column <code>student_id</code> must be <code>NUMBER(4) PRIMARY KEY</code>." };
      if (!/student_name\s+varchar2\s*\(\s*50\s*\)(\s+constraint\s+\w+)?\s+not\s+null/i.test(clean)) return { ok: false, msg: "Column <code>student_name</code> must be <code>VARCHAR2(50) NOT NULL</code>." };
      if (!/enrollment_date\s+date/i.test(clean)) return { ok: false, msg: "Column <code>enrollment_date</code> must have type <code>DATE</code>." };
      return { ok: true, msg: "✓ Superb! Table students properly declared with required types and constraints." };
    }
  },
  {
    id: 6,
    module: "module1",
    category: "DDL: ALTER TABLE Add & Modify",
    title: "Task 6: ALTER TABLE - ADD Column with CHECK Constraint",
    description: "Add column <code>gpa NUMBER(3, 2)</code> with a check constraint ensuring <code>gpa >= 0</code> to table <code>students</code>.",
    placeholder: "-- Enter ALTER TABLE ADD statement...",
    solution: "ALTER TABLE students ADD (gpa NUMBER(3, 2) CHECK (gpa >= 0));",
    validate: (input) => {
      const clean = cleanSql(input);
      if (!/^alter\s+table\s+students\s+add/i.test(clean)) return { ok: false, msg: "Must start with <code>ALTER TABLE students ADD ...</code>" };
      if (!/gpa\s+number\s*\(\s*3\s*,\s*2\s*\)/i.test(clean)) return { ok: false, msg: "Column must be <code>gpa NUMBER(3, 2)</code>." };
      if (!/check\s*\(\s*gpa\s*>=\s*0\s*\)/i.test(clean)) return { ok: false, msg: "Must include <code>CHECK (gpa >= 0)</code>." };
      return { ok: true, msg: "✓ Valid! Column gpa and CHECK constraint successfully added." };
    }
  },
  {
    id: 7,
    module: "module1",
    category: "DDL: ALTER TABLE Rename & Drop",
    title: "Task 7: ALTER TABLE - RENAME COLUMN and DROP COLUMN",
    description: "Write two statements on table <code>students</code>: rename column <code>enrollment_date</code> to <code>admission_date</code>, then drop column <code>gpa</code>.",
    placeholder: "-- Enter RENAME and DROP statements...",
    solution: "ALTER TABLE students RENAME COLUMN enrollment_date TO admission_date;\nALTER TABLE students DROP COLUMN gpa;",
    validate: (input) => {
      const stmts = input.split(";").map(s => cleanSql(s)).filter(s => s.length > 0);
      const hasRename = stmts.some(s => /^alter\s+table\s+students\s+rename\s+column\s+enrollment_date\s+to\s+admission_date$/i.test(s));
      const hasDrop = stmts.some(s => /^alter\s+table\s+students\s+drop\s+column\s+gpa$/i.test(s));
      if (hasRename && hasDrop) return { ok: true, msg: "✓ Flawless! Column renamed and obsolete column dropped." };
      return { ok: false, msg: "Requires both: <code>ALTER TABLE students RENAME COLUMN enrollment_date TO admission_date;</code> and <code>ALTER TABLE students DROP COLUMN gpa;</code>" };
    }
  },

  // ==========================================
  // MODULE 2: DML & QUERYING (Tasks 8 - 16)
  // ==========================================
  {
    id: 8,
    module: "module2",
    category: "DML: INSERT & DESC",
    title: "Task 8: Ingest Row with INSERT and Inspect with DESC",
    description: "Write two statements: insert department ID <code>50</code> and name <code>'Shipping'</code> into <code>departments</code>, then describe table <code>departments</code>.",
    placeholder: "-- Enter INSERT and DESC statements...",
    solution: "INSERT INTO departments VALUES (50, 'Shipping');\nDESC departments;",
    validate: (input) => {
      const stmts = input.split(";").map(s => cleanSql(s)).filter(s => s.length > 0);
      const hasInsert = stmts.some(s => /^insert\s+into\s+departments\s+values\s*\(\s*50\s*,\s*'shipping'\s*\)$/i.test(s));
      const hasDesc = stmts.some(s => /^(desc|describe)\s+departments$/i.test(s));
      if (hasInsert && hasDesc) return { ok: true, msg: "✓ Excellent! Row inserted and schema metadata inspected with DESC." };
      return { ok: false, msg: "Must include: <code>INSERT INTO departments VALUES (50, 'Shipping');</code> and <code>DESC departments;</code>" };
    }
  },
  {
    id: 9,
    module: "module2",
    category: "DML: SELECT & DISTINCT",
    title: "Task 9: Suppress Duplicate Values with DISTINCT",
    description: "Write a query to retrieve each unique <code>department_id</code> once from table <code>employees</code>.",
    placeholder: "-- Enter SELECT DISTINCT query...",
    solution: "SELECT DISTINCT department_id FROM employees;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+distinct\s+department_id\s+from\s+employees$/i.test(clean)) return { ok: true, msg: "✓ Accurate! Duplicate department IDs suppressed using DISTINCT." };
      return { ok: false, msg: "Expected: <code>SELECT DISTINCT department_id FROM employees;</code>" };
    }
  },
  {
    id: 10,
    module: "module2",
    category: "DML: Arithmetic & Aliases",
    title: "Task 10: Calculations & Double-Quoted Case-Sensitive Alias",
    description: "Select <code>last_name</code> and calculate <code>12 * salary</code> with the exact case-sensitive header <code>\"Annual Salary\"</code> from <code>employees</code>.",
    placeholder: "-- Enter SELECT with arithmetic and alias...",
    solution: 'SELECT last_name, 12 * salary AS "Annual Salary" FROM employees;',
    validate: (input) => {
      const clean = cleanSql(input);
      const hasSelect = /^select\s+/i.test(clean);
      const hasFrom = /\s+from\s+employees$/i.test(clean);
      const hasLastName = /last_name/i.test(clean);
      const hasExpr = /12\s*\*\s*salary/i.test(clean);
      const hasQuotedAlias = /"Annual Salary"/.test(clean);
      if (hasSelect && hasFrom && hasLastName && hasExpr && hasQuotedAlias) return { ok: true, msg: "✓ Perfect! Calculated projection with exact double-quoted alias." };
      return { ok: false, msg: 'Ensure projection has <code>last_name</code>, <code>12 * salary</code>, and exact alias <code>"Annual Salary"</code>.' };
    }
  },
  {
    id: 11,
    module: "module2",
    category: "DML: String Formatting",
    title: "Task 11: Concatenation with || and Alternative Quote q'[]'",
    description: "Select <code>first_name</code> concatenated with the literal text <code>q'[ is the company's employee ]'</code> from <code>employees</code>.",
    placeholder: "-- Enter SELECT concatenation query...",
    solution: "SELECT first_name || q'[ is the company's employee ]' FROM employees;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasFirst = /first_name/i.test(clean);
      const hasConcat = /\|\|/.test(clean);
      const hasQuote = /q'\[\s*is the company's employee\s*\]'/i.test(clean);
      const hasFrom = /\s+from\s+employees$/i.test(clean);
      if (hasFirst && hasConcat && hasQuote && hasFrom) return { ok: true, msg: "✓ Spot on! Handled embedded apostrophe cleanly with q'[]'." };
      return { ok: false, msg: "Expected pattern: <code>SELECT first_name || q'[ is the company's employee ]' FROM employees;</code>" };
    }
  },
  {
    id: 12,
    module: "module2",
    category: "DML: Range Filtering",
    title: "Task 12: Inclusive Range Evaluation with BETWEEN",
    description: "Select <code>first_name</code> and <code>salary</code> from <code>employees</code> where <code>salary</code> is between <code>3000</code> and <code>7000</code>.",
    placeholder: "-- Enter query with BETWEEN...",
    solution: "SELECT first_name, salary FROM employees WHERE salary BETWEEN 3000 AND 7000;",
    validate: (input) => {
      const clean = cleanSql(input);
      const regex = /^select\s+first_name\s*,\s*salary\s+from\s+employees\s+where\s+salary\s+between\s+3000\s+and\s+7000$/i;
      if (regex.test(clean)) return { ok: true, msg: "✓ Accurate! Evaluated inclusive range boundary with BETWEEN." };
      return { ok: false, msg: "Expected: <code>SELECT first_name, salary FROM employees WHERE salary BETWEEN 3000 AND 7000;</code>" };
    }
  },
  {
    id: 13,
    module: "module2",
    category: "DML: Set Membership",
    title: "Task 13: Membership Set Verification with IN",
    description: "Select <code>last_name</code> and <code>department_id</code> from <code>employees</code> where <code>department_id</code> is in <code>(10, 20, 30)</code>.",
    placeholder: "-- Enter query with IN...",
    solution: "SELECT last_name, department_id FROM employees WHERE department_id IN (10, 20, 30);",
    validate: (input) => {
      const clean = cleanSql(input);
      const regex = /^select\s+last_name\s*,\s*department_id\s+from\s+employees\s+where\s+department_id\s+in\s*\(\s*10\s*,\s*20\s*,\s*30\s*\)$/i;
      if (regex.test(clean)) return { ok: true, msg: "✓ Correct! Set membership filtered cleanly via IN (10, 20, 30)." };
      return { ok: false, msg: "Expected: <code>SELECT last_name, department_id FROM employees WHERE department_id IN (10, 20, 30);</code>" };
    }
  },
  {
    id: 14,
    module: "module2",
    category: "DML: Null Testing & Wildcards",
    title: "Task 14: Null Value Verification (IS NOT NULL) & LIKE Wildcards",
    description: "Select <code>first_name</code> from <code>employees</code> where <code>commission_pct IS NOT NULL</code> and <code>first_name LIKE 'J%'</code>.",
    placeholder: "-- Enter query with IS NOT NULL and LIKE...",
    solution: "SELECT first_name FROM employees WHERE commission_pct IS NOT NULL AND first_name LIKE 'J%';",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasSelect = /^select\s+first_name\s+from\s+employees\s+where\s+/i.test(clean);
      const hasNotNull = /commission_pct\s+is\s+not\s+null/i.test(clean);
      const hasLike = /first_name\s+like\s+'J%'/i.test(clean);
      if (hasSelect && hasNotNull && hasLike) return { ok: true, msg: "✓ Accurate! Nullability and pattern matching successfully validated." };
      return { ok: false, msg: "Check conditions: <code>commission_pct IS NOT NULL AND first_name LIKE 'J%'</code>" };
    }
  },
  {
    id: 15,
    module: "module2",
    category: "DML: Result Sorting",
    title: "Task 15: Multi-Column Sorting with ORDER BY",
    description: "Select <code>department_id</code> and <code>salary</code> from <code>employees</code>, ordered by <code>department_id ASC</code> and <code>salary DESC</code>.",
    placeholder: "-- Enter query with ORDER BY...",
    solution: "SELECT department_id, salary FROM employees ORDER BY department_id ASC, salary DESC;",
    validate: (input) => {
      const clean = cleanSql(input);
      const regex = /^select\s+department_id\s*,\s*salary\s+from\s+employees\s+order\s+by\s+department_id(\s+asc)?\s*,\s*salary\s+desc$/i;
      if (regex.test(clean)) return { ok: true, msg: "✓ Well done! Multi-tier ordering by department ascending and salary descending." };
      return { ok: false, msg: "Expected: <code>SELECT department_id, salary FROM employees ORDER BY department_id ASC, salary DESC;</code>" };
    }
  },
  {
    id: 16,
    module: "module2",
    category: "SQL*Plus Substitution",
    title: "Task 16: Dynamic Substitution Variables (&, &&, DEFINE, UNDEFINE)",
    description: "Write two SQL*Plus commands: define session variable <code>&dept_num = 50</code>, then undefine <code>&dept_num</code>.",
    placeholder: "-- Enter DEFINE and UNDEFINE commands...",
    solution: "DEFINE &dept_num = 50;\nUNDEFINE &dept_num;",
    validate: (input) => {
      const stmts = input.split(";").map(s => cleanSql(s)).filter(s => s.length > 0);
      const hasDef = stmts.some(s => /^define\s+&?dept_num\s*=\s*50$/i.test(s));
      const hasUndef = stmts.some(s => /^undefine\s+&?dept_num$/i.test(s));
      if (hasDef && hasUndef) return { ok: true, msg: "✓ Outstanding! Variable defined and cleared from session memory." };
      return { ok: false, msg: "Expected: <code>DEFINE &dept_num = 50;</code> and <code>UNDEFINE &dept_num;</code>" };
    }
  },

  // ==========================================
  // MODULE 3: SINGLE-ROW FUNCTIONS (Tasks 17 - 31)
  // ==========================================
  {
    id: 17,
    module: "module3",
    category: "Functions: Case Conversion",
    title: "Task 17: Case Normalization with LOWER, UPPER, and INITCAP",
    description: "Write a query from <code>dual</code> that converts <code>'database'</code> to uppercase using <code>UPPER</code>, and <code>'oracle sql master'</code> to title case using <code>INITCAP</code>.",
    placeholder: "-- Enter query with UPPER and INITCAP from dual...",
    solution: "SELECT UPPER('database'), INITCAP('oracle sql master') FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasUpper = /upper\s*\(\s*'database'\s*\)/i.test(clean);
      const hasInit = /initcap\s*\(\s*'oracle sql master'\s*\)/i.test(clean);
      const hasDual = /from\s+dual$/i.test(clean);
      if (hasUpper && hasInit && hasDual) return { ok: true, msg: "✓ Correct! UPPER and INITCAP functions evaluated accurately." };
      return { ok: false, msg: "Expected: <code>SELECT UPPER('database'), INITCAP('oracle sql master') FROM dual;</code>" };
    }
  },
  {
    id: 18,
    module: "module3",
    category: "Functions: String Joining",
    title: "Task 18: Join Strings with CONCAT",
    description: "Write a query against <code>employees</code> that joins <code>first_name</code> and <code>last_name</code> using the <code>CONCAT</code> function.",
    placeholder: "-- Enter query with CONCAT...",
    solution: "SELECT CONCAT(first_name, last_name) FROM employees;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+concat\s*\(\s*first_name\s*,\s*last_name\s*\)\s+from\s+employees$/i.test(clean)) return { ok: true, msg: "✓ Accurate! CONCAT joined the two column values." };
      return { ok: false, msg: "Expected: <code>SELECT CONCAT(first_name, last_name) FROM employees;</code>" };
    }
  },
  {
    id: 19,
    module: "module3",
    category: "Functions: Substrings",
    title: "Task 19: Extract Substring with Positive and Negative Indices",
    description: "Write a query from <code>dual</code> extracting the first 5 chars of <code>'HelloWorld'</code> using <code>SUBSTR('HelloWorld', 1, 5)</code> and the last 5 chars using negative indexing: <code>SUBSTR('HelloWorld', -5, 5)</code>.",
    placeholder: "-- Enter query with forward and negative SUBSTR...",
    solution: "SELECT SUBSTR('HelloWorld', 1, 5), SUBSTR('HelloWorld', -5, 5) FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasFwd = /substr\s*\(\s*'helloworld'\s*,\s*1\s*,\s*5\s*\)/i.test(clean);
      const hasRev = /substr\s*\(\s*'helloworld'\s*,\s*-5\s*,\s*5\s*\)/i.test(clean);
      if (hasFwd && hasRev && /from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Superb! Demonstrated forward (1) and negative backwards (-5) substring extraction." };
      return { ok: false, msg: "Check syntax: <code>SELECT SUBSTR('HelloWorld', 1, 5), SUBSTR('HelloWorld', -5, 5) FROM dual;</code>" };
    }
  },
  {
    id: 20,
    module: "module3",
    category: "Functions: String Length",
    title: "Task 20: Character Count with LENGTH",
    description: "Select <code>last_name</code> and the character length of <code>last_name</code> using <code>LENGTH</code> from <code>employees</code>.",
    placeholder: "-- Enter query with LENGTH...",
    solution: "SELECT last_name, LENGTH(last_name) FROM employees;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+last_name\s*,\s*length\s*\(\s*last_name\s*\)\s+from\s+employees$/i.test(clean)) return { ok: true, msg: "✓ Correct! Character length evaluated with LENGTH." };
      return { ok: false, msg: "Expected: <code>SELECT last_name, LENGTH(last_name) FROM employees;</code>" };
    }
  },
  {
    id: 21,
    module: "module3",
    category: "Functions: Substring Position & Negative Index",
    title: "Task 21: Substring Search with INSTR (Forward & Negative Index)",
    description: "Write a query from <code>dual</code> that finds the first occurrence of <code>'or'</code> in <code>'Corporate Floor'</code> with <code>INSTR('Corporate Floor', 'or')</code> AND the last occurrence scanning backwards from the end with negative index <code>INSTR('Corporate Floor', 'or', -1)</code>.",
    placeholder: "-- Enter query with forward and negative INSTR...",
    solution: "SELECT INSTR('Corporate Floor', 'or') AS first_pos, INSTR('Corporate Floor', 'or', -1) AS last_pos FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasFwd = /instr\s*\(\s*'corporate floor'\s*,\s*'or'\s*\)/i.test(clean);
      const hasNeg = /instr\s*\(\s*'corporate floor'\s*,\s*'or'\s*,\s*-1\s*\)/i.test(clean);
      if (hasFwd && hasNeg && /from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Flawless! Forward search returns 2 and negative index search (-1) scans right-to-left returning 14." };
      return { ok: false, msg: "Must include both: <code>INSTR('Corporate Floor', 'or')</code> and <code>INSTR('Corporate Floor', 'or', -1) FROM dual;</code>" };
    }
  },
  {
    id: 22,
    module: "module3",
    category: "Functions: Padding",
    title: "Task 22: Left and Right Padding with LPAD and RPAD",
    description: "Write a query from <code>dual</code> left-padding <code>500</code> with asterisks to width <code>8</code> using <code>LPAD</code>, and right-padding <code>'John'</code> with dots to width <code>10</code> using <code>RPAD</code>.",
    placeholder: "-- Enter query with LPAD and RPAD...",
    solution: "SELECT LPAD(500, 8, '*'), RPAD('John', 10, '.') FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasLpad = /lpad\s*\(\s*500\s*,\s*8\s*,\s*'\*'\s*\)/i.test(clean);
      const hasRpad = /rpad\s*\(\s*'john'\s*,\s*10\s*,\s*'\.'\s*\)/i.test(clean);
      if (hasLpad && hasRpad && /from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Perfect! LPAD and RPAD format values to fixed widths." };
      return { ok: false, msg: "Expected: <code>SELECT LPAD(500, 8, '*'), RPAD('John', 10, '.') FROM dual;</code>" };
    }
  },
  {
    id: 23,
    module: "module3",
    category: "Functions: String Substitution",
    title: "Task 23: Pattern Substitution with REPLACE",
    description: "Write a query from <code>dual</code> substituting every occurrence of <code>'J'</code> with <code>'BL'</code> in <code>'JACK and JUE'</code> using <code>REPLACE</code>.",
    placeholder: "-- Enter query with REPLACE...",
    solution: "SELECT REPLACE('JACK and JUE', 'J', 'BL') FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+replace\s*\(\s*'jack and jue'\s*,\s*'j'\s*,\s*'bl'\s*\)\s+from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Accurate! Returns 'BLACK and BLUE'." };
      return { ok: false, msg: "Expected: <code>SELECT REPLACE('JACK and JUE', 'J', 'BL') FROM dual;</code>" };
    }
  },
  {
    id: 24,
    module: "module3",
    category: "Functions: Character Trimming",
    title: "Task 24: Strip Bounding Characters with TRIM",
    description: "Write a query from <code>dual</code> that strips the bounding character <code>'H'</code> from <code>'HelloWorldH'</code> using <code>TRIM</code>.",
    placeholder: "-- Enter query with TRIM...",
    solution: "SELECT TRIM('H' FROM 'HelloWorldH') FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+trim\s*\(\s*'h'\s+from\s+'helloworldh'\s*\)\s+from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Correct! TRIM stripped leading and trailing 'H'." };
      return { ok: false, msg: "Expected: <code>SELECT TRIM('H' FROM 'HelloWorldH') FROM dual;</code>" };
    }
  },
  {
    id: 25,
    module: "module3",
    category: "Functions: Numeric Rounding",
    title: "Task 25: Numeric Rounding with Positive, Zero, and Negative Indices",
    description: "Write a query from <code>dual</code> rounding <code>45.926</code> to 2 decimal places, 0 decimal places, and to the nearest tens with index <code>-1</code> using <code>ROUND</code>.",
    placeholder: "-- Enter query with ROUND(val, 2), ROUND(val, 0), ROUND(val, -1)...",
    solution: "SELECT ROUND(45.926, 2), ROUND(45.926, 0), ROUND(45.926, -1) FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      const has2 = /round\s*\(\s*45\.926\s*,\s*2\s*\)/i.test(clean);
      const has0 = /round\s*\(\s*45\.926\s*,\s*0\s*\)/i.test(clean) || /round\s*\(\s*45\.926\s*\)/i.test(clean);
      const hasNeg = /round\s*\(\s*45\.926\s*,\s*-1\s*\)/i.test(clean);
      if (has2 && has0 && hasNeg && /from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Perfect! Produces 45.93, 46, and 50 across the three index zones." };
      return { ok: false, msg: "Expected: <code>SELECT ROUND(45.926, 2), ROUND(45.926, 0), ROUND(45.926, -1) FROM dual;</code>" };
    }
  },
  {
    id: 26,
    module: "module3",
    category: "Functions: Numeric Truncation",
    title: "Task 26: Numeric Truncation with TRUNC",
    description: "Write a query from <code>dual</code> truncating <code>45.926</code> to 2 decimal places and to nearest tens with index <code>-1</code> using <code>TRUNC</code>.",
    placeholder: "-- Enter query with TRUNC(val, 2) and TRUNC(val, -1)...",
    solution: "SELECT TRUNC(45.926, 2), TRUNC(45.926, -1) FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      const has2 = /trunc\s*\(\s*45\.926\s*,\s*2\s*\)/i.test(clean);
      const hasNeg = /trunc\s*\(\s*45\.926\s*,\s*-1\s*\)/i.test(clean);
      if (has2 && hasNeg && /from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Accurate! Chops off decimals producing 45.92 and 40 without rounding." };
      return { ok: false, msg: "Expected: <code>SELECT TRUNC(45.926, 2), TRUNC(45.926, -1) FROM dual;</code>" };
    }
  },
  {
    id: 27,
    module: "module3",
    category: "Functions: Modulus",
    title: "Task 27: Remainder Calculation with MOD",
    description: "Write a query from <code>dual</code> that calculates the remainder of <code>17</code> divided by <code>5</code> using <code>MOD</code>.",
    placeholder: "-- Enter query with MOD...",
    solution: "SELECT MOD(17, 5) FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+mod\s*\(\s*17\s*,\s*5\s*\)\s+from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Correct! Remainder is 2." };
      return { ok: false, msg: "Expected: <code>SELECT MOD(17, 5) FROM dual;</code>" };
    }
  },
  {
    id: 28,
    module: "module3",
    category: "Functions: Date Intervals",
    title: "Task 28: Calculate Month Intervals with MONTHS_BETWEEN",
    description: "Write a query from <code>dual</code> calculating calendar months between <code>'01-SEP-2024'</code> and <code>'01-JAN-2024'</code> using <code>MONTHS_BETWEEN</code>.",
    placeholder: "-- Enter query with MONTHS_BETWEEN...",
    solution: "SELECT MONTHS_BETWEEN('01-SEP-2024', '01-JAN-2024') FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+months_between\s*\(\s*'01-sep-2024'\s*,\s*'01-jan-2024'\s*\)\s+from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Correct! Returns 8 months." };
      return { ok: false, msg: "Expected: <code>SELECT MONTHS_BETWEEN('01-SEP-2024', '01-JAN-2024') FROM dual;</code>" };
    }
  },
  {
    id: 29,
    module: "module3",
    category: "Functions: Date Addition",
    title: "Task 29: Add Months with ADD_MONTHS",
    description: "Write a query from <code>dual</code> adding <code>6</code> calendar months to <code>'15-JAN-2024'</code> using <code>ADD_MONTHS</code>.",
    placeholder: "-- Enter query with ADD_MONTHS...",
    solution: "SELECT ADD_MONTHS('15-JAN-2024', 6) FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+add_months\s*\(\s*'15-jan-2024'\s*,\s*6\s*\)\s+from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Accurate! Returns '15-JUL-2024'." };
      return { ok: false, msg: "Expected: <code>SELECT ADD_MONTHS('15-JAN-2024', 6) FROM dual;</code>" };
    }
  },
  {
    id: 30,
    module: "module3",
    category: "Functions: Calendar Navigation",
    title: "Task 30: Project NEXT_DAY and Month End with LAST_DAY",
    description: "Write a query from <code>dual</code> finding the date of the next <code>'FRIDAY'</code> after <code>'01-SEP-2024'</code> using <code>NEXT_DAY</code>, and the month end of <code>'14-FEB-2024'</code> using <code>LAST_DAY</code>.",
    placeholder: "-- Enter query with NEXT_DAY and LAST_DAY...",
    solution: "SELECT NEXT_DAY('01-SEP-2024', 'FRIDAY'), LAST_DAY('14-FEB-2024') FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasNext = /next_day\s*\(\s*'01-sep-2024'\s*,\s*'friday'\s*\)/i.test(clean);
      const hasLast = /last_day\s*\(\s*'14-feb-2024'\s*\)/i.test(clean);
      if (hasNext && hasLast && /from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Flawless! Identifies next Friday and automatically computes leap year February 29th." };
      return { ok: false, msg: "Expected: <code>SELECT NEXT_DAY('01-SEP-2024', 'FRIDAY'), LAST_DAY('14-FEB-2024') FROM dual;</code>" };
    }
  },
  {
    id: 31,
    module: "module3",
    category: "Functions: Date Round & Trunc",
    title: "Task 31: Chronological ROUND and TRUNC by Month and Year",
    description: "Write a query from <code>dual</code> that rounds <code>'25-JUL-2024'</code> to <code>'MONTH'</code> using <code>ROUND</code>, and truncates <code>'25-JUL-2024'</code> to <code>'YEAR'</code> using <code>TRUNC</code>.",
    placeholder: "-- Enter query with ROUND and TRUNC on dates...",
    solution: "SELECT ROUND('25-JUL-2024', 'MONTH'), TRUNC('25-JUL-2024', 'YEAR') FROM dual;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasRound = /round\s*\(\s*'25-jul-2024'\s*,\s*'month'\s*\)/i.test(clean);
      const hasTrunc = /trunc\s*\(\s*'25-jul-2024'\s*,\s*'year'\s*\)/i.test(clean);
      if (hasRound && hasTrunc && /from\s+dual$/i.test(clean)) return { ok: true, msg: "✓ Perfect! Date rounded up to '01-AUG-2024' and truncated back to '01-JAN-2024'." };
      return { ok: false, msg: "Expected: <code>SELECT ROUND('25-JUL-2024', 'MONTH'), TRUNC('25-JUL-2024', 'YEAR') FROM dual;</code>" };
    }
  },

  // ==========================================
  // MODULE 4: GROUP FUNCTIONS & AGGREGATION (Tasks 32 - 41)
  // ==========================================
  {
    id: 32,
    module: "module4",
    category: "Group Functions: Numeric Aggregation",
    title: "Task 32: Statistical Overview (AVG, SUM, MIN, MAX)",
    description: "Write a query against <code>employees</code> that calculates <code>AVG(salary) AS AVG</code>, <code>SUM(salary) AS Sum</code>, <code>MIN(salary) AS Min</code>, and <code>MAX(salary) AS Max</code> for employees where <code>job_id LIKE '%REP'</code>.",
    placeholder: "-- Enter query with AVG, SUM, MIN, MAX...",
    solution: "SELECT AVG(salary) AVG, SUM(salary) Sum, MIN(salary) Min, MAX(salary) Max FROM employees WHERE job_id LIKE '%REP';",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasAvg = /avg\s*\(\s*salary\s*\)(\s+as)?\s+avg/i.test(clean);
      const hasSum = /sum\s*\(\s*salary\s*\)(\s+as)?\s+sum/i.test(clean);
      const hasMin = /min\s*\(\s*salary\s*\)(\s+as)?\s+min/i.test(clean);
      const hasMax = /max\s*\(\s*salary\s*\)(\s+as)?\s+max/i.test(clean);
      const hasFrom = /from\s+employees/i.test(clean);
      const hasWhere = /where\s+job_id\s+like\s+'%rep'/i.test(clean);

      if (hasAvg && hasSum && hasMin && hasMax && hasFrom && hasWhere) {
        return { ok: true, msg: "✓ Flawless! Correct statistical aggregation with AVG, SUM, MIN, and MAX applied over filtered representatives." };
      }
      return { ok: false, msg: "Ensure query contains: <code>AVG(salary) AVG, SUM(salary) Sum, MIN(salary) Min, MAX(salary) Max FROM employees WHERE job_id LIKE '%REP'</code>." };
    }
  },
  {
    id: 33,
    module: "module4",
    category: "Group Functions: Date & Character Aggregation",
    title: "Task 33: MIN and MAX with Date and Character Data",
    description: "Write a query from <code>employees</code> selecting <code>MIN(hire_date) AS Min_Date</code>, <code>MIN(last_name) AS Min_Lname</code>, <code>MAX(last_name) AS Max_Lname</code>, and <code>MAX(hire_date) AS Max_Date</code>.",
    placeholder: "-- Enter query with MIN and MAX on date and character columns...",
    solution: "SELECT MIN(hire_date) Min_Date, MIN(last_name) Min_Lname, MAX(last_name) Max_Lname, MAX(hire_date) Max_Date FROM employees;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasMinDate = /min\s*\(\s*hire_date\s*\)(\s+as)?\s+min_date/i.test(clean);
      const hasMinLname = /min\s*\(\s*last_name\s*\)(\s+as)?\s+min_lname/i.test(clean);
      const hasMaxLname = /max\s*\(\s*last_name\s*\)(\s+as)?\s+max_lname/i.test(clean);
      const hasMaxDate = /max\s*\(\s*hire_date\s*\)(\s+as)?\s+max_date/i.test(clean);
      const hasFrom = /from\s+employees/i.test(clean);

      if (hasMinDate && hasMinLname && hasMaxLname && hasMaxDate && hasFrom) {
        return { ok: true, msg: "✓ Spot on! Verified that MIN and MAX operate seamlessly over chronological dates and alphabetical strings." };
      }
      return { ok: false, msg: "Expected: <code>SELECT MIN(hire_date) Min_Date, MIN(last_name) Min_Lname, MAX(last_name) Max_Lname, MAX(hire_date) Max_Date FROM employees;</code>" };
    }
  },
  {
    id: 34,
    module: "module4",
    category: "Group Functions: Total Row Counting",
    title: "Task 34: Universal Row Counting with COUNT(*)",
    description: "Write a query to count all rows from <code>employees</code> where <code>department_id = 50</code> using <code>COUNT(*)</code>.",
    placeholder: "-- Enter query with COUNT(*)...",
    solution: "SELECT COUNT(*) FROM employees WHERE department_id = 50;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+count\s*\(\s*\*\s*\)\s+from\s+employees\s+where\s+department_id\s*=\s*50$/i.test(clean)) {
        return { ok: true, msg: "✓ Accurate! COUNT(*) returns the complete row count including duplicates and null-containing records." };
      }
      return { ok: false, msg: "Expected: <code>SELECT COUNT(*) FROM employees WHERE department_id = 50;</code>" };
    }
  },
  {
    id: 35,
    module: "module4",
    category: "Group Functions: Non-Null Counting",
    title: "Task 35: Column-Specific Counting: COUNT(column)",
    description: "Write a query from <code>employees</code> that counts non-null occurrences of <code>commission_pct</code> for employees in <code>department_id = 80</code>.",
    placeholder: "-- Enter query with COUNT(col)...",
    solution: "SELECT COUNT(commission_pct) FROM employees WHERE department_id = 80;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+count\s*\(\s*commission_pct\s*\)\s+from\s+employees\s+where\s+department_id\s*=\s*80$/i.test(clean)) {
        return { ok: true, msg: "✓ Accurate! COUNT(column) evaluates strictly non-null tuples." };
      }
      return { ok: false, msg: "Expected: <code>SELECT COUNT(commission_pct) FROM employees WHERE department_id = 80;</code>" };
    }
  },
  {
    id: 36,
    module: "module4",
    category: "Group Functions: Distinct Counting",
    title: "Task 36: Distinct Non-Null Value Counting: COUNT(DISTINCT col)",
    description: "Write a query from <code>employees</code> that returns the number of distinct, non-null values of <code>department_id</code>.",
    placeholder: "-- Enter query with COUNT(DISTINCT col)...",
    solution: "SELECT COUNT(DISTINCT department_id) FROM employees;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+count\s*\(\s*distinct\s+department_id\s*\)\s+from\s+employees$/i.test(clean)) {
        return { ok: true, msg: "✓ Perfect! Returns the count of unique non-null departments." };
      }
      return { ok: false, msg: "Expected: <code>SELECT COUNT(DISTINCT department_id) FROM employees;</code>" };
    }
  },
  {
    id: 37,
    module: "module4",
    category: "Group Functions: Null Replacement (NVL)",
    title: "Task 37: Forcing Null Inclusion with NVL: AVG(commission_pct) vs AVG(NVL(...))",
    description: "Write a query from <code>employees</code> projecting both <code>AVG(commission_pct)</code> (ignoring nulls) and <code>AVG(NVL(commission_pct, 0))</code> (substituting 0 for nulls).",
    placeholder: "-- Enter query with AVG and NVL...",
    solution: "SELECT AVG(commission_pct), AVG(NVL(commission_pct, 0)) FROM employees;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasAvg = /avg\s*\(\s*commission_pct\s*\)/i.test(clean);
      const hasNvl = /avg\s*\(\s*nvl\s*\(\s*commission_pct\s*,\s*0\s*\)\s*\)/i.test(clean);
      const hasFrom = /from\s+employees/i.test(clean);

      if (hasAvg && hasNvl && hasFrom) {
        return { ok: true, msg: "✓ Excellent! Contrast demonstrated: standard AVG ignores nulls while NVL forces nulls into the denominator calculation." };
      }
      return { ok: false, msg: "Expected: <code>SELECT AVG(commission_pct), AVG(NVL(commission_pct, 0)) FROM employees;</code>" };
    }
  },
  {
    id: 38,
    module: "module4",
    category: "GROUP BY: Partitioning",
    title: "Task 38: Single-Column Grouping with GROUP BY",
    description: "Write a query to retrieve <code>department_id</code> and <code>AVG(salary)</code> from <code>employees</code> grouped by <code>department_id</code>.",
    placeholder: "-- Enter query with GROUP BY department_id...",
    solution: "SELECT department_id, AVG(salary) FROM employees GROUP BY department_id;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasSelect = /^select\s+.*(department_id.*avg\s*\(\s*salary\s*\)|avg\s*\(\s*salary\s*\).*department_id).*from\s+employees/i.test(clean);
      const hasGroupBy = /group\s+by\s+department_id$/i.test(clean);

      if (hasSelect && hasGroupBy) {
        return { ok: true, msg: "✓ Correct! Rows partitioned by department_id with average salary aggregated per group." };
      }
      return { ok: false, msg: "Expected: <code>SELECT department_id, AVG(salary) FROM employees GROUP BY department_id;</code>" };
    }
  },
  {
    id: 39,
    module: "module4",
    category: "GROUP BY: Multi-Column Partitioning",
    title: "Task 39: Multi-Column Grouping and Sorting",
    description: "Write a query from <code>employees</code> that selects <code>department_id</code>, <code>job_id</code>, and <code>AVG(salary)</code>, grouped by <code>department_id, job_id</code> and ordered by <code>department_id</code>.",
    placeholder: "-- Enter query with multi-column GROUP BY and ORDER BY...",
    solution: "SELECT department_id, job_id, AVG(salary) FROM employees GROUP BY department_id, job_id ORDER BY department_id;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasSelect = /^select\s+department_id\s*,\s*job_id\s*,\s*avg\s*\(\s*salary\s*\)\s+from\s+employees/i.test(clean);
      const hasGroupBy = /group\s+by\s+department_id\s*,\s*job_id/i.test(clean);
      const hasOrderBy = /order\s+by\s+department_id$/i.test(clean);

      if (hasSelect && hasGroupBy && hasOrderBy) {
        return { ok: true, msg: "✓ Superb! Multi-level subdivision grouping executed and sorted by department." };
      }
      return { ok: false, msg: "Expected: <code>SELECT department_id, job_id, AVG(salary) FROM employees GROUP BY department_id, job_id ORDER BY department_id;</code>" };
    }
  },
  {
    id: 40,
    module: "module4",
    category: "HAVING: Group Filtering",
    title: "Task 40: Restricting Groups with the HAVING Clause",
    description: "Write a query selecting <code>department_id</code> and <code>MAX(salary)</code> from <code>employees</code>, grouped by <code>department_id</code>, restricting output to groups having <code>MAX(salary) > 10000</code>.",
    placeholder: "-- Enter query with GROUP BY and HAVING...",
    solution: "SELECT department_id, MAX(salary) FROM employees GROUP BY department_id HAVING MAX(salary) > 10000;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasSelect = /^select\s+department_id\s*,\s*max\s*\(\s*salary\s*\)\s+from\s+employees/i.test(clean);
      const hasGroupBy = /group\s+by\s+department_id/i.test(clean);
      const hasHaving = /having\s+max\s*\(\s*salary\s*\)\s*>\s*10000$/i.test(clean);

      if (hasSelect && hasGroupBy && hasHaving) {
        return { ok: true, msg: "✓ Accurate! HAVING clause successfully filtered aggregate department groups." };
      }
      return { ok: false, msg: "Expected: <code>SELECT department_id, MAX(salary) FROM employees GROUP BY department_id HAVING MAX(salary) > 10000;</code>" };
    }
  },
  {
    id: 41,
    module: "module4",
    category: "Group Functions: Nesting",
    title: "Task 41: Nesting Group Functions: MAX(AVG(salary))",
    description: "Write a query from <code>employees</code> to find the highest department average salary by nesting <code>MAX(AVG(salary))</code> grouped by <code>department_id</code>.",
    placeholder: "-- Enter query nesting MAX and AVG...",
    solution: "SELECT MAX(AVG(salary)) FROM employees GROUP BY department_id;",
    validate: (input) => {
      const clean = cleanSql(input);
      if (/^select\s+max\s*\(\s*avg\s*\(\s*salary\s*\)\s*\)\s+from\s+employees\s+group\s+by\s+department_id$/i.test(clean)) {
        return { ok: true, msg: "✓ Flawless! Nested aggregate function evaluated across department groupings." };
      }
      return { ok: false, msg: "Expected: <code>SELECT MAX(AVG(salary)) FROM employees GROUP BY department_id;</code>" };
    }
  },

  // ==========================================
  // PRACTICAL EXAM MIX TRACK (15% Weight - Tasks 42 to 48)
  // ==========================================
  {
    id: 42,
    module: "exam",
    category: "Practical Exam: Synthesis 1",
    title: "Exam Challenge 1: Schema Definition with Referential Integrity & Constraints",
    description: "Write a complete <code>CREATE TABLE projects</code> statement containing:<br/>" +
                 "• <code>proj_id NUMBER(5) CONSTRAINT pk_proj PRIMARY KEY</code><br/>" +
                 "• <code>proj_title VARCHAR2(60) NOT NULL</code><br/>" +
                 "• <code>budget NUMBER(10, 2) CONSTRAINT chk_budget CHECK (budget > 1000)</code><br/>" +
                 "• <code>start_date DATE</code><br/>" +
                 "• <code>dept_id NUMBER(4)</code><br/>" +
                 "• Out-of-line foreign key constraint: <code>CONSTRAINT fk_proj_dept FOREIGN KEY (dept_id) REFERENCES departments (dept_id)</code>",
    placeholder: "-- Enter full CREATE TABLE statement with inline and out-of-line constraints...",
    solution: "CREATE TABLE projects (\n    proj_id NUMBER(5) CONSTRAINT pk_proj PRIMARY KEY,\n    proj_title VARCHAR2(60) NOT NULL,\n    budget NUMBER(10, 2) CONSTRAINT chk_budget CHECK (budget > 1000),\n    start_date DATE,\n    dept_id NUMBER(4),\n    CONSTRAINT fk_proj_dept FOREIGN KEY (dept_id) REFERENCES departments (dept_id)\n);",
    validate: (input) => {
      const clean = cleanSql(input);
      if (!/^create\s+table\s+projects\s*\(/i.test(clean)) return { ok: false, msg: "Must begin with <code>CREATE TABLE projects ( ... )</code>" };
      if (!/proj_id\s+number\s*\(\s*5\s*\)\s+constraint\s+pk_proj\s+primary\s+key/i.test(clean)) return { ok: false, msg: "Check proj_id: must be <code>NUMBER(5) CONSTRAINT pk_proj PRIMARY KEY</code>." };
      if (!/proj_title\s+varchar2\s*\(\s*60\s*\)\s+not\s+null/i.test(clean)) return { ok: false, msg: "Check proj_title: must be <code>VARCHAR2(60) NOT NULL</code>." };
      if (!/budget\s+number\s*\(\s*10\s*,\s*2\s*\)\s+constraint\s+chk_budget\s+check\s*\(\s*budget\s*>\s*1000\s*\)/i.test(clean)) return { ok: false, msg: "Check budget: must be <code>NUMBER(10, 2) CONSTRAINT chk_budget CHECK (budget > 1000)</code>." };
      if (!/start_date\s+date/i.test(clean)) return { ok: false, msg: "Missing <code>start_date DATE</code>." };
      if (!/constraint\s+fk_proj_dept\s+foreign\s+key\s*\(\s*dept_id\s*\)\s+references\s+departments\s*\(\s*dept_id\s*\)/i.test(clean)) return { ok: false, msg: "Missing out-of-line foreign key: <code>CONSTRAINT fk_proj_dept FOREIGN KEY (dept_id) REFERENCES departments (dept_id)</code>" };
      return { ok: true, msg: "✓ 100% Exam Grade! Mastered multi-datatype table creation with named primary, check, not null, and referential integrity foreign keys." };
    }
  },
  {
    id: 43,
    module: "exam",
    category: "Practical Exam: Synthesis 2",
    title: "Exam Challenge 2: Evolutionary Maintenance Script (ADD, MODIFY, RENAME, DROP)",
    description: "Write an enterprise maintenance script for table <code>projects</code> containing three commands separated by semicolons:<br/>" +
                 "1. Add column <code>risk_rating VARCHAR2(10)</code> with constraint <code>CHECK (risk_rating IN ('LOW', 'MED', 'HIGH'))</code><br/>" +
                 "2. Modify <code>proj_title</code> to <code>VARCHAR2(120)</code><br/>" +
                 "3. Rename column <code>start_date</code> to <code>kickoff_date</code>",
    placeholder: "-- Enter 3 ALTER TABLE statements...",
    solution: "ALTER TABLE projects ADD (risk_rating VARCHAR2(10) CHECK (risk_rating IN ('LOW', 'MED', 'HIGH')));\nALTER TABLE projects MODIFY (proj_title VARCHAR2(120));\nALTER TABLE projects RENAME COLUMN start_date TO kickoff_date;",
    validate: (input) => {
      const stmts = input.split(";").map(s => cleanSql(s)).filter(s => s.length > 0);
      const hasAdd = stmts.some(s => /alter\s+table\s+projects\s+add\s*\(?.*risk_rating\s+varchar2\s*\(\s*10\s*\).*check\s*\(\s*risk_rating\s+in\s*\(\s*'low'\s*,\s*'med'\s*,\s*'high'\s*\)\s*\)/i.test(s));
      const hasMod = stmts.some(s => /alter\s+table\s+projects\s+modify\s*\(?\s*proj_title\s+varchar2\s*\(\s*120\s*\)\s*\)?/i.test(s));
      const hasRename = stmts.some(s => /alter\s+table\s+projects\s+rename\s+column\s+start_date\s+to\s+kickoff_date/i.test(s));
      if (hasAdd && hasMod && hasRename) return { ok: true, msg: "✓ 100% Exam Grade! Full evolutionary maintenance lifecycle executed without schema disruption." };
      return { ok: false, msg: "Review your 3 statements: 1. ADD risk_rating with CHECK IN ('LOW','MED','HIGH'), 2. MODIFY proj_title VARCHAR2(120), 3. RENAME COLUMN start_date TO kickoff_date." };
    }
  },
  {
    id: 44,
    module: "exam",
    category: "Practical Exam: Synthesis 3",
    title: "Exam Challenge 3: Case Normalization, Wildcards & Arithmetic Projection",
    description: "Write a query against <code>employees</code> that:<br/>" +
                 "• Projects <code>INITCAP(first_name)</code> with alias <code>clean_name</code><br/>" +
                 "• Projects calculated expression <code>ROUND(salary * 1.075, 2)</code> with alias <code>\"Revised Salary\"</code><br/>" +
                 "• Filters for employees where <code>LOWER(last_name) LIKE 'k%'</code> and <code>department_id IN (50, 80)</code><br/>" +
                 "• Orders results by <code>salary DESC</code>",
    placeholder: "-- Enter full query...",
    solution: 'SELECT INITCAP(first_name) AS clean_name, ROUND(salary * 1.075, 2) AS "Revised Salary" FROM employees WHERE LOWER(last_name) LIKE \'k%\' AND department_id IN (50, 80) ORDER BY salary DESC;',
    validate: (input) => {
      const clean = cleanSql(input);
      const hasInit = /initcap\s*\(\s*first_name\s*\)(\s+as)?\s+clean_name/i.test(clean);
      const hasRound = /round\s*\(\s*salary\s*\*\s*1\.075\s*,\s*2\s*\)/i.test(clean);
      const hasAlias = /"Revised Salary"/.test(clean);
      const hasWhere = /where/i.test(clean);
      const hasLowerLike = /lower\s*\(\s*last_name\s*\)\s+like\s+'k%'/i.test(clean);
      const hasIn = /department_id\s+in\s*\(\s*50\s*,\s*80\s*\)/i.test(clean);
      const hasOrder = /order\s+by\s+salary\s+desc$/i.test(clean);

      if (hasInit && hasRound && hasAlias && hasWhere && hasLowerLike && hasIn && hasOrder) {
        return { ok: true, msg: "✓ 100% Exam Grade! Successfully combined string normalization, numeric arithmetic rounding, case-insensitive wildcards, and descending sort." };
      }
      return { ok: false, msg: "Check requirements: INITCAP(first_name) AS clean_name, ROUND(salary*1.075, 2) AS \"Revised Salary\", WHERE LOWER(last_name) LIKE 'k%' AND department_id IN (50, 80) ORDER BY salary DESC." };
    }
  },
  {
    id: 45,
    module: "exam",
    category: "Practical Exam: Synthesis 4",
    title: "Exam Challenge 4: Date Arithmetic, Tenure Evaluation & String Formatting",
    description: "Write a query against <code>employees</code> that:<br/>" +
                 "• Projects <code>last_name || q'[ has served ]' || TRUNC(MONTHS_BETWEEN(SYSDATE, hire_date) / 12) || ' years'</code> with alias <code>tenure_report</code><br/>" +
                 "• Filters rows where <code>commission_pct IS NOT NULL</code> and <code>hire_date < '01-JAN-2020'</code><br/>" +
                 "• Orders by <code>hire_date ASC</code>",
    placeholder: "-- Enter query with q'[]', MONTHS_BETWEEN, TRUNC, IS NOT NULL...",
    solution: "SELECT last_name || q'[ has served ]' || TRUNC(MONTHS_BETWEEN(SYSDATE, hire_date) / 12) || ' years' AS tenure_report FROM employees WHERE commission_pct IS NOT NULL AND hire_date < '01-JAN-2020' ORDER BY hire_date ASC;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasQuote = /q'\[\s*has served\s*\]'/i.test(clean);
      const hasMonths = /months_between\s*\(\s*sysdate\s*,\s*hire_date\s*\)/i.test(clean);
      const hasTrunc = /trunc\s*\(\s*months_between\s*\(\s*sysdate\s*,\s*hire_date\s*\)\s*\/\s*12\s*\)/i.test(clean);
      const hasNotNull = /commission_pct\s+is\s+not\s+null/i.test(clean);
      const hasDateComp = /hire_date\s*<\s*'01-jan-2020'/i.test(clean);
      const hasOrder = /order\s+by\s+hire_date(\s+asc)?$/i.test(clean);

      if (hasQuote && hasMonths && hasTrunc && hasNotNull && hasDateComp && hasOrder) {
        return { ok: true, msg: "✓ 100% Exam Grade! Complex chronological tenure calculation combined with q'[]' literal handling and null checking." };
      }
      return { ok: false, msg: "Check components: q'[ has served ]', TRUNC(MONTHS_BETWEEN(SYSDATE, hire_date)/12), WHERE commission_pct IS NOT NULL AND hire_date < '01-JAN-2020' ORDER BY hire_date ASC." };
    }
  },
  {
    id: 46,
    module: "exam",
    category: "Practical Exam: Synthesis 5",
    title: "Exam Challenge 5: Reverse Position Search (Negative INSTR), Padding & Remainder",
    description: "Write a query against <code>employees</code> that:<br/>" +
                 "• Projects <code>RPAD(first_name, 12, '.')</code> with alias <code>formatted_name</code><br/>" +
                 "• Projects reverse position search of <code>'a'</code> in <code>last_name</code> scanning from the end with negative index: <code>INSTR(last_name, 'a', -1)</code> with alias <code>last_a_pos</code><br/>" +
                 "• Filters for even employee IDs using <code>MOD(employee_id, 2) = 0</code> and where <code>INSTR(last_name, 'a', -1) > 0</code>",
    placeholder: "-- Enter query with RPAD, negative INSTR, and MOD...",
    solution: "SELECT RPAD(first_name, 12, '.') AS formatted_name, INSTR(last_name, 'a', -1) AS last_a_pos FROM employees WHERE MOD(employee_id, 2) = 0 AND INSTR(last_name, 'a', -1) > 0;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasRpad = /rpad\s*\(\s*first_name\s*,\s*12\s*,\s*'\.'\s*\)(\s+as)?\s+formatted_name/i.test(clean);
      const hasInstr = /instr\s*\(\s*last_name\s*,\s*'a'\s*,\s*-1\s*\)(\s+as)?\s+last_a_pos/i.test(clean);
      const hasMod = /mod\s*\(\s*employee_id\s*,\s*2\s*\)\s*=\s*0/i.test(clean);
      const hasInstrFilter = /instr\s*\(\s*last_name\s*,\s*'a'\s*,\s*-1\s*\)\s*>\s*0/i.test(clean);

      if (hasRpad && hasInstr && hasMod && hasInstrFilter) {
        return { ok: true, msg: "✓ 100% Exam Grade! Successfully mastered negative-index right-to-left INSTR scanning, RPAD formatting, and MOD parity logic." };
      }
      return { ok: false, msg: "Check syntax: RPAD(first_name, 12, '.') AS formatted_name, INSTR(last_name, 'a', -1) AS last_a_pos WHERE MOD(employee_id, 2) = 0 AND INSTR(last_name, 'a', -1) > 0" };
    }
  },
  {
    id: 47,
    module: "exam",
    category: "Practical Exam: Synthesis 6",
    title: "Exam Challenge 6: The Full Lifecycle: WHERE, GROUP BY, HAVING, and ORDER BY",
    description: "Write the comprehensive analytical query from the curriculum:<br/>" +
                 "Select <code>job_id</code> and <code>SUM(salary) AS PayRoll</code> from <code>employees</code>, filter rows with <code>WHERE job_id NOT LIKE '%REP'</code>, partition by <code>GROUP BY job_id</code>, restrict groups with <code>HAVING SUM(salary) > 13000</code>, and sort by <code>ORDER BY SUM(salary)</code>.",
    placeholder: "-- Enter full query with WHERE, GROUP BY, HAVING, and ORDER BY...",
    solution: "SELECT job_id, SUM(salary) PayRoll FROM employees WHERE job_id NOT LIKE '%REP' GROUP BY job_id HAVING SUM(salary) > 13000 ORDER BY SUM(salary);",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasSelect = /^select\s+job_id\s*,\s*sum\s*\(\s*salary\s*\)(\s+as)?\s+payroll\s+from\s+employees/i.test(clean);
      const hasWhere = /where\s+job_id\s+not\s+like\s+'%rep'/i.test(clean);
      const hasGroupBy = /group\s+by\s+job_id/i.test(clean);
      const hasHaving = /having\s+sum\s*\(\s*salary\s*\)\s*>\s*13000/i.test(clean);
      const hasOrderBy = /order\s+by\s+sum\s*\(\s*salary\s*\)$/i.test(clean) || /order\s+by\s+payroll$/i.test(clean);

      if (hasSelect && hasWhere && hasGroupBy && hasHaving && hasOrderBy) {
        return { ok: true, msg: "✓ 100% Exam Grade! Perfect execution of the complete 5-clause Oracle query lifecycle (SELECT, WHERE, GROUP BY, HAVING, ORDER BY)." };
      }
      return { ok: false, msg: "Check syntax: SELECT job_id, SUM(salary) PayRoll FROM employees WHERE job_id NOT LIKE '%REP' GROUP BY job_id HAVING SUM(salary) > 13000 ORDER BY SUM(salary);" };
    }
  },
  {
    id: 48,
    module: "exam",
    category: "Practical Exam: Synthesis 7",
    title: "Exam Challenge 7: Aggregation with String Normalization & NVL Substitution",
    description: "Write a query against <code>employees</code> that:<br/>" +
                 "• Projects <code>UPPER(department_name)</code> from a joined or grouped context or simply <code>department_id</code><br/>" +
                 "• Projects <code>COUNT(*) AS total_staff</code><br/>" +
                 "• Projects <code>ROUND(AVG(NVL(commission_pct, 0)), 3) AS avg_comm_rate</code><br/>" +
                 "• Groups by <code>department_id</code> and has <code>COUNT(*) >= 5</code><br/>" +
                 "• Orders by <code>total_staff DESC</code>",
    placeholder: "-- Enter query with COUNT(*), ROUND, AVG, NVL, GROUP BY, and HAVING...",
    solution: "SELECT department_id, COUNT(*) AS total_staff, ROUND(AVG(NVL(commission_pct, 0)), 3) AS avg_comm_rate FROM employees GROUP BY department_id HAVING COUNT(*) >= 5 ORDER BY total_staff DESC;",
    validate: (input) => {
      const clean = cleanSql(input);
      const hasDept = /department_id/i.test(clean);
      const hasCount = /count\s*\(\s*\*\s*\)(\s+as)?\s+total_staff/i.test(clean);
      const hasRoundAvgNvl = /round\s*\(\s*avg\s*\(\s*nvl\s*\(\s*commission_pct\s*,\s*0\s*\)\s*\)\s*,\s*3\s*\)(\s+as)?\s+avg_comm_rate/i.test(clean);
      const hasGroupBy = /group\s+by\s+department_id/i.test(clean);
      const hasHaving = /having\s+count\s*\(\s*\*\s*\)\s*>=\s*5/i.test(clean);
      const hasOrderBy = /order\s+by\s+(total_staff|count\s*\(\s*\*\s*\))\s+desc$/i.test(clean);

      if (hasDept && hasCount && hasRoundAvgNvl && hasGroupBy && hasHaving && hasOrderBy) {
        return { ok: true, msg: "✓ 100% Exam Grade! Successfully fused single-row NVL & ROUND functions inside aggregate AVG and filtered using HAVING COUNT(*) >= 5." };
      }
      return { ok: false, msg: "Check syntax: SELECT department_id, COUNT(*) AS total_staff, ROUND(AVG(NVL(commission_pct, 0)), 3) AS avg_comm_rate FROM employees GROUP BY department_id HAVING COUNT(*) >= 5 ORDER BY total_staff DESC;" };
    }
  }
];

const completedTasks = new Set();

function renderTasks() {
  const container = document.getElementById("tasks-list");
  if (!container) return;
  container.innerHTML = "";

  const filteredTasks = tasks.filter(t => {
    if (activeLabFilter === "all") return true;
    return t.module === activeLabFilter;
  });

  filteredTasks.forEach((task) => {
    const isDone = completedTasks.has(task.id);
    const card = document.createElement("div");
    card.className = `task-card ${isDone ? "passed" : ""} ${task.module === "exam" ? "exam-card" : ""}`;
    card.id = `task-${task.id}`;

    card.innerHTML = `
      <div class="task-top">
        <span class="task-category ${task.module === "exam" ? "exam-badge" : ""}">${task.category}</span>
        <span class="status-badge ${isDone ? "passed" : ""}" id="badge-${task.id}">
          ${isDone ? "✓ Solved" : "Pending"}
        </span>
      </div>
      <h3 class="task-title">${task.title}</h3>
      <p class="task-instructions">${task.description}</p>
      
      <div class="task-editor">
        <textarea 
          class="code-field" 
          id="editor-${task.id}" 
          placeholder="${task.placeholder}"
          rows="3"
        ></textarea>
      </div>

      <div class="task-actions">
        <button class="btn btn-primary" onclick="evaluateTask(${task.id})">
          ▶ Evaluate Statement
        </button>
        <button class="btn btn-ghost" onclick="toggleSolution(${task.id})">
          👁️ Toggle Solution
        </button>
      </div>

      <div class="eval-feedback" id="feedback-${task.id}"></div>
      <div class="model-solution" id="solution-${task.id}">
        <span class="model-solution-title">Standard Solution:</span>
        <pre><code>${escapeHtml(task.solution)}</code></pre>
      </div>
    `;

    container.appendChild(card);
  });

  updateProgress();
}

function evaluateTask(id) {
  const task = tasks.find(t => t.id === id);
  const editor = document.getElementById(`editor-${id}`);
  const feedback = document.getElementById(`feedback-${id}`);
  const badge = document.getElementById(`badge-${id}`);
  const card = document.getElementById(`task-${id}`);

  const userCode = editor.value;

  if (!userCode.trim()) {
    feedback.className = "eval-feedback show error";
    feedback.innerHTML = "Please enter your SQL statement(s) before evaluating.";
    return;
  }

  const result = task.validate(userCode);

  feedback.className = `eval-feedback show ${result.ok ? "success" : "error"}`;
  feedback.innerHTML = result.msg;

  if (result.ok) {
    completedTasks.add(id);
    badge.className = "status-badge passed";
    badge.textContent = "✓ Solved";
    card.classList.add("passed");
  } else {
    completedTasks.delete(id);
    badge.className = "status-badge";
    badge.textContent = "Pending";
    card.classList.remove("passed");
  }

  updateProgress();
}

function toggleSolution(id) {
  const solEl = document.getElementById(`solution-${id}`);
  if (solEl) solEl.classList.toggle("show");
}

function updateProgress() {
  const count = completedTasks.size;
  const total = tasks.length;
  const pct = Math.round((count / total) * 100);

  const countEl = document.getElementById("progress-count");
  const pctEl = document.getElementById("progress-percent");
  const fillEl = document.getElementById("progress-fill");

  if (countEl) countEl.textContent = `${count} of ${total} challenges completed`;
  if (pctEl) pctEl.textContent = `${pct}%`;
  if (fillEl) fillEl.style.width = `${pct}%`;
}

function escapeHtml(string) {
  return String(string)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

document.addEventListener("DOMContentLoaded", () => {
  applyCurrentTheme();

  const themeBtn = document.getElementById("theme-toggle-btn");
  if (themeBtn) {
    themeBtn.addEventListener("click", toggleTheme);
  }

  renderTasks();
});
