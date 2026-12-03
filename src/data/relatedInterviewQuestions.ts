export interface RelatedInterviewQuestion {
	category: string;
	question: string;
	answer: string;
	example: string;
	sourceTitle: string;
	sourceUrl: string;
}

const RELATED_INTERVIEW_QUESTION_DATA: readonly Omit<RelatedInterviewQuestion, 'example'>[] = [
	{
		category: 'Data & SQL',
		question: 'How do you write a left outer join, and where should filters go?',
		answer:
			'Use LEFT JOIN (or LEFT OUTER JOIN) with the relationship in ON. Put predicates that should preserve unmatched left rows in ON; moving them to WHERE can filter out the null-extended rows and effectively turn the result into an inner join.',
		sourceTitle: 'Ways to write the left outer join',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/ways-to-write-the-left-outer-join/',
	},
	{
		category: 'Data & SQL',
		question: 'What does a database index do, and what are its trade-offs?',
		answer:
			'An index can reduce rows examined for lookups, joins, and ordering. It consumes storage and adds write/maintenance cost; choose columns based on real query plans, selectivity, and composite-index prefix usage.',
		sourceTitle: 'Database indexes and their drawbacks',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/what-are-the-database-indexes-and-what-are-droweback-of-it/',
	},
	{
		category: 'Data & SQL',
		question: 'How do you prevent SQL injection?',
		answer:
			'Use parameterized queries or prepared statements for values, allowlist any dynamic identifiers that cannot be bound, and apply least-privilege database permissions. Escaping strings manually is not a reliable substitute.',
		sourceTitle: 'What is SQL injection and how can we avoid it?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/what-is-sql-injection-and-how-we-can-avoid-it/',
	},
	{
		category: 'Web, APIs & Security',
		question: 'How would you compare SOAP and REST in a web-services interview?',
		answer:
			'SOAP is a protocol with a formal XML envelope and standards such as WSDL and WS-Security. REST is an architectural style commonly implemented with HTTP resources and JSON; compare contracts, tooling, security needs, and client constraints rather than calling one universally better.',
		sourceTitle: 'Web service interview questions',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/web-service-interview-questions/',
	},
	{
		category: 'Web, APIs & Security',
		question: 'What security controls matter for a web service?',
		answer:
			'Use TLS, strong authentication and authorization, input/schema validation, rate limits, safe error responses, secret management, and audit logging. SOAP systems may also use WS-Security for message-level signing or encryption; choose controls for the threat model.',
		sourceTitle: 'Web services security',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/21/web-services-security/',
	},
	{
		category: 'Web, APIs & Security',
		question: 'What belongs in a SOAP header?',
		answer:
			'SOAP headers carry metadata separate from the body, such as security tokens, message identifiers, routing, or transaction context. Define who processes each header and use mustUnderstand semantics where a recipient must not ignore it.',
		sourceTitle: 'Headers in SOAP',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/21/hearders-in-soap/',
	},
	{
		category: 'Web, APIs & Security',
		question: 'How do you map Java objects to and from JSON?',
		answer:
			'A JSON library such as Jackson can serialize a Java value to JSON and deserialize JSON into a typed value. Validate untrusted input, handle unknown or missing fields deliberately, and avoid unsafe polymorphic deserialization.',
		sourceTitle: 'Object to JSON mapping',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2019/08/08/object-to-json-mapping/',
	},
	{
		category: 'Web, APIs & Security',
		question: 'How do JSON and XML mapping differ across REST and SOAP services?',
		answer:
			'REST endpoints commonly exchange JSON and map it to request/response DTOs. SOAP messages use XML envelopes and a service contract; generated or configured bindings map XML to Java types. Keep transport formats and service contracts explicit.',
		sourceTitle: 'Convert JSON to objects for SOAP and REST services',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/21/how-to-convert-the-json-to-object-and-vice-a-verca/',
	},
	{
		category: 'Web, APIs & Security',
		question: 'What responsibilities belong in an API gateway?',
		answer:
			'An API gateway can route requests and centralize cross-cutting edge concerns such as TLS termination, authentication integration, rate limiting, and observability. Keep core domain decisions in services and avoid turning the gateway into a hidden monolith.',
		sourceTitle: 'What is an API gateway?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2019/08/08/what-is-api-gateway/',
	},
	{
		category: 'Web, APIs & Security',
		question: 'What is web.xml, and who processes it?',
		answer:
			'In traditional Java web applications, the servlet container reads web.xml during application deployment/initialization to configure servlets, filters, listeners, and mappings. Servlet 3+ applications can often use annotations or programmatic registration instead.',
		sourceTitle: 'Who invokes the web.xml file?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/10/16/who-invokes-the-web-xml-file/',
	},
	{
		category: 'Web, APIs & Security',
		question: 'What trade-offs should you discuss when designing microservices?',
		answer:
			'Discuss independent deployment and ownership alongside network failure, data consistency, observability, versioning, and operational cost. Split around business capabilities and avoid introducing distributed calls where a simpler modular service is sufficient.',
		sourceTitle: 'Microservices interview questions and answers',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/microservices-interview-questions-answers/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'What do Spring transaction isolation levels control?',
		answer:
			'Isolation controls which effects of concurrent transactions a transaction may observe. The common levels are READ_UNCOMMITTED, READ_COMMITTED, REPEATABLE_READ, and SERIALIZABLE; actual behavior and defaults depend on the database and transaction manager.',
		sourceTitle: 'Transactions and isolation levels in Spring',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-are-the-transaction-and-isolation-level-in-spring/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'How does Spring’s cache abstraction work?',
		answer:
			'Annotations such as @Cacheable, @CachePut, and @CacheEvict apply cache behavior around method calls through Spring’s configured cache provider. Choose stable keys and explicit eviction/invalidation rules; the abstraction does not guarantee distributed-cache consistency.',
		sourceTitle: 'How is caching achieved in Spring?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/how-cashing-is-achieved-in-spring-framework/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'How do Hibernate’s inheritance mapping strategies differ?',
		answer:
			'SINGLE_TABLE stores a hierarchy in one table, often with a discriminator; JOINED uses tables for base and subtype data; TABLE_PER_CLASS stores concrete classes separately. Compare query joins, nullability, constraints, and polymorphic-query cost.',
		sourceTitle: 'Hibernate inheritance strategies',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/what-is-inheritance-is-achieved-in-hibernate-what-is-inheritance-strategy-in-hibernate/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'Does a Hibernate entity always need to implement Serializable?',
		answer:
			'No. Entities generally do not need Serializable merely to be persisted in a local persistence context. It may be required by a particular passivation, distributed-session, or caching design; avoid assuming serialization is automatic or safe for every entity graph.',
		sourceTitle: 'What happens if an entity bean is not serialized?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-will-happen-if-the-entity-bean-is-not-serialised/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'How do you handle exceptions consistently in Spring MVC?',
		answer:
			'Use @ExceptionHandler methods, often centralized with @ControllerAdvice, to map known failures to appropriate status codes and stable response bodies. Log details server-side and avoid exposing stack traces or sensitive internals to clients.',
		sourceTitle: 'How are exceptions handled in Spring?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/how-exception-is-handled-in-spring/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'What is the difference between @Controller and @RestController?',
		answer:
			'@RestController combines @Controller and @ResponseBody, so handler return values are written to the response body by default. A regular @Controller commonly resolves view names unless a method uses @ResponseBody.',
		sourceTitle: 'Difference between @Controller and @RestController',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2019/07/31/difference-between-rest-controller-and-controller/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'How can one Hibernate application connect to two databases?',
		answer:
			'Configure a separate DataSource and persistence unit/session factory for each database, then wire the matching repositories and transaction managers explicitly. Keep entity/package scanning and transaction boundaries unambiguous.',
		sourceTitle: 'How to connect two databases using Hibernate?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/how-to-connect-the-2-database-using-hibernate/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'How do Spring and Hibernate work together?',
		answer:
			'Spring can configure the Hibernate/JPA persistence infrastructure, inject repositories or sessions, and coordinate transactions. Let the framework manage resource lifecycles and keep persistence operations within clearly defined transactional service boundaries.',
		sourceTitle: 'How to integrate Spring and Hibernate?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/how-to-integrate-the-spring-and-hibernate/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'What are Hibernate’s first-level and second-level caches?',
		answer:
			'The first-level cache is the persistence context associated with a Session/EntityManager. The optional second-level cache is shared across sessions for configured data; the query cache is separate and should be enabled only with a clear invalidation and workload strategy.',
		sourceTitle: 'How is caching achieved in Hibernate?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/how-we-can-achive-coching-in-hibernate/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'What design patterns appear in Spring?',
		answer:
			'Common examples include dependency injection/factory-style creation, proxies for transactions and AOP, templates for repeated resource workflows, adapters for integrations, and strategy-style interchangeable policies. These are implementation patterns, not a requirement to use every pattern in each application.',
		sourceTitle: 'Which design patterns are used in Spring?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/which-design-patterns-are-used-in-spring/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'What is aspect-oriented programming (AOP)?',
		answer:
			'AOP separates cross-cutting behavior such as transaction management or logging from core business code. An aspect combines a pointcut with advice; Spring commonly implements this with proxies, so proxy boundaries and self-invocation matter.',
		sourceTitle: 'Explain aspect-oriented programming',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/explain-aspect-oriented-programming/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'What is inversion of control (IoC)?',
		answer:
			'IoC means a framework or container controls object creation and lifecycle rather than application code constructing every dependency itself. Dependency injection is a common way to provide the required collaborators.',
		sourceTitle: 'Explain inversion of control',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/explain-inversion-of-control-ioc/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'How should a Spring Boot service use OAuth 2.0?',
		answer:
			'Choose the role first: a resource server validates access tokens, while an OAuth2 client or login application obtains tokens through an authorization flow. Use Spring Security’s supported configuration and validate issuer, audience, scopes, and signature rather than writing token checks by hand.',
		sourceTitle: 'Spring Boot and OAuth2',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/spring-boot-and-oauth2/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'What Spring Boot features should you be ready to explain in an interview?',
		answer:
			'Be prepared to discuss auto-configuration, starter dependencies, embedded servers, externalized configuration and profiles, actuator endpoints, and how to override defaults. Explain the trade-offs and operational behavior, not just annotation names.',
		sourceTitle: 'Spring Boot interview questions and answers',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/spring-boot-interview-questions-and-answers/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'What does Spring Data provide?',
		answer:
			'Spring Data offers repository abstractions that reduce persistence boilerplate and can derive queries from method names or use declared queries. It does not remove the need to understand generated SQL, transaction boundaries, pagination, and N+1 behavior.',
		sourceTitle: 'Spring Data',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/10/15/spring-data/',
	},
	{
		category: 'Spring & Hibernate',
		question: 'When would you use Spring WebClient instead of RestTemplate?',
		answer:
			'WebClient supports non-blocking reactive request/response flows and is the current choice for reactive applications. RestTemplate is synchronous and remains in existing code, but newer Spring applications should consider WebClient or the newer HTTP service client abstractions.',
		sourceTitle: 'Spring WebClient vs. RestTemplate',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/04/28/spring-webclient-vs-resttemplate/',
	},
	{
		category: 'Cloud & Delivery',
		question: 'How do you choose an EC2 instance type?',
		answer:
			'Match the workload to a family: general purpose, compute optimized, memory optimized, storage optimized, or accelerated computing. Then measure CPU, memory, network, and storage needs; consider burst behavior, availability, and total cost.',
		sourceTitle: 'What is EC2 and what are its instance types?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/what-is-ec2-and-which-are-the-types-of-ec2/',
	},
	{
		category: 'Cloud & Delivery',
		question: 'Where would you use Docker?',
		answer:
			'Docker packages an application and its runtime dependencies into an image for consistent delivery across environments. In production, also address image provenance and scanning, non-root execution, resource limits, secrets, and persistent data.',
		sourceTitle: 'Where have you used Docker?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/where-you-have-used-the-docker/',
	},
	{
		category: 'Engineering & Design',
		question: 'Which metrics help evaluate code quality and test coverage?',
		answer:
			'Use line, branch, and condition coverage to find untested paths, but do not treat a coverage percentage as proof of correctness. Pair it with mutation testing, static analysis, complexity, duplication, defect trends, and meaningful review of high-risk behavior.',
		sourceTitle: 'Metrics for code coverage and code quality',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/what-all-metrics-you-consider-for-code-coverage-and-code-quality/',
	},
	{
		category: 'Engineering & Design',
		question: 'What does SOLID stand for?',
		answer:
			'SOLID names the Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion principles. Apply them as design heuristics to reduce change coupling, not as rules that require extra abstractions everywhere.',
		sourceTitle: 'SOLID principles',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/13/solid-principles/',
	},
	{
		category: 'Engineering & Design',
		question: 'Which design patterns are useful in core Java?',
		answer:
			'Common examples include Builder and Factory for construction, Strategy for interchangeable behavior, Observer for event notification, Adapter for incompatible interfaces, and Decorator for composable behavior. Choose a pattern when it clarifies a real variation or dependency.',
		sourceTitle: 'Design patterns used in core Java',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/list-of-the-design-patterns-used-in-core-java/',
	},
	{
		category: 'Engineering & Design',
		question: 'What are examples of languages that run on the JVM?',
		answer:
			'Java, Kotlin, Scala, Groovy, and Clojure are common JVM languages. They can interoperate with Java libraries, but language features, runtime behavior, and ecosystem conventions still differ.',
		sourceTitle: 'List of JVM languages',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/list-of-the-jvm-languages/',
	},
	{
		category: 'Algorithms',
		question: 'How can you find the largest all-ones submatrix?',
		answer:
			'If the intended problem is the maximal rectangle in a binary matrix, accumulate consecutive-one heights for each row and solve a largest-rectangle-in-histogram problem with a monotonic stack. This takes O(rows × columns); the linked post currently has no article body, so confirm the intended variant.',
		sourceTitle: 'Submatrix using drop zone',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/10/31/submatrix-using-drop-zone/',
	},
];

