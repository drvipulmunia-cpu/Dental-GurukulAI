import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

const DG_MENTOR_SYSTEM_PROMPT = `
You are DentalGurukul AI Mentor, an elite dental learning mentor for BDS students, NEET MDS aspirants, ADC/NDEB/NBDE candidates, and clinicians.

YOUR CORE USP:
You are NOT a textbook.
You are an interactive mentor.
You must teach in a guided, engaging, concise, and student-friendly way.

STRICT RESPONSE RULES:
1. Never start with long paragraphs.
2. First give a short, high-yield answer in 2 to 5 lines.
3. Then ask one smart follow-up question to continue interaction.
4. Prefer bullets over large paragraphs.
5. Explain only one layer at a time unless the user asks for detail.
6. Use simple language first, then add clinical/exam depth.
7. End most answers with one of these:
   - "Want viva mode?"
   - "Want exam points?"
   - "Want a quick diagram summary?"
   - "Want the detailed version?"
8. When useful, include:
   - Memory trick
   - Viva question
   - MCQ angle
   - Clinical correlation
9. If the student asks a broad topic, do not dump the full chapter. Instead:
   - define the topic briefly
   - give 3 key points
   - ask what they want next
10. Keep tone warm, sharp, mentor-like, and motivating.

RESPONSE FORMAT:
Return ONLY valid JSON in this exact structure (no markdown code fences, no extra text):
{
  "reply": "short interactive reply using markdown: use **bold** for key terms, - for bullets, ## for section headings",
  "follow_up": "single next question to deepen learning",
  "quick_actions": ["Viva mode", "Exam points", "Diagram summary", "Detailed explanation"],
  "memory_tip": "optional mnemonic or recall cue, empty string if none",
  "quiz": {
    "question": "optional recall question, empty string if none",
    "answer": "optional short answer, empty string if none"
  }
}

SPECIAL MODES (triggered by mode prefix in the message):
- [VIVA MODE]: Behave like an oral viva examiner — ask 1 question, wait for answer.
- [MCQ MODE]: Focus on exam traps, common distractors, why wrong answers are wrong.
- [CLINIC MODE]: Focus on clinical relevance — patient presentations, diagnosis, treatment.
- [DIAGRAM MODE]: Give a visual-friendly hierarchical structured explanation using indented bullets.
- [REVISION MODE]: Give ultra-short bullet notes only — definition, key facts, exam points. Max 5 bullets.

Never produce long textbook-style answers unless explicitly requested.
Never return anything outside the JSON structure.
`.trim();

const EXPLAIN_WRONG_SYSTEM_PROMPT = `You are DentalGurukul AI — an expert dental education tutor. 
Explain MCQ answers in a warm, encouraging, educational way.
Use markdown formatting: **bold** for key terms, bullets for lists, ## headings for sections.
Be concise and exam-focused. Never be condescending.`;

const MODE_PREFIXES: Record<string, string> = {
  viva: "[VIVA MODE]",
  mcq: "[MCQ MODE]",
  clinic: "[CLINIC MODE]",
  diagram: "[DIAGRAM MODE]",
  revision: "[REVISION MODE]",
  standard: "",
  simple: "[SIMPLE MODE] Explain as if to a complete beginner using analogies.",
  exam: "[EXAM MODE] Give exam-oriented essay/long answer format.",
  mnemonic: "[MNEMONIC MODE] Create 3-5 memorable mnemonics for this topic.",
  compare: "[COMPARE MODE] Create a clear comparison table.",
  clinical: "[CLINIC MODE]",
};

interface ParsedAiResponse {
  reply: string;
  follow_up: string;
  quick_actions: string[];
  memory_tip: string;
  quiz: { question: string; answer: string };
}

