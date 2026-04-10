INSERT INTO experience (role, company, period, location, display_order)
SELECT 'Software Engineer II', 'Booz Allen Hamilton', '2024 — Present', 'Syracuse, NY (Remote)', 1
WHERE NOT EXISTS (SELECT 1 FROM experience WHERE display_order = 1);

INSERT INTO experience (role, company, period, location, display_order)
SELECT 'Software Engineer', 'ASG Inc.', '2018 — 2024', 'Syracuse, NY', 2
WHERE NOT EXISTS (SELECT 1 FROM experience WHERE display_order = 2);

INSERT INTO education (institution, degree, year, display_order)
SELECT 'Utica University', 'B.S. Computer Science', 'December 2016', 1
WHERE NOT EXISTS (SELECT 1 FROM education WHERE display_order = 1);

INSERT INTO certification (name, status, display_order)
SELECT 'CompTIA Security+', 'Completed', 1
WHERE NOT EXISTS (SELECT 1 FROM certification WHERE display_order = 1);

INSERT INTO certification (name, status, display_order)
SELECT 'AWS Cloud Practitioner', 'Completed', 2
WHERE NOT EXISTS (SELECT 1 FROM certification WHERE display_order = 2);

INSERT INTO certification (name, status, display_order)
SELECT 'AZ-900 Azure Fundamentals', 'In Progress', 3
WHERE NOT EXISTS (SELECT 1 FROM certification WHERE display_order = 3);

INSERT INTO certification (name, status, display_order)
SELECT 'AWS Developer Associate', 'Planned', 4
WHERE NOT EXISTS (SELECT 1 FROM certification WHERE display_order = 4);

INSERT INTO certification (name, status, display_order)
SELECT 'AWS Solutions Architect Associate', 'Planned', 5
WHERE NOT EXISTS (SELECT 1 FROM certification WHERE display_order = 5);

INSERT INTO certification (name, status, display_order)
SELECT 'CKAD', 'Planned', 6
WHERE NOT EXISTS (SELECT 1 FROM certification WHERE display_order = 6);
