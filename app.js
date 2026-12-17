const topics = [
  {
    id:"foundations",label:"01",title:"Software engineering foundations",color:"green",
    short:"Software, engineering, principles, and the software crisis.",
    objectives:["Define software and software engineering.","Explain why disciplined engineering is necessary."],
    lesson:[
      {title:"What is software?",body:"Software includes instructions, data structures and documentation. It is both a product and a vehicle for delivering computing capability. Unlike many physical products, software is intangible, malleable and human-intensive."},
      {title:"What is software engineering?",body:"Software engineering is the application of systematic, disciplined and quantifiable approaches to the development, operation and maintenance of software. It concerns the whole process and all resulting artifacts, not only coding."},
      {title:"The software crisis",body:"Large projects may run late or over budget, fail to meet requirements, suffer poor quality or become inefficient. The crisis led NATO conferences in 1968–1970 to promote an engineering approach."}
    ],
    cards:[["Software","Instructions, data structures and documentation."],["Good software attributes","Maintainability, dependability, efficiency and usability."],["Software crisis","Complex projects exceeding control, time, cost or quality."]],
    quiz:[
      {q:"Which best defines software engineering?",options:["A systematic, disciplined approach to software production","Writing code quickly without planning","Only testing completed programs"],answer:0,explain:"Software engineering covers process, tools, standards, quality and management."},
      {q:"Which is a good-software attribute?",options:["Maintainability","Invisibility to users","Uncontrolled change"],answer:0,explain:"Maintainability, dependability, efficiency and usability are core attributes."},
      {q:"What was a major cause of the software crisis?",options:["Growing system complexity and weak engineering discipline","The discovery of programming languages","The end of teamwork"],answer:0,explain:"Complexity, unclear requirements and informal methods contributed to failures."}
    ],source:"INF470 Part I-IV notes; IEEE software engineering definition."
  },
  {
    id:"principles",label:"02",title:"Principles and human aspects",color:"coral",
    short:"Rigor, modularity, abstraction and collaboration.",
    objectives:["Distinguish principles, methods and tools.","Explain key engineering principles and teamwork."],
    lesson:[
      {title:"Principles, methods and tools",body:"Principles guide practice. Methods and techniques implement principles, methodologies package them, and tools enforce or support them."},
      {title:"Core design principles",body:"Rigor and formality, separation of concerns, modularity, abstraction, anticipation of change, generality and incrementality reduce complexity and support evolution."},
      {title:"Human complexity",body:"Software engineering includes individual, team, organization and customer perspectives. A useful product is the result of coordinated work, communication and shared ownership."}
    ],
    cards:[["Modularity","Break software into smaller, independent reusable components."],["Abstraction","Expose necessary behavior while hiding implementation details."],["SOLID","A set of object-oriented principles for maintainability and extensibility."]],
    quiz:[
      {q:"Which principle hides implementation details?",options:["Abstraction","Rigidity","Premature optimization"],answer:0,explain:"Abstraction presents only the information needed by a user or another component."},
      {q:"What does modularity improve?",options:["Understanding, testing and maintenance","The need for duplicate code","Dependence on one large component"],answer:0,explain:"Independent modules divide complexity and can be reused."},
      {q:"Which best describes separation of concerns?",options:["Divide responsibilities so each part addresses a different issue","Combine every concern in one class","Test only after delivery"],answer:0,explain:"Clear responsibilities reduce coupling and improve reasoning."}
    ],source:"INF470 principles and human-aspects lecture material."
  },
  {
    id:"process",label:"03",title:"Software process models",color:"gold",
    short:"Waterfall, incremental, iterative, V-model and Agile.",
    objectives:["Compare prescriptive and adaptive process models.","Select a model based on project uncertainty."],
    lesson:[
      {title:"Prescriptive models",body:"The waterfall model moves through planned phases with formal handoffs. The V-model expands verification and validation planning. Incremental delivery builds working subsets over time."},
      {title:"Iterative development",body:"Iterative and spiral approaches refine understanding through repeated cycles, with risk assessment and feedback built into planning."},
      {title:"Agile approaches",body:"Agile models favour people, working software, customer collaboration and adaptive change. Scrum manages an empirical process in short iterations; eXtreme Programming emphasizes technical practices."}
    ],
    cards:[["Waterfall","Sequential phases with formal stage transitions."],["Incremental","Deliver usable portions in planned increments."],["Scrum","Short empirically managed iterations with roles and ceremonies."]],
    quiz:[
      {q:"When is Agile especially useful?",options:["Requirements and solutions evolve through feedback","Requirements are frozen and fully known","No customer involvement is possible"],answer:0,explain:"Agile suits uncertainty and frequent stakeholder feedback."},
      {q:"What is a key Scrum cycle called?",options:["Sprint","Milestone inspection","Big-bang release"],answer:0,explain:"Scrum uses timeboxed iterations called sprints."},
      {q:"Which model emphasizes verification planned against requirements?",options:["V-model","Uncontrolled coding","Ad hoc testing"],answer:0,explain:"The V-model links development artifacts to corresponding verification activities."}
    ],source:"INF470 seminar topics; software process model notes."
  },
  {
    id:"requirements",label:"04",title:"Requirements and elicitation",color:"blue",
    short:"From stakeholder needs to clear, testable requirements.",
    objectives:["Distinguish functional and non-functional requirements.","Describe elicitation techniques and requirements analysis."],
    lesson:[
      {title:"Requirements analysis",body:"Requirements analysis identifies, validates, prioritises and documents what the system must do and the quality constraints it must satisfy. It reduces ambiguity and guides design and testing."},
      {title:"Functional versus non-functional",body:"Functional requirements describe system behaviour or features. Non-functional requirements specify qualities such as performance, security, privacy, reliability, usability and scalability."},
      {title:"Elicitation techniques",body:"Useful techniques include interviews, questionnaires, observation, workshops/focus groups and document analysis. Combine techniques to reveal both common needs and exceptions."}
    ],
    cards:[["Functional requirement","Describes a system behavior or feature."],["Non-functional requirement","Defines a quality constraint such as speed or security."],["Requirements elicitation","The process of discovering stakeholder needs and constraints."]],
    quiz:[
      {q:"Which is functional?",options:["The system rejects duplicate votes","Pages load within three seconds","Data must be encrypted"],answer:0,explain:"Rejecting duplicate votes is observable system behavior."},
      {q:"Which technique observes real work around a problem?",options:["Observation","Document encryption","Random unit testing"],answer:0,explain:"Observation reveals workarounds and actual process details."},
      {q:"Why analyse requirements?",options:["Clarify needs and reduce delivery risk","Replace stakeholder consultation","Eliminate all design choices"],answer:0,explain:"Analysis resolves gaps and conflicts before they enter design and code."}
    ],source:"INF470 project questions; SmartVote and Campus Event Pulse requirements."
  },
  {
    id:"use-cases",label:"05",title:"Use cases and user stories",color:"coral",
    short:"Model actors, goals, flows and acceptance-focused stories.",
    objectives:["Write a complete use case.","Express requirements as user stories and identify actors."],
    lesson:[
      {title:"Use cases",body:"A use case describes an actor goal and the system interaction needed to achieve it. Capture preconditions, postconditions, the main flow and alternate or exception flows."},
      {title:"User stories",body:"A user story states who needs a capability, what is needed and why. Acceptance criteria make it testable and help determine when the story is complete."},
      {title:"Use case diagrams",body:"Diagrams show actors, use cases and relationships. They provide a high-level map; detailed use-case text remains necessary for precise behavior."}
    ],
    cards:[["Actor","A role that interacts with the system."],["Precondition","What must be true before a use case begins."],["Postcondition","The outcome or state guaranteed after successful completion."]],
    quiz:[
      {q:"What belongs in a use case main flow?",options:["Normal successful interaction steps","Only unrelated database columns","A full implementation in pseudocode"],answer:0,explain:"The main flow describes the primary goal from actor and system steps."},
      {q:"Which is a strong user story pattern?",options:["As a voter, I want to verify eligibility so I can vote once","The database will contain tables","Test everything manually"],answer:0,explain:"The pattern connects role, capability and value."},
      {q:"What does a use case postcondition describe?",options:["The state or outcome after success","Every detail of UI layout","The team's preferred IDE"],answer:0,explain:"Postconditions define successful end states or guarantees."}
    ],source:"INF470 CAT I; SmartVote cast-vote use case."
  },
  {
    id:"architecture",label:"06",title:"Architecture and the 4+1 model",color:"gold",
    short:"Views, modules and object-oriented design.",
    objectives:["Explain architecture as a blueprint.","Describe the 4+1 view model and modularization."],
    lesson:[
      {title:"4+1 views",body:"The 4+1 model presents logical, development, process and physical views, unified by selected scenarios or use cases. It helps stakeholders understand structure and runtime behavior."},
      {title:"Modularization",body:"Divide the system into cohesive modules with explicit responsibilities and interfaces. Low coupling and high cohesion make change and testing easier."},
      {title:"Object-oriented design",body:"Identify objects and classes, responsibilities and relationships. Encapsulation protects state, while polymorphism and inheritance support variation only where appropriate."}
    ],
    cards:[["Logical view","Object and class responsibilities supporting system behavior."],["Process view","Runtime processes, concurrency and communication."],["Physical view","How software is deployed onto hardware and infrastructure."]],
    quiz:[
      {q:"Which 4+1 view explains deployment onto nodes?",options:["Physical view","Logical view","Development view"],answer:0,explain:"The physical view maps software to hardware and network nodes."},
      {q:"Which pairing is desirable for modules?",options:["High cohesion and low coupling","Low cohesion and high coupling","No interfaces"],answer:0,explain:"Focused modules with limited dependencies are easier to maintain."},
      {q:"What unifies the 4+1 views?",options:["Scenarios/use cases","Only one database table","The project schedule"],answer:0,explain:"Scenarios demonstrate how each view supports important behaviors."}
    ],source:"INF470 seminar question 2; architecture and UML notes."
  },
  {
    id:"uml",label:"07",title:"UML behavior diagrams",color:"green",
    short:"State, activity and sequence diagrams.",
    objectives:["Choose the correct UML diagram for behavior.","Read objects, states, transitions and interactions."],
    lesson:[
      {title:"State diagrams",body:"State diagrams show how an object's life progresses through states and transitions triggered by events or conditions. They suit objects with meaningful lifecycle rules."},
      {title:"Activity diagrams",body:"Activity diagrams show workflows, decisions, parallel activities and control flow across roles or system components."},
      {title:"Sequence diagrams",body:"Sequence diagrams display message order among actors and objects over time. They are useful for demonstrating database and system interactions."}
    ],
    cards:[["State diagram","States and event-driven transitions for an object."],["Activity diagram","Control flow, decisions and parallel work in a process."],["Sequence diagram","Ordered messages among actors and objects."]],
    quiz:[
      {q:"Which diagram shows object states and transitions?",options:["State diagram","Activity diagram","Gantt chart"],answer:0,explain:"State diagrams model lifecycle changes triggered by events."},
      {q:"Which diagram shows ordered actor-system-database messages?",options:["Sequence diagram","Deployment diagram","WBS"],answer:0,explain:"Sequence diagrams emphasize message order across lifelines."},
      {q:"Which diagram is ideal for a voting workflow with decisions?",options:["Activity diagram","ER diagram","Network critical-path diagram"],answer:0,explain:"Activity diagrams communicate steps, decisions and parallel or alternative flows."}
    ],source:"INF470 seminar questions 3 and 4."
  },
  {
    id:"agile-xp",label:"08",title:"Scrum, XP and usability",color:"blue",
    short:"Adaptive teamwork, technical quality and UI/UX principles.",
    objectives:["Justify Scrum and extreme programming.","Describe principles for usable interface design."],
    lesson:[
      {title:"Scrum",body:"Scrum provides transparency, inspection and adaptation through roles, artifacts and events. It helps teams manage uncertain requirements and deliver increments."},
      {title:"Extreme Programming",body:"XP emphasizes customer feedback, small releases, pair programming, test-driven development, continuous integration and refactoring."},
      {title:"UI/UX",body:"Usable design starts with users and tasks. Use consistent navigation, clear feedback, accessible controls, responsive layouts, sensible defaults and progressive disclosure."}
    ],
    cards:[["Sprint","A timeboxed Scrum iteration that produces an inspectable increment."],["TDD","Write an automated test before implementing behavior."],["Usability","Effectiveness, efficiency and satisfaction for intended users."]],
    quiz:[
      {q:"Which XP practice writes tests before implementation?",options:["Test-driven development","Late acceptance testing","Code ownership removal"],answer:0,explain:"TDD begins with a failing test and implements the behavior needed to pass."},
      {q:"What should a Scrum team inspect and adapt?",options:["Increment, process and progress","Only the final source file","Only individual attendance"],answer:0,explain:"Empirical Scrum uses feedback to improve product and process."},
      {q:"Which UI principle helps users recover from errors?",options:["Clear feedback and reversible actions","Hidden navigation","Ambiguous labels"],answer:0,explain:"Clear validation, confirmation and undo reduce error impact."}
    ],source:"INF470 seminar question 2; UI/UX and Agile notes."
  },
  {
    id:"quality",label:"09",title:"Quality assurance and testing",color:"green",
    short:"Reviews, test levels, test cases and software metrics.",
    objectives:["Distinguish evaluation from testing.","Design test cases and identify SQA activities."],
    lesson:[
      {title:"Evaluation versus testing",body:"Evaluation judges whether a system is suitable, valuable or compliant for a purpose. Testing executes software or examines behavior to find defects and verify requirements."},
      {title:"Test levels",body:"Unit tests verify components, integration tests interfaces, system tests complete behavior and acceptance tests confirm stakeholder needs. Regression testing checks that changes do not break existing behavior."},
      {title:"Quality activities",body:"SQA includes standards, reviews, audits, configuration control, process assessment, metrics and testing. Reviews can be formal, informal, technical or managerial."}
    ],
    cards:[["Test case","Inputs, preconditions, actions and expected result for a scenario."],["Unit test","Checks the behavior of a small component."],["System test","Validates a complete integrated system against requirements."]],
    quiz:[
      {q:"What is the purpose of a test case?",options:["Make expected behavior explicit and reproducible","Replace requirements","Measure only team productivity"],answer:0,explain:"Test cases define setup, inputs, execution and expected results."},
      {q:"Which test occurs after components are connected?",options:["Integration test","Only source inspection","Requirements interview"],answer:0,explain:"Integration testing checks interfaces and interaction between components."},
      {q:"When should regression testing be run?",options:["After changes that may affect existing behavior","Only on project launch","Never if unit tests pass"],answer:0,explain:"Regression tests protect existing behavior after updates."}
    ],source:"INF470 seminar questions 4 and 5."
  },
  {
    id:"ethical-ai",label:"10",title:"Ethics, cloud, AI and agents",color:"coral",
    short:"Responsible data use, intelligent behavior and acquisition decisions.",
    objectives:["Identify ethical risks and mitigations.","Explain cloud, AI and intelligent software agents."],
    lesson:[
      {title:"Ethical risks",body:"Software may create privacy, bias, security, fairness, accessibility or accountability risks. Mitigate with data minimization, role controls, consent, transparency, human review and audit logs."},
      {title:"Cloud computing",body:"Cloud provides on-demand networked computing resources. Benefits include scalability and backup; risks include privacy, availability, vendor lock-in and recurring cost."},
      {title:"Intelligent agents",body:"An intelligent agent perceives context, reasons from rules or models and takes actions. It should assist and explain decisions, with sensitive actions subject to human control."}
    ],
    cards:[["Agent","Perceives, reasons and acts to achieve goals."],["Data minimization","Collect only personal data necessary for a stated purpose."],["Human oversight","A person reviews or approves consequential agent actions."]],
    quiz:[
      {q:"Which is a responsible agent action?",options:["Flag suspicious voting for human review","Delete a disputed vote without review","Hide all audit evidence"],answer:0,explain:"High-impact actions should be traceable and subject to oversight."},
      {q:"Which cloud benefit enables peak scaling?",options:["Elastic capacity","Permanent fixed hardware","Guaranteed absence of risks"],answer:0,explain:"Cloud resources can scale to absorb demand while raising cost and governance concerns."},
      {q:"Which mitigation reduces bias risk?",options:["Test performance across groups and preserve human review","Hide the model's output","Collect every available personal datum"],answer:0,explain:"Inclusive testing and oversight help identify and address unfair outcomes."}
    ],source:"INF470 seminar questions 1 and 3; SmartVote Election Guardian."
  },
  {
    id:"evolution",label:"11",title:"Maintenance and re-engineering",color:"gold",
    short:"Re-engineering, refactoring, reverse engineering and legacy systems.",
    objectives:["Distinguish re-engineering, refactoring and reverse engineering.","Identify expected outputs and tooling."],
    lesson:[
      {title:"Reverse engineering",body:"Reverse engineering extracts understanding from existing systems, code or behavior. Outputs include models, dependencies, data flows and documentation."},
      {title:"Re-engineering",body:"Re-engineering analyzes and reconstructs a system to improve capability or structure. It may include migration, redesign and reimplementation."},
      {title:"Refactoring",body:"Refactoring improves internal structure without changing externally visible behavior. Automated tests are needed to verify preservation of behavior."}
    ],
    cards:[["Reverse engineering","Extract knowledge and structure from an existing implementation."],["Refactoring","Improve structure while preserving behavior."],["Re-engineering","Analyze and restructure or reconstruct for broader improvement."]],
    quiz:[
      {q:"What should not change during refactoring?",options:["Observable behavior","The source's internal structure","Test coverage"],answer:0,explain:"Refactoring improves structure while preserving behavior."},
      {q:"Which activity produces diagrams or understanding from legacy code?",options:["Reverse engineering","Greenfield coding only","Data deletion"],answer:0,explain:"Reverse engineering recovers models and understanding from existing artifacts."},
      {q:"Which tool helps safely apply refactorings?",options:["IDE refactoring support plus automated tests","Only manual copy-paste","Skipping version control"],answer:0,explain:"Tool support and tests make structural changes controlled and verifiable."}
    ],source:"INF470 seminar question 3."
  },
  {
    id:"standards-scm",label:"12",title:"Standards, metrics and SCM",color:"blue",
    short:"Measurement, software standards and configuration management.",
    objectives:["Explain useful software metrics.","Describe SCM best practices and standards."],
    lesson:[
      {title:"Software standards",body:"Standards define agreed conventions for code, APIs, security, process or output. Following standards improves interoperability, review and compliance."},
      {title:"Software metrics",body:"Metrics provide evidence for planning and improvement. Examples include defect density, test coverage, response time, lead time and requirements volatility."},
      {title:"SCM practices",body:"Use version control, branches or pull requests, tagged releases, immutable audit logs, automated builds and backups. Each change should be traceable to an issue or requirement."}
    ],
    cards:[["Defect density","Defects per size or module, used cautiously as a quality indicator."],["Test coverage","Extent of code or requirements exercised by tests."],["SCM","Management of source, versions, changes and release baselines."]],
    quiz:[
      {q:"Which is a good SCM practice?",options:["Version-controlled, reviewed and tagged changes","Editing directly on a production server","Deleting old release history"],answer:0,explain:"Traceable versioning and releases support reliability and recovery."},
      {q:"What can test coverage indicate?",options:["How much code or behavior tests exercise","Guaranteed absence of defects","Team commitment"],answer:0,explain:"Coverage is evidence, not proof of correctness."},
      {q:"Why use software standards?",options:["Improve consistency, interoperability and compliance","Eliminate all judgement","Prevent testing"],answer:0,explain:"Standards provide shared rules for implementation and process."}
    ],source:"INF470 seminar question 5; project management and SCM requirements."
  }
];