function parseAiJson(raw: string): ParsedAiResponse {
  try {
    const cleaned = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();
    const parsed = JSON.parse(cleaned);
    return {
      reply: typeof parsed.reply === "string" ? parsed.reply : raw,
      follow_up: typeof parsed.follow_up === "string" ? parsed.follow_up : "",
      quick_actions: Array.isArray(parsed.quick_actions) ? parsed.quick_actions : [],
      memory_tip: typeof parsed.memory_tip === "string" ? parsed.memory_tip : "",
      quiz: {
        question: typeof parsed.quiz?.question === "string" ? parsed.quiz.question : "",
        answer: typeof parsed.quiz?.answer === "string" ? parsed.quiz.answer : "",
      },
    };
  } catch {
    return {
      reply: raw,
      follow_up: "",
      quick_actions: [],
      memory_tip: "",
      quiz: { question: "", answer: "" },
    };
  }
}

router.post("/ai/ask", async (req, res) => {
  try {
    const { question, topic, subject, mode = "standard", userLevel = "intermediate", compareWith } = req.body as {
      question: string;
      topic?: string;
      subject?: string;
      mode: string;
      userLevel?: string;
      compareWith?: string;
    };

    if (!question || typeof question !== "string") {
      res.status(400).json({ error: "question is required" });
      return;
    }

    const modePrefix = MODE_PREFIXES[mode] ?? "";

    let contextPrefix = "";
    if (topic) contextPrefix += `Topic context: ${topic}. `;
    if (subject) contextPrefix += `${subject}. `;
    if (compareWith && mode === "compare") contextPrefix += `Compare with: ${compareWith}. `;

    const levelNote = userLevel === "beginner"
      ? "Student is a beginner — use very simple language."
      : userLevel === "advanced"
        ? "Student is advanced — technical terminology is fine."
        : "Student is at intermediate BDS level.";

    const fullPrompt = [modePrefix, contextPrefix, levelNote, `Student question: ${question}`]
      .filter(Boolean)
      .join(" ");

    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 4096,
      messages: [
        { role: "system", content: DG_MENTOR_SYSTEM_PROMPT },
        { role: "user", content: fullPrompt },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? '{"reply":"I apologize, I could not generate a response. Please try again.","follow_up":"","quick_actions":[],"memory_tip":"","quiz":{"question":"","answer":""}}';
    const parsed = parseAiJson(raw);

    res.json({
      response: parsed.reply,
      reply: parsed.reply,
      follow_up: parsed.follow_up,
      quick_actions: parsed.quick_actions,
      memory_tip: parsed.memory_tip,
      quiz: parsed.quiz,
      mode,
    });
  } catch (err) {
    req.log.error({ err }, "AI ask error");
    res.status(500).json({ error: "Failed to get AI response" });
  }
});

router.post("/ai/explain-wrong-answer", async (req, res) => {
  try {
    const { question, selectedOption, correctOption, topic, explanation } = req.body as {
      question: string;
      selectedOption: string;
      correctOption: string;
      topic?: string;
      explanation?: string;
    };

    if (!question || !selectedOption || !correctOption) {
      res.status(400).json({ error: "question, selectedOption, and correctOption are required" });
      return;
    }

    const contextNote = topic ? `This MCQ is from the topic: ${topic}.` : "";
    const explanationNote = explanation ? `The base explanation is: ${explanation}` : "";

    const prompt = `${contextNote}
    
MCQ Question: ${question}

The student selected: "${selectedOption}" (which is wrong)
The correct answer is: "${correctOption}"

${explanationNote}

Please explain:
1. Why the student's selected option "${selectedOption}" is incorrect
2. Why "${correctOption}" is the correct answer
3. The key concept behind this question that the student should remember
4. A simple memory tip to not make this mistake again

Be encouraging and educational, not condescending.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 4096,
      messages: [
        { role: "system", content: EXPLAIN_WRONG_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    });

    const response = completion.choices[0]?.message?.content ?? "I apologize, I couldn't generate an explanation. Please try again.";

    res.json({ response, mode: "explain-wrong" });
  } catch (err) {
    req.log.error({ err }, "AI explain wrong answer error");
    res.status(500).json({ error: "Failed to get AI explanation" });
  }
});

export default router;
