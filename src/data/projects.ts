import { Project, WorkCategory } from "@/types";

// ============================================================
// All project / work data — migrated from individual content files
// ============================================================

export const projectsData: Project[] = [
  // ── Game Development ──
  {
    slug: "verdant-siege",
    title: "Game Seed : Verdant Siege",
    description:
      "This game is a collaborative project with Excatz Studio, created for participation in Game Seed 2024, the largest game competition in Indonesia. I served as the lead programmer on this project, developing several core features, including enemy pathfinding, enemy wave systems, player movement, camera control, seed-growing mechanics, shooting mechanics, enemy attacks, and more.",
    primaryImage: "/assets/work/verdantSiege/verdant1.webp",
    galleryImages: [
      "/assets/work/verdantSiege/verdant2.webp",
      "/assets/work/verdantSiege/verdant3.webp",
    ],
    technologies: [
      { name: "Unity", iconName: "SiUnity" },
      { name: "C#", iconName: "SiSharp" },
    ],
    categories: [WorkCategory.GameDev],
    github: "https://github.com/ulungsubekti/Project-Verdant/tree/main",
    youtube: "https://www.youtube.com/embed/83v0TeyKe7s?si=P1fzngsm7Pf7BKR1",
    relatedLink: "https://ulungsubekti.itch.io/verdant-siege",
    author: "Dzawil Uqul",
    publishedDate: "30-07-2024",
    details: [
      {
        title: "Free at Itch.io",
        description: "You can play Verdant Siege for free on Itch.io",
        images: [
          "/assets/work/verdantSiege/verdant2.webp",
          "/assets/work/verdantSiege/verdant3.webp",
        ],
      },
    ],
    footerText:
      "Thank you for playing our game, we hope you enjoy it. Please give us feedback so we can improve our game in the future.",
  },
  {
    slug: "yum-yum-drop",
    title: "Yum Yum Drop",
    description:
      "This game is built to teach the basics of 2D game development in Dian Nuswantoro Computer Club (DNCC). Full tutorial on how to make this game is available on Youtube.",
    primaryImage: "/assets/work/yumYumDrop/cat1.webp",
    galleryImages: [
      "/assets/work/yumYumDrop/cat2.webp",
      "/assets/work/yumYumDrop/cat1.webp",
    ],
    technologies: [
      { name: "Unity", iconName: "SiUnity" },
      { name: "C#", iconName: "SiSharp" },
    ],
    categories: [WorkCategory.GameDev],
    github: "https://github.com/DzawilUqul/Spesyeep/tree/cobabranch",
    youtube: "https://www.youtube.com/watch?v=FaZu6IGa3Cs",
    author: "Dzawil Uqul",
    publishedDate: "30-07-2024",
    footerImages: [
      "/assets/work/yumYumDrop/cat2.webp",
      "/assets/work/yumYumDrop/cat1.webp",
    ],
  },
  {
    slug: "flappy-bird-3d",
    title: "3D Flappy Bird",
    description:
      "This game is built to teach the basics of 3D game development in Dian Nuswantoro Computer Club (DNCC). To keep it simple, I used finish line as the goal instead of infinite pipes using object pooling. I used Unity Asset Store to get the 3D assets and the background music. I also used Unity's built-in physics engine to make the bird fly and fall. I also created full tutorial on how to make this game on my Youtube channel.",
    primaryImage: "/assets/work/flappy/3DFlappyBird.webp",
    galleryImages: [
      "/assets/work/flappy/flappy1.webp",
      "/assets/work/flappy/3DFlappyBird.webp",
    ],
    technologies: [
      { name: "Unity", iconName: "SiUnity" },
      { name: "C#", iconName: "SiSharp" },
    ],
    categories: [WorkCategory.GameDev],
    github: "https://github.com/DzawilUqul/BTNG-3DFlappyBird",
    youtube: "https://www.youtube.com/watch?v=C1x61kK0vEM",
    author: "Dzawil Uqul",
    publishedDate: "30-07-2024",
    footerImages: [
      "/assets/work/flappy/flappy1.webp",
      "/assets/work/flappy/3DFlappyBird.webp",
    ],
  },
  {
    slug: "minesweeper",
    title: "Minesweeper Clone",
    description:
      "I created Minesweeper Clone to learn how to create a game in Unity. I learn how to create a grid system, how to generate mines, how to reveal the grid, and how to flag the grid.",
    primaryImage: "/assets/work/minesweeper/minesweeper1.webp",
    galleryImages: [
      "/assets/work/minesweeper/minesweeper1.webp",
      "/assets/work/minesweeper/minesweeper2.webp",
    ],
    technologies: [
      { name: "Unity", iconName: "SiUnity" },
      { name: "C#", iconName: "SiSharp" },
    ],
    categories: [WorkCategory.GameDev],
    author: "Dzawil Uqul",
    publishedDate: "30-07-2024",
    footerImages: [
      "/assets/work/minesweeper/minesweeper1.webp",
      "/assets/work/minesweeper/minesweeper2.webp",
    ],
  },
  {
    slug: "a-star-visualizer",
    title: "A* Visualizer",
    description:
      "I created A* Visualizer to visualize the A* pathfinding algorithm in Unity. I learn how to implement the A* algorithm in C#, how to create a grid system, and how to visualize the pathfinding process. You can also draw the obstacle by clicking on available grid and see how the Algorithm solve it.",
    primaryImage: "/assets/work/astar/astar1.webp",
    galleryImages: [
      "/assets/work/astar/astar1.webp",
      "/assets/work/astar/astar2.webp",
    ],
    technologies: [
      { name: "Unity", iconName: "SiUnity" },
      { name: "C#", iconName: "SiSharp" },
    ],
    categories: [WorkCategory.GameDev],
    author: "Dzawil Uqul",
    publishedDate: "30-07-2024",
    footerImages: [
      "/assets/work/astar/astar1.webp",
      "/assets/work/astar/astar2.webp",
    ],
  },
  {
    slug: "kitchen-chaos",
    title: "Tutorial: Kitchen Chaos",
    description:
      "I made this game from CodeMonkey Youtube channel tutorial. I learn how to make a 3D Top Down game where you play as a chef who has to cook and serve food to customers. I also learn how make my code cleaner, more readable, and still efficient. I learnt how to implement scriptable objects, events, and delegates. I also learn how to use Unity's built-in physics engine and animation to make the chef move and rotate.",
    primaryImage: "/assets/work/kitchenChaos/kitchen2.webp",
    galleryImages: [
      "/assets/work/kitchenChaos/kitchen1.webp",
      "/assets/work/kitchenChaos/KitchenChaos.webp",
    ],
    technologies: [
      { name: "Unity", iconName: "SiUnity" },
      { name: "C#", iconName: "SiSharp" },
    ],
    categories: [WorkCategory.GameDev],
    author: "Dzawil Uqul",
    publishedDate: "30-07-2024",
    footerImages: [
      "/assets/work/kitchenChaos/kitchen1.webp",
      "/assets/work/kitchenChaos/KitchenChaos.webp",
    ],
  },

  // ── Data Science / AI ──
  {
    slug: "indoor-duration",
    title: "Facial Recognition Attendance & Duration Tracking System",
    description:
      "A facial recognition-based attendance model combined with duration tracking using computer vision technology on the Jetson Nano. The system identifies employee attendance at check-in and tracks their presence continuously during working hours.",
    primaryImage: "/assets/work/astar/astar1.webp",
    galleryImages: [
      "/assets/work/astar/astar1.webp",
      "/assets/work/astar/astar2.webp",
    ],
    technologies: [
      { name: "Python", iconName: "SiPython" },
      { name: "TensorFlow", iconName: "SiTensorflow" },
      { name: "Computer Vision", iconName: "FaCamera" },
    ],
    categories: [WorkCategory.DataScience],
    author: "Dzawil Uqul",
    publishedDate: "30-07-2024",
    footerImages: [
      "/assets/work/astar/astar1.webp",
      "/assets/work/astar/astar2.webp",
    ],
  },
];

/**
 * Look up a project by its slug.
 * Used by detail pages: `/Contents/Work/[slug]`
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projectsData.find((p) => p.slug === slug);
}
