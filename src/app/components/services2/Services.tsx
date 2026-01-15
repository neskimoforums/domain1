
type Service = {
  title: string;
  description: string;
  accent: "purple" | "blue" | "pink" | "indigo";
};

const services: Service[] = [
  {
    title: "Advanced Troubleshooting",
    description: "Complex hardware, software, and network issue resolution",
    accent: "purple",
  },
  {
    title: "System Administration",
    description: "Windows/Linux server management and optimization",
    accent: "blue",
  },
  {
    title: "Network Configuration",
    description: "VPN, firewall, routing, and switch management",
    accent: "pink",
  },
  {
    title: "Database Support",
    description: "SQL/NoSQL troubleshooting and performance tuning",
    accent: "indigo",
  },
  {
    title: "Application Support",
    description: "Enterprise software debugging and user support",
    accent: "purple",
  },
  {
    title: "Incident Management",
    description: "ITIL-based escalation and resolution workflows",
    accent: "blue",
  },
  {
    title: "Security Operations",
    description: "Patch management, vulnerability assessment, access control",
    accent: "pink",
  },
  {
    title: "Cloud Infrastructure",
    description: "AWS, Azure, GCP support and troubleshooting",
    accent: "indigo",
  },
  {
    title: "Documentation & Training",
    description: "Knowledge base creation and Tier-1 coaching",
    accent: "purple",
  },
];

function accentClasses(accent: Service["accent"]) {
  switch (accent) {
    case "purple":
      return { border: "border-purple-600", text: "text-purple-600" };
    case "blue":
      return { border: "border-blue-600", text: "text-blue-600" };
    case "pink":
      return { border: "border-pink-600", text: "text-pink-600" };
    case "indigo":
      return { border: "border-indigo-600", text: "text-indigo-600" };
    default:
      return { border: "border-purple-600", text: "text-purple-600" };
  }
}

export default function Services() {
  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-12 text-center text-3xl font-bold text-transparent bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text sm:text-4xl">
          Services We Offer
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const cls = accentClasses(service.accent);

            return (
              <div
                key={service.title}
                className={`rounded-r-lg border-l-4 bg-gray-50 p-6 transition hover:shadow-lg ${cls.border}`}
              >
                <h3 className={`mb-2 text-lg font-bold ${cls.text}`}>
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
