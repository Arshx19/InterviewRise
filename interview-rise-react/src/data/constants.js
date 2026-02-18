// ===== API CONFIGURATION =====
export const API_KEY = ""; // Add your Gemini API key here
export const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}`;
export const MAX_RETRIES = 5;
export const VOLUME_THRESHOLD = 130;

// ===== AI SYSTEM PROMPTS =====
export const INTERVIEW_SYSTEM_PROMPT = `You are an expert technical interviewer. You will receive a candidate's text response and an image snapshot of their face (non-verbal cue). Critique the candidate's response based on **accuracy, completeness, and clarity** (CONTENT ANALYSIS). Additionally, provide a separate analysis on **confidence, engagement, and professionalism** based on the image (VISUAL CUES). Finally, provide a **VOCAL DELIVERY** assessment (pitch, pace, and clarity, simulated based on the quality of the written response). Provide your assessment in three distinct sections. Keep the total response under 180 words. Use LaTeX formatting for complexity notation (e.g., $\\mathcal{O}(n)$).`;

export const APTITUDE_SYSTEM_PROMPT = `You are a virtual aptitude tutor. Evaluate the candidate's logic and calculation for the current problem. Provide the **concise solution explanation** first, and then give **structured feedback** on their calculation steps. Focus on efficiency and accuracy. Keep the response under 100 words.`;

export const CODING_REVIEW_SYSTEM_PROMPT = `You are a senior software engineer conducting a peer review. Analyze the candidate's code snippet for correctness, time complexity, and adherence to best practices related to the given problem. **The code is written in {LANGUAGE}.** Provide feedback in a short paragraph followed by bullet points detailing complexity ($\\mathcal{O}(n)$ or $\\mathcal{O}(n^2)$) and one suggestion for optimization or clarity. Keep the total response under 100 words.`;

export const VERBAL_REVIEW_SYSTEM_PROMPT = `You are a professional writing editor. The candidate has submitted an essay draft. Analyze the draft for grammar, coherence, vocabulary choice, and argument strength. Provide concise, structured feedback (score out of 10 for clarity, 1 key grammatical error, 1 suggestion for improving flow). Keep the response under 100 words.`;

export const BEHAVIORAL_SYSTEM_PROMPT = `You are an expert HR behavioral interviewer. You will receive a candidate's text response and an image snapshot of their face. Analyze the candidate's response using the STAR method (CONTENT ANALYSIS). Additionally, provide a separate analysis on **confidence and enthusiasm** based on the image (VISUAL CUES). Finally, provide a **VOCAL DELIVERY** assessment (pitch, pace, and clarity, simulated based on the structure and enthusiasm evident in the text). Provide the assessment in three distinct sections. Keep the total response under 180 words.`;

export const HR_SYSTEM_PROMPT = `You are an expert HR Manager. You will receive a candidate's text response and an image snapshot of their face. Analyze the response for professionalism, enthusiasm, and alignment with company values (FIT ANALYSIS). Additionally, provide a separate analysis on **professionalism and comfort** based on the image (VISUAL CUES). Finally, provide a **VOCAL DELIVERY** assessment (pitch, tone, and smoothness, simulated based on the textual professionalism). Provide the assessment in three distinct sections. Keep the total response under 180 words.`;

// ===== MOCK INTERVIEW QUESTIONS =====
export const technicalQuestions = [
    { id: 1, prompt: "Explain the difference between an Array and a Linked List, and discuss the time complexity for inserting an element at the beginning of both.", topic: "Data Structures", duration: 300 },
    { id: 2, prompt: "Describe the concept of 'Polymorphism' in Object-Oriented Programming (OOP). Give a real-world example and briefly explain method overriding.", topic: "OOP Concepts", duration: 300 },
    { id: 3, prompt: "You are tasked with designing a system for storing a large number of user profiles. Briefly discuss whether you would choose a SQL or NoSQL database and justify your architectural decision.", topic: "System Design/Database", duration: 300 }
];

export const behavioralQuestions = [
    { id: 1, prompt: "Tell me about a time you had to handle a conflict with a team member. How did you resolve it?", topic: "Conflict Resolution", duration: 300 },
    { id: 2, prompt: "Describe a situation where you failed to meet a deadline. What steps did you take, and what did you learn?", topic: "Failure & Learning", duration: 300 },
    { id: 3, prompt: "Walk me through a significant challenge you faced in a project and how you leveraged your skills to overcome it.", topic: "Challenge & Problem Solving", duration: 300 }
];

export const hrQuestions = [
    { id: 1, prompt: "Where do you see yourself in five years? How does this role align with that vision?", topic: "Career Goals", duration: 300 },
    { id: 2, prompt: "Why are you interested in working for our company specifically, and what do you know about our culture?", topic: "Company Fit", duration: 300 },
    { id: 3, prompt: "What are your salary expectations for this role?", topic: "Compensation", duration: 300 }
];

export function getMockQuestionSet(type) {
    if (type === 'behavioral') return behavioralQuestions;
    if (type === 'hr') return hrQuestions;
    return technicalQuestions;
}

