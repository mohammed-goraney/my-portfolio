import { Project, ProjectsData } from '../types/project.types';
/**
 * Projects Data
 * Featured project + grid projects
 * Real hands-on projects completed by Mohammed Abdalla.
 */


export const enterpriseNetworkDesign: Project = {
  id: 'enterprise-network-design',
  title: 'Enterprise Campus Network — CCNP ENCOR Lab',
  shortDescription:
    'Three-tier enterprise campus lab for "Goraney Technologies" with OSPF routing, VLAN segmentation, HSRP gateway redundancy, and dual access uplinks.',
  fullDescription:
    'A hands-on Cisco IOS lab based on CCNP ENCOR design principles. The configuration uses Core, Distribution, and Access layers, OSPF Area 0, inter-VLAN routing on the Distribution layer, and separate Layer 2 access switches with redundant uplinks to both Distribution switches.',

  challenge: {
    description:
      'Designing a network that eliminates single points of failure while maintaining efficient traffic routing and ease of management.',
    complexity: 'high',
  },

  approach: {
    description:
      'Implemented the hierarchical model with LACP EtherChannel on the backbone, HSRP on Distribution SVIs, OSPF Area 0 for Layer 3 routing, and 802.1Q trunks from ACCESS1 and ACCESS2 to both Distribution switches.',
    methodology: 'Hierarchical Network Model · Redundancy & HA',
  },

  architecture:
    'ISP → EDGE Router → Dual L3 CORE Switches (LACP EtherChannel) → DIST1 / DIST2 (HSRP + Inter-VLAN Routing) → ACCESS1 / ACCESS2 (L2, dual 802.1Q uplinks)',

  technologies: [
    {
      category: 'Networking',
      technologies: [
        { name: 'Cisco IOS', category: 'Networking' },
        { name: 'EtherChannel / LACP', category: 'Networking' },
        { name: 'HSRP', category: 'Networking' },
        { name: '802.1Q Trunking', category: 'Networking' },
      ],
    },
    {
      category: 'Routing',
      technologies: [
        { name: 'OSPF', category: 'Routing' },
        { name: 'OSPF Area 0', category: 'Routing' },
      ],
    },
    {
      category: 'Switching',
      technologies: [
        { name: 'VLANs', category: 'Switching' },
        { name: 'Rapid PVST+', category: 'Switching' },
        { name: 'Port Security', category: 'Switching' },
        { name: 'PortFast / BPDU Guard', category: 'Switching' },
      ],
    },
  ],

  results: [
    { title: 'High Availability', description: 'HSRP gateway redundancy, LACP EtherChannel, and dual uplinks from each access switch', impact: 'HA Design' },
    { title: 'Secure Access', description: 'VLAN isolation, Port Security, PortFast, BPDU Guard, and unused-port shutdown', impact: 'Secure Access' },
    { title: 'Dynamic Routing', description: 'OSPF Area 0 for routed campus connectivity and convergence', impact: 'Rapid Convergence' },
  ],

  metrics: {
    custom: {
      vlanCount: '7 Allowed VLANs + native VLAN 999',
      redundancy: 'HSRP, LACP & dual uplinks',
      routing: 'OSPF Area 0',
    },
  },

  microLabel: 'CCNP ENCOR · Enterprise Lab',

  image: {
    url: '/images/projects/enterprise-network.webp',
    alt: 'Enterprise Hierarchical Network Design topology',
    width: 3120,
    height: 532,
    blur: 'UeJ-|,ofyYof_3t8x]aK00of',
  },

  featured: true,
  status: 'completed',
  gridSize: 'hero',
  tags: ['Networking', 'Cisco IOS', 'Hierarchical Design', 'Redundancy', 'OSPF'],
  links: {
    github: 'https://github.com/mohammed-goraney/ccnp-enterprise-campus-network-lab',
  },

  caseStudyContent: {
    lessonsLearned: [
      'Designing fault-tolerant hierarchical networks using Cisco best practices',
      'Configuring Inter-VLAN routing and HSRP for gateway redundancy',
      'Mapping Users, HR, Finance, IT, Sales, and Servers across VLANs 10, 20, 30, 40, 50, and 60 with management VLAN 99 and native VLAN 999',
      'Applying access-layer controls: Port Security, PortFast, BPDU Guard, SSH management, and shutdown of unused ports',
    ],
    keyDecisions: [
      'Goraney Technologies corporate structure (HR, Finance, IT, Sales) segmentation',
      'EtherChannel between Core switches to maximize backbone bandwidth',
      'Keeping access switches Layer 2 and using separate management VLAN 99 with SSH access',
    ],
    duration: 'CCNP ENCOR Hands-on Lab',
  },
}

