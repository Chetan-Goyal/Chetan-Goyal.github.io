import Accordion from '@/app/_components/accordion';
import Container from '@/app/_components/container';

export function Story() {
  return (
    <Container id="story" className="py-20">
      <div>
        <h1 className="uppercase text-gray-500 dark:text-gray-400 mb-10">My Story</h1>
        <p className="mb-10">
          Software Engineer focused on building scalable, high-performance systems with strong
          attention to detail. I primarily work with Go and TypeScript to design microservices,
          real-time data systems, and secure APIs using gRPC, GraphQL, Kafka, Redis, and PostgreSQL.
          My work includes optimizing production systems for low latency and efficiency,
          strengthening security in enterprise environments, and delivering clean, reliable
          architectures that scale.
        </p>
      </div>

      <Accordion title="work">
        <p className="md:pl-4">
          I currently work on CPQ Project at Infogain (Client - HP) with a strong focus on Golang
          backend services, GraphQL and REST APIs, and gRPC-based service communication. I am
          comfortable handling concurrency, real-time data streams, and low-latency workflows. My
          knowledge extends to authentication and authorization (OAuth2, JWT), CI/CD pipelines with
          GitHub Actions, containerization using Docker, and deploying systems on AWS.
        </p>
      </Accordion>

      <Accordion title="experience">
        <p className="md:pl-4">
          Worked as a Software Engineer building <b>scalable microservice-based systems</b> using Go
          and TypeScript. Designed and implemented GraphQL and REST APIs, built gRPC-based
          inter-service communication, and optimized backend services for low latency and high
          throughput. Focused on clean architecture, concurrency patterns, and production-grade
          reliability across distributed systems.
        </p>

        <p className="md:pl-4">
          As a Consultant Developer on HP’s CPQ platform, handled critical backend modules powering
          enterprise sales workflows. Strengthened the authorization layer by fixing security
          vulnerabilities, implemented robust GraphQL queries and mutations, and built a
          proof-of-concept for bi-directional gRPC communication between services to improve system
          efficiency.
        </p>

        <p className="md:pl-4">
          Previously worked on performance-critical and real-time applications, reducing CPU usage
          by 70% and optimizing memory from O(n) to O(1) in a Go-based system. Built low-latency
          data pipelines processing events every 4ms, integrated WebRTC-based live modules, and
          automated on-premise deployments using custom bash tooling and CI/CD workflows.
        </p>
      </Accordion>
    </Container>
  );
}