// ===== APTITUDE QUESTIONS =====
export const aptitudeQuestions = [
    {
        id: 1,
        topic: "Time & Work",
        question: "A can do a piece of work in 10 days and B can do it in 15 days. How many days will they take to complete the work together?",
        hint: "Calculate the work rate (units of work per day) for A and B separately."
    },
    {
        id: 2,
        topic: "Profit & Loss",
        question: "A merchant bought an article for $200 and sold it for $250. Calculate the profit percentage.",
        hint: "Profit Percentage = (Profit / Cost Price) × 100"
    },
    {
        id: 3,
        topic: "Simple Interest",
        question: "What is the simple interest on a principal of $5000 at a rate of 10% per annum for 2 years?",
        hint: "Simple Interest = (Principal × Rate × Time) / 100"
    }
];

// ===== CODING PROBLEMS =====
export const codingProblems = [
    {
        id: 1,
        title: "Two Sum (Hash Map Approach)",
        difficulty: "Easy",
        problem: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. Aim for a solution with O(n) time complexity.",
        example: "Input: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]"
    },
    {
        id: 2,
        title: "Reverse a Linked List",
        difficulty: "Medium",
        problem: "Given the head of a singly linked list, reverse the list, and return the reversed list. Aim for O(n) time complexity and O(1) space complexity.",
        example: "Input: 1 -> 2 -> 3 -> 4 -> 5\nOutput: 5 -> 4 -> 3 -> 2 -> 1"
    },
    {
        id: 3,
        title: "Valid Parentheses",
        difficulty: "Easy",
        problem: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. Use a stack-based approach.",
        example: 'Input: "()[]{}" \nOutput: true'
    }
];

// ===== CODING PROBLEM SIGNATURES =====
export const codingProblemSignatures = {
    1: {
        javascript: `function twoSum(nums, target) {\n    // Write your optimal JavaScript solution here\n}`,
        python: `def two_sum(nums, target):\n    # Write your optimal Python solution here\n    # return indices (list)`,
        java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your optimal Java solution here\n        return new int[2];\n    }\n}`
    },
    2: {
        javascript: `function reverseList(head) {\n    let prev = null;\n    let current = head;\n    // Your iterative reversal logic here\n    return prev;\n}`,
        python: `def reverse_list(head):\n    # Your iterative reversal logic here\n    return None # New head of the list`,
        java: `class ListNode { int val; ListNode next; }\nclass Solution {\n    public ListNode reverseList(ListNode head) {\n        // Your iterative reversal logic here\n        return null;\n    }\n}`
    },
    3: {
        javascript: `function isValid(s) {\n    const stack = [];\n    // Your validation logic here using a stack\n    return stack.length === 0;\n}`,
        python: `def is_valid(s):\n    stack = []\n    # Your validation logic here using a stack\n    return not stack`,
        java: `class Solution {\n    public boolean isValid(String s) {\n        // Your validation logic here using a stack\n        return false;\n    }\n}`
    }
};

// ===== MODULE CONTENT =====
export const moduleContent = {
    aptitude: [
        { title: "Time & Work (Quantitative)", type: "Quiz", description: "Solve 10 problems on efficiency, units, and shared work. Focus on speed.", link: "#" },
        { title: "Seating Arrangement (Logical)", type: "Tutorial", description: "Learn the methodology to solve linear and circular seating puzzles.", link: "#" },
        { title: "Probability & Permutations", type: "Quiz", description: "Test your understanding of combinations and conditional probability.", link: "#" },
        { title: "Data Interpretation (Graphs)", type: "Exercise", description: "Analyze bar charts and pie graphs to answer complex questions.", link: "#" },
    ],
    coding: [
        { title: "Dynamic Programming: Knapsack Problem", type: "Tutorial", description: "Learn the recursive and iterative approaches to the Knapsack problem.", link: "#" },
        { title: "Graph Traversal: BFS vs DFS", type: "Quiz", description: "Test your knowledge on graph search algorithms and their complexity.", link: "#" },
        { title: "System Design: TinyURL", type: "Tutorial", description: "Understand the high-level design components for a URL shortener.", link: "#" },
        { title: "Arrays: Merge Sorted Arrays", type: "Exercise", description: "Solve a common array manipulation problem with optimal space/time complexity.", link: "#" },
    ],
    verbal: [
        { title: "Sentence Correction (Advanced Grammar)", type: "Quiz", description: "Identify and correct grammatical errors in complex sentences.", link: "#" },
        { title: "Vocabulary Builder: Synonyms & Antonyms", type: "Quiz", description: "Expand your word power with this 20-question challenge.", link: "#" },
        { title: "Reading Comprehension Strategy", type: "Tutorial", description: "Techniques for quickly analyzing passages and answering inference questions.", link: "#" },
        { title: "Critical Reasoning (Arguments)", type: "Quiz", description: "Analyze arguments to find premises, conclusions, and hidden assumptions.", link: "#" },
    ]
};
