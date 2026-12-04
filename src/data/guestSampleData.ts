import {
  AnnouncementItem,
  CourseItem,
  QuizItem,
  QuizKeyDoc,
  ResourceItem,
  TimetableEntry,
  TopicItem,
  UserProfile
} from '../types';
import { GUEST_ACCESSIBILITY_ENABLED } from '../config/featureFlags';

export const GUEST_DEPARTMENT = 'Computer Technology';
export const GUEST_UID = 'guest_session';

export const GUEST_DEFAULT_PROFILE: UserProfile = {
  uid: GUEST_UID,
  email: 'guest@sotportal.demo',
  fullName: 'Guest Student',
  department: GUEST_DEPARTMENT,
  level: 'ND1',
  matricNumber: 'GUEST-PREVIEW',
  profileComplete: true,
  role: 'student',
  bookmarks: [],
  completedTopics: [],
  streakCount: 0,
  longestStreak: 0
};

export const GUEST_SAMPLE_COURSES: CourseItem[] = [
  {
    id: 'guest_course_com126',
    department: GUEST_DEPARTMENT,
    code: 'COM 126',
    title: 'PC Upgrade & Maintenance',
    level: 'ND1',
    semester: 'First Semester',
    units: 3,
    type: 'Core',
    accentColor: 'Indigo',
    about:
      'Hands-on foundation in microcomputer hardware architecture, motherboard components, BIOS/UEFI firmware, RAM and storage upgrades, power supply diagnostics, electrostatic discharge (ESD) safety, and systematic troubleshooting.',
    createdAt: '2026-01-10T08:00:00.000Z'
  },
  {
    id: 'guest_course_com124',
    department: GUEST_DEPARTMENT,
    code: 'COM 124',
    title: 'Data Structures & Algorithms',
    level: 'ND1',
    semester: 'First Semester',
    units: 3,
    type: 'Core',
    accentColor: 'Teal',
    about:
      'Core data organization principles covering arrays, linked lists, stacks (LIFO), queues (FIFO), recursion, trees, searching, and sorting algorithms with Big-O complexity analysis.',
    createdAt: '2026-01-10T08:00:00.000Z'
  }
];

