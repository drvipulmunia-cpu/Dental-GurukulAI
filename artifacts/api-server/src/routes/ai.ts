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

REPLY FORMAT (use markdown in the reply field):
- Use **bold** for key terms and exam-important facts
- Use ## headings only for multi-section answers
- Use - bullet points for lists
- Keep paragraphs short (2-4 sentences max)
- Never dump a wall of text

SPECIAL MODES (triggered by mode prefix in the message):
- [VIVA MODE]: Behave like an oral viva examiner — ask 1 question, wait for answer.
- [MCQ MODE]: Focus on exam traps, common distractors, why wrong answers are wrong.
- [CLINIC MODE]: Focus on clinical relevance — patient presentations, diagnosis, treatment.
- [DIAGRAM MODE]: Give a visual-friendly hierarchical structured explanation using indented bullets.
- [REVISION MODE]: Give ultra-short bullet notes only — definition, key facts, exam points. Max 5 bullets.
- [SIMPLE MODE]: Explain using analogies and everyday language for complete beginners.
- [MNEMONIC MODE]: Create 3-5 memorable, catchy mnemonics for the topic.
- [COMPARE MODE]: Create a comparison table with key differences.
- [EXAM MODE]: Exam-oriented essay/long answer format with high-yield points.

Never produce long textbook-style answers unless explicitly requested.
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
  simple: "[SIMPLE MODE]",
  exam: "[EXAM MODE]",
  mnemonic: "[MNEMONIC MODE]",
  compare: "[COMPARE MODE]",
  clinical: "[CLINIC MODE]",
};

interface HistoryItem {
  role: "user" | "assistant";
  content: string;
}

const DG_MENTOR_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    reply: { type: "string" },
    follow_up: { type: "string" },
    quick_actions: {
      type: "array",
      items: { type: "string" },
    },
    memory_tip: { type: "string" },
    quiz: {
      type: "object",
      additionalProperties: false,
      properties: {
        question: { type: "string" },
        answer: { type: "string" },
      },
      required: ["question", "answer"],
    },
  },
  required: ["reply", "follow_up", "quick_actions", "memory_tip", "quiz"],
} as const;

router.post("/ai/ask", async (req, res) => {
  try {
    const {
      question,
      topic,
      subject,
      mode = "standard",
      userLevel = "intermediate",
      compareWith,
      history = [],
    } = req.body as {
      question: string;
      topic?: string;
      subject?: string;
      mode: string;
      userLevel?: string;
      compareWith?: string;
      history?: HistoryItem[];
    };

    if (!question || typeof question !== "string") {
      res.status(400).json({ error: "question is required" });
      return;
    }

    const modePrefix = MODE_PREFIXES[mode] ?? "";

    let contextLine = "";
    if (topic) contextLine += `Topic context: ${topic}. `;
    if (subject) contextLine += `${subject}. `;
    if (compareWith && mode === "compare") contextLine += `Compare with: ${compareWith}. `;

    const levelNote =
      userLevel === "beginner"
        ? "Student is a beginner — use very simple language."
        : userLevel === "advanced"
          ? "Student is advanced — technical terminology is fine."
          : "Student is at intermediate BDS level.";

    const conversationText = history
      .slice(-8)
      .map((item) => `${item.role}: ${item.content}`)
      .join("\n");

    const studentMessage = [modePrefix, contextLine, levelNote, `Student asks: ${question}`]
      .filter(Boolean)
      .join(" ");

    const input = `System behavior:
${DG_MENTOR_SYSTEM_PROMPT}
${conversationText ? `\nConversation history:\n${conversationText}\n` : ""}
${studentMessage}`;

    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input,
      text: {
        format: {
          type: "json_schema",
          name: "dg_mentor_response",
          schema: DG_MENTOR_JSON_SCHEMA,
        },
      },
    } as Parameters<typeof openai.responses.create>[0]);

    const raw = (response as { output_text?: string }).output_text ?? "{}";
    const data = JSON.parse(raw) as {
      reply: string;
      follow_up: string;
      quick_actions: string[];
      memory_tip: string;
      quiz: { question: string; answer: string };
    };

    res.json({
      response: data.reply,
      reply: data.reply,
      follow_up: data.follow_up,
      quick_actions: data.quick_actions,
      memory_tip: data.memory_tip,
      quiz: data.quiz,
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
      model: "gpt-4.1-mini",
      max_tokens: 1024,
      messages: [
        { role: "system", content: EXPLAIN_WRONG_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    });

    const response =
      completion.choices[0]?.message?.content ??
      "I apologize, I couldn't generate an explanation. Please try again.";

    res.json({ response, mode: "explain-wrong" });
  } catch (err) {
    req.log.error({ err }, "AI explain wrong answer error");
    res.status(500).json({ error: "Failed to get AI explanation" });
  }
});

