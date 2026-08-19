export const projects = [
  {
    number: '01',
    title: 'Bubble.io \u2192 Python Backend Bridge',
    tech: ['FastAPI', 'Python', 'Railway', 'REST API'],
    description:
      'Built an input-mapping layer connecting a Bubble.io frontend to a Python backend, transforming and routing form data to the correct API endpoints.',
    secondPoint:
      'Deployed the FastAPI service on Railway, enabling live API calls from Bubble.io to Python logic in real time \u2014 a working no-code-to-code bridge.',
    workflow: ['Bubble.io', 'Input Mapping', 'REST API', 'FastAPI', 'Python Logic', 'Response'],
    caseStudy: {
      problem:
        'Bubble.io forms needed to send structured data to a real backend, but the raw form output didn\u2019t match what the API endpoints expected.',
      solution:
        'An input-mapping layer sits between Bubble.io and the backend: it receives the raw submission, transforms the fields, and routes the request to the correct FastAPI endpoint.',
      contribution:
        'Designed the mapping layer, built and deployed the FastAPI service on Railway, and verified live calls worked end-to-end from the Bubble.io frontend.',
    },
  },
  {
    number: '02',
    title: 'CIN-Based Company Data Extraction',
    tech: ['Python', 'MCA API', 'n8n', 'Airtable'],
    description:
      'Automated extraction of company details such as name, directors, incorporation year, and industry by CIN via the MCA API.',
    secondPoint:
      'Applied JSON parsing and data transformation to turn raw API responses into clean, structured records.',
    thirdPoint: 'Handled null fields and API failures with conditional error-path logic for reliable runs.',
    workflow: ['CIN Input', 'MCA API Call', 'JSON Parsing', 'Error-Path Logic', 'Airtable Record'],
    caseStudy: {
      problem:
        'Looking up company details by CIN manually was slow and inconsistent, especially across records with missing or malformed fields.',
      solution:
        'An n8n workflow calls the MCA API for each CIN, parses the JSON response, and transforms it into a clean structured record \u2014 with conditional logic to handle null fields and API failures instead of breaking the run.',
      contribution:
        'Built the extraction workflow end-to-end in n8n, wrote the Python-side parsing and transformation logic, and designed the error-path handling.',
    },
  },
  {
    number: '03',
    title: 'AI-Driven Job Application Workflow',
    tech: ['n8n', 'LLM', 'Google Sheets'],
    description:
      'Built an n8n workflow that reads job descriptions and uses an LLM to auto-tailor application content per role.',
    secondPoint: 'Logged tailored outputs to Google Sheets for easy review and tracking.',
    workflow: ['Job Description', 'n8n', 'LLM', 'Tailored Application', 'Google Sheets'],
    caseStudy: {
      problem:
        'Sending the same generic application content to every role is easy to automate badly \u2014 the goal was tailored content without manual rewriting each time.',
      solution:
        'An n8n workflow reads a job description, passes it to an LLM with a prompt designed to tailor application content for that specific role, and logs the result to Google Sheets.',
      contribution:
        'Designed the workflow logic, wrote the prompt structure for consistent tailored output, and set up the Google Sheets logging step.',
    },
  },
  {
    number: '04',
    title: 'LinkedIn CFO Data Scraper',
    tech: ['Make.com', 'Data Pipeline', 'Airtable'],
    description:
      'Built a workflow to extract CFO-level decision-maker profiles at scale, filtered by job title, company size, and industry.',
    secondPoint:
      'Stored structured prospect data in Airtable, significantly cutting manual prospecting effort for the sales team.',
    workflow: ['Search', 'Filter', 'Extract', 'Transform', 'Airtable'],
    caseStudy: {
      problem:
        'The sales team needed a reliable way to build a list of CFO-level decision-makers without manually searching and copying data.',
      solution:
        'A Make.com pipeline searches and filters profiles by job title, company size, and industry, extracts the relevant fields, and transforms them into structured records stored in Airtable.',
      contribution:
        'Built the full Make.com pipeline \u2014 search, filter, extract, and transform steps \u2014 and structured the Airtable schema for the sales team to use directly.',
    },
  },
]