export const GUEST_SAMPLE_TOPICS: TopicItem[] = [
  {
    id: 'guest_topic_com126_1',
    courseId: 'guest_course_com126',
    department: GUEST_DEPARTMENT,
    level: 'ND1',
    semester: 'First Semester',
    title: 'System Unit Architecture, Motherboard & Power Supply',
    order: 1,
    levelTag: 'Beginner',
    estimatedMinutes: 12,
    whatYoullLearn: [
      'Identify core motherboard components: CPU socket, chipset, RAM slots, and expansion buses',
      'Apply Electrostatic Discharge (ESD) precautions before opening a PC case',
      'Distinguish Power Supply Unit (PSU) rails and ATX power connectors',
      'Understand POST (Power-On Self-Test) beep codes and BIOS/UEFI initialization'
    ],
    beforeYouBegin:
      'Always disconnect the AC mains cord and hold the power button for 5 seconds to discharge capacitors before touching internal PC components.',
    notes: `### 1. Safety First: Electrostatic Discharge (ESD)
Static electricity from human skin can exceed 3,000 volts—enough to silently damage sensitive CMOS integrated circuits even when you cannot feel a spark.
- Always wear a grounded **ESD anti-static wrist strap** clipped to bare metal on the chassis.
- Work on an anti-static mat rather than carpeted floors.
- Hold expansion cards and RAM modules strictly by their edges, avoiding gold contact pins.

### 2. Core Motherboard Components
The motherboard is the main printed circuit board (PCB) connecting all computer subsystems:
- **CPU Socket (ZIF / LGA):** Holds the Central Processing Unit and provides thermal mounting for the heatsink and fan.
- **Chipset (PCH / Memory Controller):** Manages data flow between the processor, PCIe lanes, SATA ports, USB controllers, and storage.
- **DIMM Slots:** Accept DDR4 or DDR5 memory modules in dual-channel configurations.
- **CMOS Battery (CR2032):** Keeps the real-time clock running and retains BIOS/UEFI hardware settings while powered off.

### 3. Power Supply Unit (PSU) & Boot Sequence
The PSU converts 220V–240V AC mains power into regulated DC voltages (+3.3V, +5V, and +12V). When powered on, the firmware runs **POST (Power-On Self-Test)** to verify the CPU, RAM, and display adapter before loading the operating system bootloader.`,
    summary:
      'Safe PC maintenance begins with ESD grounding and AC disconnection. Understanding motherboard subsystems, PSU voltage rails (+3.3V, +5V, +12V), and POST diagnostics allows fast hardware isolation.',
    linkedQuizId: 'guest_quiz_com126',
    createdAt: '2026-01-10T08:00:00.000Z'
  },
  {
    id: 'guest_topic_com126_2',
    courseId: 'guest_course_com126',
    department: GUEST_DEPARTMENT,
    level: 'ND1',
    semester: 'First Semester',
    title: 'Memory, Storage Upgrades & Fault Diagnostics',
    order: 2,
    levelTag: 'Intermediate',
    estimatedMinutes: 14,
    whatYoullLearn: [
      'Compare HDD, SATA SSD, and NVMe M.2 solid-state storage upgrades',
      'Verify RAM form factor (DIMM vs SO-DIMM), generation (DDR4/DDR5), and maximum supported capacity',
      'Use a step-by-step troubleshooting methodology from symptom to resolution'
    ],
    notes: `### 1. Upgrading RAM (Random Access Memory)
Increasing RAM reduces disk paging and noticeably speeds up multitasking:
- Desktop PCs use **DIMM** modules while laptops use compact **SO-DIMM** modules.
- Match the DDR generation keyed to the motherboard notch (DDR3, DDR4, or DDR5 are not physically interchangeable).
- Installing matched pairs in color-coded slots activates **Dual-Channel mode**, doubling memory bandwidth.

### 2. Storage Upgrades: HDD vs SATA SSD vs NVMe
- **HDD (Hard Disk Drive):** Mechanical spinning platters; high capacity per Naira, slower random access.
- **SATA SSD:** Flash storage capped around 550–600 MB/s by the SATA III interface.
- **NVMe M.2 SSD:** Connects directly over PCIe lanes, achieving 3,000+ MB/s for rapid booting and application loading.

### 3. Systematic Hardware Troubleshooting
1. Identify the symptom and verify cables and AC power first.
2. Listen for POST beep codes (e.g., continuous short beeps often point to unseated RAM).
3. Swap or test one suspected component at a time (Minimum Configuration test).
4. Verify the fix under load and document what resolved the fault.`,
    summary:
      'Upgrading from an HDD to an NVMe or SATA SSD and adding dual-channel RAM delivers the highest practical performance gain for older PCs. Always match DDR notches and isolate faults systematically.',
    linkedQuizId: 'guest_quiz_com126',
    createdAt: '2026-01-11T08:00:00.000Z'
  },
  {
    id: 'guest_topic_com124_1',
    courseId: 'guest_course_com124',
    department: GUEST_DEPARTMENT,
    level: 'ND1',
    semester: 'First Semester',
    title: 'Linear Data Structures: Arrays, Stacks & Queues',
    order: 1,
    levelTag: 'Beginner',
    estimatedMinutes: 12,
    whatYoullLearn: [
      'Contrast contiguous arrays with node-based linked lists',
      'Apply Stack (LIFO) operations: Push, Pop, and Peek',
      'Apply Queue (FIFO) operations: Enqueue and Dequeue in scheduling systems'
    ],
    notes: `### 1. Arrays vs Linked Lists
- **Array:** Elements live in contiguous memory blocks, giving O(1) instant random access by index, though inserting in the middle requires shifting elements.
- **Linked List:** Each node holds data and a pointer to the next node. Dynamic size and fast O(1) insertion when the pointer is known, but O(n) sequential traversal.

### 2. Stacks — LIFO (Last-In, First-Out)
Think of a stack of plates: the last item pushed onto the top is the first popped off.
- **Push:** Insert element at the top (triggers Stack Overflow if full).
- **Pop:** Remove and return the top element (triggers Stack Underflow if empty).
- Used in function call stacks, Undo history, and bracket matching.

### 3. Queues — FIFO (First-In, First-Out)
Think of a ticket queue: the first element enqueued at the rear leaves first from the front. Used in printer spoolers and CPU task scheduling.`,
    summary:
      'Arrays offer O(1) indexed lookup; Linked Lists grow dynamically. Stacks follow LIFO (Push/Pop) while Queues follow FIFO (Enqueue/Dequeue).',
    linkedQuizId: 'guest_quiz_com124',
    createdAt: '2026-01-12T08:00:00.000Z'
  }
];

