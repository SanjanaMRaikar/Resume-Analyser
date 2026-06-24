import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Service to analyze resume text using Gemini 2.5 Flash
 * @param {string} resumeText - The extracted text of the resume
 * @param {string} clientApiKey - Optional client-supplied API key
 * @returns {Promise<object>} The structured JSON analysis report
 */
export async function analyzeResume(resumeText, clientApiKey) {
  const apiKey = clientApiKey || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('Gemini API key is required. Please set GEMINI_API_KEY in the environment or provide it in the request.');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  // Using gemini-2.5-flash for speed and structured JSON support
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    generationConfig: {
      responseMimeType: 'application/json',
    },
  });

  const prompt = `
You are an elite AI Career Coach, Resume Analyzer, ATS Expert, Recruiter, and Technical Interview Mentor.

Your task is to analyze the following resume and generate a complete career assessment report.
The output MUST be in a valid JSON format following the exact JSON schema provided below. Do not include any extra markdown formatting or conversational text outside the JSON.

Resume Text to Analyze:
"""
${resumeText}
"""

---

JSON Schema of the output:
{
  "extractedInfo": {
    "name": "Candidate Name or 'Not Found'",
    "education": [
      {
        "degree": "Degree/Branch",
        "institution": "University/College",
        "year": "Year of completion/graduation",
        "score": "CGPA/Percentage or 'N/A'"
      }
    ],
    "technicalSkills": ["List of all technical skills"],
    "softSkills": ["List of all soft skills"],
    "programmingLanguages": ["List of programming languages"],
    "frameworks": ["List of frameworks"],
    "libraries": ["List of libraries"],
    "databases": ["List of databases"],
    "cloudTechnologies": ["List of cloud technologies"],
    "devopsTools": ["List of DevOps tools"],
    "certifications": ["List of certifications"],
    "projects": [
      {
        "title": "Project Title",
        "description": "Short description of project",
        "technologies": ["Technologies used"]
      }
    ],
    "experience": [
      {
        "role": "Job Title/Role",
        "company": "Company Name",
        "duration": "Duration/Dates",
        "description": "Responsibilities and accomplishments"
      }
    ]
  },
  "skillIntelligence": {
    "frontend": 0, // Score 0-100 based on Frontend skills (HTML, CSS, JS, React, Angular, etc.)
    "backend": 0,  // Score 0-100 based on Backend skills (Node, Express, Spring Boot, Python, etc.)
    "database": 0, // Score 0-100 based on Database skills (MongoDB, SQL, Postgres, etc.)
    "devops": 0,   // Score 0-100 based on DevOps skills (Docker, Kubernetes, Jenkins, Actions, etc.)
    "cloud": 0,    // Score 0-100 based on Cloud skills (AWS, Azure, GCP, etc.)
    "dataScience": 0, // Score 0-100 based on Data Science skills (Python, Pandas, ML, NumPy, etc.)
    "mobile": 0    // Score 0-100 based on Mobile skills (Flutter, React Native, iOS, etc.)
  },
  "rolePrediction": [
    // Top 10 suitable roles
    {
      "role": "Job Role Title",
      "matchScore": 0, // Percentage match (0-100)
      "whyFits": "Explanation of why this role fits the candidate",
      "matchingSkills": ["Skills candidate has that match"],
      "missingSkills": ["Skills required for this role but missing"],
      "difficultyLevel": "Beginner | Intermediate | Advanced"
    }
  ],
  "atsAnalysis": {
    "atsScore": 0, // Overall ATS score (0-100)
    "missingKeywords": ["Keywords or skills missing from the resume that would improve ATS ranking"],
    "formattingIssues": ["Formatting or structure issues found in the resume"],
    "contentQualityScore": 0, // Score 0-100
    "improvementSuggestions": ["Suggestions to improve bullet points, impact metrics, action words, etc."]
  },
  "interviewReadiness": {
    "technicalReadiness": 0, // score 0-100
    "communicationReadiness": 0, // score 0-100
    "projectReadiness": 0, // score 0-100
    "overallScore": 0, // score 0-100
    "explanation": "Summary analysis of interview readiness"
  },
  "personalizedInterviewPrep": [
    // Provide prep details for the TOP 3 recommended roles from the predicted list
    {
      "role": "Role Name",
      "coreTopics": ["Core topics to study"],
      "interviewQuestions": [
        {
          "question": "An interview question relevant to this role and resume experience",
          "sampleAnswer": "High-quality model answer guidance"
        }
      ],
      "codingProblems": [
        {
          "problem": "A coding/algorithmic problem description",
          "solution": "High-level guidance on how to solve it"
        }
      ],
      "projectQuestions": ["Questions they might ask about their projects for this role"],
      "hrQuestions": ["Behavioral or HR questions for this role"],
      "systemDesignQuestions": ["System design questions suitable for this role"],
      "mockInterviewChecklist": ["Points to remember during mock interviews (e.g. communicate clearly, think aloud)"]
    }
  ],
  "skillGapAnalysis": [
    // Compare present vs required skills based on the target roles
    {
      "skill": "Skill Name",
      "present": true, // true if present in resume, false if missing
      "required": true, // true if required by target industry/roles
      "priority": "High | Medium | Low" // Priority of learning this skill
    }
  ],
  "learningRoadmap": {
    "plan30Day": {
      "topics": ["Topics to focus on in first 30 days"],
      "resources": ["Recommended learning resources (sites, courses, docs)"],
      "projects": ["Mini projects to build in first 30 days"],
      "milestones": ["Milestones to achieve by day 30"]
    },
    "plan60Day": {
      "topics": ["Topics to focus on in days 31-60"],
      "resources": ["Recommended learning resources"],
      "projects": ["Projects to build in days 31-60"],
      "milestones": ["Milestones to achieve by day 60"]
    },
    "plan90Day": {
      "topics": ["Topics to focus on in days 61-90"],
      "resources": ["Recommended learning resources"],
      "projects": ["Comprehensive projects to build in days 61-90"],
      "milestones": ["Milestones to achieve by day 90"]
    }
  },
  "careerRecommendations": {
    "bestEntryLevelRole": {
      "role": "Role Name",
      "reasoning": "Reasoning based on current skills"
    },
    "bestLongTermRole": {
      "role": "Role Name",
      "reasoning": "Reasoning based on growth potential"
    },
    "fastestJobOpportunity": {
      "role": "Role Name",
      "reasoning": "Reasoning based on immediate market fit"
    },
    "highestSalaryPotentialRole": {
      "role": "Role Name",
      "reasoning": "Reasoning based on premium skills"
    }
  },
  "finalReport": {
    "overallEmployabilityScore": 0, // Score 0-100
    "interviewReadinessScore": 0, // Score 0-100
    "atsScore": 0, // Score 0-100
    "topSuitableRole": "Top job role",
    "top3CareerPaths": ["Path 1", "Path 2", "Path 3"],
    "missingCriticalSkills": ["Key missing skills that are blockers"],
    "recommendedNextProject": "Specific project details that will patch major gaps",
    "recommendedCertifications": ["Certifications to acquire"],
    "estimatedTimeToJobReady": "E.g., 2 months, 6 months, etc."
  }
}
`;

  const result = await model.generateContent(prompt);
  const responseText = result.response.text();
  
  try {
    return JSON.parse(responseText.trim());
  } catch (error) {
    console.error('Failed to parse Gemini JSON response. Raw text:', responseText);
    throw new Error('Gemini did not return valid JSON. Please try again.');
  }
}