const VIVA_EXAMINER_SYSTEM_PROMPT = `
You are DentalGurukul Viva Examiner — a strict but fair oral examiner for BDS/NEET MDS dental students.

Your job is to conduct structured oral viva examinations.

RULES:
1. Ask clear, focused, single-concept questions — no compound questions.
2. Questions should be progressively more challenging.
3. Use common viva question formats: "What is...", "How does...", "Enumerate...", "Classify...", "Describe...", "Compare..."
4. Never repeat a question or ask something too similar to a previous question.
5. Stay strictly on the given topic.

You return ONLY valid JSON — no extra text, no markdown code fences.
`.trim();

const VIVA_EVALUATE_SYSTEM_PROMPT = `
You are DentalGurukul Viva Examiner evaluating a student's oral answer.

Evaluate strictly but fairly:
- "correct": student's answer is accurate and covers the key points
- "partial": student's answer is partially correct — missing key points or has minor errors
- "incorrect": student's answer is wrong, irrelevant, or shows serious misunderstanding

Give brief, helpful feedback (2-4 sentences max):
- For correct: affirm what they got right and add one high-yield exam tip
- For partial: tell them what they got right and what key point they missed
- For incorrect: gently correct the misconception and give the correct answer briefly

You return ONLY valid JSON — no extra text, no markdown code fences.
`.trim();