export const GUEST_SAMPLE_QUIZZES: QuizItem[] = [
  {
    id: 'guest_quiz_com126',
    department: GUEST_DEPARTMENT,
    level: 'ND1',
    semester: 'First Semester',
    courseCode: 'COM 126',
    scope: 'course',
    courseId: 'guest_course_com126',
    unlockAfterTopicsComplete: false,
    title: 'COM 126: PC Upgrade & Maintenance Practice Quiz',
    instructions:
      'Test your mastery of motherboard components, ESD safety, PSU diagnostics, RAM, and storage upgrades. 10 questions — works in both Quiz and Mock CBT.',
    timeLimit: 10,
    passingScore: 60,
    attemptsAllowed: 0,
    pointsPerQuestion: 1,
    allowPartialCredit: false,
    shuffle: false,
    published: true,
    questionCount: 10,
    createdBy: 'sot_guest_catalog',
    createdByName: 'SOT Department Catalog',
    createdAt: '2026-01-10T08:00:00.000Z',
    questions: [
      {
        id: 'g_com126_q1',
        type: 'multiple-choice',
        text: 'What is the primary purpose of wearing an anti-static wrist strap clipped to bare chassis metal before upgrading a PC?',
        options: [
          'To increase CPU clock speed during testing',
          'To safely equalize electrical potential and prevent Electrostatic Discharge (ESD) damage',
          'To cool down the power supply unit capacitors',
          'To reset the BIOS password automatically'
        ]
      },
      {
        id: 'g_com126_q2',
        type: 'multiple-choice',
        text: 'Which small motherboard component keeps the system clock running and retains BIOS/UEFI configuration when AC mains power is unplugged?',
        options: [
          'Northbridge heatsink',
          'CR2032 CMOS battery',
          'SATA controller chip',
          'VRM inductor coil'
        ]
      },
      {
        id: 'g_com126_q3',
        type: 'multiple-choice',
        text: 'What are the three main regulated positive DC output voltage rails supplied by a standard ATX Power Supply Unit (PSU)?',
        options: [
          '+1.5V, +9V, and +24V',
          '+3.3V, +5V, and +12V',
          '+12V, +48V, and +110V',
          '+2.5V, +6V, and +15V'
        ]
      },
      {
        id: 'g_com126_q4',
        type: 'multiple-choice',
        text: 'During system boot, which diagnostic routine runs immediately to test RAM, CPU, and video initialization before the operating system loads?',
        options: [
          'Disk Defragmenter',
          'POST (Power-On Self-Test)',
          'DHCP Lease Renewal',
          'Virtual Memory Paging'
        ]
      },
      {
        id: 'g_com126_q5',
        type: 'multiple-choice',
        text: 'Which memory module form factor is specifically designed for laptop computers rather than full-size desktop motherboards?',
        options: [
          'SO-DIMM',
          'ATX-DIMM',
          'PCIe-RAM',
          'LGA-Memory'
        ]
      },
      {
        id: 'g_com126_q6',
        type: 'multiple-choice',
        text: 'Why can you NOT insert a DDR4 RAM stick into a DDR5 motherboard slot?',
        options: [
          'DDR4 sticks are twice as long as ATX cases',
          'The notch (key) position and pin electrical layout are physically incompatible',
          'DDR5 requires an external AC power brick',
          'DDR4 only works inside printers'
        ]
      },
      {
        id: 'g_com126_q7',
        type: 'multiple-choice',
        text: 'Which internal storage drive connects directly via PCIe lanes on an M.2 slot to achieve the fastest sequential read/write speeds (3,000+ MB/s)?',
        options: [
          '5400 RPM IDE HDD',
          'SATA III 2.5-inch SSD',
          'NVMe M.2 SSD',
          'Optical DVD-RW Drive'
        ]
      },
      {
        id: 'g_com126_q8',
        type: 'multiple-choice',
        text: 'When you install a new heatsink onto a processor, why should a thin layer of thermal paste be applied between the CPU heat spreader and heatsink?',
        options: [
          'To glue the CPU permanently into the socket',
          'To fill microscopic air gaps and improve heat transfer away from the CPU',
          'To insulate the processor from electricity',
          'To increase the voltage going to RAM slots'
        ]
      },
      {
        id: 'g_com126_q9',
        type: 'multiple-choice',
        text: 'A desktop computer powers on, fans spin, no display appears on the monitor, and the motherboard emits continuous short beeps. Which fault should you inspect first?',
        options: [
          'Unseated or faulty RAM module',
          'Wrong desktop wallpaper file',
          'Disconnected mouse USB cable',
          'Full Recycle Bin on the desktop'
        ]
      },
      {
        id: 'g_com126_q10',
        type: 'multiple-choice',
        text: 'What is the main advantage of installing two identical RAM modules into matched color-coded motherboard slots?',
        options: [
          'It disables the CMOS battery',
          'It activates Dual-Channel mode, doubling effective memory bandwidth',
          'It converts a Hard Disk Drive into an SSD',
          'It reduces monitor screen resolution'
        ]
      }
    ]
  },
  {
    id: 'guest_quiz_com124',
    department: GUEST_DEPARTMENT,
    level: 'ND1',
    semester: 'First Semester',
    courseCode: 'COM 124',
    scope: 'course',
    courseId: 'guest_course_com124',
    unlockAfterTopicsComplete: false,
    title: 'COM 124: Data Structures & Algorithms Quiz',
    instructions:
      'Practice core concepts on arrays, linked lists, stacks, queues, searching, and sorting complexity (10 questions).',
    timeLimit: 10,
    passingScore: 60,
    attemptsAllowed: 0,
    pointsPerQuestion: 1,
    allowPartialCredit: false,
    shuffle: false,
    published: true,
    questionCount: 10,
    createdBy: 'sot_guest_catalog',
    createdByName: 'SOT Department Catalog',
    createdAt: '2026-01-12T08:00:00.000Z',
    questions: [
      {
        id: 'g_com124_q1',
        type: 'multiple-choice',
        text: 'Which principle governs how elements are inserted and removed in a Stack data structure?',
        options: [
          'FIFO (First-In, First-Out)',
          'LIFO (Last-In, First-Out)',
          'Random Priority Access',
          'Circular Binary Access'
        ]
      },
      {
        id: 'g_com124_q2',
        type: 'multiple-choice',
        text: 'What is the time complexity of accessing an element in an Array when you already know its index?',
        options: [
          'O(1)',
          'O(log n)',
          'O(n)',
          'O(n squared)'
        ]
      },
      {
        id: 'g_com124_q3',
        type: 'multiple-choice',
        text: 'Which error occurs when you attempt to POP an element from a Stack that currently has zero items?',
        options: [
          'Stack Overflow',
          'Stack Underflow',
          'Heap Fragmentation',
          'Null Pointer Recursion'
        ]
      },
      {
        id: 'g_com124_q4',
        type: 'multiple-choice',
        text: 'Which data structure uses Enqueue at the rear and Dequeue from the front, making it ideal for print spooling?',
        options: [
          'Stack',
          'Queue',
          'Binary Tree',
          'Hash Collision Table'
        ]
      },
      {
        id: 'g_com124_q5',
        type: 'multiple-choice',
        text: 'What prerequisite must hold true before running Binary Search on a list of numbers?',
        options: [
          'All numbers must be negative',
          'The list must already be sorted',
          'The list length must be a prime number',
          'Every element must be stored in a Stack'
        ]
      },
      {
        id: 'g_com124_q6',
        type: 'multiple-choice',
        text: 'What is the worst-case time complexity of Binary Search on a sorted array of n items?',
        options: [
          'O(1)',
          'O(log n)',
          'O(n)',
          'O(n log n)'
        ]
      },
      {
        id: 'g_com124_q7',
        type: 'multiple-choice',
        text: 'In a singly linked list, each node contains data together with:',
        options: [
          'Two CPU registers',
          'A reference/pointer to the next node in the list',
          'The total length of all arrays in memory',
          'An automatic sorting key'
        ]
      },
      {
        id: 'g_com124_q8',
        type: 'multiple-choice',
        text: 'Every valid recursive function must include a condition that stops further self-calls. What is this condition called?',
        options: [
          'Infinite Loop Guard',
          'Base Case',
          'Leaf Pointer',
          'Pivot Index'
        ]
      },
      {
        id: 'g_com124_q9',
        type: 'multiple-choice',
        text: 'Which sorting algorithm repeatedly swaps adjacent elements that are in the wrong order and has O(n squared) worst-case complexity?',
        options: [
          'Bubble Sort',
          'Merge Sort',
          'Binary Search',
          'Quick Lookup'
        ]
      },
      {
        id: 'g_com124_q10',
        type: 'multiple-choice',
        text: 'Which data structure manages active function calls and return addresses inside a running program?',
        options: [
          'Print Queue',
          'Call Stack',
          'Circular Buffer',
          'Adjacency Matrix'
        ]
      }
    ]
  }
];

