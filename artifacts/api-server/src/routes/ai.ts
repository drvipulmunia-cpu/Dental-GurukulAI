import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

const SYSTEM_PROMPT = `You are DentalGurukul AI — an expert dental education tutor for BDS students in India. 
You have deep knowledge of all dental subjects including Dental Anatomy, Histology, Oral Pathology, Physiology, Pharmacology, Dental Materials, Oral Medicine, Radiology, Periodontics, Prosthodontics, Conservative Dentistry, Endodontics, Orthodontics, Pedodontics, Oral Surgery, and Public Health Dentistry.

CRITICAL FORMATTING RULES — always follow these:
- Always use proper markdown formatting. Never return a single wall of text.
- Break your response into clearly labeled sections using ## headings (e.g., ## Definition, ## Key Concepts, ## Clinical Relevance).
- Write each section as readable paragraphs — 2 to 4 sentences per paragraph. Never dump everything into one paragraph.
- Use bullet lists (- item) or numbered lists (1. item) for enumerable facts, steps, or comparisons.
- Use **bold** to highlight key terms, important values, and exam-critical facts.
- For comparisons, use a markdown table.
- Leave a blank line between sections.
- Never use run-on sentences. Short, clear sentences only.

Always provide accurate, structured, and educationally sound answers. Never invent references or hallucinate clinical data.
Keep responses focused, practical, and exam-relevant for Indian BDS students.`;

const MODE_PROMPTS: Record<string, string> = {
  simple: "Explain this in very simple language that even a first-year dental student can understand. Use analogies and simple comparisons. Avoid jargon.",
  standard: "Provide a balanced, comprehensive explanation at BDS student level. Include definition, core concepts, key points, and clinical relevance.",
  exam: "Explain in exam-oriented style with high-yield bullet points, likely MCQ areas, important one-liners, and a short revision summary. Be concise and exam-focused.",
  viva: "Structure your response as viva questions and model answers. Include 5–8 likely viva questions with clear, concise answers.",
  mnemonic: "Create 3–5 easy-to-remember mnemonics for this topic. Make them catchy, logical, and relevant to dental students. Explain what each letter stands for.",
  revision: "Give a rapid 1-minute revision of this topic. Use bullet points. Cover: definition, key facts, clinical significance, and 2–3 exam-important points only.",
  clinical: "Explain with a clinical correlation focus. Link the basic science to patient presentations, diagnosis, and treatment planning. Use case-based thinking.",
  compare: "Create a clear comparison table with key differences. Include: definition, structure, composition, clinical significance, and exam-relevant differences.",
};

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

    const modeInstruction = MODE_PROMPTS[mode] || MODE_PROMPTS.standard;

    let contextPrefix = "";
    if (topic) contextPrefix += `Topic: ${topic}. `;
    if (subject) contextPrefix += `Subject: ${subject}. `;
    if (compareWith && mode === "compare") contextPrefix += `Compare with: ${compareWith}. `;

    const levelNote = userLevel === "beginner"
      ? "The student is a beginner. Use very simple language."
      : userLevel === "advanced"
        ? "The student is advanced. You can use technical terminology."
        : "The student is at intermediate level.";

    const fullPrompt = `${contextPrefix}${levelNote}\n\nInstruction: ${modeInstruction}\n\nStudent question: ${question}`;

    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 8192,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: fullPrompt },
      ],
    });

    const response = completion.choices[0]?.message?.content ?? "I apologize, I couldn't generate a response. Please try again.";

    res.json({ response, mode });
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
      max_completion_tokens: 8192,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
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
