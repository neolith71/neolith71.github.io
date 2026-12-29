export interface ProjectVisual {
  /** Path in /public (e.g. '/images/projects/walker.gif') or external URL */
  src: string;
  alt: string;
  caption?: string;
  /** Defaults to 'image' (works for PNG, JPG, WebP, SVG, and animated GIFs). Use 'video' for MP4/WebM clips. */
  kind?: 'image' | 'video';
}

export interface ProjectLinks {
  /** GitHub repository or source code URL */
  repo?: string;
  /** Internal post path (e.g. '/posts/differential-walker/') or external write-up / paper URL */
  writeup?: string;
  /** Optional live demo, slides, or preprint link */
  demo?: {
    label: string;
    href: string;
  };
}

export interface ProjectItem {
  id: string;
  title: string;
  tag: string;
  period?: string;
  description: string;
  /** Optional bullet points for key results or methods */
  highlights?: string[];
  /** Optional tools / libraries / methods badges */
  tools?: string[];
  /** Optional visuals: animated GIFs, figures, diagrams, or short MP4/WebM clips (drop files into public/images/projects/) */
  visuals?: ProjectVisual[];
  /** Optional Code/Repo, Write-up, and Demo links */
  links?: ProjectLinks;
}

export const SELECTED_WORK: ProjectItem[] = [
  {
    id: 'differential-walker-bot',
    title: 'Differential Walker Bot',
    tag: 'Simulation & Embodied AI',
    description:
      'Explored locomotion and goal-directed behaviour in a simulated robotic system using Taichi. Implemented a differential walker that learns to navigate towards a target, exploring the intersection of simulation, optimization, and embodied intelligence.',
    tools: ['Taichi', 'Python', 'Differentiable Simulation'],
    // Example — uncomment once you add a GIF/figure to public/images/projects/ or links:
    // visuals: [
    //   {
    //     src: '/images/projects/walker-demo.gif',
    //     alt: 'Differential walker navigating toward a target in Taichi',
    //     caption: 'Learned locomotion trajectory in differentiable simulation.',
    //   },
    // ],
    // links: {
    //   repo: 'https://github.com/neolith71/your-repo',
    //   writeup: '/posts/differential-walker-notes/',
    // },
  },
  {
    id: 'pinn-damped-harmonic-oscillator',
    title: 'Physics-Informed Neural Network: Damped Harmonic Oscillator',
    tag: 'SciML / PINN',
    description:
      'Implemented a Physics-Informed Neural Network (PINN) to model a damped harmonic oscillator. Explored how incorporating governing physical laws into neural network training enables the model to capture system dynamics and predict oscillatory behaviour beyond the observed data.',
    tools: ['PyTorch', 'PINN', 'Differential Equations'],
  },
  {
    id: 'active-inference-thesis',
    title: 'Active Inference – Undergraduate Thesis',
    tag: 'Undergraduate Thesis',
    description:
      'Explored Active Inference as a framework for understanding perception, learning, and adaptive behaviour in intelligent systems. Investigated the theoretical foundations of the Free Energy Principle and the role of perception-action loops in agent-environment interactions.',
    tools: ['Active Inference', 'Free Energy Principle', 'Bayesian Modelling'],
  },
  {
    id: 'computational-biology',
    title: 'Computational Biology – Internship & Workshops',
    tag: 'Bioinformatics',
    description:
      'Gained exposure to computational biology and bioinformatics through internships and workshops. Explored genomic data analysis techniques and workflows, including Whole Genome Sequencing (WGS) and RNA sequencing (RNA-seq).',
    tools: ['WGS', 'RNA-seq', 'Genomics'],
  },
];
