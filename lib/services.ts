export type ServiceIcon =
  | "water"
  | "electrical"
  | "electronics"
  | "industrial"
  | "solar"
  | "maintenance"
  | "home";

/** Icon names for feature cards, mapped to lucide icons in components/feature-icon.tsx. */
export type FeatureIconName =
  | "gauge"
  | "power"
  | "shield"
  | "waves"
  | "bell"
  | "activity"
  | "cable"
  | "panel"
  | "search"
  | "plug"
  | "lightbulb"
  | "wrench"
  | "cpu"
  | "circuit"
  | "layers"
  | "settings"
  | "factory"
  | "radar"
  | "cog"
  | "check"
  | "sun"
  | "battery"
  | "chart"
  | "toggle"
  | "fan"
  | "calendar"
  | "phone"
  | "droplets"
  | "clipboard"
  | "hammer";

export type Feature = { icon: FeatureIconName; title: string; body: string };
export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  number: string;
  title: string;
  icon: ServiceIcon;
  /** Card summary. Items 01-06 are taken verbatim from the original Kriyatrix site. */
  summary: string;
  intro: string;
  offerings: string[];
  applications: string[];
  /** Heading and lead text for the feature grid on the detail page. */
  featuresHeading: { title: string; body: string };
  features: Feature[];
  faqs: Faq[];
  image: {
    src: string;
    alt: string;
  };
  /** Optional dedicated page with expanded content. */
  featurePage?: string;
};

