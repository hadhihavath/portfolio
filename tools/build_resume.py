"""
Builds assets/Hadhi_Havath.pdf — the résumé linked from the site.

Edit the content below, then run from the project folder:

    python tools/build_resume.py

After rebuilding, bump the ?v= number on the résumé links in index.html
so browsers don't keep showing the cached old PDF.

Needs ReportLab:  pip install reportlab
"""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor, black
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate, Spacer

OUT = Path(__file__).resolve().parent.parent / "assets" / "Hadhi_Havath.pdf"

# --------------------------------------------------------------------------
# Content
# --------------------------------------------------------------------------
NAME = "MUHAMMED HADHI HAVATH"
HEADLINE = "FULL STACK DEVELOPER | PYTHON & DJANGO | FLUTTER | APPLICATION SECURITY"
LOCATION = "Kozhikode (Calicut), Kerala, India"
PHONE = "+91 9207659510"
EMAIL = "mrhavath@gmail.com"
LINKS = [
    ("Portfolio: hadhihavath.in", "https://hadhihavath.in"),
    ("GitHub: github.com/hadhihavath", "https://github.com/hadhihavath"),
    ("LinkedIn: linkedin.com/in/hadhihavath", "https://www.linkedin.com/in/hadhihavath"),
]

SUMMARY = (
    "Full Stack Developer and Systems Engineer with hands-on experience building web applications, REST APIs, "
    "cross-platform mobile apps, and digital platforms for operational workflows. Strongest in Python, Django, "
    "Flutter, JavaScript/TypeScript, and relational databases, with additional focus on application security, AI "
    "integration, and automation. Experienced in taking projects from requirements and implementation through "
    "troubleshooting, deployment coordination, and ongoing support, combining hands-on development with technical "
    "leadership and cross-functional coordination."
)

SKILLS = [
    ("Programming", "Python, JavaScript, TypeScript, Java, C, C++, PHP, Shell scripting, SQL"),
    ("Backend & APIs", "Django, Django REST Framework, Node.js, REST API design, Authentication and Authorization, JWT"),
    ("Frontend", "React, Angular, HTML5, CSS3, Bootstrap, Tailwind CSS, Responsive UI Development"),
    ("Mobile", "Flutter, Dart, Android Development, Kotlin"),
    ("Databases", "MySQL, PostgreSQL, MongoDB, Redis, Relational Database Design, Data Parsing"),
    ("Security", "OWASP Top 10, Application Security Review, API Hardening, Authentication Review, "
                 "Cybersecurity Fundamentals, Wi-Fi Security Auditing"),
    ("Tools & Platforms", "Git, GitHub, GitHub Actions, Linux, Docker, Nginx, Firebase, Android Studio, PyCharm"),
    ("Additional", "AI Integration, Computer Vision, OCR, Voice Automation, Troubleshooting, Technical "
                   "Documentation, IT Operations"),
]

EXPERIENCE = [
    ("Software Developer Lead", "CEEM Madaneeyam | Kerala, India | Present", [
        "Lead development and maintenance of the organisation's websites and applications, including hosting, "
        "servers, and application security.",
        "Coordinate with external developers and software vendors on application updates, bug fixes, and delivery "
        "of digital systems.",
        "Support the organisation's AI-enabled e-learning platform, including access management, operational "
        "continuity, and issue resolution.",
        "Collaborate with internal teams on content approvals, recruitment technology, data organisation, and "
        "reporting.",
        "Prepare and maintain technical documentation, technology evaluations, and implementation plans to improve "
        "visibility and consistency.",
    ]),
    ("Full Stack Developer & Systems Engineer", "Freelance / Independent Projects | Calicut, India | 2023 – Present", [
        "Build and maintain web and mobile applications using Python, Django, Flutter, JavaScript/TypeScript, and "
        "API-driven architectures.",
        "Develop features spanning user workflows, data handling, dashboards, scheduling, and operational tools.",
        "Review application security and access-control patterns, troubleshoot defects, and improve reliability and "
        "maintainability.",
        "Maintain personal and open-source projects across web development, mobile development, automation, and "
        "security research.",
    ]),
    ("Software Developer", "Maxlead Technologies | June 2024 – Present", [
        "Full stack web and application development for client products.",
    ]),
    ("Software Developer (Intern)", "Regional Technologies, Calicut | 3 months", [
        "Worked with Python/Django and Flutter on application development tasks.",
    ]),
]