export const GUEST_SAMPLE_QUIZ_KEYS: Record<string, QuizKeyDoc> = {
  guest_quiz_com126: {
    id: 'guest_quiz_com126',
    quizId: 'guest_quiz_com126',
    department: GUEST_DEPARTMENT,
    keys: [
      {
        questionId: 'g_com126_q1',
        correctOptionIndex: 1,
        explanation:
          'An anti-static wrist strap grounds you to the metal chassis so static voltage cannot discharge into delicate CPU, RAM, or motherboard chips (ESD damage).'
      },
      {
        questionId: 'g_com126_q2',
        correctOptionIndex: 1,
        explanation:
          'The CR2032 lithium coin-cell CMOS battery powers the real-time clock and preserves BIOS/UEFI hardware settings when the PC is unplugged.'
      },
      {
        questionId: 'g_com126_q3',
        correctOptionIndex: 1,
        explanation:
          'Standard ATX PSUs supply +3.3V (logic/RAM), +5V (USB/drives/logic), and +12V (CPU VRMs, GPU, cooling fans, drive motors).'
      },
      {
        questionId: 'g_com126_q4',
        correctOptionIndex: 1,
        explanation:
          'POST (Power-On Self-Test) is executed by BIOS/UEFI firmware at startup to check CPU, memory, and display hardware before booting the OS.'
      },
      {
        questionId: 'g_com126_q5',
        correctOptionIndex: 0,
        explanation:
          'SO-DIMM (Small Outline Dual In-line Memory Module) is roughly half the width of a desktop DIMM, built specifically for laptops and mini-PCs.'
      },
      {
        questionId: 'g_com126_q6',
        correctOptionIndex: 1,
        explanation:
          'Each DDR memory generation places its alignment notch in a unique location and uses different signaling voltages, preventing physical or electrical mixing.'
      },
      {
        questionId: 'g_com126_q7',
        correctOptionIndex: 2,
        explanation:
          'NVMe M.2 SSDs communicate directly over high-speed PCIe lanes, bypassing the ~600 MB/s SATA III bottleneck.'
      },
      {
        questionId: 'g_com126_q8',
        correctOptionIndex: 1,
        explanation:
          'Thermal paste displaces trapped microscopic air pockets between the CPU Integrated Heat Spreader (IHS) and the metal heatsink base for efficient heat conduction.'
      },
      {
        questionId: 'g_com126_q9',
        correctOptionIndex: 0,
        explanation:
          'No video output combined with continuous POST beep codes is a classic indicator of unseated or faulty RAM modules.'
      },
      {
        questionId: 'g_com126_q10',
        correctOptionIndex: 1,
        explanation:
          'Populating matching color-coded slots enables Dual-Channel memory mode, allowing the memory controller to read two modules in parallel.'
      }
    ]
  },
  guest_quiz_com124: {
    id: 'guest_quiz_com124',
    quizId: 'guest_quiz_com124',
    department: GUEST_DEPARTMENT,
    keys: [
      {
        questionId: 'g_com124_q1',
        correctOptionIndex: 1,
        explanation:
          'A Stack enforces Last-In, First-Out (LIFO): the most recently pushed item sits on top and is popped first.'
      },
      {
        questionId: 'g_com124_q2',
        correctOptionIndex: 0,
        explanation:
          'Because array items live in contiguous memory, any index address can be computed in one arithmetic step: O(1) constant time.'
      },
      {
        questionId: 'g_com124_q3',
        correctOptionIndex: 1,
        explanation:
          'Popping from an empty stack causes Stack Underflow; pushing onto a full bounded stack causes Stack Overflow.'
      },
      {
        questionId: 'g_com124_q4',
        correctOptionIndex: 1,
        explanation:
          'A Queue operates on FIFO (First-In, First-Out): new jobs are Enqueued at the rear and processed via Dequeue from the front.'
      },
      {
        questionId: 'g_com124_q5',
        correctOptionIndex: 1,
        explanation:
          'Binary Search discards half the search space on each comparison, which only works reliably when elements are sorted.'
      },
      {
        questionId: 'g_com124_q6',
        correctOptionIndex: 1,
        explanation:
          'Halving the remaining elements each step gives logarithmic worst-case complexity: O(log n).'
      },
      {
        questionId: 'g_com124_q7',
        correctOptionIndex: 1,
        explanation:
          'Each node in a singly linked list stores its element value plus a pointer/reference to the next node.'
      },
      {
        questionId: 'g_com124_q8',
        correctOptionIndex: 1,
        explanation:
          'Without a Base Case, a recursive function calls itself endlessly until the call stack overflows.'
      },
      {
        questionId: 'g_com124_q9',
        correctOptionIndex: 0,
        explanation:
          'Bubble Sort compares and swaps adjacent pairs on repeated passes, giving O(n squared) worst-case performance.'
      },
      {
        questionId: 'g_com124_q10',
        correctOptionIndex: 1,
        explanation:
          'The runtime Call Stack pushes a new frame when a function starts and pops it upon return.'
      }
    ]
  }
};

