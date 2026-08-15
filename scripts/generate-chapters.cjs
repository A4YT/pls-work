const fs = require('fs');
const path = require('path');

const chaptersDir = path.join(__dirname, '..', 'public', 'chapters');
if (!fs.existsSync(chaptersDir)) fs.mkdirSync(chaptersDir, { recursive: true });

const notes = {
  1: {
    keyPoints: [
      '<strong>Management</strong> is the process of planning, organising, staffing, directing and controlling to achieve organisational goals.',
      '<strong>Characteristics:</strong> goal-oriented, pervasive, multidimensional, continuous, group activity, dynamic, intangible force.',
      '<strong>Levels of management:</strong> Top level (Board, CEO), Middle level (divisional/departmental heads) and Supervisory/Operational level (foremen, supervisors).',
      '<strong>Functions of management:</strong> Planning, Organising, Staffing, Directing and Controlling.',
      '<strong>Coordination</strong> synchronises all activities and is called the essence of management.',
      '<strong>Management as an art</strong> requires practical knowledge, creativity and skill.',
      '<strong>Management as a science</strong> has systematic body of knowledge and cause-effect relationships.',
      '<strong>Management as a profession</strong> has specialised knowledge, formal education, code of conduct and professional associations.',
      '<strong>Objectives:</strong> Organisational (survival, profit, growth), Social (employment, welfare) and Personal (recognition, growth).',
      '<strong>Importance:</strong> achieves group goals, efficient resource use, cost reduction, adaptation to change and better living standards.',
    ],
    definitions: [
      ['Effectiveness', 'Completing tasks and achieving desired goals.'],
      ['Efficiency', 'Doing tasks correctly with minimum cost, time and resources.'],
      ['Planning', 'Deciding in advance what to do and how to do it.'],
      ['Organising', 'Grouping activities, assigning duties and delegating authority.'],
      ['Staffing', 'Recruitment, selection, training and placement of employees.'],
      ['Directing', 'Instructing, guiding, motivating and leading employees.'],
      ['Controlling', 'Measuring performance against standards and taking corrective action.'],
      ['Coordination', 'Synchronising activities of different departments.'],
    ],
    examTips: [
      'Use examples when explaining characteristics of management.',
      'Distinguish clearly between efficiency and effectiveness.',
      'Draw the levels of management pyramid if asked.',
      'Remember: coordination is not a separate function, it is the essence of all functions.',
      'For essays, cover meaning, features, objectives and importance of management.',
    ],
  },
  2: {
    keyPoints: [
      '<strong>Principles of management</strong> are general guidelines for managerial decision making and action.',
      'They are <strong>universal, flexible, situational</strong> and based on <strong>cause-effect relationships</strong>.',
      '<strong>Henry Fayol</strong> is known as the father of modern management and gave 14 principles.',
      '<strong>F.W. Taylor</strong> is known as the father of scientific management.',
      'Fayol\'s principles include division of work, authority & responsibility, discipline, unity of command, unity of direction, subordination of individual interest, remuneration, centralisation, scalar chain, order, equity, stability of tenure, initiative and esprit de corps.',
      '<strong>Scientific management</strong> uses scientific methods to find the best way of doing work.',
      '<strong>Taylor\'s techniques:</strong> time study, motion study, method study, fatigue study, differential piece wage system, mental revolution and functional foremanship.',
      '<strong>Unity of command</strong> means one subordinate should receive orders from one superior.',
      '<strong>Unity of direction</strong> means one head and one plan for similar activities.',
      '<strong>Gang plank</strong> allows direct communication between two departments with permission.',
    ],
    definitions: [
      ['Division of work', 'Subdividing work into small tasks for specialisation.'],
      ['Authority and responsibility', 'Right to command and obligation to perform duties.'],
      ['Discipline', 'Obedience and respect for organisational rules.'],
      ['Centralisation', 'Concentration of authority at the top.'],
      ['Decentralisation', 'Dispersal of authority to lower levels.'],
      ['Scalar chain', 'Chain of superiors from top to bottom.'],
      ['Esprit de corps', 'Union is strength; harmony among workers.'],
      ['Differential piece wage', 'Higher rate for workers exceeding standard output.'],
    ],
    examTips: [
      'Learn the 14 principles of Fayol with examples.',
      'Compare Fayol and Taylor in terms of focus and contribution.',
      'Explain Taylor\'s scientific management techniques with definitions.',
      'Use diagrams for functional foremanship (4 planning + 4 execution foremen).',
      'Distinguish unity of command from unity of direction.',
    ],
  },
  3: {
    keyPoints: [
      '<strong>Business environment</strong> is the sum total of all external forces affecting business.',
      '<strong>Dimensions:</strong> economic, social, technological, political and legal.',
      '<strong>Economic reforms of 1991</strong> are called LPG: Liberalisation, Privatisation and Globalisation.',
      '<strong>Liberalisation</strong> removes government restrictions on business.',
      '<strong>Privatisation</strong> reduces the role of public sector through disinvestment.',
      '<strong>Globalisation</strong> integrates economies and businesses across the world.',
      '<strong>Importance:</strong> helps identify opportunities and threats, plan better, tap resources and improve performance.',
      '<strong>Specific forces</strong> affect particular firms; <strong>general forces</strong> affect all firms.',
      '<strong>WTO</strong> regulates international trade and promotes liberalisation.',
      'Recent policies: GST, Demonetisation (2016), Make in India, Digital India.',
    ],
    definitions: [
      ['Economic environment', 'GDP, income, interest rates, inflation and taxes.'],
      ['Social environment', 'Customs, traditions, values, education and lifestyle.'],
      ['Technological environment', 'Technology, R&D and innovation.'],
      ['Political environment', 'Political stability and government attitude.'],
      ['Legal environment', 'Laws and regulations affecting business.'],
      ['Disinvestment', 'Selling shares of public sector undertakings to private sector.'],
      ['Foreign Direct Investment', 'Investment by foreign companies in a country.'],
      ['GST', 'Unified indirect tax on goods and services in India.'],
    ],
    examTips: [
      'Explain each dimension with 2-3 examples relevant to Indian business.',
      'For LPG, discuss features and impact on Indian economy.',
      'Link current events like GST and Demonetisation to business environment.',
      'Distinguish between opportunities and threats.',
      'Use the SWOT framework for analysis where appropriate.',
    ],
  },
  4: {
    keyPoints: [
      '<strong>Planning</strong> is deciding in advance what to do, how, when, where and by whom.',
      '<strong>Features:</strong> goal-oriented, futuristic, pervasive, continuous, flexible and intellectual.',
      '<strong>Importance:</strong> provides direction, reduces risk, minimises waste, sets standards and helps control.',
      '<strong>Limitations:</strong> rigidity, costly, time-consuming, uncertainty and reduced creativity.',
      '<strong>Types of plans:</strong> objectives, strategy, policy, procedure, method, rule, programme and budget.',
      '<strong>Single-use plans</strong> are for one-time goals; <strong>standing plans</strong> are used repeatedly.',
      '<strong>Strategic plans</strong> are long-term; <strong>tactical plans</strong> medium-term; <strong>operational plans</strong> short-term.',
      '<strong>Planning process:</strong> set objectives, develop premises, identify alternatives, evaluate, select, implement and follow up.',
      '<strong>Management by Objectives (MBO)</strong> was introduced by Peter Drucker; objectives are set jointly.',
      '<strong>Budget</strong> is a quantitative expression of a plan in monetary terms.',
    ],
    definitions: [
      ['Objectives', 'Specific results an organisation wants to achieve.'],
      ['Strategy', 'Long-term plan to achieve objectives in a dynamic environment.'],
      ['Policy', 'General guideline for decision making.'],
      ['Procedure', 'Sequence of routine steps to perform an activity.'],
      ['Rule', 'Specific statement telling what should or should not be done.'],
      ['Programme', 'Combination of objectives, policies, procedures and rules.'],
      ['Budget', 'Quantitative expression of a plan in monetary terms.'],
      ['Forecasting', 'Predicting future conditions for planning.'],
    ],
    examTips: [
      'Distinguish between policies, procedures, methods, rules and programmes.',
      'Explain the planning process step-by-step.',
      'Mention limitations of planning to balance your answer.',
      'Use diagrams for types of plans and planning process.',
      'For MBO, explain meaning, steps and benefits.',
    ],
  },
  5: {
    keyPoints: [
      '<strong>Organising</strong> is identifying and grouping activities, assigning duties and creating authority-responsibility relationships.',
      '<strong>Process:</strong> identification of activities, departmentalisation, assignment of duties, establishing reporting relationships.',
      '<strong>Importance:</strong> benefits of specialisation, clarity in authority, avoids duplication, effective administration, growth and security.',
      '<strong>Functional structure</strong> groups by functions (production, marketing, finance).',
      '<strong>Divisional structure</strong> groups by products, regions or customers.',
      '<strong>Formal organisation</strong> is deliberately created; <strong>informal organisation</strong> arises spontaneously.',
      '<strong>Delegation</strong> is transfer of authority from superior to subordinate.',
      '<strong>Elements of delegation:</strong> authority, responsibility and accountability.',
      '<strong>Decentralisation</strong> is systematic dispersal of authority at all levels.',
      '<strong>Authority flows downward, accountability flows upward; responsibility cannot be delegated.</strong>',
    ],
    definitions: [
      ['Authority', 'Right to take decisions and command subordinates.'],
      ['Responsibility', 'Obligation to perform assigned duties.'],
      ['Accountability', 'Answerability for the outcome of assigned work.'],
      ['Span of management', 'Number of subordinates managed by a superior.'],
      ['Tall structure', 'Many levels and narrow span.'],
      ['Flat structure', 'Few levels and wide span.'],
      ['Matrix structure', 'Dual reporting to functional and project managers.'],
      ['Departmentation', 'Grouping of activities into departments.'],
    ],
    examTips: [
      'Draw organisation charts for functional and divisional structures.',
      'Distinguish delegation from decentralisation clearly.',
      'Remember: responsibility is absolute and cannot be delegated.',
      'Explain the importance of organising with examples.',
      'For essays, cover process, importance, structure types, delegation and decentralisation.',
    ],
  },
};

