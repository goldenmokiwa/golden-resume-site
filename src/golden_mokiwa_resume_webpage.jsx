export default function GoldenMokiwaResumePage() {
  const skills = [
    "SCCM / MECM",
    "Microsoft Intune",
    "Autopilot",
    "Nexthink",
    "PowerShell Automation",
    "Endpoint Security",
    "BitLocker",
    "Ivanti",
    "VPN Administration",
    "Windows OS Deployment",
    "Patch Management",
    "Azure AD / Entra ID",
  ];

  const experience = [
    {
      title: "Senior End User Computing Architect (Contractor)",
      company: "Evercore",
      period: "December 2023 – Present",
      bullets: [
        "Own enterprise Windows endpoint architecture and OS lifecycle management supporting 6,000+ devices in a regulated financial services environment.",
        "Designed and implemented a Nexthink-based Digital Employee Experience (DEX) monitoring solution spanning 6,000 endpoints.",
        "Created advanced NQL queries to proactively detect performance degradation and endpoint issues.",
        "Automated remediation using PowerShell and Nexthink Remote Actions, reducing manual effort and speeding resolution times.",
        "Linked Intune, Ivanti, and AI-driven workflows for proactive problem-solving and self-healing endpoint operations.",
        "Reduced incident tickets by 35% through proactive monitoring, automation, and improved user experience metrics.",
        "Managed BitLocker encryption policies and endpoint security compliance aligned with financial industry standards.",
        "Provided Tier 3 escalation support for complex endpoint, network, certificate, and VPN issues.",
        "Increased patch compliance by 25% through optimized update deployment and monitoring strategies.",
        "Engineered and supported Microsoft Intune and MECM (SCCM), including OS deployment, application deployment, patching, compliance baselines, and client health monitoring.",
        "Administered VPN clients including Palo Alto GlobalProtect, Cisco AnyConnect, and Pulse Secure for enterprise and high-security financial platforms.",
        "Diagnosed complex VPN issues involving certificate lifecycle management, endpoint compliance, and secure tunnel negotiation."
      ]
    },
    {
      title: "System Engineer (Contractor)",
      company: "U.S. Department of Veterans Affairs",
      period: "October 2021 – September 2023",
      bullets: [
        "Engineered and optimized a large-scale SCCM environment supporting 750K+ endpoints across a highly regulated federal infrastructure.",
        "Led solution design and requirements analysis, translating business and security needs into scalable endpoint management architectures.",
        "Designed and maintained standardized Windows 10/11 gold images, improving deployment consistency and reducing imaging failures.",
        "Built and optimized SCCM Task Sequences for OS deployment and application delivery.",
        "Delivered reporting on application compliance and security vulnerabilities to support proactive remediation.",
        "Managed patch lifecycle operations, improving security posture and endpoint reliability.",
        "Collaborated with cross-functional teams to enforce federal compliance standards and endpoint security requirements.",
        "Implemented Intune and Autopilot capabilities to modernize provisioning and endpoint management.",
        "Used PowerShell scripting to automate operational tasks and streamline troubleshooting."
      ]
    },
    {
      title: "Sr. Desktop Engineer",
      company: "UVHN – Champlain Valley Physicians Hospital",
      period: "September 2013 – September 2021",
      bullets: [
        "Managed SCCM infrastructure supporting 25K+ endpoints and 5K+ users in a healthcare environment.",
        "Engineered SCCM deployments and integrations across enterprise hospital systems.",
        "Led SCCM upgrades and modernization initiatives involving SCCM, GPO, and WSUS.",
        "Improved endpoint security by transitioning encryption solutions from Sophos and Dell Data Encryption to BitLocker.",
        "Integrated an additional hospital into the SCCM Central Administration Site for multi-site scalability.",
        "Conducted system audits and compliance reviews to resolve configuration drift and deployment issues.",
        "Mentored junior engineers on SCCM best practices and troubleshooting methodologies.",
        "Managed Microsoft Intune for mobile device and application management.",
        "Integrated Intune with Azure Active Directory and Office 365 and maintained SOPs and technical documentation."
      ]
    }
  ];

  const certifications = [
    "Microsoft Certified: Azure AI Fundamentals (AI-900)",
    "Citrix Certified Associate - Virtualization (CCA-V)",
    "MCTS - Administering and Deploying System Center Configuration Manager",
    "MCSE",
    "MCDBA"
  ];

  return (
    <div id="top" className="min-h-screen bg-slate-50 text-slate-900">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:px-10">
          <div className="grid gap-10 md:grid-cols-[1.5fr,1fr] md:items-center">
            <div>
              <p className="mb-3 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm tracking-wide">
                Senior End User Computing Architect
              </p>
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Golden Mokiwa</h1>
              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-200">
                Enterprise Endpoint Engineer with 10+ years of experience across financial, federal, and healthcare environments, specializing in SCCM, Intune, Nexthink, automation, endpoint security, and modern device management.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-200">
                <span className="rounded-full bg-white/10 px-4 py-2"> NY | DC | MD | VA </span>
                <span className="rounded-full bg-white/10 px-4 py-2">Open to consulting / contract roles</span>
                <span className="rounded-full bg-white/10 px-4 py-2">6K to 750K+ endpoint environments</span>
              </div>
            </div>

            <div className="rounded-3xl bg-white/10 p-6 shadow-2xl backdrop-blur">
              <h2 className="text-xl font-semibold">Quick Contact</h2>
              <div className="mt-5 space-y-3 text-sm text-slate-100">
                <p><span className="font-semibold">Email:</span> GoldenMokiwa@gmail.com</p>
                <p><span className="font-semibold">Phone:</span> (518) 414-0496</p>
                <p><span className="font-semibold">Location:</span> Newkirk Ave, Brooklyn, NY 11228</p>
                <p><span className="font-semibold">LinkedIn:</span> linkedin.com/in/golden-mokiwa</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="mailto:GoldenMokiwa@gmail.com" className="rounded-2xl bg-white px-5 py-3 font-medium text-slate-900 shadow hover:scale-[1.02] transition">
                  Contact Me
                </a>
                <a href="#experience" className="rounded-2xl border border-white/30 px-5 py-3 font-medium text-white hover:bg-white/10 transition">
                  View Experience
                </a>
                <a href="/Golden_Mokiwa_Top1_Resume.pdf" download className="rounded-2xl border border-white/30 px-5 py-3 font-medium text-white hover:bg-white/10 transition">
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-3xl font-bold text-blue-900">10+</h3>
            <p className="mt-2 text-sm text-slate-600">Years of endpoint engineering experience</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-3xl font-bold text-blue-900">750K+</h3>
            <p className="mt-2 text-sm text-slate-600">Largest endpoint environment supported</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
            <h3 className="text-3xl font-bold text-blue-900">35%</h3>
            <p className="mt-2 text-sm text-slate-600">Incident reduction through proactive monitoring</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-6 md:px-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr,1.9fr]">
          <div className="space-y-8">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-2xl font-bold text-slate-900">About Me</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                I help organizations modernize endpoint management, improve user experience, strengthen security, and automate IT operations at scale. My background includes enterprise architecture, OS lifecycle management, patch compliance, Nexthink DEX, Intune, SCCM, VPN engineering, and PowerShell automation.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-2xl font-bold text-slate-900">Core Skills</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span key={skill} className="rounded-full bg-slate-100 px-3 py-2 text-sm text-slate-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-2xl font-bold text-slate-900">Certifications</h2>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {certifications.map((cert) => (
                  <li key={cert} className="rounded-2xl bg-slate-50 px-4 py-3 ring-1 ring-slate-200">
                    {cert}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div id="experience" className="space-y-6">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h2 className="text-2xl font-bold text-slate-900">Professional Experience</h2>
              <p className="mt-3 text-sm text-slate-600">
                Highlights from roles focused on endpoint architecture, systems management, automation, security, digital employee experience, and enterprise support.
              </p>
            </div>

            {experience.map((job) => (
              <div key={`${job.company}-${job.period}`} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                    <p className="text-base font-medium text-blue-900">{job.company}</p>
                  </div>
                  <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-900">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
                  {job.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-blue-900" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 md:px-10">
        <div className="rounded-[2rem] bg-slate-900 px-8 py-10 text-white shadow-2xl">
          <h2 className="text-3xl font-bold">Need an endpoint engineer who can improve stability, security, and user experience?</h2>
          <p className="mt-3 max-w-3xl text-slate-300">
            I bring enterprise experience across highly regulated industries with a strong focus on automation, modern endpoint management, and scalable operational excellence.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="mailto:GoldenMokiwa@gmail.com" className="rounded-2xl bg-white px-5 py-3 font-medium text-slate-900 shadow hover:scale-[1.02] transition">
              Hire / Contact Me
            </a>
            <a href="#top" className="rounded-2xl border border-white/20 px-5 py-3 font-medium text-white hover:bg-white/10 transition">
              Back to Top
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12 md:px-10">
        <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-3xl font-bold text-slate-900">Consulting Services</h2>
          <p className="mt-3 text-slate-600 max-w-3xl">Flexible packages for organizations looking to modernize endpoint management, improve security, and automate operations.</p>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border p-6">
              <h3 className="text-xl font-semibold">SCCM Optimization</h3>
              <p className="mt-2 text-sm text-slate-600">Improve performance, client health, and deployment success rates.</p>
              <ul className="mt-4 text-sm space-y-2 text-slate-600">
                <li>• SCCM health assessment</li>
                <li>• Task sequence optimization</li>
                <li>• Patch compliance improvements</li>
              </ul>
            </div>

            <div className="rounded-2xl border p-6">
              <h3 className="text-xl font-semibold">Intune & Modern Management</h3>
              <p className="mt-2 text-sm text-slate-600">Transition to cloud-based endpoint management and Autopilot.</p>
              <ul className="mt-4 text-sm space-y-2 text-slate-600">
                <li>• Co-management setup</li>
                <li>• Autopilot deployment</li>
                <li>• Compliance & security policies</li>
              </ul>
            </div>

            <div className="rounded-2xl border p-6">
              <h3 className="text-xl font-semibold">Automation & AI</h3>
              <p className="mt-2 text-sm text-slate-600">Reduce manual work using PowerShell and AI-driven workflows.</p>
              <ul className="mt-4 text-sm space-y-2 text-slate-600">
                <li>• Log analysis automation</li>
                <li>• Self-healing endpoints</li>
                <li>• ChatGPT troubleshooting workflows</li>
              </ul>
            </div>
          </div>

          <div className="mt-10 text-center">
            <a href="https://calendly.com/goldenmokiwa/30min" target="_blank" className="rounded-2xl bg-blue-900 px-6 py-4 text-white font-semibold shadow hover:scale-[1.02] transition">
              Book a Call
            </a>
            <p className="mt-3 text-sm text-slate-500"></p>
          </div>
        </div>
      </section>

    </div>
  );
}
