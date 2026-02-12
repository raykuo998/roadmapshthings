# Spring Boot Roadmap

> Spring Boot 後端開發技能學習路線圖

---

## Basic (基礎)

### Java Fundamentals (Prerequisites)
- Java Syntax & OOP Concepts
- Collections Framework
- Exception Handling
- Generics & Annotations
- Streams API & Lambda Expressions

### Spring Boot Basics
- What is Spring Boot & Spring Framework
- Spring Initializr (Project Setup)
- Project Structure & Configuration
- application.properties / application.yml
- Spring Boot Starters
- Embedded Server (Tomcat)

### Dependency Injection & IoC
- Inversion of Control (IoC) Container
- @Component, @Service, @Repository, @Controller
- @Autowired & Constructor Injection
- Bean Scopes & Lifecycle
- @Configuration & @Bean

### REST API Basics
- @RestController & @RequestMapping
- HTTP Methods (@GetMapping, @PostMapping, etc.)
- @PathVariable & @RequestParam
- @RequestBody & @ResponseBody
- ResponseEntity & Status Codes

---

## Intermediate (進階)

### Data Access (Spring Data JPA)
- JPA / Hibernate Basics
- Entity Mapping (@Entity, @Table, @Column)
- Relationships (@OneToMany, @ManyToOne, @ManyToMany)
- Spring Data Repositories (CrudRepository, JpaRepository)
- Custom Queries (@Query, JPQL, Native SQL)
- Pagination & Sorting
- Database Migrations (Flyway / Liquibase)

### Validation & Error Handling
- Bean Validation (Jakarta Validation)
- @Valid & @Validated
- Custom Validators
- @ControllerAdvice & @ExceptionHandler
- Global Error Handling
- Problem Details (RFC 7807)

### Security (Spring Security)
- Authentication & Authorization
- SecurityFilterChain Configuration
- Form-based & HTTP Basic Auth
- JWT Authentication
- OAuth 2.0 & OpenID Connect
- Role-Based Access Control (RBAC)
- CORS Configuration

### Testing
- JUnit 5 & @SpringBootTest
- MockMvc (Controller Testing)
- Mockito (Mocking Dependencies)
- @DataJpaTest (Repository Testing)
- Testcontainers (Integration Testing)
- Code Coverage (JaCoCo)

### Configuration & Profiles
- @Value & @ConfigurationProperties
- Spring Profiles (dev, test, prod)
- Externalized Configuration
- Environment Variables

### Logging & Monitoring
- SLF4J & Logback
- Log Levels & Configuration
- Spring Boot Actuator
- Health Checks & Metrics
- Micrometer & Prometheus

---

## Advanced (高級)

### Microservices
- Spring Cloud Gateway
- Service Discovery (Eureka)
- Config Server
- Circuit Breaker (Resilience4j)
- Distributed Tracing (Zipkin, Micrometer Tracing)
- Inter-Service Communication (REST, gRPC, Feign)

### Messaging & Events
- Spring Kafka
- RabbitMQ (Spring AMQP)
- Spring Events (ApplicationEvent)
- Event-Driven Architecture
- Async Processing (@Async)

### Caching & Performance
- Spring Cache Abstraction
- Redis Caching
- Ehcache / Caffeine
- Connection Pooling (HikariCP)
- Query Optimization & N+1 Problem
- Lazy vs Eager Loading

### Reactive Programming
- Spring WebFlux
- Project Reactor (Mono, Flux)
- R2DBC (Reactive Database)
- Reactive Streams

### Deployment & DevOps
- Docker & Docker Compose
- Kubernetes Deployment
- CI/CD (GitHub Actions, Jenkins)
- AWS / GCP / Azure Deployment
- GraalVM Native Images
- Graceful Shutdown & Health Probes
