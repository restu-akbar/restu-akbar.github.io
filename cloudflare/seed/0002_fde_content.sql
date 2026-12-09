-- FDE redesign content. Run AFTER migrations/0002_case_studies.sql.
--
--   wrangler d1 export restu-akbar-cms --remote --output backup-before-fde.sql   # backup first
--   wrangler d1 execute restu-akbar-cms --remote --file seed/0002_fde_content.sql
--
-- Safe to run more than once. It does NOT delete rows. What it changes:
--   settings: adds proof, pillars, seo; REPLACES role, hero.* copy, hero.capabilities and about
--             (merged into the existing hero object, so status/photo/cv/socials/email stay as they are)
--   experience: marks the Bandung State Polytechnic row as education (needs the kind column from migration 0002)
--   settings.photo: points to /img/profil-640.webp (optimised copy in public/img)
--   skills:   adds "AI & Data" (absorbs the old "Data" group), renames "Infrastructure" -> "Infrastructure & Ops"
--   projects: category switches from language (Laravel/Kotlin...) to type (AI / Backend & API / Mobile / Infra / Other)
--   case_studies: three entries. Items starting with "TODO(restu)" are hidden on the public site and
--             visible in the admin: replace them with real numbers, then save.

-- ---------- settings ----------
INSERT INTO settings (key, value) VALUES ('role', '"Forward Deployed Engineer · AI & Infrastructure"')
  ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now');
-- hero: merge into the existing object so the availability badge and anything else you edited is kept
INSERT INTO settings (key, value) VALUES ('hero', '{"headline": "I embed with your team and ship what actually works.", "lead": "Forward deployed engineer for enterprise AI. I work inside your team to find the real problem, then build agentic workflows and on-premises RAG, deploy them, and keep them running in production, on a full-stack and infrastructure foundation.", "capabilities": [{"title": "AI agents & RAG", "text": "Governed multi-agent workflows and permission-aware, on-premises retrieval."}, {"title": "Back-office systems & APIs", "text": "Laravel, Spring Boot and Node.js with clean REST APIs and clear docs."}, {"title": "Deployment & operations", "text": "Docker, Nginx, CI/CD, and production and on-premises servers."}, {"title": "Mobile apps", "text": "Kotlin and Jetpack Compose on clean architecture."}]}')
  ON CONFLICT(key) DO UPDATE SET value = json_patch(settings.value, excluded.value), updated_at = datetime('now');
INSERT INTO settings (key, value) VALUES ('about', '{"paragraphs": ["I''m a Solutions Engineer at TechMaju, delivering enterprise AI: governed agentic workflows, multi-agent SDLC automation, multi-model gateways and permission-aware RAG that runs on the client''s own infrastructure.", "Before that I built and ran production systems for campuses, government and companies, from the API to the server it lives on. I graduated in Informatics Engineering from Politeknik Negeri Bandung, and I''ve taught Java, so explaining technical things plainly comes naturally."]}') ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now');
INSERT INTO settings (key, value) VALUES ('proof', '{"items": [{"label": "years shipping to production", "since": "2025-06"}, {"label": "deployment targets", "value": "Cloud + on-prem"}, {"label": "domains", "value": "AI · Government · Campus"}, {"label": "systems live in production", "value": "TODO(restu): number of systems you can confirm are live"}]}') ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now');
INSERT INTO settings (key, value) VALUES ('pillars', '{"eyebrow": "On a deployment", "title": "What I do when I embed with a team.", "intro": "One engineer across the whole path, so nothing gets lost between the people who ask and the people who run it.", "items": [{"key": "Discover", "title": "Discover, on the client''s side", "text": "I sit with the people who do the work, map the process and the data, and write down the actual problem before choosing any technology. Output: a scoped problem, a PoC plan and the constraints (security, data residency, who may see what)."}, {"key": "Build", "title": "Build, from PoC to production", "text": "A working slice early, then hardened: agent workflows, retrieval pipelines, APIs and back-office tools, with reviews, tests and the feedback loops that make them better over time."}, {"key": "Run", "title": "Run, deploy and keep it healthy", "text": "CI/CD, containers, on-premises and cloud servers, monitoring, backups and access control. Done means running in production and still healthy next month."}]}') ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now');
INSERT INTO settings (key, value) VALUES ('seo', '{"title": "Restu Akbar · Forward Deployed Engineer · AI & Infrastructure", "description": "Forward deployed engineer who embeds with client teams to build, deploy and run enterprise AI (agentic workflows, on-premises RAG) and the systems under it.", "ogImage": "/media/profil-clean.jpg"}') ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now');

-- ---------- hero photo: 640px WebP shipped with the site (public/img), instead of the 1157px JPEG ----------
INSERT INTO settings (key, value) VALUES ('photo', '"/img/profil-640.webp"')
  ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now');

-- ---------- experience: the polytechnic entry is education, not a job ----------
UPDATE experience SET kind = 'education', years_active = 'August 2023 - August 2026' WHERE company LIKE 'Bandung State Polytechnic%';