const supplementalQuestions = {
  foundations:[
    {q:"Why is software described as an intangible product?",options:["It consists largely of logic and design that are difficult to inspect physically","It cannot be documented","It never changes"],answer:0,explain:"Software behavior and structure are intellectual artifacts rather than primarily physical goods."},
    {q:"Which set is the most complete view of software?",options:["Program instructions, data structures and documentation","Only executable machine code","Only the user interface"],answer:0,explain:"A software system includes code, data, configuration and artifacts that explain and support operation."},
    {q:"What distinguishes a project from an operation in software work?",options:["A project is temporary and creates a unique result","A project never uses resources","An operation always creates source code"],answer:0,explain:"Projects have defined starts and ends and produce unique outcomes; operations are ongoing."},
    {q:"Why can the software crisis arise despite advances in programming languages?",options:["Managing complexity, requirements and human coordination remains difficult","Programming languages are unnecessary","Teams can no longer write code"],answer:0,explain:"Technology alone does not solve unclear needs, poor planning or weak process control."},
    {q:"Which activity belongs to software maintenance?",options:["Correcting defects and adapting software to new environments","Only initial coding","Only requirements interviewing"],answer:0,explain:"Maintenance includes corrective, adaptive, perfective and preventive work across the life of software."},
    {q:"Which combination best supports dependable software?",options:["Defensible design, verification, change control and clear documentation","Informal changes and no tests","More undocumented features"],answer:0,explain:"Dependability depends on engineering controls across the whole process and product."},
    {q:"What does a systematic software-engineering approach provide?",options:["Repeatable decisions, measurable evidence and controlled delivery","Freedom from every defect","No need for stakeholder communication"],answer:0,explain:"Discipline makes process outcomes more predictable and supports evidence-based improvement."}
  ],
  principles:[
    {q:"Which principle reduces a large problem to manageable units?",options:["Modularity","Monolithic coupling","Premature generality"],answer:0,explain:"Modularity decomposes a system into cohesive units with controlled interfaces."},
    {q:"What is encapsulation intended to protect?",options:["A module's data and behavior behind a controlled interface","Source code from version control","Every implementation detail from testing"],answer:0,explain:"Encapsulation separates internal representation and operations from external users."},
    {q:"How do principles become enforceable project practice?",options:["Through methods, techniques, methodologies and tools","By repeating slogans","By avoiding documentation"],answer:0,explain:"Methods translate principles into repeatable activities and tools can support them."},
    {q:"Which principle directly supports anticipating future change?",options:["Anticipation of change","Premature optimization","Avoidance of abstraction"],answer:0,explain:"Design decisions should isolate likely variation and preserve controlled extension points."},
    {q:"What is the Open/Closed Principle?",options:["Open for extension but closed to modification","Open source code with no interfaces","Closed modules that cannot communicate"],answer:0,explain:"Behavior should be added through extension rather than destabilizing existing implementation."},
    {q:"Why are SOLID principles useful together?",options:["They reduce coupling and improve maintainability and extensibility","They guarantee one class per module","They eliminate the need for tests"],answer:0,explain:"The principles guide responsible responsibility, substitution and dependency design."},
    {q:"Why must team communication receive explicit attention?",options:["Software is a social as well as technical construction","Teams do not make technical decisions","Only code, not people, creates defects"],answer:0,explain:"Coordination, shared understanding and customer feedback are central to successful engineering."}
  ],
  process:[
    {q:"Which characteristic best describes the waterfall model?",options:["Sequential phases with formal handoffs","Random feature release","Repeated customer releases in every sprint"],answer:0,explain:"Waterfall emphasizes phase completion before the next phase and formal baselines."},
    {q:"Which limitation becomes serious for uncertain requirements?",options:["Late discovery of misunderstandings","Guaranteed parallel testing","Automatic stakeholder feedback"],answer:0,explain:"A late validation point can expose major gaps after substantial effort is committed."},
    {q:"What benefit does incremental delivery provide?",options:["Earlier usable capability and faster feedback","No need for integration","Permanent requirement stability"],answer:0,explain:"Completing usable increments exposes risk and produces stakeholder-visible progress."},
    {q:"Why does the spiral model emphasize risk analysis?",options:["It makes risk reduction part of each iteration","It removes all project uncertainty","It replaces requirements entirely"],answer:0,explain:"Each spiral can assess options and threats before committing to a larger increment."},
    {q:"Which process best suits changing stakeholder priorities?",options:["Adaptive iterative or Agile development","Strictly sequential phase gates","A freeze before every user conversation"],answer:0,explain:"Adaptive processes use feedback and reprioritization to respond to learning."},
    {q:"What does a V-model emphasize?",options:["Planning verification and validation alongside development","Avoiding user acceptance","Eliminating unit tests"],answer:0,explain:"The V-model connects each development artifact with an appropriate verification activity."},
    {q:"What is an Agile increment?",options:["A working subset of the product produced in an iteration","A rejected feature","A document-only milestone"],answer:0,explain:"An increment is potentially usable and built on the product baseline established earlier."}
  ],
  requirements:[
    {q:"What makes a requirement unambiguous?",options:["Its meaning can be interpreted in only one practical way","It contains broad adjectives","It is written after implementation"],answer:0,explain:"Precise terms, constraints and outcomes reduce conflicting interpretations."},
    {q:"What makes a requirement verifiable?",options:["A test or inspection can determine compliance","A stakeholder remembers agreeing","It is written in one sentence"],answer:0,explain:"Verifiability requires measurable or observable acceptance evidence."},
    {q:"Which is a performance requirement?",options:["Vote submission completes within two seconds","Voters use a browser","The system has three use cases"],answer:0,explain:"Performance defines measurable response or throughput constraints."},
    {q:"What is a stakeholder?",options:["Anyone affected by or able to influence the system","Only the project's sponsor","Only the programmer"],answer:0,explain:"Stakeholders include users, operators, clients, regulators and affected organizations."},
    {q:"Which activity resolves conflicting stakeholder needs?",options:["Requirements negotiation and prioritization","Ignoring the minority","Automatic coding"],answer:0,explain:"Trade-offs are discussed, prioritized and recorded with stakeholder agreement."},
    {q:"Why is document analysis useful?",options:["It reveals existing rules, fields and work patterns","It removes the need for interviews","It proves every future need"],answer:0,explain:"Existing forms and policies expose real constraints and migration information."},
    {q:"What is the relationship between elicitation and validation?",options:["Elicitation discovers needs; validation confirms they are correct and agreed","Both mean the same action","Validation occurs before any stakeholder is consulted"],answer:0,explain:"The processes are related but validation confirms understanding and agreement."}
  ],
  "use-cases":[
    {q:"What is an include relationship in use-case modeling?",options:["Behavior reused as a required part of a base use case","An optional alternative","A relationship only between actors"],answer:0,explain:"An included use case is mandatory behavior factored for reuse."},
    {q:"What is an extend relationship?",options:["An optional or conditional extension of a base use case","A compulsory database operation","A synonym for inheritance"],answer:0,explain:"An extending use case adds behavior only under specified extension conditions."},
    {q:"Which statement is NOT a valid actor?",options:["A passive database table","A voter","An election officer"],answer:0,explain:"Actors interact with the system; a passive table is usually a system data store."},
    {q:"Why write alternate flows?",options:["To document valid exceptions and recovery behavior","To hide implementation bugs","To replace the main flow"],answer:0,explain:"Alternates make error and exception behavior explicit and testable."},
    {q:"What acceptance criterion can accompany a duplicate-vote story?",options:["A repeat vote is rejected and the existing ballot remains unchanged","The interface has a blue title","The team completes the story on a Friday"],answer:0,explain:"Acceptance criteria specify observable behavior and resulting state."},
    {q:"A use-case diagram shows a goal at which level?",options:["Overview of actors and system services","Detailed loop and branch implementation","Physical server addresses"],answer:0,explain:"It provides a high-level map and must be supplemented by use-case text."},
    {q:"What does system boundary indicate?",options:["What is inside the system and what external actors provide","All implementation code","Who the project sponsor is"],answer:0,explain:"The boundary distinguishes system responsibilities from external users or systems."}
  ],
  architecture:[
    {q:"What concern belongs in the logical 4+1 view?",options:["Object roles and relationships","Physical server placement","The number of source branches"],answer:0,explain:"The logical view describes abstractions and responsibilities supporting use cases."},
    {q:"What concern belongs in the development view?",options:["Source organization and reusable components","OTP message wording","SQL query output"],answer:0,explain:"The development view addresses modules, libraries and implementation organization."},
    {q:"What concern belongs in the process view?",options:["Concurrency, processes and runtime communication","User story priorities","Font selection"],answer:0,explain:"The process view explains runtime behavior and inter-process coordination."},
    {q:"What concern belongs in the physical view?",options:["Deployment of software onto nodes","Class names","Business requirements"],answer:0,explain:"The physical view maps software to hardware, networks and deployment locations."},
    {q:"Why is a layer architecture useful?",options:["It controls dependencies and separates responsibilities","It removes all coupling","It guarantees fast performance"],answer:0,explain:"Layering restricts communication and isolates presentation, domain and data concerns."},
    {q:"What is an architectural quality attribute?",options:["Performance, security or availability","A Java package name","A UML stereotype"],answer:0,explain:"Architecture is judged by quality attributes that constrain design decisions."},
    {q:"What should drive a major architecture decision?",options:["Requirements, risk and measurable quality constraints","The newest product alone","Personal preference without evidence"],answer:0,explain:"Architectural decisions should be justified by system goals and trade-offs."}
  ],
  uml:[
    {q:"In a state diagram, what triggers a transition?",options:["An event combined with any guard conditions","Only elapsed project time","A database backup"],answer:0,explain:"Transitions are activated by events and may have guards and actions."},
    {q:"What does an activity fork represent?",options:["Concurrent control-flow paths","A permanent object state","A class inheritance link"],answer:0,explain:"A fork starts parallel activity branches that may later join."},
    {q:"What does a sequence-diagram lifeline represent?",options:["An object or participant over time","Only a test case","A project deadline"],answer:0,explain:"Lifelines show participating roles and object instances in a time-ordered interaction."},
    {q:"What is the purpose of a sequence-diagram activation bar?",options:["Show when a participant is performing an operation","Show source-code coverage","Represent inheritance"],answer:0,explain:"Activation indicates active processing or execution of an operation."},
    {q:"Which diagram is strongest for validating an object's lifecycle?",options:["State diagram","Deployment diagram","Project Gantt chart"],answer:0,explain:"State diagrams expose valid states and forbidden or missing transitions."},
    {q:"Which diagram is strongest for human-task workflow?",options:["Activity diagram","ERD only","State machine only"],answer:0,explain:"Activity diagrams express actions, decisions and responsibility flows."},
    {q:"What should UML model before code-level implementation?",options:["Relevant behavior and structure needed to resolve uncertainty","Every possible future feature","Only visual colors"],answer:0,explain:"UML is valuable when it clarifies significant design decisions and stakeholder behavior."}
  ],
  "agile-xp":[
    {q:"What are Scrum's empirical pillars?",options:["Transparency, inspection and adaptation","Prediction, control and secrecy","Automation, coding and release"],answer:0,explain:"Empirical Scrum exposes work, checks it and adjusts based on evidence."},
    {q:"What is a Sprint Goal?",options:["A short objective that guides the team's work","A definition of all future releases","An individual employee target"],answer:0,explain:"The Sprint Goal gives the increment a coherent purpose and helps trade-off decisions."},
    {q:"What does the Product Backlog contain?",options:["Prioritized work that may evolve the product","Only completed tasks","Only technical documentation"],answer:0,explain:"The backlog is an ordered source of changes and value, refined as understanding grows."},
    {q:"What is pair programming in XP?",options:["Two developers collaboratively write and review code","Two teams merge after release","One programmer codes only tests"],answer:0,explain:"Pairing provides immediate collaboration, knowledge sharing and review."},
    {q:"How does continuous integration improve delivery?",options:["Frequent merges expose integration defects early","It eliminates integration needs","It replaces testing"],answer:0,explain:"Automated frequent integration detects broken builds and regressions quickly."},
    {q:"What is progressive disclosure in UX?",options:["Reveal complexity only when users need it","Hide every primary action","Expose raw database errors"],answer:0,explain:"Progressive disclosure keeps core tasks simple while retaining advanced options."},
    {q:"Which UX practice provides a clear error prevention and recovery pattern?",options:["Specific validation, confirmation and undo","Silent failures","Generic dead-end error pages"],answer:0,explain:"Users need understandable messages and safe ways to correct or reverse actions."}
  ],
  quality:[
    {q:"What is the primary purpose of a defect review?",options:["Find defects and improve product or process quality","Write the original requirement","Delete test evidence"],answer:0,explain:"Reviews apply human or documented examination to find faults and prevent repetition."},
    {q:"What is mutation testing used for?",options:["Assess whether tests detect artificial faults","Increase source code length","Replace user acceptance"],answer:0,explain:"Mutation testing changes code slightly to determine if tests identify the altered behavior."},
    {q:"What is a smoke test?",options:["A quick broad check that the build is stable enough for deeper testing","A final load test","A full security audit"],answer:0,explain:"Smoke tests verify critical startup and happy-path behavior before costly testing."},
    {q:"What is an acceptance test?",options:["Evidence that stakeholder requirements are met","A check of private code formatting","A load test only"],answer:0,explain:"Acceptance testing validates whether the delivered capability meets agreed user outcomes."},
    {q:"Why do formal reviews use entry and exit criteria?",options:["Ensure reviews receive prepared artifacts and produce agreed outcomes","Make every review informal","Avoid defect recording"],answer:0,explain:"Criteria define readiness, focus and completion evidence."},
    {q:"What is a software-quality metric?",options:["A quantitative indicator of a quality-related attribute or process","Every source-code character","Only user satisfaction"],answer:0,explain:"Metrics include defect, coverage and performance measures and must be interpreted carefully."},
    {q:"What is the best response to a failed critical test?",options:["Stop and address the defect before treating the build as complete","Ignore it if most tests pass","Change the expected result"],answer:0,explain:"A critical failure indicates a requirement or safety issue and needs recorded correction."}
  ],
  "ethical-ai":[
    {q:"What is algorithmic bias?",options:["Systematic unfair outcomes that disadvantage groups","A slower database query","A source-code comment"],answer:0,explain:"Bias may arise from data, labels, features or deployment and should be tested across groups."},
    {q:"Which policy best supports ethical profiling?",options:["Data minimization and purpose limitation","Collect every available field","Share records with all vendors"],answer:0,explain:"Collect only necessary information and use it only for disclosed legitimate purposes."},
    {q:"Why should a high-impact AI decision have human review?",options:["Humans can judge context and appeal-sensitive outcomes","It makes the system always correct","It eliminates bias automatically"],answer:0,explain:"Oversight helps handle uncertainty, fairness, appeals and accountability."},
    {q:"Which is a risk of cloud outsourcing?",options:["Vendor lock-in and cross-border privacy exposure","No need for backups","Automatic data governance"],answer:0,explain:"Cloud contracts, locations and vendor dependencies require explicit controls."},
    {q:"What makes an intelligent agent explainable?",options:["It exposes why decisions were reached and which evidence was used","It hides every rule","It reports random reasons"],answer:0,explain:"Explainability supports user trust, debugging and responsible oversight."},
    {q:"What does the Election Guardian agent need beyond vote totals?",options:["Perception events, reasoning rules/models and auditable actions","A way to delete ballots","Only a result chart"],answer:0,explain:"The Guardian perceives suspicious behavior, reasons and acts while preserving evidence and human control."},
    {q:"Which ethical requirement applies to audit logs?",options:["Record access and changes with appropriate retention and privacy","Expose personal ballot choices","Keep logs only until lunch"],answer:0,explain:"Auditability needs integrity and access control without unnecessary disclosure."}
  ],
  evolution:[
    {q:"What should precede a large re-engineering change?",options:["Understand existing behavior, risks and dependencies","Delete undocumented modules","Skip backups"],answer:0,explain:"Legacy systems require discovery and baseline tests before reconstruction."},
    {q:"What is a characterization test?",options:["A test that captures existing behavior before refactoring","A test of project personalities","A deployment checklist"],answer:0,explain:"Characterization tests document current behavior and detect unintended structural or logic changes."},
    {q:"Why can reverse engineering be expensive?",options:["Hidden dependencies, poor documentation and unusual implementations take effort","It only reads one HTML page","It requires no analysis"],answer:0,explain:"Legacy knowledge is often distributed across code, data and practice."},
    {q:"What is preventive maintenance?",options:["Changes that improve robustness before failure occurs","Only fixing a reported crash","Discarding source control"],answer:0,explain:"Preventive work anticipates failure and improves maintainability or future compliance."},
    {q:"What is adaptive maintenance?",options:["Changing software for a new platform or environment","Only improving comments","Only adding a UI color"],answer:0,explain:"Adaptive maintenance preserves operation as the technical environment changes."},
    {q:"What is perfective maintenance?",options:["Enhancing features or performance based on user needs","Fixing an already known crash","Reformatting without behavior change"],answer:0,explain:"Perfective maintenance adds or improves capability and non-functional quality."},
    {q:"What is the first goal of re-engineering?",options:["Improve comprehension and preserve essential behavior while enabling change","Immediately replace every subsystem","Remove all documentation"],answer:0,explain:"Re-engineering combines discovery, redesign and reconstruction for manageable evolution."}
  ],
  "standards-scm":[
    {q:"What is configuration identification?",options:["Naming and selecting the items that form a baseline","Deleting old builds","Choosing a programming font"],answer:0,explain:"Identification defines the controlled artifacts and versions that belong to a configuration."},
    {q:"What is configuration status accounting?",options:["Recording and reporting current baselines and changes","Counting source lines only","Designing UI screens"],answer:0,explain:"Status accounting provides an auditable record of what changed and which baseline is current."},
    {q:"What is a baseline?",options:["An approved configuration used as a reference point","A temporary editor setting","A database backup only"],answer:0,explain:"Baselines make the approved state and its history reproducible."},
    {q:"Why should a branch have a clear purpose?",options:["It reduces merge risk and keeps changes traceable","It makes Git ignore tests","It avoids code review"],answer:0,explain:"Well-named branches isolate work and connect changes to issues or requirements."},
    {q:"What does SCM traceability establish?",options:["Links among requirements, changes, tests and releases","Only which developer wrote a line","Only commit timestamps"],answer:0,explain:"Traceability supports impact analysis, audit and release confidence."},
    {q:"Which metric must be interpreted with context?",options:["Defect count","A fixed-quality guarantee","The number of UML diagrams"],answer:0,explain:"Defect counts depend on system size, testing effort and reporting discipline."},
    {q:"What is an effective release practice?",options:["Tag the approved build and reproduce it from version-controlled inputs","Publish source files individually by email","Build only from a laptop's latest unsaved file"],answer:0,explain:"Tagged reproducible builds connect deployed artifacts to a tested configuration."}
  ]
};