function renderChapter(ch) {
  const n = ch.id;
  const note = notes[n];
  const qCount = ch.terms.length * 4 + ch.tf.length + ch.brief.length + ch.essay.length;
  const keyList = note.keyPoints.map(p => `<li class="flex items-start gap-3"><span class="text-emerald-600 mt-1">•</span><span class="text-slate-700">${p}</span></li>`).join('');
  const defList = note.definitions.map(([term, def]) => `<div><dt>${term}</dt><dd>${def}</dd></div>`).join('');
  const tipsList = note.examTips.map(t => `<li class="flex items-start gap-3"><span class="text-amber-600 mt-1">★</span><span class="text-slate-700">${t}</span></li>`).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Chapter ${n}: ${ch.title} | Plus 2 Business Studies Onam Prep</title>
  <meta name="description" content="Study notes, key concepts and exam tips for Chapter ${n}: ${ch.title}.">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="../css/styles.css">
</head>
<body data-root-depth="1" class="bg-slate-50 text-slate-900 min-h-screen flex flex-col">
  <div id="site-header"></div>

  <main class="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
    <div class="mb-8">
      <div class="flex flex-wrap items-center gap-3 text-sm text-slate-500 mb-3">
        <a href="../index.html" class="hover:text-emerald-700">Home</a>
        <span>/</span>
        <span>Chapter ${n}</span>
      </div>
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 class="text-3xl md:text-4xl font-extrabold text-slate-900">Chapter ${n}: ${ch.title}</h1>
          <p class="mt-2 text-slate-600">${ch.description}</p>
        </div>
        <span class="inline-flex items-center bg-emerald-100 text-emerald-800 font-bold px-4 py-2 rounded-full">Onam weightage: ${ch.weight} marks</span>
      </div>
    </div>

    <div class="grid lg:grid-cols-3 gap-8">
      <div class="lg:col-span-2 space-y-8">
        <!-- Key points -->
        <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
          <h2 class="text-2xl font-bold text-slate-900 mb-5">Key Points</h2>
          <ul class="space-y-3">
            ${keyList}
          </ul>
        </section>

        <!-- Definitions -->
        <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
          <h2 class="text-2xl font-bold text-slate-900 mb-5">Important Definitions</h2>
          <dl class="def-list grid sm:grid-cols-2 gap-x-8">
            ${defList}
          </dl>
        </section>

        <!-- Exam tips -->
        <section class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
          <h2 class="text-2xl font-bold text-slate-900 mb-5">Exam Tips</h2>
          <ul class="space-y-3">
            ${tipsList}
          </ul>
        </section>
      </div>

      <!-- Sidebar -->
      <aside class="space-y-6">
        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 class="font-bold text-slate-900 mb-3">Practice this chapter</h3>
          <p class="text-sm text-slate-600 mb-4">This chapter includes ${qCount} generated practice questions.</p>
          <a href="../practice.html" class="block w-full text-center bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-4 py-2.5 rounded-lg transition">Start Practice</a>
        </div>

        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 class="font-bold text-slate-900 mb-3">Topics covered</h3>
          <ul class="text-sm space-y-2">
            ${ch.topics.map(t => `<li class="flex items-start gap-2"><span class="text-emerald-600">✓</span><span class="text-slate-700">${t}</span></li>`).join('')}
          </ul>
        </div>

        <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 class="font-bold text-slate-900 mb-3">All chapters</h3>
          <ul class="text-sm space-y-2">
            ${[1,2,3,4,5].map(i => `<li><a href="chapter${i}.html" class="${i === n ? 'text-emerald-700 font-semibold' : 'text-slate-600 hover:text-emerald-700'}">${i}. ${i === n ? ch.title : 'Chapter ' + i}</a></li>`).join('')}
          </ul>
        </div>
      </aside>
    </div>
  </main>

  <div id="site-footer"></div>

  <script src="../js/data.js"></script>
  <script src="../js/app.js"></script>
</body>
</html>
`;
}

// Load generated data
const dataPath = path.join(__dirname, '..', 'public', 'js', 'data.js');
const data = require(dataPath);
if (!data) {
  console.error('Could not load BSData');
  process.exit(1);
}

data.chapters.forEach(ch => {
  const html = renderChapter(ch);
  fs.writeFileSync(path.join(chaptersDir, `chapter${ch.id}.html`), html, 'utf8');
  console.log(`Created chapters/chapter${ch.id}.html`);
});