-- ---------- skills ----------
INSERT OR IGNORE INTO skills (id, title, items) VALUES (11, 'AI & Data', '["LLM agents", "Multi-agent orchestration", "Agent governance", "RAG", "Vector databases", "Embedding models", "Rerankers", "Multi-model gateway", "PostgreSQL", "MongoDB", "MySQL", "Redis"]');
UPDATE skills SET id = 12 WHERE title = 'Application';
UPDATE skills SET id = 13, title = 'Infrastructure & Ops' WHERE title IN ('Infrastructure', 'Infrastructure & Ops');
DELETE FROM skills WHERE title = 'Data' AND EXISTS (SELECT 1 FROM skills WHERE id = 11);

-- ---------- projects: category by type (language stays in tech) ----------
UPDATE projects SET category = '["Other"]' WHERE id = 1;
UPDATE projects SET category = '["Other"]' WHERE id = 2;
UPDATE projects SET category = '["Backend & API"]' WHERE id = 3;
UPDATE projects SET category = '["Backend & API"]' WHERE id = 4;
UPDATE projects SET category = '["Mobile"]' WHERE id = 5;
UPDATE projects SET category = '["Backend & API"]' WHERE id = 6;
UPDATE projects SET category = '["Backend & API"]' WHERE id = 7;
UPDATE projects SET category = '["Other"]' WHERE id = 8;
UPDATE projects SET category = '["Backend & API", "Mobile"]' WHERE id = 9;
UPDATE projects SET category = '["Backend & API"]' WHERE id = 10;
UPDATE projects SET category = '["Backend & API", "Infra"]' WHERE id = 11;
UPDATE projects SET category = '["Backend & API"]' WHERE id = 12;

-- ---------- case studies ----------
DELETE FROM case_studies WHERE id IN (1,2,3);
INSERT INTO case_studies (id, title, tag, badges, context, problem, built, runs, outcome, tech, status) VALUES (1, 'Governed multi-agent software delivery', 'AI agents · Enterprise', '["in production"]', 'AI-native software delivery inside a client''s own codebases at TechMaju. Details are anonymised.', 'Teams wanted AI agents to do real SDLC work, but needed control over what each agent may do, a record of what it did, and a way for review decisions to improve the next run instead of being lost. TODO(restu): confirm or reword the client''s starting situation.', '["Specialised agents that automate SDLC activities directly in client repositories.", "Feedback loops that turn code-review findings and human decisions into reusable knowledge.", "Governance layer: role-based permissions, execution modes, pre-run constraints and comprehensive audit trails.", "Multi-model gateway so each task can use the right model."]', '["Agents run inside the client''s codebases under their permission model.", "Every run is constrained before it starts and logged after it finishes.", "TODO(restu): where it is hosted, how it is deployed and monitored."]', '["TODO(restu): measurable result, e.g. cycle time or review effort saved, only if shareable."]', '["LLM agents", "Multi-agent orchestration", "Multi-model gateway", "RBAC", "Audit trail"]', 'published');
INSERT INTO case_studies (id, title, tag, badges, context, problem, built, runs, outcome, tech, status) VALUES (2, 'Permission-aware RAG on the client''s own servers', 'RAG · On-premises', '["on-prem", "in production"]', 'Enterprise knowledge retrieval that must not leave the client''s infrastructure. Details are anonymised.', 'Knowledge lived in documents and systems with different access rules. The client needed answers grounded in those sources, without sending data to an external service and without exposing anything to someone who shouldn''t see it. TODO(restu): confirm or reword.', '["Private on-premises RAG pipelines with vector databases and embedding models.", "Rerankers to improve retrieval relevance and accuracy.", "Permission-aware retrieval, so results respect who is asking.", "Technical discovery, solution demos and PoCs with the client before the build."]', '["Deployed on-premises, on the client''s infrastructure.", "TODO(restu): stack, hardware, monitoring, update and backup process."]', '["TODO(restu): retrieval quality or adoption result, only if shareable."]', '["RAG", "Vector database", "Embeddings", "Rerankers", "On-premises"]', 'published');
INSERT INTO case_studies (id, title, tag, badges, context, problem, built, runs, outcome, tech, status) VALUES (3, 'Profiling & Dashboard Kepatuhan, Komdigi', 'Government · Data & API', '["live"]', 'Two applications at Indonesia''s Ministry of Communication and Digital Affairs: company profiles for broadcasting, postal and telecommunications, and a dashboard of annual compliance reports.', 'Company data sat in the Komdigi Datahub, and the profile and compliance applications had to show it consistently and accurately.', '["Updated the Profiling APIs for broadcasting, postal and telecommunications company profiles.", "Identified and integrated the Datahub data sources used by both applications.", "Built and improved the APIs behind the annual compliance dashboard.", "Kept data consistent and accurate between Datahub and the application services."]', '["Laravel backend services with scheduled jobs for data sync, on MySQL.", "Public at datahub.komdigi.go.id. TODO(restu): hosting and monitoring you were involved in, if any."]', '["TODO(restu): result, e.g. reports or companies covered, only if shareable."]', '["Laravel API", "Laravel Scheduler", "RESTful API", "MySQL"]', 'published');
