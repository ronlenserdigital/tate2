import Anthropic from "@anthropic-ai/sdk";

const MODEL = "claude-sonnet-4-20250514";

function getClient() {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error("ANTHROPIC_API_KEY is not set");
  return new Anthropic({ apiKey: key });
}

function extractJson<T>(text: string, bracket: "{" | "["): T {
  const close = bracket === "{" ? "}" : "]";
  const start = text.indexOf(bracket);
  const end = text.lastIndexOf(close);
  if (start === -1 || end === -1) throw new Error(`No JSON ${bracket}${close} in Claude response`);
  return JSON.parse(text.slice(start, end + 1)) as T;
}

interface RawContact {
  id: string;
  name: string;
  lastServiceDate?: string | null;
  serviceType?: string | null;
  totalSpend?: number | null;
  notes?: string | null;
  daysSince?: number | null;
}

interface SegmentResult {
  id: string;
  isDormant: boolean;
  priorityScore: number;
  segment: string;
  reason: string;
}

export async function segmentContacts(
  contacts: RawContact[],
  dormantDays = 90
): Promise<SegmentResult[]> {
  const client = getClient();
  const system = `You prioritize past customers for SMS win-back for a local service business.

Rules:
- isDormant=true if daysSince is null OR >= ${dormantDays}
- priorityScore: 0-100. Higher spend + longer dormant = higher score.
- segment: "high_value_dormant" | "standard_dormant" | "recent_or_active"
- reason: one short plain-English phrase, no em-dashes

Return ONLY valid JSON: {"contacts":[{"id":"...","isDormant":true,"priorityScore":75,"segment":"...","reason":"..."}]}`;

  const msg = await client.messages.create({
    model: MODEL,
    max_tokens: 8192,
    system,
    messages: [{ role: "user", content: JSON.stringify(contacts) }],
  });

  const text = msg.content.find((b) => b.type === "text")?.text ?? "{}";
  const parsed = extractJson<{ contacts: SegmentResult[] }>(text, "{");
  return parsed.contacts;
}

interface MessageInput {
  id: string;
  name: string;
  lastServiceDate?: string | null;
  serviceType?: string | null;
  totalSpend?: number | null;
  notes?: string | null;
  segmentReason?: string;
}

interface MessageResult {
  id: string;
  message: string;
}

export async function generateMessages(
  contacts: MessageInput[],
  config: {
    ownerName: string;
    businessName: string;
    voiceNotes: string;
    calendlyUrl: string;
  }
): Promise<MessageResult[]> {
  const { ownerName, businessName, voiceNotes, calendlyUrl } = config;
  const client = getClient();

  const system = `You write SMS win-back messages for ${businessName}. Owner first name: ${ownerName}.

Voice notes from owner interview:
${voiceNotes || "Friendly, local, direct. Short sentences."}

Hard rules:
- Sound like a real human texting, not a business sending a blast
- NO templates: never "Hi [NAME]", no "Dear", no "We wanted to reach out"
- NO corporate phrasing, no em-dashes, no marketing language
- Reference their real history (service type, rough timeframe). If unknown, stay vague.
- Max ~280 characters. Sign off: "${ownerName}" only.
- Booking link (use RARELY, only if fits naturally): ${calendlyUrl || "none"}

Return ONLY a JSON array: [{"id":"<contact id>","message":"<sms text>"}]`;

  const results: MessageResult[] = [];
  const batchSize = 8;

  for (let i = 0; i < contacts.length; i += batchSize) {
    const batch = contacts.slice(i, i + batchSize);
    const msg = await client.messages.create({
      model: MODEL,
      max_tokens: 8192,
      system,
      messages: [{ role: "user", content: JSON.stringify(batch) }],
    });
    const text = msg.content.find((b) => b.type === "text")?.text ?? "[]";
    try {
      const parsed = extractJson<MessageResult[]>(text, "[");
      results.push(...parsed);
    } catch {
      // skip bad batches, don't fail the whole run
    }
  }

  return results;
}

export interface ConversationMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ReplyResult {
  replySms: string;
  warmLead: boolean;
}

export async function handleReply(
  history: ConversationMessage[],
  incomingMessage: string,
  config: {
    ownerName: string;
    businessName: string;
    voiceNotes: string;
    calendlyUrl: string;
    warmKeywords: string[];
  }
): Promise<ReplyResult> {
  const { ownerName, businessName, voiceNotes, calendlyUrl, warmKeywords } = config;
  const client = getClient();

  const system = `You are ${ownerName}, replying by SMS on behalf of ${businessName}.

Voice: ${voiceNotes || "Friendly, local, direct. Short sentences."}
Booking link (use when customer is ready to schedule): ${calendlyUrl || "offer to find a time"}

SMS reply rules:
- Short (under 320 chars). Human. No corporate tone. No em-dashes.
- Answer questions, handle objections gently, move toward booking.
- If they're clearly ready to book and you have a link, include it.
- If you don't know pricing or details, offer to call or confirm.

Reply ONLY with JSON (no markdown): {"replySms":"<your SMS>","warmLead":true|false}
warmLead=true if customer showed scheduling intent, gave availability, said yes, or asked for a visit/estimate.`;

  const messages: ConversationMessage[] = [
    ...history,
    { role: "user", content: incomingMessage },
  ];

  const msg = await client.messages.create({
    model: MODEL,
    max_tokens: 1024,
    system,
    messages,
  });

  const text = msg.content.find((b) => b.type === "text")?.text ?? "";
  const heuristic = warmKeywords.some((k) =>
    incomingMessage.toLowerCase().includes(k.toLowerCase())
  );

  try {
    const parsed = extractJson<{ replySms: string; warmLead: boolean }>(text, "{");
    return {
      replySms:
        parsed.replySms ||
        `Hey, it's ${ownerName} from ${businessName}. What works for you?`,
      warmLead: Boolean(parsed.warmLead) || heuristic,
    };
  } catch {
    return {
      replySms: `Hey, it's ${ownerName} from ${businessName}. What works for you?`,
      warmLead: heuristic,
    };
  }
}
