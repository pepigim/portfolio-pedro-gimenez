"""Generates an English translation of Pedro Gimenez's CV as a PDF,
mirroring the layout and content of the original Spanish CV.
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    HRFlowable,
)
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_RIGHT

BLUE = colors.HexColor("#1d4ed8")
DARK = colors.HexColor("#111827")
GRAY = colors.HexColor("#4b5563")

styles = {
    "name": ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=20, textColor=BLUE, leading=24),
    "title": ParagraphStyle("title", fontName="Helvetica", fontSize=12, textColor=DARK, leading=16),
    "contact": ParagraphStyle("contact", fontName="Helvetica", fontSize=9, textColor=DARK, alignment=TA_RIGHT, leading=13),
    "summary": ParagraphStyle("summary", fontName="Helvetica", fontSize=9.5, textColor=DARK, leading=14, spaceAfter=4),
    "section": ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=11, textColor=BLUE, spaceBefore=12, spaceAfter=4),
    "company": ParagraphStyle("company", fontName="Helvetica-Bold", fontSize=10, textColor=BLUE, spaceBefore=6),
    "role": ParagraphStyle("role", fontName="Helvetica-Bold", fontSize=9.5, textColor=DARK),
    "meta": ParagraphStyle("meta", fontName="Helvetica-Oblique", fontSize=9, textColor=GRAY),
    "bullet": ParagraphStyle("bullet", fontName="Helvetica", fontSize=9.5, textColor=DARK, leading=13.5, leftIndent=12, spaceAfter=2),
    "stack": ParagraphStyle("stack", fontName="Helvetica-Bold", fontSize=8.5, textColor=GRAY, spaceAfter=2),
    "sub": ParagraphStyle("sub", fontName="Helvetica-Bold", fontSize=9.5, textColor=DARK, spaceBefore=6),
    "small": ParagraphStyle("small", fontName="Helvetica", fontSize=9, textColor=DARK, leading=13),
}

def hr():
    return HRFlowable(width="100%", thickness=1, color=BLUE, spaceBefore=2, spaceAfter=8)

def bullet(text):
    return Paragraph(f"&bull;&nbsp;&nbsp;{text}", styles["bullet"])

story = []

header_left = [
    Paragraph("Pedro Gimenez", styles["name"]),
    Paragraph("Front End Developer", styles["title"]),
]
header_right = [
    Paragraph("Asunción, Paraguay (GMT-3)", styles["contact"]),
    Paragraph("(+595) 975 644909", styles["contact"]),
    Paragraph('<link href="mailto:ing.pedrogime@gmail.com">ing.pedrogime@gmail.com</link>', styles["contact"]),
    Paragraph('<link href="https://www.linkedin.com/in/pedro-gim%C3%A9nez">linkedin.com/in/pedro-gim&eacute;nez</link>', styles["contact"]),
]

header_table = Table([[header_left, header_right]], colWidths=[3.6 * inch, 3.4 * inch])
header_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
]))
story.append(header_table)
story.append(Spacer(1, 8))
story.append(hr())

story.append(Paragraph(
    "Front End Developer with 5+ years of experience, focused on design quality, best practices, and "
    "performance. I have delivered technology solutions for both public and private organizations, using "
    "JavaScript, React, Angular, and React Native, with additional full-stack experience (Node.js, "
    "Express, PostgreSQL). Passionate about continuous learning and new challenges, my goal is to keep "
    "growing professionally through innovation and technical excellence.",
    styles["summary"],
))

story.append(Paragraph("EXPERIENCE", styles["section"]))
story.append(hr())

experience = [
    {
        "company": "Excelsis",
        "period": "October 2025 – Present",
        "role": "Front End Developer",
        "bullets": [
            "Worked as a Front End developer on two simultaneous projects for public institutions. On the HR "
            "project for the Supreme Court of Justice (CSJ), I implemented the judicial districts module for "
            "candidate applications to positions at the Court, covering both the applicant view and internal "
            "access for verifiers and supervisors, achieving an 80% improvement in the module.",
            "On the SIGEBYS project for the Ministry of Economy and Finance (MEF), I improved the Asset "
            "Depreciation module experience by 75%, enabling the generation of the corresponding reports.",
        ],
        "stacks": [
            "Stack CSJ: React, JavaScript, MUI, HTML, CSS, Docker, APISix, Jira, Bitbucket.",
            "Stack MEF: Angular, TypeScript, HTML, CSS, GitLab, Redmine, Git.",
        ],
    },
    {
        "company": "Edge Mobile Ideas (for Millicom / Tigo Regional)",
        "period": "February 2025 – August 2025",
        "role": "Full Stack Developer",
        "bullets": [
            "Remote work from Asunción, Paraguay, for Millicom (Tigo Regional), developing and improving the "
            "Home Activator system, used by customers and sales agents in Paraguay, Colombia, Honduras, "
            "Guatemala, El Salvador, Nicaragua, and Bolivia.",
            "Improved the UX and performance of the platform in its assisted and self-service versions, "
            "facilitating customer self-management of services and improving sales processes. Achieved a "
            "60% improvement in operational efficiency, optimizing time and resources for thousands of users "
            "across the region.",
        ],
        "stacks": ["Stack: React, Node.js, TypeScript, AWS, Jenkins, GitLab, Strapi, HTML, CSS."],
    },
    {
        "company": "Banco Continental SAECA",
        "period": "September 2021 – February 2025",
        "role": "Front End / Full Stack Developer",
        "bullets": [
            "Improved the user experience and performance of the home banking platform, achieving an 80% "
            "optimization in request times. Also redesigned the bank's public website and added new modules "
            "that increased self-service by 70%.",
        ],
        "stacks": ["Stack: React, React Native, Angular, TypeScript, Strapi, Material-UI, HTML, CSS."],
    },
    {
        "company": "Cabaña los Troncos S.A.",
        "period": "September 2021 – February 2025",
        "role": "Front End Developer",
        "bullets": [
            "Implemented improvements to the card-unlock process and favorite-payments management on the "
            "bank's new website, achieving a 30% increase in online payment efficiency.",
        ],
        "stacks": ["Stack: React, TypeScript, Material-UI, HTML, CSS."],
    },
    {
        "company": "Datapar S.A.",
        "period": "May 2021 – August 2021",
        "role": "Mid-level Software Analyst",
        "bullets": [
            'Optimized the production module of the "Producción Web" system, improving raw-material flow '
            "performance by 25% from the front end.",
        ],
        "stacks": ["Stack: Angular, TypeScript, Java, HTML, CSS."],
    },
]

for job in experience:
    story.append(Table(
        [[Paragraph(job["company"], styles["company"]), Paragraph(job["period"], styles["meta"])]],
        colWidths=[4.8 * inch, 2.2 * inch],
        style=TableStyle([
            ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ("LEFTPADDING", (0, 0), (-1, -1), 0),
            ("RIGHTPADDING", (0, 0), (-1, -1), 0),
            ("ALIGN", (1, 0), (1, 0), "RIGHT"),
        ]),
    ))
    story.append(Paragraph(job["role"], styles["role"]))
    story.append(Spacer(1, 2))
    for b in job["bullets"]:
        story.append(bullet(b))
    for s in job["stacks"]:
        story.append(Paragraph(s, styles["stack"]))

story.append(Paragraph("PROJECTS", styles["section"]))
story.append(hr())
story.append(Paragraph(
    'Freelance Software Engineer – <link href="https://github.com/pepigim?tab=repositories">'
    "github.com/pepigim</link> – March 2021 – May 2021",
    styles["company"],
))
for b in [
    "Monthly expense-tracking system built in React.js, which helped users reduce their average spending "
    "by 30%.",
    "Weather forecast app built with React + TypeScript, improving city search speed and weekly forecast "
    "rendering by 30%.",
    "Veterinary clinic system built in React.js + Tailwind CSS, which improved patient registration and "
    "tracking by 40%.",
]:
    story.append(bullet(b))
story.append(Paragraph("Stack: React.js, TypeScript, Material UI, Tailwind CSS, HTML.", styles["stack"]))

story.append(Paragraph("SKILLS", styles["section"]))
story.append(hr())

skills_left = [
    Paragraph("Programming Languages", styles["sub"]),
    Paragraph("Advanced: JavaScript, TypeScript, PHP", styles["small"]),
    Paragraph("Intermediate: Java, C#", styles["small"]),
    Paragraph("Basic: Python, Ruby, C", styles["small"]),
    Paragraph("Frameworks &amp; Libraries", styles["sub"]),
    Paragraph("React, Angular, Node.js, Strapi, Material-UI, Tailwind CSS", styles["small"]),
    Paragraph("Tools &amp; DevOps", styles["sub"]),
    Paragraph("Git, GitLab, GitHub, Jenkins, Azure", styles["small"]),
]
skills_right = [
    Paragraph("Management &amp; Collaboration", styles["sub"]),
    Paragraph("Jira, Slack, Microsoft Teams", styles["small"]),
    Paragraph("Databases", styles["sub"]),
    Paragraph("Advanced: MySQL, PostgreSQL", styles["small"]),
    Paragraph("Intermediate: SQL Server, Oracle", styles["small"]),
    Paragraph("Basic: Firebird", styles["small"]),
    Paragraph("Agile Methodologies", styles["sub"]),
    Paragraph("Scrum, XP", styles["small"]),
    Paragraph("Languages", styles["sub"]),
    Paragraph("Spanish: Native", styles["small"]),
    Paragraph("English: B2 Upper Intermediate (currently in training)", styles["small"]),
]

skills_table = Table([[skills_left, skills_right]], colWidths=[3.6 * inch, 3.4 * inch])
skills_table.setStyle(TableStyle([
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LEFTPADDING", (0, 0), (-1, -1), 0),
    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
]))
story.append(skills_table)

story.append(Paragraph("EDUCATION", styles["section"]))
story.append(hr())
story.append(Paragraph("Universidad Nacional de Itapúa, School of Engineering", styles["company"]))
story.append(Paragraph("Encarnación, Paraguay", styles["small"]))
story.append(Paragraph("Computer Engineering – November 2013", styles["small"]))

story.append(Paragraph("CERTIFICATIONS", styles["section"]))
story.append(hr())
story.append(bullet("Intermediate English – Centro Cultural Paraguayo Americano (CCPA), 2013"))

doc = SimpleDocTemplate(
    "public/CV-Pedro-Gimenez-EN.pdf",
    pagesize=letter,
    topMargin=0.55 * inch,
    bottomMargin=0.55 * inch,
    leftMargin=0.65 * inch,
    rightMargin=0.65 * inch,
    title="Pedro Gimenez - CV",
)
doc.build(story)
print("done")
