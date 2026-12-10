/* Central profile data. Edit here; About, CV and Experience pages render from this file.
   - Social links: leave url null to hide the link (never use "#").
   - photo: path relative to site root (e.g. "assets/img/profile.jpg"); null shows a placeholder.
   - cvPdf: path to the real PDF (e.g. "assets/cv/ayeah-derrick-nsom-m-cv.pdf"); null hides the download button.
   - experience {title, organization, type, location, start, end, description, responsibilities[], contributions[], technologies[], achievements[]};
     education {qualification, institution, period}; certifications {name, issuer, year}; languages {name, level};
     skills {group, items[]}. Empty arrays hide the section (certifications) or show a "to be added" note.
   - The Skills page (skills-data.js) is separate: it lists technologies linked to portfolio projects. */
(function (g) {
  g.PROFILE = {
    name: "Ayeah Derrick Nsom-M",
    title: "Cloud & DevOps Engineer",
    location: null,
    email: "ayeahderick@gmail.com",
    alternateEmail: "nsomextechnologies@gmail.com",
    whatsapp: "+237651629350",
    phone: "+86 139 4902 6940",
    photo: "assets/img/profile.jpg",
    photoAlt: "Portrait of Ayeah Derrick Nsom-M",
    cvPdf: "assets/cv/ayeah-derrick-nsom-m-cv.pdf",
    intro: "I am a Cloud & DevOps Engineer focused on cloud engineering, infrastructure automation and reliable delivery workflows across AWS, Microsoft Azure and Google Cloud. I combine technical delivery with project planning, agile coordination and clear stakeholder communication.",
    bio: "I work across cloud infrastructure, DevOps practice and application delivery, with an interest in infrastructure as code, secure pipelines and observability. My portfolio projects include Terraform-provisioned AWS environments and a DevSecOps pipeline on AWS EKS. I also support project planning, delivery coordination and stakeholder communication.",
    summary: "Cloud & DevOps Engineer working across AWS, Microsoft Azure and Google Cloud, with experience in cloud architecture, infrastructure automation, CI/CD, application modernization and project delivery.",
    approach: [
      ["Building reliable infrastructure", "Define environments as code so they can be reviewed, repeated and recovered."],
      ["Automating repetitive processes", "Replace manual, error-prone steps with scripted and pipeline-driven ones."],
      ["Improving deployment workflows", "Make the path from commit to running service clear, consistent and observable."],
      ["Designing scalable cloud environments", "Choose architecture that can grow with the workload and be operated by the team."],
      ["Applying security-conscious practices", "Build checks such as code analysis and image scanning into delivery."],
      ["Solving practical problems", "Start from the business and technical problem, then pick the tools."]
    ],
    social: [
      { id: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/derrick-nsom-m-5332aa388" },
      { id: "github", label: "GitHub", url: "https://github.com/brightedge-tech" },
      { id: "medium", label: "Medium", url: null },
      { id: "nsomex", label: "NSOMEX website", url: "https://www.nsomex.com" }
    ],
    experience: [
      
      {
        title: "DevOps Engineer",
        organization: "Etech Consulting LLC",
        type: null,
        location: "Ohio City, OH (Remote)",
        start: "February 2020",
        end: "Present",
        description: "Designing and operating reliable cloud infrastructure and delivery platforms for production workloads.",
        responsibilities: [
          "Designed, implemented and maintained Jenkins and GitHub Actions CI/CD pipelines for 35+ microservices, integrating Docker builds, automated testing and deployment workflows.",
          "Automated non-production Dev and Staging environment shutdowns and restarts using Python and AWS Lambda scripts.",
          "Led the migration of 28 on-premises services to AWS EC2, RDS and S3, using Terraform to provision and manage infrastructure.",
          "Managed and optimized three production Kubernetes clusters on AWS EKS, comprising 180+ worker nodes, using Helm deployments, cluster autoscaling and workload resource optimization.",
          "Built and maintained a Prometheus, Grafana and Alertmanager observability stack for 120+ services, defining SLOs and severity-based alerting.",
          "Integrated DevSecOps controls across 25 repositories using SonarQube for SAST and Trivy for container vulnerability scanning, with automated security gates.",
          "Led production incident response for a 24/7 platform serving 2M+ users, developing operational runbooks, escalation procedures and blameless postmortems.",
          "Built a self-service Internal Developer Platform using Backstage and Argo CD, enabling eight development teams to deploy applications independently.",
          "Mentored and supported junior DevOps engineers through structured onboarding, technical knowledge sharing and pair programming in Terraform and Kubernetes.",
          "Developed Python automation for environment provisioning and release approval workflows, reducing manual administrative work and standardizing release processes."
        ],
        contributions: [
          "Optimized CI/CD execution through parallel jobs, build caching and automation.",
          "Implemented Multi-AZ architecture and improved AWS resource allocation.",
          "Standardized service onboarding and GitOps deployment workflows.",
          "Implemented automated security checks to identify and block critical vulnerabilities before production."
        ],
        technologies: [
          "AWS", "EC2", "EKS", "RDS", "S3", "Lambda", "Terraform", "Kubernetes", "Helm", "Docker",
          "Jenkins", "GitHub Actions", "Python", "Prometheus", "Grafana", "Alertmanager",
          "SonarQube", "Trivy", "Backstage", "Argo CD"
        ],
        achievements: [
          "Reduced average deployment time from 90 to 12 minutes and increased release frequency across 35+ microservices.",
          "Reduced monthly infrastructure costs by 32% while improving service availability to 99.95% during the migration of 28 services to AWS.",
          "Supported 40% traffic growth without manual capacity provisioning and reduced Kubernetes pod scheduling failures by 85%.",
          "Reduced Mean Time to Recovery (MTTR) from 45 to 8 minutes and alert noise by 70% across 120+ monitored services.",
          "Reduced security review time per release from two days to four hours while blocking 40+ critical vulnerabilities before production.",
          "Reduced Sev-1 incidents by 60% year over year and average customer-facing downtime per incident from 22 to 6 minutes.",
          "Reduced platform-team support tickets by 50% and shortened new-service onboarding from two weeks to two days."
        ]
      },

      {
        title: "Linux System Administrator", organization: "CHS", type: null, location: "Bamenda",
        start: "October 2017", end: "December 2019", description: null,
        responsibilities: [
          "Managed and maintained Linux servers.",
          "Installed, configured and updated Linux software.",
          "Performed backups and supported disaster recovery readiness.",
          "Managed user accounts, permissions and password policies.",
          "Automated tasks using Bash and Python.",
          "Configured DNS, DHCP and FTP services.",
          "Managed authentication and access control using LDAP and Active Directory integration.",
          "Troubleshot hardware and software issues."
        ],
        contributions: [],
        technologies: ["Linux", "Bash", "Python", "DNS", "DHCP", "FTP", "LDAP", "Active Directory"],
        achievements: []
      }
    ],
    education: [
      { qualification: "Computer Science", institution: "University of Buea", period: "September 2014 \u2013 June 2017" }
    ],
    certifications: [],
    languages: [
      { name: "English", level: "Expert" },
      { name: "French", level: "Fluent" }
    ],
    skills: [
      { group: "Operating systems", items: ["Linux", "Windows Server"] },
      { group: "Cloud platforms", items: ["AWS (EC2, EKS, IAM, S3, RDS)", "Microsoft Azure", "Google Cloud Platform (GCP)"] },
      { group: "Security", items: ["Snyk", "SonarQube", "Trivy", "RBAC", "HashiCorp Vault"] },
      { group: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB"] },
      { group: "Container orchestration", items: ["Kubernetes", "Helm", "Docker"] },
      { group: "Monitoring & observability", items: ["Prometheus", "Grafana"] },
      { group: "CI/CD", items: ["GitHub Actions", "Jenkins", "GitLab CI", "Harness"] },
      { group: "Infrastructure as code", items: ["Terraform", "CloudFormation"] },
      { group: "Configuration management", items: ["Ansible", "Puppet"] },
      { group: "Version control", items: ["Git", "GitHub", "GitLab"] },
      { group: "Scripting & programming", items: ["Bash", "Python"] },
      { group: "Project management", items: ["Project planning", "Agile delivery", "Jira", "Confluence", "Stakeholder communication"] },
      { group: "SDLC & collaboration", items: ["Agile", "Jira", "Confluence", "Slack"] },
      { group: "AI tools", items: ["GitHub Copilot", "Amazon Q Developer", "Cursor AI", "Claude", "OpenAI API"] }
    ]
  };
})(typeof window !== "undefined" ? window : global.window);
