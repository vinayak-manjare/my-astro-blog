export interface JavaInterviewQuestion {
	topic: string;
	question: string;
	answer: string;
	example: string;
	sourceTitle: string;
	sourceUrl: string;
}

const JAVA_INTERVIEW_QUESTION_DATA: readonly Omit<JavaInterviewQuestion, 'example'>[] = [
	{
		topic: 'Core Java',
		question: 'What is the difference between a DTO and a DAO?',
		answer:
			'A DTO carries data between layers or services and should normally avoid persistence behavior. A DAO hides data-access details such as queries and storage operations.',
		sourceTitle: 'What is the difference between DTO and DAO?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/what-is-the-difference-between-dto-and-dao/',
	},
	{
		topic: 'Core Java',
		question: 'What notable features arrived in Java 9, 10, 11, and 12?',
		answer:
			'Examples include the module system and JShell in Java 9, local-variable type inference with var in Java 10, the standardized HTTP Client in Java 11, and preview switch expressions in Java 12. Check the target Java release before relying on a feature.',
		sourceTitle: 'What are the updates provided in Java 9, 10, 11, 12?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/what-are-the-updates-provided-in-java-9101112/',
	},
	{
		topic: 'Core Java',
		question: 'How does Java resolve conflicting interface default methods?',
		answer:
			'A concrete class method wins over an interface default. If one interface is more specific, its default wins; otherwise the implementing class must override the method and choose explicitly.',
		sourceTitle: 'How is the diamond problem handled with Java 8 default methods?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/how-dimond-problem-is-handled-with-java-8-default-method-interfaces/',
	},
	{
		topic: 'Core Java',
		question: 'How would you read a 5 GB file without loading it all into memory?',
		answer:
			'Stream it incrementally with a buffered reader or byte stream, process bounded chunks or records, and release resources with try-with-resources. Avoid readAllBytes or collecting the entire stream into a list.',
		sourceTitle: 'How can we read a 5 GB file efficiently in Java?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/how-we-can-read-5gb-file-efficiently-in-java/',
	},
	{
		topic: 'Core Java',
		question: 'What is the difference between Comparable and Comparator?',
		answer:
			'Comparable defines a type’s natural ordering through compareTo. Comparator supplies an external ordering, allowing several sort strategies without changing the type.',
		sourceTitle: 'Explain the use of Comparator and Comparable',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/explain-the-use-of-comparator-and-comparable-interface/',
	},
	{
		topic: 'Core Java',
		question: 'What was the String.substring memory issue fixed in Java 7?',
		answer:
			'Older implementations could let a small substring retain a reference to a much larger backing character array. Later implementations copied the relevant range; this is an implementation-history detail, not a guarantee to build application logic around.',
		sourceTitle: 'What is the issue with String.substring and how was it fixed in Java 7?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-is-the-issue-with-the-substring-method-of-string-object-and-how-its-fixed-in-java-7/',
	},
	{
		topic: 'Core Java',
		question: 'What is polymorphism in Java?',
		answer:
			'Polymorphism lets code use a common supertype while runtime dispatch selects an overridden implementation for the actual object. Overloading is compile-time method selection; overriding enables runtime dispatch.',
		sourceTitle: 'What are examples of polymorphism in Java?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/06/what-are-the-examples-of-polymorphism-in-the-java/',
	},
	{
		topic: 'Core Java',
		question: 'What does the Java Memory Model define?',
		answer:
			'The JMM specifies how reads and writes between threads become visible and what reorderings are allowed. Synchronization, volatile, thread start/join, and concurrency utilities establish happens-before edges; correctly constructed immutable objects also receive final-field initialization guarantees.',
		sourceTitle: 'Explain the Java 8 memory model',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/06/explain-the-java-8-memory-model/',
	},
	{
		topic: 'Core Java',
		question: 'What does String.intern() do?',
		answer:
			'It returns the canonical pooled representation of a string: equal strings interned by the JVM can share the same reference. Prefer value equality with equals; do not use interning as a general substitute for designing memory usage.',
		sourceTitle: 'What is intern()?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/10/31/what-is-intern/',
	},
	{
		topic: 'Core Java',
		question: 'Why are String objects immutable, and why is String final?',
		answer:
			'Immutability supports safe sharing, stable hash codes, string-pool reuse, and security-sensitive values such as class names and URLs. Making String final prevents subclasses from weakening those guarantees.',
		sourceTitle: 'Why is String final or immutable in Java?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/why-string-is-final-or-immutable-in-java/',
	},
	{
		topic: 'Core Java',
		question: 'How do String, StringBuilder, and StringBuffer differ?',
		answer:
			'String is immutable. StringBuilder is mutable and generally preferred for local string construction; StringBuffer synchronizes its operations, which can add overhead and still does not make a larger multi-step operation automatically atomic.',
		sourceTitle: 'Explain String, StringBuffer, and StringBuilder',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/explain-difference-between-string-stringbuffer-stringbuilder/',
	},
	{
		topic: 'Core Java',
		question: 'What is the String pool, and what changed in HotSpot Java 8?',
		answer:
			'The pool canonicalizes string literals and interned strings. In HotSpot, the pool moved from PermGen to the Java heap in Java 7, so Java 8 did not introduce that move; Java 8 removed PermGen in favor of Metaspace.',
		sourceTitle: 'What changed in the String pool implementation in Java 8?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-are-the-changes-done-to-the-string-pool-implementation-in-java-8/',
	},
	{
		topic: 'Core Java',
		question: 'What is the difference between checked and unchecked exceptions?',
		answer:
			'Checked exceptions must be caught or declared by the method signature. RuntimeException and its subclasses are unchecked; callers are not forced by the compiler to catch or declare them.',
		sourceTitle: 'User-defined checked and unchecked exceptions',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/21/user-defined-checked-and-unchecked-group/',
	},
	{
		topic: 'Core Java',
		question: 'Will finally run after return or System.exit()?',
		answer:
			'A finally block normally runs when control leaves a try or catch, including a return. It may not run if the JVM terminates abruptly, for example after System.exit(), a process crash, or a forced kill.',
		sourceTitle: 'Will finally execute after return or System.exit()?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-will-happen-if-you-put-return-statement-or-system-exit-on-try-or-catch-block-will-finally-block-execute/',
	},
	{
		topic: 'Core Java',
		question: 'How does try-with-resources work?',
		answer:
			'It closes each declared AutoCloseable resource automatically when the scope exits, including exceptional exits. Resources close in reverse declaration order, and close failures are recorded as suppressed exceptions when another exception is already in flight.',
		sourceTitle: 'Explain try-with-resources',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/explain-try-with-resource-statement/',
	},
	{
		topic: 'Core Java',
		question: 'What is Java serialization, and what should you watch out for?',
		answer:
			'Java serialization converts an object graph implementing Serializable into a byte stream and can reconstruct it later. Treat deserialization of untrusted data as unsafe; prefer explicit, validated formats for external inputs.',
		sourceTitle: 'What is serialization?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-is-the-serialization/',
	},
	{
		topic: 'Core Java',
		question: 'How do you design an immutable class?',
		answer:
			'Make the class final (or otherwise prevent mutable subclasses), keep fields private and final, initialize them in the constructor, expose no mutators, and defensively copy mutable inputs and outputs.',
		sourceTitle: 'How do we create an immutable class?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/how-we-create-immutable-class/',
	},
	{
		topic: 'Core Java',
		question: 'What is dynamic method dispatch?',
		answer:
			'For an overridden instance method, Java selects the implementation using the runtime class of the receiver. Static methods are hidden rather than overridden, and fields are resolved by the declared reference type.',
		sourceTitle: 'What is dynamic method dispatch?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/06/what-is-dynamic-method-dispatch/',
	},
	{
		topic: 'Core Java',
		question: 'How does a functional interface differ from an abstract class?',
		answer:
			'A functional interface has exactly one abstract method and can be implemented with a lambda; it may also contain default and static methods. An abstract class can hold instance state and constructors, but Java classes can extend only one class.',
		sourceTitle: 'Functional interfaces versus abstract classes',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/06/what-is-the-difference-between-functional-interfaces-and-abstract-class/',
	},
	{
		topic: 'Core Java',
		question: 'What methods are declared by Object?',
		answer:
			'Important methods include equals, hashCode, toString, getClass, clone, wait, notify, and notifyAll. Object also declares protected finalize in older APIs; finalization is deprecated for removal and should not be used for resource management.',
		sourceTitle: 'What are the methods of the Object class?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-are-the-methods-of-the-object-class/',
	},
	{
		topic: 'Collections',
		question: 'How does HashMap handle collisions?',
		answer:
			'HashMap uses a bucket structure and compares keys using hash values followed by equality. In modern OpenJDK implementations, heavily populated buckets can be treeified under certain capacity and collision thresholds; those details are implementation-specific.',
		sourceTitle: 'How does Java HashMap handle collisions?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/04/28/how-does-java-hashmap-or-linkedhahsmap-handles-collisions/',
	},
	{
		topic: 'Collections',
		question: 'What happens if a key class does not override equals() and hashCode()?',
		answer:
			'It inherits Object’s identity-based equals and hashCode, so two distinct instances with the same fields are different map keys. Implement both consistently when keys should be equal by value.',
		sourceTitle: 'Using an object as a HashMap key',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/how-we-can-use-object-as-a-key-in-hashmap/',
	},
	{
		topic: 'Collections',
		question: 'What if equals() is correct but hashCode() always returns 1?',
		answer:
			'The equals/hashCode contract is still satisfied if equal objects share that hash, so lookups remain logically correct. But all keys collide into one bucket, degrading performance and potentially causing serious contention in other hash-based structures.',
		sourceTitle: 'What if hashCode() always returns 1?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/09/12/equals-is-implemented-correctly-and-hashcode-is-returining-1-what-qill-happen/',
	},
	{
		topic: 'Collections',
		question: 'How do HashMap, LinkedHashMap, TreeMap, and ConcurrentHashMap differ?',
		answer:
			'HashMap has no iteration-order guarantee; LinkedHashMap maintains encounter order; TreeMap sorts by key; ConcurrentHashMap supports concurrent access; EnumMap is specialized for enum keys; IdentityHashMap compares references; WeakHashMap uses weak keys; Hashtable is a legacy synchronized map. Choose based on ordering, concurrency, and key semantics.',
		sourceTitle: 'Types of Map in Java',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/types-of-map-in-java/',
	},
	{
		topic: 'Collections',
		question: 'How does a Set ensure uniqueness?',
		answer:
			'Uniqueness is determined by the backing implementation: HashSet uses hashCode and equals, TreeSet uses its comparator or natural ordering, and identity-based sets use reference identity. A comparator that returns zero treats values as duplicates in a TreeSet.',
		sourceTitle: 'How does a Set ensure uniqueness?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2019/08/08/how-does-a-set-in-java-ensure-uniqueness-of-elements/',
	},
	{
		topic: 'Collections',
		question: 'When would you use ArrayList instead of LinkedList?',
		answer:
			'ArrayList is usually the default: it has constant-time indexed access, compact storage, and good iteration locality. LinkedList has linear indexed lookup and only helps for operations at known node positions or deque behavior; benchmark the actual workload.',
		sourceTitle: 'When to use LinkedList over ArrayList?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/when-to-use-linkedlist-over-arraylist/',
	},
	{
		topic: 'Collections',
		question: 'What is a fail-fast iterator?',
		answer:
			'Many collection iterators detect structural modification outside the iterator and may throw ConcurrentModificationException. This is a best-effort bug detector, not a thread-safety guarantee or synchronization mechanism.',
		sourceTitle: 'How do fail-fast iterators detect modification?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/10/22/how-do-fail-fast-iterators-come-to-know-that-underlying-structure-is-modified/',
	},
	{
		topic: 'Collections',
		question: 'How do Iterator and ListIterator differ?',
		answer:
			'Iterator traverses forward and can remove the current element where supported. ListIterator is specific to lists and additionally supports bidirectional traversal, index queries, replacement, and insertion during iteration.',
		sourceTitle: 'Difference between ListIterator and Iterator',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/06/difference-between-listiterator-and-iterator/',
	},
	{
		topic: 'Collections',
		question: 'What happens when you put an existing key into a HashMap?',
		answer:
			'The map replaces that key’s previous value and returns the old value. Keys are considered the same according to equals after hash-based bucket selection, not merely because they are the identical object.',
		sourceTitle: 'What happens when a key already exists in a HashMap?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-will-happen-if-we-put-a-key-object-in-a-hashmap-which-is-already-there/',
	},
	{
		topic: 'Concurrency & JVM',
		question: 'How do you create and manage a thread pool?',
		answer:
			'Use an ExecutorService or ThreadPoolExecutor with an intentional worker count, bounded queue, rejection policy, and named threads. Shut it down gracefully and observe task failures; avoid unbounded queues that can turn overload into memory exhaustion.',
		sourceTitle: 'Write code to create a pool of threads',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/21/write-a-code-to-create-pool-of-threads/',
	},
	{
		topic: 'Concurrency & JVM',
		question: 'How can you identify threads involved in a deadlock?',
		answer:
			'Capture a thread dump with tools such as jcmd or the runtime’s diagnostic facilities, then look for threads blocked while holding locks needed by one another. Use ThreadMXBean.findDeadlockedThreads in diagnostics; prevent deadlocks with consistent lock ordering and short critical sections.',
		sourceTitle: 'How to identify threads causing a deadlock',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/21/hiw-to-identify-the-thread-which-are-causing-deadlock/',
	},
	{
		topic: 'Core Java',
		question: 'What were notable features added in Java 5, 6, 7, and 8?',
		answer:
			'Java 5 added generics, annotations, enums, autoboxing, and varargs; Java 6 improved libraries, tooling, and runtime support; Java 7 added try-with-resources, multi-catch, the diamond operator, and NIO.2; Java 8 introduced lambdas, streams, default methods, Optional, and java.time.',
		sourceTitle: 'Enhancements in Java 1.5, 1.6, 1.7, and 1.8',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-are-the-enhancements-in-java-1-5-1-61-7-1-8/',
	},
	{
		topic: 'Core Java',
		question: 'What are the four main object-oriented programming principles?',
		answer:
			'Encapsulation protects state behind a public contract; abstraction exposes essential behavior; inheritance reuses or specializes a type; polymorphism lets callers work through a shared contract while implementations vary.',
		sourceTitle: 'Explain the OOP principles',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/06/what-are-the-opps-principal-explain-each-of-the-opps-principal-in-briff/',
	},
	{
		topic: 'Core Java',
		question: 'What is abstraction in object-oriented design?',
		answer:
			'Abstraction models the essential operations a caller needs while hiding irrelevant implementation details. Java interfaces and abstract classes can define such contracts; encapsulation is the related practice of controlling access to internal state.',
		sourceTitle: 'What is abstraction?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-is-the-abstraction/',
	},
	{
		topic: 'Core Java',
		question: 'What is the difference between an “is-a” and a “has-a” relationship?',
		answer:
			'“Is-a” describes substitutability, usually modeled by implementing an interface or extending a type. “Has-a” describes composition or aggregation, where one object holds or uses another; favor composition when inheritance does not represent a true subtype.',
		sourceTitle: 'What are “is-a” and “has-a” relationships?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-is-is-a-has-a-relationship/',
	},
	{
		topic: 'Core Java',
		question: 'How do aggregation and composition differ?',
		answer:
			'Both model a has-a relationship. Composition implies stronger ownership and a lifecycle tied to the whole; aggregation is looser association where the part can exist independently. Java does not enforce this distinction in the type system.',
		sourceTitle: 'Difference between aggregation and composition',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/difference-between-aggregation-and-composition/',
	},
	{
		topic: 'Collections',
		question: 'What is the difference between List and ArrayList?',
		answer:
			'List is an interface describing ordered collection operations; ArrayList is one resizable-array implementation. Declare variables and parameters as List when callers should not depend on that implementation.',
		sourceTitle: 'Difference between List and ArrayList',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/difference-between-list-and-array-list/',
	},
	{
		topic: 'Collections',
		question: 'What is the search complexity of ArrayList and LinkedList?',
		answer:
			'Searching for a value is O(n) for both in the general case. ArrayList indexed access is O(1), while LinkedList indexed access is O(n); LinkedList does not make an arbitrary value search constant-time.',
		sourceTitle: 'Time complexity of search in ArrayList and LinkedList',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/what-is-time-complexity-of-search-operation-on-arraylist-and-linked-list/',
	},
	{
		topic: 'Collections',
		question: 'How does HashMap work internally?',
		answer:
			'HashMap spreads a key hash to choose a bucket, then uses hash and equals checks to find or replace an entry. It resizes as its threshold is crossed; modern OpenJDK can treeify some crowded buckets, but exact thresholds are implementation details.',
		sourceTitle: 'What is the internal working of HashMap?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-is-the-internal-working-of-the-hashmap/',
	},
	{
		topic: 'Core Java',
		question: 'What makes an interface a functional interface?',
		answer:
			'It has exactly one abstract method after inherited methods are considered. It may still declare default, static, and Object-signature methods; @FunctionalInterface asks the compiler to check the contract.',
		sourceTitle: 'What is a functional interface?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/06/what-is-the-functional-interfaces/',
	},
	{
		topic: 'Core Java',
		question: 'What is the Java exception hierarchy?',
		answer:
			'Throwable is the root, with Error and Exception as its main branches. RuntimeException is an Exception subtype that is unchecked; most other Exception subtypes are checked and must be caught or declared.',
		sourceTitle: 'Explain the exception hierarchy in Java',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/explain-exception-hierarchy-in-java/',
	},
	{
		topic: 'Core Java',
		question: 'What rules apply when overriding a method?',
		answer:
			'An override keeps a compatible signature, may return a subtype, cannot reduce visibility, and cannot add broader checked exceptions. Static methods are hidden, while final and private methods cannot be overridden.',
		sourceTitle: 'Rules for method overriding',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2019/08/08/rules-for-method-overriding/',
	},
	{
		topic: 'Core Java',
		question: 'How can a class limit its instances to exactly three?',
		answer:
			'Use a private constructor and a synchronized factory or other atomic allocation mechanism that tracks the count and refuses further creation after three. Consider serialization, reflection, and cloning if the limit must be a strict security or system invariant.',
		sourceTitle: 'Restrict object creation to a count of three',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/07/write-a-program-to-restrict-object-creation-to-count-3/',
	},
	{
		topic: 'Algorithms',
		question: 'How can you find duplicates in an array with one pass?',
		answer:
			'Scan once with a HashSet: if adding a value returns false, that value has appeared before. This is O(n) expected time and O(n) additional space; sorting or a bounded-domain boolean array are alternatives with different trade-offs.',
		sourceTitle: 'Find duplicates without using two nested loops',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/07/write-a-program-to-get-duplicate-from-array-without-using-the-2-for-loops-tech-mahindra/',
	},
	{
		topic: 'Core Java',
		question: 'How can you prevent a Java class from being cloned?',
		answer:
			'Do not implement Cloneable and override clone() to reject the operation if callers need an explicit failure. Prefer copy constructors or factories for controlled copying; Object.clone is a shallow-copy mechanism with awkward semantics.',
		sourceTitle: 'How to stop cloning of a class in Java',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/06/20/how-to-stop-cloning-class-in-java/',
	},
	{
		topic: 'Spring & Hibernate',
		question: 'What does @Transactional do in Spring?',
		answer:
			'In the common proxy-based setup, Spring starts, joins, commits, or rolls back a transaction around an intercepted method according to its transaction manager and attributes. Self-invocation may bypass the proxy; rollback rules, propagation, and isolation should be explicit where needed.',
		sourceTitle: 'How does Spring manage transactions underneath?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2020/05/14/how-spring-manages-transaction-underneath/',
	},
	{
		topic: 'Spring & Hibernate',
		question: 'What are the main Hibernate entity states?',
		answer:
			'Transient objects are not associated with a persistence context; persistent objects are managed by one; detached objects were managed but are no longer attached; removed objects are scheduled for deletion. Exact API terminology varies between Hibernate and JPA.',
		sourceTitle: 'What are the states of a Hibernate entity?',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-are-the-states-of-hibernate-entity-bean/',
	},
	{
		topic: 'Spring & Hibernate',
		question: 'What is the difference between Hibernate get() and load()?',
		answer:
			'Historically, get() fetched immediately and returned null when absent, while load() could return a proxy and fail when the row was accessed if missing. Behavior and APIs vary by Hibernate version; prefer current session/entity-manager APIs and verify the version’s contract.',
		sourceTitle: 'Difference between get() and load() in Hibernate',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/difference-between-get-vs-load-method-in-hibernate/',
	},
	{
		topic: 'Spring & Hibernate',
		question: 'How do Hibernate save() and persist() differ?',
		answer:
			'persist() is the JPA-style operation and returns void; save() is a Hibernate-specific legacy API that returns an identifier. Insert timing and generated-ID behavior depend on the identifier strategy and transaction context.',
		sourceTitle: 'Difference between save() and persist() in Hibernate',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/what-is-the-difference-between-save-and-persist-method-in-hibernate/',
	},
	{
		topic: 'Spring & Hibernate',
		question: 'How do you choose a JPA/Hibernate primary-key strategy?',
		answer:
			'Choose among IDENTITY, SEQUENCE, TABLE, or AUTO based on database support, batching needs, and portability. SEQUENCE often allows better batching where supported; AUTO delegates the choice to the provider and dialect.',
		sourceTitle: 'How to generate primary keys with JPA and Hibernate',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/how-to-generate-primary-keys-with-jpa-and-hibernate/',
	},
	{
		topic: 'Spring & Hibernate',
		question: 'How do you inject a prototype-scoped bean into a singleton?',
		answer:
			'Direct injection resolves the dependency when the singleton is created, so the singleton keeps that one instance. Use ObjectProvider, a provider interface, a scoped proxy, or another explicit lookup when each operation needs a fresh prototype.',
		sourceTitle: 'Injecting singleton and prototype-scoped beans',
		sourceUrl: 'https://confusedvinayak.wordpress.com/2018/07/05/how-we-can-inject-the-singleton-bean-in-prototype-scoped-bean-in-spring-vice-a-versa/',
	},
];