const unsplash = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=75`;

/*
 * Feature and FAQ copy is written for this site based on the original service
 * descriptions. Review it against the work Kriyatrix actually carries out.
 */
export const services: Service[] = [
  {
    slug: "water-level-automation",
    number: "01",
    title: "Water Level Automation",
    icon: "water",
    summary:
      "Overhead tank controllers, sump and borewell pump automation, multi-motor control, monitoring, and dry-run protection.",
    intro:
      "Automatic control of tank filling and pump operation so water is available when needed, overflow is avoided and motors are protected.",
    offerings: [
      "Overhead tank controllers",
      "Sump and borewell pump automation",
      "Multi-motor control",
      "Water level monitoring",
      "Dry-run protection",
    ],
    applications: [
      "Homes and apartments",
      "Commercial buildings",
      "Farms and borewells",
    ],
    featuresHeading: {
      title: "Know your tank level. Let the pump run itself.",
      body: "A water level indicator and controller removes the guesswork of filling tanks. It prevents overflow, avoids running the motor dry, and saves water and electricity.",
    },
    features: [
      {
        icon: "gauge",
        title: "Level indication",
        body: "Shows tank levels in steps (for example 25%, 50%, 75% and full) using LEDs or a display panel.",
      },
      {
        icon: "power",
        title: "Automatic pump control",
        body: "Starts the motor when the tank is low and stops it when the tank is full, so no one has to watch the tank.",
      },
      {
        icon: "shield",
        title: "Dry-run protection",
        body: "Stops the motor when the sump or borewell has no water, which helps protect the pump.",
      },
      {
        icon: "waves",
        title: "Sump and overhead tank logic",
        body: "Fills the overhead tank only when water is available in the sump, with optional multi-motor control.",
      },
      {
        icon: "bell",
        title: "Alarms",
        body: "Optional buzzer or indicator alerts for tank full, low level, or motor faults.",
      },
      {
        icon: "activity",
        title: "Monitoring",
        body: "Optional remote monitoring of tank levels and pump status, depending on the selected hardware.",
      },
    ],
    faqs: [
      {
        q: "Can a controller be added to my existing tank and motor?",
        a: "In most cases, yes. We check the tank, motor, starter and wiring first, then suggest sensors and a controller that suit the setup.",
      },
      {
        q: "Does it work with both a sump and an overhead tank?",
        a: "Yes. The controller can watch both levels and run the pump only when the sump has water and the overhead tank needs filling.",
      },
      {
        q: "Can one controller handle more than one motor?",
        a: "Multi-motor control is possible, for example a borewell pump and a sump pump. The arrangement depends on your site and is agreed during the assessment.",
      },
    ],
    image: {
      // Local SVG diagram (served as-is by next/image). Replace with a real installation photo when available.
      src: "/images/water-level-automation.svg",
      alt: "Illustrative diagram of a water level controller with an overhead tank, sump and pump",
    },
    featurePage: "/water-level-indicator",
  },
  {
    slug: "electrical-services",
    number: "02",
    title: "Electrical Services",
    icon: "electrical",
    summary:
      "Electrical installation and wiring, panel connections, troubleshooting, equipment hook-ups, and maintenance.",
    intro:
      "Electrical work for residential, commercial and industrial sites, carried out to the agreed scope.",
    offerings: [
      "Electrical installation and wiring",
      "Panel connections",
      "Troubleshooting",
      "Equipment hook-ups",
      "Maintenance",
    ],
    applications: ["Residential", "Commercial", "Industrial"],
    featuresHeading: {
      title: "Safe, neat electrical work for your site",
      body: "From new wiring to finding a fault in an existing installation, we plan the work, agree the scope with you, and test before handover.",
    },
    features: [
      {
        icon: "cable",
        title: "Installation and wiring",
        body: "New wiring, rewiring and extensions for homes, shops, offices and workshops.",
      },
      {
        icon: "panel",
        title: "Panel connections",
        body: "Distribution board and panel connections, including breakers, isolators and protection devices.",
      },
      {
        icon: "search",
        title: "Troubleshooting",
        body: "Tracing tripping breakers, faulty circuits, loose connections and other electrical faults.",
      },
      {
        icon: "plug",
        title: "Equipment hook-ups",
        body: "Connecting motors, pumps, machines and appliances to the supply with suitable protection.",
      },
      {
        icon: "lightbulb",
        title: "Lighting and power points",
        body: "Adding or relocating lights, switches and sockets as part of the agreed scope.",
      },
      {
        icon: "wrench",
        title: "Maintenance",
        body: "Inspection, tightening, replacement of worn parts and testing of existing installations.",
      },
    ],
    faqs: [
      {
        q: "Do you handle small jobs as well as larger installations?",
        a: "Yes. Share your requirement and we will confirm whether it fits our scope and how we would approach it.",
      },
      {
        q: "Can you find out why a breaker keeps tripping?",
        a: "Yes. We trace the circuit to locate the cause, then explain the fix and the cost before carrying it out.",
      },
      {
        q: "Is a site visit needed for a quote?",
        a: "Often it is, so we can see the existing wiring and loads. If a visit is chargeable, we tell you before we come.",
      },
    ],
    image: {
      src: unsplash("photo-1621905251189-08b45d6a269e"),
      alt: "Illustrative photo of an electrician working on electrical wiring",
    },
  },
  {
    slug: "electronics-services",
    number: "03",
    title: "Electronics Services",
    icon: "electronics",
    summary:
      "Troubleshooting, PCB testing and repair subject to assessment, system integration, customized circuits, and installation.",
    intro:
      "Diagnosis and practical electronics work, from board-level testing to customized circuits for a specific application.",
    offerings: [
      "Troubleshooting",
      "PCB testing and repair (subject to assessment)",
      "System integration",
      "Customized circuits",
      "Installation",
    ],
    applications: ["Control electronics", "Custom devices", "Equipment repair"],
    featuresHeading: {
      title: "Board-level work and custom electronics",
      body: "We test, diagnose and, where it makes sense, repair electronic boards. When a standard product does not fit, we can design a customized circuit for your application.",
    },
    features: [
      {
        icon: "search",
        title: "Fault diagnosis",
        body: "Systematic testing to find why a device or control unit has stopped working.",
      },
      {
        icon: "cpu",
        title: "PCB testing and repair",
        body: "Component-level testing and repair, subject to assessment of the board and availability of parts.",
      },
      {
        icon: "circuit",
        title: "Customized circuits",
        body: "Circuits built for a specific task, such as sensing, timing, indication or simple control.",
      },
      {
        icon: "layers",
        title: "System integration",
        body: "Connecting sensors, controllers, displays and power supplies so they work together.",
      },
      {
        icon: "settings",
        title: "Installation and setup",
        body: "Mounting, wiring and configuring electronic units at your site.",
      },
      {
        icon: "check",
        title: "Testing before handover",
        body: "Functional testing of repaired or new units under working conditions.",
      },
    ],
    faqs: [
      {
        q: "Can every board be repaired?",
        a: "Not always. Repair depends on the damage, the availability of parts and whether repair costs less than replacement. We tell you after the assessment.",
      },
      {
        q: "Can you build a circuit for a one-off requirement?",
        a: "Yes. Describe what it needs to do, and we will discuss whether a customized circuit is practical, and its cost and timeline.",
      },
      {
        q: "Do you work on equipment from any brand?",
        a: "We assess each case individually. Some equipment uses proprietary parts or firmware that limits what can be repaired.",
      },
    ],
    image: {
      src: unsplash("photo-1518770660439-4636190af475"),
      alt: "Illustrative close-up photo of a printed circuit board",
    },
  },
  {
    slug: "industrial-automation",
    number: "04",
    title: "Industrial Automation",
    icon: "industrial",
    summary:
      "Control panel integration, PLC and controller integration, motor automation, sensor integration, and commissioning.",
    intro:
      "Integration of controllers, sensors and motors into working control systems, followed by testing and commissioning.",
    offerings: [
      "Control panel integration",
      "PLC and controller integration",
      "Motor automation",
      "Sensor integration",
      "Commissioning",
    ],
    applications: ["Workshops", "Small plants", "Process equipment"],
    featuresHeading: {
      title: "Control systems that fit your process",
      body: "We bring panels, controllers, motors and sensors together into a working system, then test and commission it at your site.",
    },
    features: [
      {
        icon: "panel",
        title: "Control panel integration",
        body: "Wiring and integration of control panels with contactors, relays, protection and indication.",
      },
      {
        icon: "cpu",
        title: "PLC and controller integration",
        body: "Connecting PLCs and controllers to field devices and setting up the control logic for your process.",
      },
      {
        icon: "cog",
        title: "Motor automation",
        body: "Automatic start, stop, sequencing and interlocking of motors, including VFD connections where required.",
      },
      {
        icon: "radar",
        title: "Sensor integration",
        body: "Level, proximity, pressure, temperature and other sensors connected to the control system.",
      },
      {
        icon: "factory",
        title: "Machine and process control",
        body: "Automation for specific machines or process steps, based on how your operation runs.",
      },
      {
        icon: "check",
        title: "Testing and commissioning",
        body: "Step-by-step testing, commissioning at site and handover of operating information.",
      },
    ],
    faqs: [
      {
        q: "Can you automate an existing machine?",
        a: "Often, yes. We study how the machine works today and suggest the controls, sensors and wiring needed to automate it.",
      },
      {
        q: "Do you work with a particular PLC brand?",
        a: "We discuss the controller during the technical assessment, taking into account what you already use and what suits the application.",
      },
      {
        q: "Will you explain how to operate the system?",
        a: "Yes. Handover includes testing with you and sharing the relevant operating information.",
      },
    ],
    image: {
      src: unsplash("photo-1581091226825-a6a2a5aee158"),
      alt: "Illustrative photo of an engineer working with industrial automation equipment",
    },
  },
  {
    slug: "solar-renewable-energy-support",
    number: "05",
    title: "Solar & Renewable Energy Support",
    icon: "solar",
    summary:
      "Electrical installation support, monitoring and electrical integration, and renewable-energy equipment installation support.",
    intro:
      "Electrical support for solar and renewable-energy setups, including integration with existing electrical systems.",
    offerings: [
      "Electrical installation support",
      "Monitoring and electrical integration",
      "Renewable-energy equipment installation support",
    ],
    applications: ["Rooftop solar", "Hybrid systems", "Backup power"],
    featuresHeading: {
      title: "Electrical support for solar and renewable setups",
      body: "We handle the electrical side of renewable-energy installations: connecting equipment, integrating it with your existing supply, and setting up monitoring.",
    },
    features: [
      {
        icon: "sun",
        title: "Installation support",
        body: "Electrical support during the installation of solar panels and related equipment.",
      },
      {
        icon: "cable",
        title: "Electrical integration",
        body: "Connecting inverters and renewable equipment to your distribution board and existing loads.",
      },
      {
        icon: "battery",
        title: "Battery and backup connections",
        body: "Wiring for battery banks and backup supply arrangements, as part of the agreed scope.",
      },
      {
        icon: "chart",
        title: "Monitoring",
        body: "Setting up monitoring of generation and system status, depending on the equipment used.",
      },
      {
        icon: "shield",
        title: "Protection devices",
        body: "Isolators, breakers and other protection between the renewable system and the rest of the installation.",
      },
      {
        icon: "wrench",
        title: "Checks and troubleshooting",
        body: "Checking connections and tracing electrical faults in existing renewable setups.",
      },
    ],
    faqs: [
      {
        q: "Do you supply solar panels?",
        a: "Our focus is electrical installation support and integration. Tell us about your setup and we will confirm what we can take on.",
      },
      {
        q: "Can you connect solar to my existing wiring?",
        a: "Yes, after we review your distribution board, loads and the equipment being installed.",
      },
      {
        q: "Can you check an existing solar system that is underperforming?",
        a: "We can check the electrical connections and integration. Panel or inverter faults may need the manufacturer's support.",
      },
    ],
    image: {
      src: unsplash("photo-1509391366360-2e959784a276"),
      alt: "Illustrative photo of solar panels under a clear sky",
    },
  },
  {
    slug: "installation-maintenance",
    number: "06",
    title: "Installation & Maintenance",
    icon: "maintenance",
    summary:
      "Equipment installation, maintenance, fault identification, system testing, commissioning, and support for agreed scope.",
    intro:
      "Installation and ongoing upkeep of electrical, electronic and automation equipment within an agreed scope.",
    offerings: [
      "Equipment installation",
      "Maintenance",
      "Fault identification",
      "System testing",
      "Commissioning",
      "Support for agreed scope",
    ],
    applications: [
      "New installations",
      "Existing systems",
      "Periodic maintenance",
    ],
    featuresHeading: {
      title: "Keep your systems installed right and running well",
      body: "We install equipment properly the first time, then help keep it working through maintenance, fault finding and testing.",
    },
    features: [
      {
        icon: "hammer",
        title: "Equipment installation",
        body: "Mounting, wiring and connecting electrical, electronic and automation equipment.",
      },
      {
        icon: "calendar",
        title: "Planned maintenance",
        body: "Periodic inspection and servicing to reduce unexpected breakdowns.",
      },
      {
        icon: "search",
        title: "Fault identification",
        body: "Finding the cause of a problem before replacing parts, so you only pay for what is needed.",
      },
      {
        icon: "activity",
        title: "System testing",
        body: "Testing systems under working conditions to confirm they operate as intended.",
      },
      {
        icon: "check",
        title: "Commissioning",
        body: "Bringing new or repaired systems into service with checks at each step.",
      },
      {
        icon: "clipboard",
        title: "Support for agreed scope",
        body: "Follow-up support within the scope agreed for your project.",
      },
    ],
    faqs: [
      {
        q: "Do you offer regular maintenance visits?",
        a: "Periodic maintenance can be arranged. Frequency and scope are agreed with you based on the equipment and how it is used.",
      },
      {
        q: "Can you maintain equipment that someone else installed?",
        a: "Yes, after we inspect it and understand how it was installed.",
      },
      {
        q: "What happens if a fault needs parts?",
        a: "We explain the fault, the parts needed and the cost before going ahead.",
      },
    ],
    image: {
      src: unsplash("photo-1581092160562-40aa08e78837"),
      alt: "Illustrative photo of a technician testing equipment",
    },
  },
  {
    slug: "home-automation",
    number: "07",
    title: "Home Automation",
    icon: "home",
    summary:
      "Smart lighting, switch and appliance control, scheduling, and integration with water level and pump automation.",
    intro:
      "Practical automation for homes: control lights, fans and appliances, set schedules, and connect pump and tank automation into one setup.",
    offerings: [
      "Smart lighting and switch control",
      "Appliance and fan control",
      "Scheduling and timers",
      "Mobile app or remote control (based on selected hardware)",
      "Integration with water level and pump automation",
    ],
    applications: ["Independent houses", "Apartments", "Small offices"],
    featuresHeading: {
      title: "Practical automation for everyday living",
      body: "We start with how you use your home, then suggest automation that fits your wiring, budget and devices. Retrofit options are assessed on site.",
    },
    features: [
      {
        icon: "lightbulb",
        title: "Smart lighting",
        body: "Control lights by room or group, set scenes, and switch everything off from one place.",
      },
      {
        icon: "toggle",
        title: "Switch and appliance control",
        body: "Retrofit smart switch modules behind existing switchboards where the wiring allows.",
      },
      {
        icon: "fan",
        title: "Fans and comfort",
        body: "Fan speed control and appliance automation for everyday comfort.",
      },
      {
        icon: "calendar",
        title: "Scheduling",
        body: "Timers and schedules for lights, outdoor lamps, geysers and pumps.",
      },
      {
        icon: "phone",
        title: "Remote control",
        body: "Mobile app or remote control, depending on the hardware selected for your home.",
      },
      {
        icon: "droplets",
        title: "Water and pump integration",
        body: "Combine home automation with tank level indication and automatic pump control.",
      },
    ],
    faqs: [
      {
        q: "Do I need to rewire my home?",
        a: "Usually not. Many smart switch modules fit behind existing switchboards. We check your wiring and switchboard depth during the assessment.",
      },
      {
        q: "Can I still use my normal switches?",
        a: "With most retrofit modules, yes. The physical switches keep working alongside app or remote control.",
      },
      {
        q: "Can home automation include my water pump?",
        a: "Yes. Pump control and tank level indication can be combined with your home automation setup.",
      },
    ],
    image: {
      src: unsplash("photo-1558002038-1055907df827"),
      alt: "Illustrative photo of a smart home control device",
    },
    featurePage: "/home-automation",
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