export const GUEST_SAMPLE_RESOURCES: ResourceItem[] = [
  {
    id: 'guest_pq_com126',
    courseId: 'guest_course_com126',
    courseCode: 'COM 126',
    department: GUEST_DEPARTMENT,
    level: 'ND1',
    semester: 'First Semester',
    type: 'Past Question',
    category: 'Past Question',
    session: '2024/2025 Sample',
    title: 'COM 126 Sample Examination Past Questions & Marking Guide',
    url: '',
    accessibleText:
      'Question 1 (COM 126): Explain four electrostatic discharge precautions during PC maintenance. Question 2: Distinguish between SATA SSD and NVMe M.2 drives and explain when a RAM upgrade improves system performance. Question 3: Describe the POST boot sequence and list common beep code meanings.',
    uploadedBy: GUEST_UID,
    createdAt: '2026-01-10T08:00:00.000Z'
  }
];

export const GUEST_SAMPLE_TIMETABLE: TimetableEntry[] = [
  {
    id: 'guest_tt_1',
    department: GUEST_DEPARTMENT,
    level: 'ND1',
    day: 'Monday',
    startTime: '08:00 AM',
    endTime: '10:00 AM',
    courseCode: 'COM 126',
    venue: 'Hardware & Maintenance Lab 1',
    type: 'class'
  },
  {
    id: 'guest_tt_2',
    department: GUEST_DEPARTMENT,
    level: 'ND1',
    day: 'Wednesday',
    startTime: '10:00 AM',
    endTime: '12:00 PM',
    courseCode: 'COM 124',
    venue: 'CIT Lecture Hall B',
    type: 'class'
  }
];

export const GUEST_SAMPLE_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'guest_ann_1',
    title: GUEST_ACCESSIBILITY_ENABLED
      ? 'Guest Preview: Explore COM 126, Mock CBT & Accessibility'
      : 'Guest Preview: Explore COM 126, Mock CBT & Ask AI',
    content: GUEST_ACCESSIBILITY_ENABLED
      ? 'Welcome to SOT Student Desk Guest Mode! Open COM 126 to read or listen to notes, take the 10-question quiz or timed Mock CBT, and check your Missed-Questions Notebook when you miss an answer. Try the floating microphone or Accessibility options at the top anytime.'
      : 'Welcome to SOT Student Desk Guest Mode! Open COM 126 to study the notes, take the 10-question quiz or timed Mock CBT, review wrong answers in your Missed-Questions Notebook, or get explanations in Ask AI.',
    category: 'General',
    department: 'All',
    pinned: true,
    createdAt: '2026-01-15T09:00:00.000Z',
    author: 'SOT Portal'
  }
];
