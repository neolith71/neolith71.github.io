export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  link?: {
    label: string;
    href: string;
  };
}

export const SELECTED_WORK: ProjectItem[] = [
  {
    id: 'differential-walker-bot',
    title: 'Differential Walker Bot',
    tag: 'Simulation & Embodied AI',
    description:
      'Explored locomotion and goal-directed behaviour in a simulated robotic system using Taichi. Implemented a differential walker that learns to navigate towards a target, exploring the intersection of simulation, optimization, and embodied intelligence.',
  },
  {
    id: 'pinn-damped-harmonic-oscillator',
    title: 'Physics-Informed Neural Network: Damped Harmonic Oscillator',
    tag: 'SciML / PINN',
    description:
      'Implemented a Physics-Informed Neural Network (PINN) to model a damped harmonic oscillator. Explored how incorporating governing physical laws into neural network training enables the model to capture system dynamics and predict oscillatory behaviour beyond the observed data.',
  },
  {
    id: 'active-inference-thesis',
    title: 'Active Inference – Undergraduate Thesis',
    tag: 'Undergraduate Thesis',
    description:
      'Explored Active Inference as a framework for understanding perception, learning, and adaptive behaviour in intelligent systems. Investigated the theoretical foundations of the Free Energy Principle and the role of perception-action loops in agent-environment interactions.',
  },
  {
    id: 'computational-biology',
    title: 'Computational Biology – Internship & Workshops',
    tag: 'Bioinformatics',
    description:
      'Gained exposure to computational biology and bioinformatics through internships and workshops. Explored genomic data analysis techniques and workflows, including Whole Genome Sequencing (WGS) and RNA sequencing (RNA-seq).',
  },
];
