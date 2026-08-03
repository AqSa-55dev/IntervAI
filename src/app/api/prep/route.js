import { NextResponse } from "next/server";
import Groq from "groq-sdk";

// Simple in-memory rate limiter (resets on server restart — fine for a solo/learning project)
const requestLog = new Map();
const RATE_LIMIT = 5; // max requests
const RATE_WINDOW_MS = 60 * 1000; // per 1 minute

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (requestLog.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW_MS
  );
  timestamps.push(now);
  requestLog.set(ip, timestamps);
  return timestamps.length > RATE_LIMIT;
}

const MAX_INPUT_LENGTH = 8000; // characters, generous for a resume or JD

export async function POST(request) {
  // Rate limiting by IP
  const ip = request.headers.get("x-forwarded-for") || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { resume, jobDescription } = body;

  if (!resume?.trim() || !jobDescription?.trim()) {
    return NextResponse.json(
      { error: "Both resume and job description are required." },
      { status: 400 }
    );
  }

  // Input length caps — prevents abuse and runaway token costs
  if (resume.length > MAX_INPUT_LENGTH || jobDescription.length > MAX_INPUT_LENGTH) {
    return NextResponse.json(
      { error: `Resume and job description must each be under ${MAX_INPUT_LENGTH} characters.` },
      { status: 400 }
    );
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    // Don't leak internal config details to the client in production
    console.error("GROQ_API_KEY is missing from environment.");
    return NextResponse.json(
      { error: "Server configuration error. Please try again later." },
      { status: 500 }
    );
  }

  const systemPrompt = `You are an expert interview coach. Given a candidate's resume and a job description, generate a highly personalized interview prep kit.

Analyze the job description carefully: identify the company's priorities, required skills, and what kind of candidate they're looking for. Cross-reference with the resume to find relevant experience, potential gaps, and interesting talking points an interviewer might probe.

Generate 10-12 questions total, distributed across Technical, Behavioral, and Role-Specific categories. Make every question specific to this role and this candidate — no generic filler questions.

You MUST respond with ONLY valid JSON, no markdown fences, no explanation, no preamble. Exactly this shape:
{
  "companySummary": "3-4 sentences on what this company/role cares about most",
  "questions": [
    {
      "category": "Technical",
      "question": "the question",
      "assessment": "what the interviewer is probing for",
      "angle": "2-3 sentences on how this candidate should approach answering"
    }
  ]
}
category must be exactly one of: Technical, Behavioral, Role-Specific`;

  try {
    const groq = new Groq({ apiKey });

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: `RESUME:\n${resume}\n\nJOB DESCRIPTION:\n${jobDescription}`,
        },
      ],
      temperature: 0.7,
      max_tokens: 4096,
    });

    const text = completion.choices[0]?.message?.content;

    if (!text) {
      return NextResponse.json(
        { error: "No response from model. Please try again." },
        { status: 502 }
      );
    }

    let parsed;
    try {
      const cleaned = text.replace(/```json|```/g, "").trim();
      parsed = JSON.parse(cleaned);
    } catch {
      console.error("Failed to parse model output:", text);
      return NextResponse.json(
        { error: "Failed to generate a valid prep kit. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json(parsed);
  } catch (err) {
    // Log full error server-side, but don't expose internals to the client
    console.error("Groq API request failed:", err);
    return NextResponse.json(
      { error: "Something went wrong generating your prep kit. Please try again." },
      { status: 500 }
    );
  }
}