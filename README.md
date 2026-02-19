# Engineering Roadmaps & Progress Tracker

A structured data repository of **76 engineering career roadmaps** with AI-powered progress tracking for individual engineers. Roadmaps are divided into role-based paths (what you want to become) and skill-based paths (what you want to learn), each broken down into three proficiency levels with concrete checkpoints.

## Project Structure

```
roadmapshthings/
├── roadmaps/
│   ├── index.json                  # Master index of all 76 roadmaps
│   ├── role/                       # Role-based roadmap definitions
│   │   ├── web-development.json
│   │   ├── mobile-development.json
│   │   ├── ai-machine-learning.json
│   │   ├── data-analytics.json
│   │   ├── devops-security.json
│   │   ├── game-development.json
│   │   ├── design-architecture.json
│   │   ├── management-leadership.json
│   │   └── specialized-support.json
│   └── skill/                      # Skill-based roadmap definitions
│       ├── programming-languages.json
│       ├── frontend-technologies.json
│       ├── backend-frameworks.json
│       ├── mobile-cross-platform.json
│       ├── databases.json
│       ├── devops-cloud.json
│       ├── cs-system-design.json
│       └── emerging-technology.json
├── engineers/
│   ├── index.json                  # Master index of all engineers
│   └── eng-{NNN}.json             # Individual engineer progress files
├── skill-role-mapping.json         # Bidirectional skill ↔ role mapping
└── docs/
    ├── engineer-progress-schema.md # Schema reference & usage guide
    ├── skill-based-roadmaps.md     # Skill roadmap groupings
    ├── role-based-roadmaps.md      # Role roadmap groupings
    └── skill-role-mapping.md       # Mapping documentation
```

## Roadmap Types

### Role-Based Roadmaps (31 roles across 9 groups)

Career-oriented paths that define what skills and knowledge a specific engineering role requires.

| Group | Roles |
|-------|-------|
| Web Development | Frontend Beginner, Frontend, Backend Beginner, Backend, Full Stack |
| Mobile Development | Android, iOS |
| DevOps & Security | DevOps Beginner, DevOps, DevSecOps, Cyber Security |
| AI & Machine Learning | AI Engineer, AI and Data Scientist, Machine Learning, MLOps, AI Agents, AI Red Teaming |
| Data & Analytics | Data Analyst, Data Engineer, BI Analyst |
| Game Development | Game Developer, Server Side Game Developer |
| Design & Architecture | UX Design, API Design, Software Architect |
| Management & Leadership | Product Manager, Engineering Manager |
| Specialized Support | QA, Technical Writer, Developer Relations, Blockchain |

### Skill-Based Roadmaps (45 skills across 8 groups)

Technology-specific paths that cover individual tools, languages, and frameworks in depth.

| Group | Skills |
|-------|-------|
| Programming Languages | JavaScript, TypeScript, Python, Java, C++, Rust, Go, PHP, Ruby, Kotlin, Swift & SwiftUI |
| Frontend Technologies | HTML, CSS, React, Vue, Angular, Next.js, Design System |
| Backend Frameworks | Node.js, Spring Boot, Django, Laravel, Ruby on Rails, ASP.NET Core, WordPress |
| Mobile & Cross-Platform | Flutter, React Native |
| Databases & Data Storage | SQL, PostgreSQL, MongoDB, Redis, Elasticsearch |
| DevOps & Cloud | Docker, Kubernetes, AWS, Terraform, Cloudflare, Linux, Shell/Bash, Git and GitHub |
| CS Fundamentals & System Design | Computer Science, Data Structures & Algorithms, System Design, Design Architecture |
| Emerging Technology | Prompt Engineering |

## Roadmap Structure

Every roadmap follows a consistent three-level hierarchy:

```
Roadmap
└── Level (basic / intermediate / advanced)
    └── Checkpoint (major topic area)
        └── SubCheckpoint (specific skill or concept)
```

Each sub-checkpoint is the atomic unit of progress -- it is either unlocked or not.

## Engineer Progress Tracking

An AI scanning bot analyzes engineers' code and automatically detects which sub-checkpoints they have unlocked. Each engineer has a dedicated JSON file recording:

- **Which roadmaps** they are being tracked on (both role and skill)
- **Which sub-checkpoints** have been unlocked
- **Detection metadata**: first detected date, last detected date, and detection count
- **Timestamps**: creation date and last scan date

### Progress Calculation

To compute an engineer's progress on a given roadmap:

1. Load the roadmap definition to get all sub-checkpoints
2. Load the engineer's progress file
3. Count unlocked sub-checkpoints vs. total sub-checkpoints
4. Progress can be calculated at any granularity: per-level, per-checkpoint, or overall

### Sample Data

The repository includes 20 sample engineer profiles (`eng-001` through `eng-020`) with realistic progress data spanning various role and skill combinations.

## Skill-Role Mapping

The `skill-role-mapping.json` provides a bidirectional lookup:

- **By Role**: given a role, find all relevant skills (e.g., "Frontend" requires JavaScript, TypeScript, HTML, CSS, React, etc.)
- **By Skill**: given a skill, find all roles that use it (e.g., "Python" is used by Backend, DevOps, AI Engineer, Data Analyst, etc.)

This enables cross-referencing between the two roadmap types and powers features like skill gap analysis and recommended learning paths.

## Data Format

All data is stored as plain JSON files with no runtime dependencies. The schema is documented in detail in [`docs/engineer-progress-schema.md`](docs/engineer-progress-schema.md).

## License

This project is provided as-is for internal use.