for (const topic of topics) {
  for (const question of supplementalQuestions[topic.id] || []) topic.quiz.push(question);
  topic.quiz.forEach((q,i)=>{q.concept=`${topic.id}-${i}`});
}

topics.forEach(topic => topic.quiz.forEach((q,i)=>{q.concept=`${topic.id}-${i}`}));

const state={
  xp:Number(localStorage.getItem("se-xp")||0),
  completed:JSON.parse(localStorage.getItem("se-completed")||"[]"),
  quizRuns:JSON.parse(localStorage.getItem("se-quiz-runs")||"{}"),
  mastered:JSON.parse(localStorage.getItem("se-mastered")||"{}"),
  variantCounts:JSON.parse(localStorage.getItem("se-variant-counts")||"{}"),
  theme:localStorage.getItem("se-theme")||"light",
  flashIndex:0
};
const $=s=>document.querySelector(s);
const dashboard=$("#dashboardView"),detail=$("#detailView");

function persist(){
  localStorage.setItem("se-xp",state.xp);
  localStorage.setItem("se-completed",JSON.stringify(state.completed));
  localStorage.setItem("se-quiz-runs",JSON.stringify(state.quizRuns));
  localStorage.setItem("se-mastered",JSON.stringify(state.mastered));
  localStorage.setItem("se-variant-counts",JSON.stringify(state.variantCounts));
}
function setStats(){
  $("#xpValue").textContent=state.xp;
  const today=new Date().toDateString(),last=localStorage.getItem("se-last-study");
  let streak=Number(localStorage.getItem("se-streak")||0);
  if(last!==today){
    const yesterday=new Date(Date.now()-86400000).toDateString();
    streak=last===yesterday?streak+1:1;
    localStorage.setItem("se-streak",streak);localStorage.setItem("se-last-study",today);
  }
  $("#streakValue").textContent=streak;
}
function escapeHtml(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function topicProgress(topic){
  const run=state.quizRuns[topic.id],total=run?.items.length||topic.quiz.length;
  const correct=run?Object.values(run.answers).filter(a=>a.correct).length:0;
  return{correct,total,done:state.completed.includes(topic.id)};
}
function createQuizRun(topic){
  const previous=state.quizRuns[topic.id];
  const selected=[],seen=new Set(previous?.seen||[]),selectedIds=new Set(),mastered=new Set(state.mastered[topic.id]||[]);
  const add=(bankIndex,variant=0)=>{if(selected.length>=10||selectedIds.has(bankIndex))return;selected.push({bankIndex,variant});selectedIds.add(bankIndex);seen.add(bankIndex)};
  if(previous) previous.items.forEach((item,i)=>{if(previous.answers[i]?.correct===false){const key=`${topic.id}-${item.bankIndex}`,variant=(state.variantCounts[key]||0)+1;state.variantCounts[key]=variant;add(item.bankIndex,variant)}});
  topic.quiz.forEach((q,i)=>{if(!seen.has(i)&&!mastered.has(i))add(i)});
  if(selected.length<10)topic.quiz.forEach((q,i)=>{if(!selectedIds.has(i))add(i,1)});
  state.quizRuns[topic.id]={round:(previous?.round||0)+1,items:selected.slice(0,10),answers:{},seen:[...seen]};
  persist();return state.quizRuns[topic.id];
}
function getQuizRun(topic,advance=false){
  let run=state.quizRuns[topic.id],complete=run&&Object.keys(run.answers).length===run.items.length;
  if(!run||(advance&&complete))run=createQuizRun(topic);
  return run;
}
function presented(topic,item){
  const q=topic.quiz[item.bankIndex];if(!item.variant)return q;
  const shifted=q.options.map((option,index)=>({option,index}));
  const n=item.variant%shifted.length,reordered=shifted.slice(n).concat(shifted.slice(0,n));
  return{...q,q:`${item.variant%2?"Try this concept again: ":"In different wording: "}${q.q}`,options:reordered.map(x=>x.option),answer:reordered.findIndex(x=>x.index===q.answer)};
}
function topicCard(topic){
  const p=topicProgress(topic);
  return`<button class="topic-card" data-open="${topic.id}"><span class="card-accent ${topic.color}"></span><span class="card-top"><span class="topic-number">${topic.label} · TOPIC</span><span class="week-status ${p.done?"complete":""}">${p.done?"Complete":"Start here"}</span></span><h3>${escapeHtml(topic.title)}</h3><p>${escapeHtml(topic.short)}</p><span class="card-bottom"><span>${topic.quiz.length}-concept round · adaptive quiz</span><strong>${p.correct}/${p.total} correct →</strong></span></button>`;
}
function renderDashboard(){
  const done=topics.filter(t=>state.completed.includes(t.id)).length,percent=Math.round(done/topics.length*100);
  dashboard.innerHTML=`<section class="hero"><div class="hero-copy"><span class="eyebrow">INF 470 · EXAM SPRINT</span><h1>Build software.<br>Build confidence.</h1><p>Focused revision across software engineering principles, process models, requirements, UML, quality, ethics and project delivery—using your 2026 course examples.</p><div class="hero-action"><button class="button-primary" data-open="${topics[0].id}">Start revising <span>→</span></button><button class="button-light" data-action="review">Quick review</button></div></div><div class="hero-visual"><div class="orbit"><div class="orbit-inner">SE<span>✓</span></div><i class="orbit-dot"></i></div></div></section>
  <section class="progress-panel"><div class="progress-ring" style="--progress:${percent}%"><span>${percent}%</span></div><div class="progress-copy"><strong>Your revision path</strong><span>${done} of ${topics.length} topics marked complete · progress saves on this device</span></div><div class="progress-numbers">${done}<small> / ${topics.length}</small></div></section>
  <div class="section-heading"><div><span class="eyebrow">THE COURSE OUTLINE</span><h2>Choose a revision topic</h2></div><button class="text-button" data-action="path">View all topics →</button></div><section class="course-grid">${topics.map(topicCard).join("")}</section>
  <section class="lower-grid"><article class="lower-card"><span class="eyebrow">HIGH-YIELD CHECKPOINT</span><h3>CAT 1 + CAT 2 + prototype</h3><div class="next-row"><div class="next-icon">⚑</div><div><strong>Requirements → design → quality → ethics</strong><span>Use the SmartVote and Campus Event Pulse examples to justify decisions.</span></div><button class="button-small" data-open="requirements">Practise</button></div></article><article class="lower-card"><span class="eyebrow">STUDY BADGES</span><h3>Earn as you revise</h3><div class="badge-row"><div class="badge ${done>0?"earned":""}"><span class="badge-icon">✦</span>First topic</div><div class="badge ${state.xp>=100?"earned":""}"><span class="badge-icon">⚡</span>100 XP</div><div class="badge ${done===topics.length?"earned":""}"><span class="badge-icon">🏁</span>Course clear</div></div></article></section>`;
}
function renderPath(){dashboard.innerHTML=`<section class="page-heading"><span class="eyebrow">12 HIGH-YIELD TOPICS</span><h1>Course path</h1><p>Follow INF 470 from software-engineering fundamentals through analysis, design, quality, ethics and maintenance.</p></section><section class="course-grid">${topics.map(topicCard).join("")}</section>`}
function questionMarkup(topic,q,i,run){
  const answer=run.answers[i],answered=Boolean(answer);
  return`<article class="quiz-question"><p>${i+1}. ${escapeHtml(q.q)}</p><div>${q.options.map((opt,j)=>{let cls="answer-option";if(answered&&j===q.answer)cls+=" correct";else if(answered&&answer.option===j)cls+=" incorrect";return`<button class="${cls}" data-answer="${i}" data-topic="${topic.id}" data-option="${j}" ${answered?"disabled":""}><span class="option-letter">${String.fromCharCode(65+j)}</span>${escapeHtml(opt)}</button>`}).join("")}</div>${answered?`<p class="answer-feedback ${answer.correct?"good":"bad"}">${answer.correct?"Correct!":"Not quite."} ${escapeHtml(q.explain)}</p>`:""}</article>`;
}
function renderTopic(topic,advance=false){
  const run=getQuizRun(topic,advance),p=topicProgress(topic);
  detail.innerHTML=`<section class="detail-header"><div><span class="eyebrow">TOPIC ${topic.label} · ${p.done?"COMPLETE":"REVISION"}</span><h1>${escapeHtml(topic.title)}</h1><p>${escapeHtml(topic.short)}</p></div><button class="button-light" data-action="home">← Dashboard</button></section>
  <div class="learning-layout"><div class="lesson-list">${topic.lesson.map((l,i)=>`<article class="lesson-card"><span class="lesson-kicker">QUICK NOTE ${i+1}</span><h2>${escapeHtml(l.title)}</h2><p>${escapeHtml(l.body)}</p></article>`).join("")}
  <section class="quiz-card"><div class="quiz-title"><div><span class="eyebrow">ROUND ${run.round} · RETRIEVAL PRACTICE</span><h2>Adaptive quiz</h2><p class="adaptive-note">Missed concepts return reworded; correct concepts make room for unseen questions.</p></div><span>${p.correct}/${p.total} correct</span></div>${run.items.map((item,i)=>questionMarkup(topic,presented(topic,item),i,run)).join("")}<div class="quiz-footer"><span class="quiz-result">Correct answers earn <strong>10 XP</strong></span><button class="button-primary" data-complete="${topic.id}">${p.done?"Topic complete ✓":"Mark topic complete"}</button></div></section></div>
  <aside class="learning-side"><section class="side-panel"><h3>Learning objectives</h3>${topic.objectives.map(o=>`<p class="objective"><span>✓</span><span>${escapeHtml(o)}</span></p>`).join("")}</section><section class="side-panel flash-panel"><h3>Flashcard</h3><button class="flashcard" data-action="flip" data-topic="${topic.id}"><span class="flash-label">TAP TO FLIP</span><span class="flash-text" id="flashText">${escapeHtml(topic.cards[0][0])}</span><span class="flash-hint">Click for answer · next for another card</span></button><button class="button-small next-flash" data-action="next-flash" data-topic="${topic.id}">Next card →</button></section><section class="side-panel"><h3>Source note</h3><p class="source-note">${escapeHtml(topic.source)}</p></section></aside></div>`;
  detail.dataset.topic=topic.id;detail.classList.remove("hidden");dashboard.classList.add("hidden");$("#topbarTitle").textContent=topic.title;state.flashIndex=0;updateNav("path");
}
function renderReview(){
  const cards=topics.flatMap(t=>t.cards.map(([front,back])=>({front,back,topic:t.title}))),index=state.flashIndex%cards.length,current=cards[index];
  dashboard.innerHTML=`<section class="page-heading"><span class="eyebrow">ACTIVE RECALL</span><h1>Quick review</h1><p>Say the definition before revealing the answer.</p></section><section class="review-layout"><article class="review-card"><span class="eyebrow">${escapeHtml(current.topic)}</span><button class="big-flashcard" id="reviewFlip"><span class="flash-label">CARD ${index+1} / ${cards.length}</span><strong id="reviewText">${escapeHtml(current.front)}</strong><small>Click to reveal answer</small></button><div class="review-controls"><button class="button-outline" data-review="prev">← Previous</button><button class="button-primary" data-review="next">Next card →</button></div></article><aside class="side-panel sprint-panel"><h3>Last-minute sprint</h3><ol><li>State the concept in one sentence.</li><li>Give a project example.</li><li>Identify a trade-off or risk.</li><li>Name the elicitation, design or test technique.</li></ol><button class="button-small" data-open="requirements">Open requirements</button></aside></section>`;
  dashboard.dataset.reviewFront=current.front;dashboard.dataset.reviewBack=current.back;detail.classList.add("hidden");dashboard.classList.remove("hidden");$("#topbarTitle").textContent="Quick review";updateNav("review");
}
function renderSources(){
  dashboard.innerHTML=`<section class="page-heading"><span class="eyebrow">STUDY GUIDE</span><h1>Sources &amp; project focus</h1><p>Built from the INF 470 September–December 2026 folder.</p></section><div class="sources-layout">
  <article class="lesson-card"><h2>Course notes</h2><p><strong>Part I–IV:</strong> software foundations, software crisis, engineering principles, human aspects, models and project topics.</p></article>
  <article class="lesson-card"><h2>CAT I project work</h2><p><strong>Deliverables:</strong> functional and non-functional requirements, three use cases, user stories, use-case diagrams and a project Gantt chart using PM tools.</p></article>
  <article class="lesson-card"><h2>CAT II seminar</h2><p>Covers COTS versus bespoke acquisition, requirements elicitation, cloud/AI/agents, Agile and UX, UML, ethics, re-engineering, quality assurance, testing, standards, metrics and SCM.</p></article>
  <article class="lesson-card"><h2>Project scenarios</h2><p><strong>Campus Food Express:</strong> peak-hour pre-ordering, pickup slots and student-account payments.</p><p><strong>Campus Trade:</strong> verified peer-to-peer buying, selling and swapping.</p><p><strong>Campus Event Pulse:</strong> event publishing, RSVP and barcode attendance.</p><p><strong>Digital Attendance:</strong> 80% attendance tracking and absentee alerts.</p></article>
  <article class="lesson-card"><h2>Supplied examples</h2><p><code>SmartVote_CAT1_CAT2_Q3.pdf</code> · voting requirements, use cases and Election Guardian.</p><p><code>SOFTWARE ENGINEERING INF 470 CAT 2 PRESENTATION.pptx</code> · Campus Event Pulse acquisition and requirements.</p><p><code>SEPT_TASKS.pdf</code> · AI-assisted implementation and testing constraints.</p><p class="source-note">Use the original PDFs and presentations for exact diagrams and submission instructions.</p></article></div>`;
  detail.classList.add("hidden");dashboard.classList.remove("hidden");$("#topbarTitle").textContent="Sources & guide";updateNav("sources");
}
function updateNav(action){document.querySelectorAll(".nav-item").forEach(i=>i.classList.toggle("active",i.dataset.action===action))}
function navigate(action,id){
  if(action==="home"){renderDashboard();dashboard.classList.remove("hidden");detail.classList.add("hidden");$("#topbarTitle").textContent="Dashboard";updateNav("home")}
  else if(action==="path"){renderPath();dashboard.classList.remove("hidden");detail.classList.add("hidden");$("#topbarTitle").textContent="Course path";updateNav("path")}
  else if(action==="review")renderReview();
  else if(action==="sources")renderSources();
  else if(id){const topic=topics.find(t=>t.id===id);if(topic)renderTopic(topic,true)}
  $("#sidebar").classList.remove("open");$("#mobileMenu").setAttribute("aria-expanded","false");
}
document.addEventListener("click",event=>{
  const target=event.target.closest("button,a");if(!target)return;
  if(target.dataset.action){const act=target.dataset.action;if(act==="flip"){const topic=topics.find(t=>t.id===target.dataset.topic),card=topic.cards[state.flashIndex%topic.cards.length],text=$("#flashText"),back=text.dataset.back==="true";text.textContent=back?card[0]:card[1];text.dataset.back=String(!back)}
  else if(act==="next-flash"){const topic=topics.find(t=>t.id===target.dataset.topic);state.flashIndex=(state.flashIndex+1)%topic.cards.length;const text=$("#flashText");text.textContent=topic.cards[state.flashIndex][0];text.dataset.back="false"}
  else navigate(act);if(act==="flip")return}
  if(target.dataset.open)navigate("open",target.dataset.open);
  if(target.dataset.week){const week=target.dataset.week;navigate("open",week==="4"?"requirements":week==="8"?"quality":"foundations")}
  if(target.dataset.answer!==undefined){const topic=topics.find(t=>t.id===target.dataset.topic),slot=Number(target.dataset.answer),run=topic&&state.quizRuns[topic.id];if(!topic||!run||Object.prototype.hasOwnProperty.call(run.answers,slot))return;const item=run.items[slot],q=presented(topic,item),option=Number(target.dataset.option),correct=option===q.answer;run.answers[slot]={correct,option};if(correct){state.mastered[topic.id]||=[];if(!state.mastered[topic.id].includes(item.bankIndex))state.mastered[topic.id].push(item.bankIndex);state.xp+=10}persist();setStats();renderTopic(topic)}
  if(target.dataset.complete){const id=target.dataset.complete;if(!state.completed.includes(id)){state.completed.push(id);state.xp+=20;persist();setStats()}renderTopic(topics.find(t=>t.id===id))}
  if(target.dataset.review){const total=topics.reduce((n,t)=>n+t.cards.length,0);state.flashIndex=(state.flashIndex+(target.dataset.review==="next"?1:total-1))%total;renderReview()}
  if(target.id==="reviewFlip"){const text=$("#reviewText"),back=text.dataset.back==="true";text.textContent=back?dashboard.dataset.reviewFront:dashboard.dataset.reviewBack;text.dataset.back=String(!back)}
});
$("#mobileMenu").addEventListener("click",()=>{const open=$("#sidebar").classList.toggle("open");$("#mobileMenu").setAttribute("aria-expanded",String(open))});
$("#themeToggle").addEventListener("click",()=>{
  state.theme=state.theme==="dark"?"light":"dark";document.documentElement.dataset.theme=state.theme;localStorage.setItem("se-theme",state.theme);
  const dark=state.theme==="dark";$("#themeIcon").textContent=dark?"☀":"☾";$("#themeToggle").setAttribute("aria-pressed",String(dark));$("#themeToggle").setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
});
document.documentElement.dataset.theme=state.theme;
const dark=state.theme==="dark";$("#themeIcon").textContent=dark?"☀":"☾";$("#themeToggle").setAttribute("aria-pressed",String(dark));
setStats();renderDashboard();