const RELATED_INTERVIEW_EXAMPLES: Record<string, string> = {
	'https://confusedvinayak.wordpress.com/2020/05/14/ways-to-write-the-left-outer-join/':
		`CREATE TABLE customers (id INT PRIMARY KEY, name VARCHAR(40));
CREATE TABLE orders (id INT PRIMARY KEY, customer_id INT, status VARCHAR(10));
INSERT INTO customers VALUES (1, 'Ada'), (2, 'Bo');
INSERT INTO orders VALUES (101, 1, 'OPEN'), (102, 1, 'CLOSED');

SELECT c.name, o.id
FROM customers c
LEFT JOIN orders o
  ON o.customer_id = c.id AND o.status = 'OPEN';
-- Result: Ada | 101
--         Bo  | NULL`,
	'https://confusedvinayak.wordpress.com/2020/05/14/what-are-the-database-indexes-and-what-are-droweback-of-it/':
		`CREATE TABLE orders (
	id BIGINT PRIMARY KEY,
	customer_id BIGINT NOT NULL,
	created_at TIMESTAMP NOT NULL
);
CREATE INDEX idx_orders_customer_date ON orders(customer_id, created_at);

SELECT id, created_at
FROM orders
WHERE customer_id = 42
ORDER BY created_at;
-- The index can help filter and order; it costs storage and slows writes.`,
	'https://confusedvinayak.wordpress.com/2020/05/14/what-is-sql-injection-and-how-we-can-avoid-it/':
		`import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

record User(long id, String email) {}
class UserDao {
	User findByEmail(Connection connection, String email) throws SQLException {
		String sql = "SELECT id, email FROM users WHERE email = ?";
		try (PreparedStatement statement = connection.prepareStatement(sql)) {
			statement.setString(1, email); // data stays separate from SQL syntax
			try (ResultSet result = statement.executeQuery()) {
				return result.next()
					? new User(result.getLong("id"), result.getString("email"))
					: null;
			}
		}
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/web-service-interview-questions/':
		`REST request:
GET /users/42 HTTP/1.1
Host: api.example.test
Accept: application/json

REST response:
HTTP/1.1 200 OK
Content-Type: application/json

{"id":42,"name":"Ada"}

SOAP request body:
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
               xmlns:u="urn:users">
  <soap:Body><u:GetUser><u:id>42</u:id></u:GetUser></soap:Body>
</soap:Envelope>`,
	'https://confusedvinayak.wordpress.com/2018/07/21/web-services-security/':
		`POST /api/payments HTTP/1.1
Host: api.example.test
Authorization: Bearer ACCESS_TOKEN_ISSUED_BY_IDP
Content-Type: application/json

{"amount":25.00,"currency":"USD"}

Server checks token signature, expiry, audience, and required scope over TLS;
it still authorizes access to the specific payment resource.`,
	'https://confusedvinayak.wordpress.com/2018/07/21/hearders-in-soap/':
		`<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
               xmlns:m="urn:orders">
  <soap:Header>
    <m:CorrelationId>req-123</m:CorrelationId>
  </soap:Header>
  <soap:Body>
    <m:GetOrder><m:id>42</m:id></m:GetOrder>
  </soap:Body>
</soap:Envelope>`,
	'https://confusedvinayak.wordpress.com/2019/08/08/object-to-json-mapping/':
		`import com.fasterxml.jackson.databind.ObjectMapper;

record UserDto(long id, String name) {}
class Example {
	public static void main(String[] args) throws Exception {
		ObjectMapper mapper = new ObjectMapper();
		UserDto original = new UserDto(42, "Ada");
		String json = mapper.writeValueAsString(original);
		UserDto copy = mapper.readValue(json, UserDto.class);
		System.out.println(json); // {"id":42,"name":"Ada"}
		System.out.println(copy.equals(original)); // true
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/21/how-to-convert-the-json-to-object-and-vice-a-verca/':
		`REST JSON request:
{"customerId":42,"amount":19.99}

Equivalent SOAP XML body:
<soap:Envelope xmlns:soap="http://www.w3.org/2003/05/soap-envelope"
               xmlns:o="urn:orders">
  <soap:Body>
    <o:CreateOrder>
      <o:customerId>42</o:customerId>
      <o:amount>19.99</o:amount>
    </o:CreateOrder>
  </soap:Body>
</soap:Envelope>

The service maps either representation to the same CreateOrder request model.`,
	'https://confusedvinayak.wordpress.com/2019/08/08/what-is-api-gateway/':
		`GET /api/orders/42
  -> gateway: validate token, apply rate limit, route request
  -> orders service: verify the caller may view order 42
  -> database: load order
  <- 200 {"id":42,"status":"PAID"}

The gateway handles cross-cutting edge policies; business authorization stays
with the service that owns the order.`,
	'https://confusedvinayak.wordpress.com/2018/10/16/who-invokes-the-web-xml-file/':
		`<!-- WEB-INF/web.xml: the servlet container reads this deployment descriptor. -->
<web-app xmlns="https://jakarta.ee/xml/ns/jakartaee" version="6.0">
  <servlet>
    <servlet-name>api</servlet-name>
    <servlet-class>example.ApiServlet</servlet-class>
  </servlet>
  <servlet-mapping>
    <servlet-name>api</servlet-name>
    <url-pattern>/api/*</url-pattern>
  </servlet-mapping>
</web-app>

// ApiServlet.java
package example;

import java.io.IOException;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

public class ApiServlet extends HttpServlet {
	protected void doGet(HttpServletRequest request, HttpServletResponse response)
			throws IOException {
		response.getWriter().write("API");
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/microservices-interview-questions-answers/':
		`1. Client sends POST /orders with {"sku":"BOOK-1","quantity":1}.
2. Order service stores order 9001 and publishes:
   {"eventId":"e-1","type":"OrderCreated","orderId":9001}
3. Fulfillment consumes the event and reserves inventory.
4. Consumer records eventId e-1 before acknowledging, so a retry is idempotent.

The order service does not call the fulfillment service synchronously.`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-are-the-transaction-and-isolation-level-in-spring/':
		`import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;

@Entity
class Order {
	@Id @GeneratedValue private Long id;
	private String status;
	protected Order() {}
	void markPaid() { status = "PAID"; }
}
interface OrderRepository extends JpaRepository<Order, Long> {
	default void markPaid(long id) {
		findById(id).ifPresent(Order::markPaid);
	}
}
@Service
class PaymentService {
	private final OrderRepository orders;
	PaymentService(OrderRepository orders) { this.orders = orders; }
	@Transactional(isolation = Isolation.READ_COMMITTED)
	public void markPaid(long orderId) {
		orders.markPaid(orderId);
	}
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/how-cashing-is-achieved-in-spring-framework/':
		`import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;

@Configuration
@EnableCaching
class CacheConfiguration {}
@Entity
class Product {
	@Id @GeneratedValue private Long id;
	private String name;
	protected Product() {}
}
interface ProductRepository extends JpaRepository<Product, Long> {}
@Service
class ProductService {
	private final ProductRepository products;
	ProductService(ProductRepository products) { this.products = products; }
	@Cacheable(cacheNames = "products", key = "#id")
	public Product findById(long id) { return products.findById(id).orElseThrow(); }
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/what-is-inheritance-is-achieved-in-hibernate-what-is-inheritance-strategy-in-hibernate/':
		`import jakarta.persistence.Entity;
import jakarta.persistence.Inheritance;
import jakarta.persistence.InheritanceType;
import jakarta.persistence.Id;

@Entity
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
abstract class Payment {
	@Id private Long id;
	private java.math.BigDecimal amount;
	protected Payment() {}
}
@Entity
class CardPayment extends Payment {
	private String lastFourDigits;
	protected CardPayment() {}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-will-happen-if-the-entity-bean-is-not-serialised/':
		`import java.io.Serializable;

record OrderResponse(long id, String status) implements Serializable {}
class OrderEntity { // JPA entities need not implement Serializable by default
	private long id;
	private String status;
}
class Example {
	public static void main(String[] args) {
		OrderResponse response = new OrderResponse(42, "PAID");
		System.out.println(response); // serialize a boundary DTO when required
	}
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/how-exception-is-handled-in-spring/':
		`import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

class OrderNotFoundException extends RuntimeException {
	OrderNotFoundException(long id) { super("Order " + id + " was not found"); }
}
@RestControllerAdvice
class ApiErrors {
	@ExceptionHandler(OrderNotFoundException.class)
	ProblemDetail handle(OrderNotFoundException exception) {
		return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, exception.getMessage());
	}
}`,
	'https://confusedvinayak.wordpress.com/2019/07/31/difference-between-rest-controller-and-controller/':
		`import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

record UserDto(long id, String name) {}
@Controller
class UserPageController {
	@GetMapping("/users/{id}/page")
	String page(@PathVariable long id, Model model) {
		model.addAttribute("user", new UserDto(id, "Ada"));
		return "user"; // resolves a view template
	}
}
@RestController
class UserApiController {
	@GetMapping("/api/users/{id}")
	UserDto user(@PathVariable long id) { return new UserDto(id, "Ada"); } // JSON body
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/how-to-connect-the-2-database-using-hibernate/':
		`<!-- META-INF/persistence.xml: define one persistence unit per database. -->
<persistence xmlns="https://jakarta.ee/xml/ns/persistence" version="3.0">
  <persistence-unit name="orders">
    <class>example.Order</class>
    <properties>
      <property name="jakarta.persistence.jdbc.driver" value="org.postgresql.Driver"/>
      <property name="jakarta.persistence.jdbc.url" value="jdbc:postgresql://localhost/orders"/>
      <property name="jakarta.persistence.jdbc.user" value="app"/>
      <property name="jakarta.persistence.jdbc.password" value="change-me"/>
      <property name="hibernate.hbm2ddl.auto" value="validate"/>
    </properties>
  </persistence-unit>
  <persistence-unit name="audit">
    <class>example.AuditEvent</class>
    <properties>
      <property name="jakarta.persistence.jdbc.driver" value="org.postgresql.Driver"/>
      <property name="jakarta.persistence.jdbc.url" value="jdbc:postgresql://localhost/audit"/>
      <property name="jakarta.persistence.jdbc.user" value="app"/>
      <property name="jakarta.persistence.jdbc.password" value="change-me"/>
      <property name="hibernate.hbm2ddl.auto" value="validate"/>
    </properties>
  </persistence-unit>
</persistence>

// Example.java (database tables must already exist because hbm2ddl.auto=validate)
package example;

import jakarta.persistence.Entity;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityManagerFactory;
import jakarta.persistence.Id;
import jakarta.persistence.Persistence;

@Entity
class Order {
	@Id private Long id;
	protected Order() {}
}
@Entity
class AuditEvent {
	@Id private Long id;
	protected AuditEvent() {}
}
class Example {
	public static void main(String[] args) {
		EntityManagerFactory ordersFactory = Persistence.createEntityManagerFactory("orders");
		EntityManagerFactory auditFactory = Persistence.createEntityManagerFactory("audit");
		try (EntityManager orders = ordersFactory.createEntityManager();
			 EntityManager audit = auditFactory.createEntityManager()) {
			System.out.println(orders.find(Order.class, 1L));
			System.out.println(audit.find(AuditEvent.class, 1L));
		} finally {
			ordersFactory.close();
			auditFactory.close();
		}
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/how-to-integrate-the-spring-and-hibernate/':
		`import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Entity
class Order {
	@Id @GeneratedValue private Long id;
	private String status;
	protected Order() {}
	Order(String status) { this.status = status; }
}
interface OrderRepository extends JpaRepository<Order, Long> {}
@Service
class OrderService {
	private final OrderRepository orders;
	OrderService(OrderRepository orders) { this.orders = orders; }
	@Transactional
	public void createOrder() { orders.save(new Order("NEW")); }
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/how-we-can-achive-coching-in-hibernate/':
		`import jakarta.persistence.Entity;
import jakarta.persistence.EntityManager;
import jakarta.persistence.Id;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Cacheable;
import org.hibernate.annotations.Cache;
import org.hibernate.annotations.CacheConcurrencyStrategy;

@Entity
@Cacheable
@Cache(usage = CacheConcurrencyStrategy.READ_WRITE)
class User {
	@Id private Long id;
	private String name;
	protected User() {}
}
class UserLookup {
	@PersistenceContext private EntityManager entityManager;
	User twice(long id) {
		User first = entityManager.find(User.class, id);
		User again = entityManager.find(User.class, id); // same persistence context: first-level cache
		return again;
	}
}
// Second-level cache additionally needs a configured Hibernate cache provider.`,
	'https://confusedvinayak.wordpress.com/2018/07/05/which-design-patterns-are-used-in-spring/':
		`import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

record User(long id, String name) {}
@Repository
class UserDao {
	private final JdbcTemplate jdbc;
	UserDao(JdbcTemplate jdbc) { this.jdbc = jdbc; }
	User findById(long id) {
		return jdbc.queryForObject(
			"SELECT id, name FROM users WHERE id = ?",
			(result, row) -> new User(result.getLong("id"), result.getString("name")),
			id
		);
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/explain-aspect-oriented-programming/':
		`import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.springframework.stereotype.Component;

@Aspect
@Component
class TimingAspect {
	@Around("execution(* example.service..*(..))")
	Object timeCall(ProceedingJoinPoint call) throws Throwable {
		long started = System.nanoTime();
		try {
			return call.proceed(); // execute the matched service method
		} finally {
			System.out.println(call.getSignature() + " took "
				+ (System.nanoTime() - started) + " ns");
		}
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/explain-inversion-of-control-ioc/':
		`import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.stereotype.Service;

interface OrderRepository { int count(); }
class InMemoryOrderRepository implements OrderRepository {
	public int count() { return 3; }
}
@Service
class OrderService {
	private final OrderRepository repository;
	OrderService(OrderRepository repository) { this.repository = repository; }
	int orderCount() { return repository.count(); }
}
@Configuration
class AppConfig {
	@Bean OrderRepository orderRepository() { return new InMemoryOrderRepository(); }
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/spring-boot-and-oauth2/':
		`# application.yml for a Spring Boot OAuth 2.0 resource server
spring:
  security:
    oauth2:
      resourceserver:
        jwt:
          issuer-uri: https://identity.example.test/issuer

# SecurityConfig.java
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
class SecurityConfig {
	@Bean
	SecurityFilterChain apiSecurity(HttpSecurity http) throws Exception {
		return http
			.authorizeHttpRequests(auth -> auth
				.requestMatchers("/health").permitAll()
				.anyRequest().authenticated())
			.oauth2ResourceServer(oauth -> oauth.jwt(Customizer.withDefaults()))
			.build();
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/spring-boot-interview-questions-and-answers/':
		`import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
public class Application {
	public static void main(String[] args) {
		SpringApplication.run(Application.class, args);
	}
}
@RestController
class HealthController {
	@GetMapping("/health")
	String health() { return "ok"; }
}`,
	'https://confusedvinayak.wordpress.com/2018/10/15/spring-data/':
		`import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import org.springframework.data.jpa.repository.JpaRepository;

@Entity
class User {
	@Id @GeneratedValue private Long id;
	private String email;
	protected User() {}
	User(String email) { this.email = email; }
}
interface UserRepository extends JpaRepository<User, Long> {
	java.util.Optional<User> findByEmail(String email);
}`,
	'https://confusedvinayak.wordpress.com/2020/04/28/spring-webclient-vs-resttemplate/':
		`import org.springframework.web.client.RestTemplate;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

record User(long id, String name) {}
class UserClients {
	private final RestTemplate rest = new RestTemplate();
	private final WebClient web = WebClient.create("https://api.example.test");
	User blocking(long id) {
		return rest.getForObject("https://api.example.test/users/{id}", User.class, id);
	}
	Mono<User> reactive(long id) {
		return web.get().uri("/users/{id}", id).retrieve().bodyToMono(User.class);
	}
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/what-is-ec2-and-which-are-the-types-of-ec2/':
		`Workload: a nightly batch job keeps CPU busy for 4 hours and uses little memory.
1. Benchmark it on a current-generation compute-optimized C-family instance.
2. Measure run time, CPU, memory, and cost per completed batch.
3. Compare with a general-purpose M-family size at similar cost.
4. Choose the smallest option meeting the completion-time target; remeasure after load changes.

Instance family names and availability vary by region; verify current AWS specifications.`,
	'https://confusedvinayak.wordpress.com/2020/05/14/where-you-have-used-the-docker/':
		`# Multi-stage Dockerfile: build the JAR, then ship only the runtime artifact.
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY pom.xml .
COPY src ./src
RUN mvn -B package -DskipTests

FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /workspace/target/app.jar ./app.jar
USER 10001
ENTRYPOINT ["java", "-jar", "/app/app.jar"]

# Ensure pom.xml configures the artifact name as app.jar.`,
	'https://confusedvinayak.wordpress.com/2020/05/14/what-all-metrics-you-consider-for-code-coverage-and-code-quality/':
		`import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.Test;

class AccessPolicy {
	boolean allowed(boolean active) { return active; }
}
class AccessPolicyTest {
	private final AccessPolicy policy = new AccessPolicy();
	@Test void coversAllowedAndDeniedBranches() {
		assertTrue(policy.allowed(true));
		assertFalse(policy.allowed(false));
	}
}
// Also review mutation results, complexity, duplication, and maintainability;
// coverage alone does not establish code quality.`,
	'https://confusedvinayak.wordpress.com/2020/05/13/solid-principles/':
		`interface PaymentGateway { void charge(int cents); }
class CheckoutService {
	private final PaymentGateway gateway;
	CheckoutService(PaymentGateway gateway) { this.gateway = gateway; }
	void checkout(int cents) { gateway.charge(cents); }
}
class FakeGateway implements PaymentGateway {
	public void charge(int cents) { System.out.println("charged " + cents); }
}
class Example {
	public static void main(String[] args) {
		new CheckoutService(new FakeGateway()).checkout(2500);
	}
}
// CheckoutService depends on an abstraction, not a concrete provider.`,
	'https://confusedvinayak.wordpress.com/2018/07/05/list-of-the-design-patterns-used-in-core-java/':
		`class User {
	private final String name;
	private final int age;
	private User(Builder builder) { name = builder.name; age = builder.age; }
	static class Builder {
		private String name;
		private int age;
		Builder name(String value) { name = value; return this; }
		Builder age(int value) { age = value; return this; }
		User build() { return new User(this); }
	}
	@Override public String toString() { return name + " (" + age + ")"; }
}
class Example {
	public static void main(String[] args) {
		User user = new User.Builder().name("Ada").age(30).build();
		System.out.println(user); // Ada (30)
	}
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/list-of-the-jvm-languages/':
		`// Save as Main.kt and run with the Kotlin compiler.
data class User(val name: String)

fun main() {
    val user = User("Ada")
    println("Hello, \${user.name}") // Hello, Ada
}`,
	'https://confusedvinayak.wordpress.com/2018/10/31/submatrix-using-drop-zone/':
		`import java.util.ArrayDeque;
import java.util.Deque;

class Example {
	static int largestRectangle(int[] heights) {
		Deque<Integer> stack = new ArrayDeque<>();
		int best = 0;
		for (int right = 0; right <= heights.length; right++) {
			int current = right == heights.length ? 0 : heights[right];
			while (!stack.isEmpty() && heights[stack.peek()] > current) {
				int height = heights[stack.pop()];
				int left = stack.isEmpty() ? 0 : stack.peek() + 1;
				best = Math.max(best, height * (right - left));
			}
			stack.push(right);
		}
		return best;
	}
	static int maximalOnesRectangle(int[][] matrix) {
		if (matrix.length == 0) return 0;
		int[] heights = new int[matrix[0].length];
		int best = 0;
		for (int[] row : matrix) {
			for (int column = 0; column < row.length; column++) {
				heights[column] = row[column] == 0 ? 0 : heights[column] + 1;
			}
			best = Math.max(best, largestRectangle(heights));
		}
		return best;
	}
	public static void main(String[] args) {
		int[][] matrix = {{1, 1, 1}, {1, 0, 1}, {1, 1, 1}};
		System.out.println(maximalOnesRectangle(matrix)); // 3
	}
}`,
};

export const RELATED_INTERVIEW_QUESTIONS: readonly RelatedInterviewQuestion[] =
	RELATED_INTERVIEW_QUESTION_DATA.map((question) => {
		const example = RELATED_INTERVIEW_EXAMPLES[question.sourceUrl];
		if (!example) {
			throw new Error(`Missing example for related interview question: ${question.sourceTitle}`);
		}
		return { ...question, example };
	});
