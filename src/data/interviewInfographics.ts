interface InterviewInfographic {
	heading: string;
	description: string;
	kind:
		| 'polymorphism'
		| 'map-choice'
		| 'volatile-visibility'
		| 'sliding-window'
		| 'transaction'
		| 'left-join'
		| 'api-security'
		| 'delivery'
		| 'branch-coverage';
}

export const INTERVIEW_INFOGRAPHICS: Record<string, InterviewInfographic> = {
	'Core Java': {
		heading: 'Polymorphism chooses the override at runtime',
		description:
			'The variable type controls which methods are available; the actual object chooses the overridden implementation.',
		kind: 'polymorphism',
	},
	Collections: {
		heading: 'Choose a map by the behavior you need',
		description:
			'All three store key-value pairs, but they make different guarantees about ordering and lookup cost.',
		kind: 'map-choice',
	},
	'Concurrency & JVM': {
		heading: 'A volatile flag can publish earlier writes',
		description:
			'When one thread writes data before a volatile flag, another thread that observes that flag also sees the earlier data write.',
		kind: 'volatile-visibility',
	},
	Algorithms: {
		heading: 'Sliding window: longest substring without repeats',
		description:
			'Expand the right edge; when a character repeats, move the left edge until the window is valid again.',
		kind: 'sliding-window',
	},
	'Spring & Hibernate': {
		heading: 'A service method owns the transaction boundary',
		description:
			'The controller delegates work; the transactional service coordinates repository calls and commits or rolls back.',
		kind: 'transaction',
	},
	'Data & SQL': {
		heading: 'LEFT JOIN keeps unmatched rows from the left table',
		description:
			'If a customer has no matching order, the customer still appears and the order columns are NULL.',
		kind: 'left-join',
	},
	'Web, APIs & Security': {
		heading: 'Authentication and authorization answer different questions',
		description:
			'Authenticate identity first, then authorize the requested action; failed checks stop before the handler.',
		kind: 'api-security',
	},
	'Cloud & Delivery': {
		heading: 'Build once, promote the same artifact',
		description:
			'Test and publish an immutable image, deploy it, then use health checks to continue or roll back.',
		kind: 'delivery',
	},
	'Engineering & Design': {
		heading: 'Line coverage does not prove every branch ran',
		description:
			'One test can execute every line while taking only the true path of a conditional; test both outcomes.',
		kind: 'branch-coverage',
	},
};
