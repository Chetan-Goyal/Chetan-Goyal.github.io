import Container from '@/app/_components/container';
import { ProjectCard } from '@/app/_components/project-card';

export function Projects() {
  const projects = [
    {
      title: 'Nxt-Gen Vision Kit',
      description:
        'A smart cap for visually impaired individuals, integrating Face Recognition, Optical Character Recognition, and a Walking Mode for enhanced independence.',
      image: '/assets/projects/nxt-gen-vision-kit.webp',
      links: {
        website: 'https://youtu.be/b42p8QWwkVI',
        // repository: 'https://github.com/Chetan-Goyal/nxt-gen-vision-kit',
      },
    },
    {
      title: 'Halox Smart Home',
      description:
        'Built the backend and mobile application for controlling smart home devices, enabling seamless automation and remote management.',
      image: '/assets/projects/halox.webp',
      links: {
        website: 'https://haloxsmart.com/app',
        // repository: 'https://github.com/',
      },
    },
    {
      title: 'Cluix',
      description:
        'Developed the dashboard, mobile app, and OTA update module for a water quality testing device, providing real-time data visualization and government reporting.',
      image: '/assets/projects/cluix.webp',
      links: {
        website: 'https://www.cluix.in/',
        // repository: 'https://github.com/',
      },
    },
  ];

  return (
    <Container id="projects" className="py-20">
      <div>
        <h1 className="uppercase mb-10 text-sky-500">Projects</h1>
        <p className="mb-10">
          I like working on real world projects besides my job to stay updated with latest trends
          and design scalable systems.
        </p>

        <div className="flex flex-row flex-wrap gap-y-10 justify-between">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              icon={project.image}
              website={project.links.website}
              repository={(project.links as any).repository}
              description={project.description}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}