export const dockerVotingApp: Project = {
  id: 'docker-voting-app',
  title: 'Docker Example Voting App Lab',
  shortDescription:
    'Multi-container application orchestrated with Docker Compose: Vote App → Redis → Worker → PostgreSQL → Result App',
  fullDescription:
    'Hands-on Docker lab completed after the Docker for Beginners course. Five services communicate over a single Docker network, using Redis for queue-based processing and PostgreSQL for persistence.',

  challenge: {
    description:
      'Running multiple containers and making them communicate reliably: service discovery, networking, environment variables, and background worker lifecycle.',
    complexity: 'medium',
  },

  approach: {
    description:
      'Defined all five services in a single docker-compose.yml, wired them through a shared bridge network, and used docker logs to troubleshoot container communication.',
    methodology: 'Docker Compose · Container Orchestration',
  },

  architecture:
    'Vote App → Redis (queue) → Worker → PostgreSQL → Result App',

  technologies: [
    {
      category: 'DevOps',
      technologies: [
        { name: 'Docker', category: 'DevOps' },
        { name: 'Docker Compose', category: 'DevOps' },
      ],
    },
    {
      category: 'Database',
      technologies: [
        { name: 'Redis', category: 'Database' },
        { name: 'PostgreSQL', category: 'Database' },
      ],
    },
    {
      category: 'Backend',
      technologies: [
        { name: 'Python (Flask)', category: 'Backend' },
        { name: 'Vote and result services', category: 'Backend' },
      ],
    },
  ],

  results: [
    { title: 'Containers', description: '5 services on 1 network', impact: '5 services' },
    { title: 'Messaging', description: 'Queue-backed async vote processing', impact: 'Redis queue' },
    { title: 'Skills', description: 'Networking, env vars, docker logs troubleshooting', impact: 'Production-inspired' },
  ],

  metrics: {
    custom: {
      services: '5 containers',
      queue: 'Redis → Worker',
      skillGrowth: 'Compose & networking',
    },
  },

  microLabel: 'Real hands-on lab · Completed',

  image: {
    url: '/images/projects/docker-voting-app.webp',
    alt: 'Docker Example Voting App architecture diagram',
    width: 1200,
    height: 600,
    blur: 'UeJ-|,ofyYof_3t8x]aK00of',
  },

  featured: true,
  status: 'completed',
  gridSize: 'hero',
  tags: ['Docker', 'Docker Compose', 'Redis', 'PostgreSQL', 'DevOps'],
  links: {
    github: 'https://github.com/mohammed-goraney/docker-example-voting-app-lab',
  },

  caseStudyContent: {
    lessonsLearned: [
      'Running and debugging multi-container applications with docker logs',
      'Docker networking: service discovery by container name',
      'Environment variables and the role of background workers',
    ],
    keyDecisions: [
      'Redis as the message queue between Vote App and Worker',
      'PostgreSQL as the single source of truth for votes',
      'One docker-compose.yml to define the whole stack',
    ],
    duration: 'Completed after Docker course',
  },
}

const projects: Project[] = [enterpriseNetworkDesign, dockerVotingApp];
// Featured project
export const featuredProject = projects.find(p => p.featured) || projects[0];

// Grid projects (non-featured)
export const gridProjects = projects.filter(p => !p.featured);

// All projects
export const allProjects = projects;

// Export structured data
export const projectsData: ProjectsData = {
  intro: 'Selection of recent projects showcasing architectural decisions and technical leadership.',
  featuredProject,
  gridProjects,
  allProjects,
};

export default projectsData;