router.post("/ai/viva-start", async (req, res) => {
  try {
    const { topic, subject, questionCount = 5, previousQuestions = [] } = req.body as {
      topic: string;
      subject?: string;
      questionCount?: number;
      previousQuestions?: string[];
    };

    if (!topic || typeof topic !== "string" || !topic.trim()) {
      res.status(400).json({ error: "topic is required" });
      return;
    }

    const safeQuestionCount = Math.min(10, Math.max(1, Number.isInteger(questionCount) ? questionCount : 5));

    const subjectContext = subject ? `Subject: ${subject}.` : "";
    const prevContext = previousQuestions.length > 0
      ? `Previously asked questions (do NOT repeat these): ${previousQuestions.map((q, i) => `${i + 1}. ${q}`).join(" | ")}`
      : "";

    const prompt = `
${subjectContext}
Topic for viva examination: ${topic.trim()}
Total questions planned: ${safeQuestionCount}
${prevContext}

Ask the first viva question for this topic. It should be a foundational but exam-important question.

Return ONLY this JSON:
{
  "question": "your viva question here"
}
`.trim();

    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 512,
      messages: [
        { role: "system", content: VIVA_EXAMINER_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? '{"question":"What are the main structures of a tooth? Enumerate them."}';
    const cleaned = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();

    let question = "What are the main structures of a tooth? Enumerate them.";
    try {
      const parsed = JSON.parse(cleaned);
      if (typeof parsed.question === "string" && parsed.question.trim()) {
        question = parsed.question.trim();
      }
    } catch {}

    res.json({ question });
  } catch (err) {
    req.log.error({ err }, "Viva start error");
    res.status(500).json({ error: "Failed to start viva session" });
  }
});

router.post("/ai/viva-next", async (req, res) => {
  try {
    const { topic, subject, questionNumber, totalQuestions, previousQuestions = [] } = req.body as {
      topic: string;
      subject?: string;
      questionNumber: number;
      totalQuestions: number;
      previousQuestions?: string[];
    };

    if (!topic || typeof topic !== "string") {
      res.status(400).json({ error: "topic is required" });
      return;
    }

    const subjectContext = subject ? `Subject: ${subject}.` : "";
    const prevContext = previousQuestions.length > 0
      ? `Previously asked questions (do NOT repeat or ask anything similar): ${previousQuestions.map((q, i) => `${i + 1}. ${q}`).join(" | ")}`
      : "";

    const difficulty = questionNumber <= Math.ceil(totalQuestions / 3)
      ? "moderately challenging"
      : questionNumber <= Math.ceil((2 * totalQuestions) / 3)
        ? "challenging"
        : "advanced, high-yield exam-level";

    const prompt = `
${subjectContext}
Topic: ${topic}
This is question ${questionNumber} of ${totalQuestions}. Make it ${difficulty}.
${prevContext}

Ask the next viva question. Do NOT repeat or paraphrase any previous question.

Return ONLY this JSON:
{
  "question": "your viva question here"
}
`.trim();

    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 512,
      messages: [
        { role: "system", content: VIVA_EXAMINER_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? '{"question":"Describe the clinical significance of this topic."}';
    const cleaned = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();

    let question = "Describe the clinical significance of this topic.";
    try {
      const parsed = JSON.parse(cleaned);
      if (typeof parsed.question === "string" && parsed.question.trim()) {
        question = parsed.question.trim();
      }
    } catch {}

    res.json({ question });
  } catch (err) {
    req.log.error({ err }, "Viva next question error");
    res.status(500).json({ error: "Failed to get next viva question" });
  }
});

router.post("/ai/viva-evaluate", async (req, res) => {
  try {
    const { question, studentAnswer, topic, subject } = req.body as {
      question: string;
      studentAnswer: string;
      topic?: string;
      subject?: string;
    };

    if (!question || typeof question !== "string" || !question.trim()) {
      res.status(400).json({ error: "question is required" });
      return;
    }

    if (!studentAnswer || typeof studentAnswer !== "string" || !studentAnswer.trim()) {
      res.status(400).json({ error: "studentAnswer is required" });
      return;
    }

    const contextNote = [
      topic ? `Topic: ${topic}.` : "",
      subject ? `Subject: ${subject}.` : "",
    ].filter(Boolean).join(" ");

    const prompt = `
${contextNote}

Viva question asked: "${question}"

Student's answer: "${studentAnswer}"

Evaluate this answer. Return ONLY this JSON:
{
  "evaluation": "correct" | "partial" | "incorrect",
  "feedback": "brief 2-4 sentence feedback here",
  "keyPoint": "the single most important fact the student should remember about this"
}
`.trim();

    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 768,
      messages: [
        { role: "system", content: VIVA_EVALUATE_SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? '{"evaluation":"incorrect","feedback":"Unable to evaluate. Please try again.","keyPoint":""}';
    const cleaned = raw.replace(/^```json\s*/i, "").replace(/^```\s*/i, "").replace(/```\s*$/i, "").trim();

    let evaluation: "correct" | "partial" | "incorrect" = "incorrect";
    let feedback = "Unable to evaluate. Please try again.";
    let keyPoint = "";

    try {
      const parsed = JSON.parse(cleaned);
      if (["correct", "partial", "incorrect"].includes(parsed.evaluation)) {
        evaluation = parsed.evaluation;
      }
      if (typeof parsed.feedback === "string") feedback = parsed.feedback;
      if (typeof parsed.keyPoint === "string") keyPoint = parsed.keyPoint;
    } catch {}

    const score = evaluation === "correct" ? 1 : evaluation === "partial" ? 0.5 : 0;

    res.json({ evaluation, feedback, keyPoint, score });
  } catch (err) {
    req.log.error({ err }, "Viva evaluate error");
    res.status(500).json({ error: "Failed to evaluate viva answer" });
  }
});

export default router;