PROJECTS = [
    ("RateTracker.in", "Django, Python, Tailwind CSS, REST APIs",
     "Market-rate tracking application for gold, commodities, and currency benchmarks, featuring periodic data "
     "collection, caching, and interactive charts."),
    ("Sha Collects", "Flutter, Dart, Firebase",
     "Route cash collection and recovery management app supporting field workflows, ledger synchronisation, "
     "receipt generation, and reconciliation."),
    ("Sign Language Interpreter", "Python, OpenCV, MediaPipe, Computer Vision",
     "Final-year project that recognises sign-language gestures and translates them into text and audio output."),
    ("Madaneeyam / CEEM Digital Platforms", "Web Technologies, Cloud Hosting",
     "Digital portals and administrative workflows for educational and community use, including event, "
     "admissions, and dashboard functionality."),
]
ADDITIONAL_PROJECTS = (
    "Boutique Book (appointment and client management); AI assistant and voice automation prototypes; e-commerce "
    "and payment-flow applications; real-time chat prototypes; disk-cleaning utility; Wi-Fi security auditing and "
    "cryptography experiments."
)

EDUCATION = ("Bachelor of Computer Applications (BCA)", "2021 – 2024",
             "University of Calicut | College of Applied Science (IHRD), Thamarassery")

DEVELOPMENT = [
    "Self-directed learning in cybersecurity, ethical hacking, application security, AI technologies, and software "
    "engineering.",
    "Project-based development across web, mobile, automation, and security-focused tools.",
]

TARGET_ROLES = ("Full Stack Developer | Python/Django Developer | Flutter Developer | Software Engineer | "
                "Application Security / Junior Security Engineer")

# --------------------------------------------------------------------------
# Layout
# --------------------------------------------------------------------------
LINK = HexColor("#1a0dab")
FONT, BOLD = "Helvetica", "Helvetica-Bold"

name_s = ParagraphStyle("name", fontName=BOLD, fontSize=22, leading=26, alignment=TA_CENTER, spaceAfter=2)
head_s = ParagraphStyle("head", fontName=BOLD, fontSize=9.6, leading=12, alignment=TA_CENTER, spaceAfter=5)
contact_s = ParagraphStyle("contact", fontName=FONT, fontSize=9.6, leading=12.6, alignment=TA_CENTER)
section_s = ParagraphStyle("section", fontName=BOLD, fontSize=11.2, leading=14, spaceBefore=13, spaceAfter=2)
body_s = ParagraphStyle("body", fontName=FONT, fontSize=9.8, leading=13.4)
role_s = ParagraphStyle("role", parent=body_s, spaceBefore=7, spaceAfter=2)
bullet_s = ParagraphStyle("bullet", parent=body_s, leftIndent=17, bulletIndent=5, spaceAfter=1.5)


def e(text):
    return escape(text)


def link(label, href):
    return f'<link href="{e(href)}"><font color="{LINK.hexval()}"><u>{e(label)}</u></font></link>'


def section(title):
    return [
        Paragraph(e(title.upper()), section_s),
        HRFlowable(width="100%", thickness=0.8, color=black, spaceBefore=1, spaceAfter=6),
    ]


def bullets(items):
    return [Paragraph(e(t), bullet_s, bulletText="•") for t in items]


def build():
    story = [
        Paragraph(e(NAME), name_s),
        Paragraph(e(HEADLINE), head_s),
        Paragraph(f"{e(LOCATION)} | {e(PHONE)} | {link(EMAIL, 'mailto:' + EMAIL)}", contact_s),
        Paragraph(" | ".join(link(label, href) for label, href in LINKS), contact_s),
    ]

    story += section("Professional Summary")
    story.append(Paragraph(e(SUMMARY), body_s))

    story += section("Technical Skills")
    story += [Paragraph(f"<b>{e(k)}:</b> {e(v)}", ParagraphStyle("sk", parent=body_s, spaceAfter=1.5))
              for k, v in SKILLS]

    story += section("Professional Experience")
    for title, meta, items in EXPERIENCE:
        story.append(KeepTogether([Paragraph(f"<b>{e(title)}</b> | {e(meta)}", role_s)] + bullets(items[:1])))
        story += bullets(items[1:])

    story += section("Selected Projects")
    for name, stack, desc in PROJECTS:
        story.append(KeepTogether([Paragraph(f"<b>{e(name)}</b> | {e(stack)}", role_s)] + bullets([desc])))
    story.append(Spacer(1, 4))
    story.append(Paragraph(f"<b>Additional Projects:</b> {e(ADDITIONAL_PROJECTS)}", body_s))

    story += section("Education")
    degree, years, school = EDUCATION
    story.append(Paragraph(f"<b>{e(degree)}</b> | {e(years)}", body_s))
    story.append(Paragraph(e(school), body_s))

    story += section("Professional Development")
    story += bullets(DEVELOPMENT)

    story += section("Target Roles")
    story.append(Paragraph(e(TARGET_ROLES), body_s))

    doc = SimpleDocTemplate(
        str(OUT), pagesize=A4,
        leftMargin=58, rightMargin=58, topMargin=46, bottomMargin=46,
        title="Muhammed Hadhi Havath - Resume", author="Muhammed Hadhi Havath",
        subject="Full Stack Developer | Python & Django | Flutter | Application Security",
    )
    doc.build(story)
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    build()