const JAVA_INTERVIEW_EXAMPLES: Record<string, string> = {
	'https://confusedvinayak.wordpress.com/2020/05/14/what-is-the-difference-between-dto-and-dao/':
		`record User(long id, String name) {}
record UserDto(long id, String name) {}
interface UserDao { User findById(long id); }

class Example {
	public static void main(String[] args) {
		UserDao dao = id -> new User(id, "Ada");
		User user = dao.findById(7);
		UserDto dto = new UserDto(user.id(), user.name());
		System.out.println(dto); // UserDto[id=7, name=Ada]
	}
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/what-are-the-updates-provided-in-java-9101112/':
		`import java.util.List;

class Example {
	public static void main(String[] args) {
		var values = List.of("Java 9", "Java 10", "Java 11", "Java 12");
		long nonBlank = values.stream().filter(value -> !value.isBlank()).count();
		System.out.println(nonBlank); // 4
		System.out.println("Java 12".indent(2));
	}
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/how-dimond-problem-is-handled-with-java-8-default-method-interfaces/':
		`interface Left {
	default void run() { System.out.println("Left"); }
}
interface Right {
	default void run() { System.out.println("Right"); }
}
class Combined implements Left, Right {
	@Override public void run() { Left.super.run(); }
}
class Example {
	public static void main(String[] args) { new Combined().run(); } // Left
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/how-we-can-read-5gb-file-efficiently-in-java/':
		`import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;

class Example {
	public static void main(String[] args) throws IOException {
		Path path = Path.of(args[0]);
		try (var reader = Files.newBufferedReader(path)) {
			for (String line; (line = reader.readLine()) != null;) {
				System.out.println(line); // process one line; do not retain the whole file
			}
		}
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/explain-the-use-of-comparator-and-comparable-interface/':
		`import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

record User(String name, int age) implements Comparable<User> {
	@Override public int compareTo(User other) { return Integer.compare(age, other.age); }
}
class Example {
	public static void main(String[] args) {
		List<User> users = new ArrayList<>(List.of(new User("Bo", 30), new User("Ada", 25)));
		users.sort(null); // natural order: age
		System.out.println(users);
		users.sort(Comparator.comparing(User::name)); // external order: name
		System.out.println(users);
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-is-the-issue-with-the-substring-method-of-string-object-and-how-its-fixed-in-java-7/':
		`class Example {
	public static void main(String[] args) {
		String largeText = "header:payload:trailer";
		int start = largeText.indexOf(':') + 1;
		int end = largeText.lastIndexOf(':');
		String token = largeText.substring(start, end);
		System.out.println(token); // payload
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/06/what-are-the-examples-of-polymorphism-in-the-java/':
		`abstract class Shape { abstract void draw(); }
class Circle extends Shape {
	@Override void draw() { System.out.println("Draw circle"); }
}
class Example {
	public static void main(String[] args) {
		Shape shape = new Circle();
		shape.draw(); // Draw circle
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/06/explain-the-java-8-memory-model/':
		`class Example {
	private static int data;
	private static volatile boolean ready;

	public static void main(String[] args) throws InterruptedException {
		Thread reader = new Thread(() -> {
			while (!ready) Thread.yield();
			System.out.println(data); // 42
		});
		reader.start();
		data = 42;
		ready = true; // volatile write publishes the earlier data write
		reader.join();
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/10/31/what-is-intern/':
		`class Example {
	public static void main(String[] args) {
		String literal = "java";
		String separate = new String(new char[] {'j', 'a', 'v', 'a'});
		String canonical = separate.intern();
		System.out.println(literal == canonical); // true
		System.out.println(literal.equals(separate)); // true
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/why-string-is-final-or-immutable-in-java/':
		`class Example {
	public static void main(String[] args) {
		String original = "java";
		String changed = original.concat(" 21");
		System.out.println(original); // java
		System.out.println(changed);  // java 21
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/explain-difference-between-string-stringbuffer-stringbuilder/':
		`class Example {
	public static void main(String[] args) {
		String name = "Ada";
		String immutable = "Hello, " + name;
		StringBuilder localBuilder = new StringBuilder("Hello, ").append(name);
		StringBuffer synchronizedBuffer = new StringBuffer("Hello, ").append(name);
		System.out.println(immutable);
		System.out.println(localBuilder);
		System.out.println(synchronizedBuffer);
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-are-the-changes-done-to-the-string-pool-implementation-in-java-8/':
		`class Example {
	public static void main(String[] args) {
		String first = "blog";
		String second = new String(new char[] {'b', 'l', 'o', 'g'});
		System.out.println(first == second); // false: different references
		System.out.println(first.equals(second)); // true: same contents
		System.out.println(first == second.intern()); // true
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/21/user-defined-checked-and-unchecked-group/':
		`class CheckedProblem extends Exception {}
class UncheckedProblem extends RuntimeException {}
class Example {
	static void read(boolean fail) throws CheckedProblem {
		if (fail) throw new CheckedProblem();
	}
	static void uncheckedExample() { throw new UncheckedProblem(); }
	public static void main(String[] args) {
		try {
			read(true);
		} catch (CheckedProblem checked) {
			System.out.println("Handle or declare checked exceptions");
		}
		// uncheckedExample(); // callers are not forced by the compiler to catch this
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-will-happen-if-you-put-return-statement-or-system-exit-on-try-or-catch-block-will-finally-block-execute/':
		`class Example {
	static int compute() {
		try {
			return 7;
		} finally {
			System.out.println("finally runs before the return completes");
		}
	}
	public static void main(String[] args) {
		System.out.println(compute()); // 7
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/explain-try-with-resource-statement/':
		`import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.nio.charset.StandardCharsets;

class Example {
	public static void main(String[] args) throws IOException {
		byte[] source = "hello".getBytes(StandardCharsets.UTF_8);
		try (var input = new ByteArrayInputStream(source);
			 var output = new ByteArrayOutputStream()) {
			input.transferTo(output);
			System.out.println(output.toString(StandardCharsets.UTF_8)); // hello
		}
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-is-the-serialization/':
		`import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.ObjectInputStream;
import java.io.ObjectOutputStream;
import java.io.Serializable;

record SessionToken(String value) implements Serializable {}
class Example {
	public static void main(String[] args) throws Exception {
		var bytes = new ByteArrayOutputStream();
		try (var out = new ObjectOutputStream(bytes)) {
			out.writeObject(new SessionToken("demo"));
		}
		try (var in = new ObjectInputStream(new ByteArrayInputStream(bytes.toByteArray()))) {
			System.out.println(in.readObject()); // SessionToken[value=demo]
		}
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/how-we-create-immutable-class/':
		`final class Point {
	private final int x;
	private final int y;
	Point(int x, int y) { this.x = x; this.y = y; }
	int x() { return x; }
	int y() { return y; }
}
class Example {
	public static void main(String[] args) {
		Point point = new Point(3, 4);
		System.out.println(point.x() + ", " + point.y()); // 3, 4
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/06/what-is-dynamic-method-dispatch/':
		`class Animal { void speak() { System.out.println("Animal sound"); } }
class Dog extends Animal {
	@Override void speak() { System.out.println("Bark"); }
}
class Example {
	public static void main(String[] args) {
		Animal pet = new Dog();
		pet.speak(); // Bark: selected from the runtime class
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/06/what-is-the-difference-between-functional-interfaces-and-abstract-class/':
		`@FunctionalInterface
interface Mapper { String map(String input); }
abstract class Labeler {
	private final String prefix;
	Labeler(String prefix) { this.prefix = prefix; }
	String label(String value) { return prefix + value; }
}
class Example {
	public static void main(String[] args) {
		Mapper mapper = value -> value.toUpperCase();
		Labeler labeler = new Labeler("User: ") {};
		System.out.println(mapper.map("ada")); // ADA
		System.out.println(labeler.label("Ada")); // User: Ada
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-are-the-methods-of-the-object-class/':
		`record User(String name) {}
class Example {
	public static void main(String[] args) {
		User first = new User("Ada");
		User second = new User("Ada");
		System.out.println(first.equals(second)); // true
		System.out.println(first.hashCode() == second.hashCode()); // true
		System.out.println(first); // User[name=Ada]
		System.out.println(first.getClass().getSimpleName()); // User
	}
}`,
	'https://confusedvinayak.wordpress.com/2020/04/28/how-does-java-hashmap-or-linkedhahsmap-handles-collisions/':
		`import java.util.HashMap;
import java.util.Map;

record Key(int id) {
	@Override public int hashCode() { return 7; } // deliberately collide
}
class Example {
	public static void main(String[] args) {
		Map<Key, String> values = new HashMap<>();
		values.put(new Key(1), "first");
		values.put(new Key(2), "second");
		System.out.println(values.size()); // 2: equals() distinguishes the keys
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/how-we-can-use-object-as-a-key-in-hashmap/':
		`import java.util.HashMap;
import java.util.Map;

record AccountKey(long id) {}
class Example {
	public static void main(String[] args) {
		Map<AccountKey, String> accounts = new HashMap<>();
		accounts.put(new AccountKey(42), "Ada");
		System.out.println(accounts.get(new AccountKey(42))); // Ada
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/09/12/equals-is-implemented-correctly-and-hashcode-is-returining-1-what-qill-happen/':
		`import java.util.HashSet;
import java.util.Set;

record Employee(int id) {
	@Override public int hashCode() { return 1; } // valid, but every key collides
}
class Example {
	public static void main(String[] args) {
		Set<Employee> employees = new HashSet<>();
		employees.add(new Employee(1));
		employees.add(new Employee(2));
		System.out.println(employees.size()); // 2: equals() still distinguishes them
	}
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/types-of-map-in-java/':
		`import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.TreeMap;
import java.util.concurrent.ConcurrentHashMap;

enum Status { NEW, PAID }
class Example {
	public static void main(String[] args) {
		Map<Status, String> enumMap = new EnumMap<>(Status.class);
		enumMap.put(Status.NEW, "pending");
		Map<String, Integer> hashMap = new java.util.HashMap<>();
		hashMap.put("Ada", 1); // no iteration-order guarantee
		Map<String, Integer> linked = new LinkedHashMap<>();
		linked.put("Ada", 1); // insertion order
		Map<String, Integer> sorted = new TreeMap<>();
		sorted.put("Ada", 1); // sorted keys
		Map<String, Integer> concurrent = new ConcurrentHashMap<>();
		concurrent.put("Ada", 1); // safe concurrent access
		System.out.println(enumMap.get(Status.NEW) + ", " + linked.keySet());
	}
}`,
	'https://confusedvinayak.wordpress.com/2019/08/08/how-does-a-set-in-java-ensure-uniqueness-of-elements/':
		`import java.util.HashSet;
import java.util.Set;

class Example {
	public static void main(String[] args) {
		Set<String> names = new HashSet<>();
		System.out.println(names.add("Ada")); // true
		System.out.println(names.add("Ada")); // false: duplicate value
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/when-to-use-linkedlist-over-arraylist/':
		`import java.util.ArrayList;
import java.util.List;

class Example {
	public static void main(String[] args) {
		List<String> names = new ArrayList<>(List.of("Ada", "Bo"));
		String first = names.get(0); // O(1) indexed access
		names.add("Cy"); // efficient append in the usual case
		System.out.println(first + "; size=" + names.size());
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/10/22/how-do-fail-fast-iterators-come-to-know-that-underlying-structure-is-modified/':
		`import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;

class Example {
	public static void main(String[] args) {
		List<String> names = new ArrayList<>(List.of("Ada", "Bo", "Cy"));
		for (Iterator<String> it = names.iterator(); it.hasNext();) {
			if (it.next().equals("Bo")) it.remove(); // supported iterator removal
		}
		System.out.println(names); // [Ada, Cy]
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/06/difference-between-listiterator-and-iterator/':
		`import java.util.ArrayList;
import java.util.List;
import java.util.ListIterator;

class Example {
	public static void main(String[] args) {
		List<String> names = new ArrayList<>(List.of("Ada", "Cy"));
		ListIterator<String> it = names.listIterator();
		it.next();
		it.add("Bo"); // ListIterator can add while traversing
		System.out.println(names); // [Ada, Bo, Cy]
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-will-happen-if-we-put-a-key-object-in-a-hashmap-which-is-already-there/':
		`import java.util.HashMap;
import java.util.Map;

class Example {
	public static void main(String[] args) {
		Map<String, String> settings = new HashMap<>();
		settings.put("theme", "light");
		String oldValue = settings.put("theme", "dark");
		System.out.println(oldValue); // light
		System.out.println(settings.get("theme")); // dark
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/21/write-a-code-to-create-pool-of-threads/':
		`import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.ThreadPoolExecutor;
import java.util.concurrent.TimeUnit;

class Example {
	public static void main(String[] args) throws InterruptedException {
		var pool = new ThreadPoolExecutor(2, 2, 0, TimeUnit.SECONDS, new ArrayBlockingQueue<>(10));
		try {
			pool.submit(() -> System.out.println("work"));
		} finally {
			pool.shutdown();
			if (!pool.awaitTermination(5, TimeUnit.SECONDS)) pool.shutdownNow();
		}
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/21/hiw-to-identify-the-thread-which-are-causing-deadlock/':
		`import java.lang.management.ManagementFactory;
import java.util.Arrays;

class Example {
	public static void main(String[] args) {
		long[] ids = ManagementFactory.getThreadMXBean().findDeadlockedThreads();
		System.out.println(ids == null ? "No deadlock found" : Arrays.toString(ids));
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-are-the-enhancements-in-java-1-5-1-61-7-1-8/':
		`import java.io.BufferedReader;
import java.io.StringReader;
import java.util.Arrays;
import java.util.List;

class Example {
	public static void main(String[] args) throws Exception {
		List<String> names = Arrays.asList("Ada", "Bo"); // generics (Java 5)
		try (BufferedReader reader = new BufferedReader(new StringReader("Java 7 resource"))) {
			System.out.println(reader.readLine());
		}
		Runnable task = () -> System.out.println(names.get(0)); // lambda (Java 8)
		task.run();
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/06/what-are-the-opps-principal-explain-each-of-the-opps-principal-in-briff/':
		`abstract class Shape {
	private final String name;
	Shape(String name) { this.name = name; }
	String name() { return name; }
	abstract double area();
}
class Circle extends Shape {
	private final double radius;
	Circle(double radius) { super("circle"); this.radius = radius; }
	@Override double area() { return Math.PI * radius * radius; }
}
class Example {
	public static void main(String[] args) {
		Shape shape = new Circle(2);
		System.out.printf("%s area: %.2f%n", shape.name(), shape.area()); // runtime dispatch
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-is-the-abstraction/':
		`import java.math.BigDecimal;

interface Payment { void pay(BigDecimal amount); }
class CardPayment implements Payment {
	@Override public void pay(BigDecimal amount) {
		System.out.println("Charged " + amount);
	}
}
class Example {
	public static void main(String[] args) {
		Payment payment = new CardPayment();
		payment.pay(new BigDecimal("19.99"));
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-is-is-a-has-a-relationship/':
		`class Animal { String kind() { return "animal"; } }
record Collar(String color) {}
class Dog extends Animal {
	private final Collar collar;
	Dog(Collar collar) { this.collar = collar; }
	Collar collar() { return collar; }
}
class Example {
	public static void main(String[] args) {
		Dog dog = new Dog(new Collar("red"));
		System.out.println(dog.kind() + " with " + dog.collar().color() + " collar");
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/difference-between-aggregation-and-composition/':
		`import java.util.List;

record Employee(String name) {}
class Department { // aggregation: employees can exist independently
	private final List<Employee> employees;
	Department(List<Employee> employees) { this.employees = List.copyOf(employees); }
	int teamSize() { return employees.size(); }
}
record LineItem(String product) {}
class Order { // composition: order creates and owns its line items
	private final List<LineItem> items = List.of(new LineItem("Book"));
	int itemCount() { return items.size(); }
}
class Example {
	public static void main(String[] args) {
		var department = new Department(List.of(new Employee("Ada")));
		System.out.println(department.teamSize() + ", " + new Order().itemCount()); // 1, 1
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/difference-between-list-and-array-list/':
		`import java.util.ArrayList;
import java.util.List;

class Example {
	public static void main(String[] args) {
		List<String> names = new ArrayList<>(); // interface type, concrete implementation
		names.add("Ada");
		names.add("Bo");
		System.out.println(names.get(0)); // Ada
	}
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/what-is-time-complexity-of-search-operation-on-arraylist-and-linked-list/':
		`import java.util.ArrayList;
import java.util.LinkedList;

class Example {
	public static void main(String[] args) {
		var array = new ArrayList<>(java.util.List.of("Ada", "Bo", "Cy"));
		var linked = new LinkedList<>(array);
		System.out.println(array.indexOf("Cy")); // O(n) search
		System.out.println(linked.indexOf("Cy")); // O(n) search
		System.out.println(array.get(2)); // O(1) indexed access
		System.out.println(linked.get(2)); // O(n) indexed access
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-is-the-internal-working-of-the-hashmap/':
		`import java.util.HashMap;
import java.util.Map;

record UserKey(long id) {}
class Example {
	public static void main(String[] args) {
		Map<UserKey, String> users = new HashMap<>();
		users.put(new UserKey(7), "Ada");
		System.out.println(users.get(new UserKey(7))); // Ada; equal key finds the entry
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/06/what-is-the-functional-interfaces/':
		`import java.util.function.Predicate;

class Example {
	public static void main(String[] args) {
		Predicate<String> nonBlank = value -> !value.isBlank();
		System.out.println(nonBlank.test("Java")); // true
		System.out.println(nonBlank.test("  ")); // false
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/explain-exception-hierarchy-in-java/':
		`import java.io.IOException;

class Example {
	static void read(boolean fail) throws IOException {
		if (fail) throw new IOException("disk unavailable");
	}
	public static void main(String[] args) {
		try {
			read(true);
		} catch (IOException checked) {
			System.out.println(checked.getMessage());
		}
	}
}`,
	'https://confusedvinayak.wordpress.com/2019/08/08/rules-for-method-overriding/':
		`class Parent {
	Number score() { return 1; }
}
class Child extends Parent {
	@Override Integer score() { return 2; } // covariant return type
}
class Example {
	public static void main(String[] args) {
		Parent value = new Child();
		System.out.println(value.score()); // 2
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/07/write-a-program-to-restrict-object-creation-to-count-3/':
		`class Item {
	private static int created;
	private Item() {}
	static synchronized Item create() {
		if (created == 3) throw new IllegalStateException("limit reached");
		created++;
		return new Item();
	}
}
class Example {
	public static void main(String[] args) {
		Item first = Item.create();
		Item second = Item.create();
		Item third = Item.create();
		try {
			Item.create();
		} catch (IllegalStateException limit) {
			System.out.println("Only three created");
		}
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/07/write-a-program-to-get-duplicate-from-array-without-using-the-2-for-loops-tech-mahindra/':
		`import java.util.LinkedHashSet;
import java.util.Set;

class Example {
	public static void main(String[] args) {
		int[] values = {4, 2, 4, 3, 2};
		Set<Integer> seen = new LinkedHashSet<>();
		Set<Integer> duplicates = new LinkedHashSet<>();
		for (int value : values) {
			if (!seen.add(value)) duplicates.add(value);
		}
		System.out.println(duplicates); // [4, 2]
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/06/20/how-to-stop-cloning-class-in-java/':
		`final class Token { // does not implement Cloneable or expose clone()
	private final String value;
	Token(String value) { this.value = value; }
	String value() { return value; }
}
class Example {
	public static void main(String[] args) {
		Token token = new Token("secret");
		System.out.println(token.value()); // secret
	}
}`,
	'https://confusedvinayak.wordpress.com/2020/05/14/how-spring-manages-transaction-underneath/':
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
	private final OrderRepository repository;
	OrderService(OrderRepository repository) { this.repository = repository; }
	@Transactional
	public void placeOrder(Order order) {
		repository.save(order); // proxy starts/commits transaction around this call
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-are-the-states-of-hibernate-entity-bean/':
		`import jakarta.persistence.Entity;
import jakarta.persistence.EntityManager;
import jakarta.persistence.Id;

@Entity
class Order {
	@Id private Long id;
	protected Order() {}
	Order(Long id) { this.id = id; }
}
class OrderLifecycle {
	void demonstrate(EntityManager entityManager) {
		Order order = new Order(1L); // transient
		entityManager.persist(order); // managed
		entityManager.detach(order); // detached
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/difference-between-get-vs-load-method-in-hibernate/':
		`import jakarta.persistence.Entity;
import jakarta.persistence.EntityManager;
import jakarta.persistence.Id;

@Entity
class Order {
	@Id private Long id;
	protected Order() {}
}
class OrderLookup {
	Order findNow(EntityManager entityManager, long id) {
		return entityManager.find(Order.class, id); // null if absent; may query now
	}
	Order reference(EntityManager entityManager, long id) {
		return entityManager.getReference(Order.class, id); // may be a lazy proxy
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/what-is-the-difference-between-save-and-persist-method-in-hibernate/':
		`import jakarta.persistence.Entity;
import jakarta.persistence.EntityManager;
import jakarta.persistence.Id;
import org.hibernate.Session;

@Entity
class Order {
	@Id private Long id;
	protected Order() {}
}
class PersistenceExample {
	void useJPA(EntityManager entityManager, Order order) {
		entityManager.persist(order); // void; entity becomes managed
	}
	java.io.Serializable useHibernate(Session session, Order order) {
		return session.save(order); // Hibernate-specific; returns the identifier
	}
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/how-to-generate-primary-keys-with-jpa-and-hibernate/':
		`import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
class Book {
	@Id
	@GeneratedValue(strategy = GenerationType.SEQUENCE)
	private Long id;
	private String title;
	protected Book() {}
	Book(String title) { this.title = title; }
	Long id() { return id; }
}`,
	'https://confusedvinayak.wordpress.com/2018/07/05/how-we-can-inject-the-singleton-bean-in-prototype-scoped-bean-in-spring-vice-a-versa/':
		`import org.springframework.beans.factory.ObjectProvider;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;

@Component
@Scope("prototype")
class WorkItem {}
@Component
class JobRunner {
	private final ObjectProvider<WorkItem> workItems;
	JobRunner(ObjectProvider<WorkItem> workItems) { this.workItems = workItems; }
	void runJob() {
		WorkItem freshItem = workItems.getObject(); // new prototype per request
	}
}`,
};

export const JAVA_INTERVIEW_QUESTIONS: readonly JavaInterviewQuestion[] =
	JAVA_INTERVIEW_QUESTION_DATA.map((question) => {
		const example = JAVA_INTERVIEW_EXAMPLES[question.sourceUrl];
		if (!example) {
			throw new Error(`Missing example for Java interview question: ${question.sourceTitle}`);
		}
		return { ...question, example };
	});
