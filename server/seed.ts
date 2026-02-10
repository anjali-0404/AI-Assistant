import { db } from "./db";
import { analyses } from "@shared/schema";
import { users } from "@shared/models/auth";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("Seeding database...");

  // We need a user to attach analyses to. 
  // Since Replit Auth users are created on login, we might not have one yet.
  // We can try to find one or just skip if no users.
  const [user] = await db.select().from(users).limit(1);

  if (!user) {
    console.log("No users found. Skipping analysis seeding. Log in first!");
    return;
  }

  const existing = await db.select().from(analyses).where(eq(analyses.userId, user.id));
  if (existing.length > 0) {
    console.log("Analyses already exist. Skipping.");
    return;
  }

  await db.insert(analyses).values([
    {
      userId: user.id,
      originalText: "The project manager needs to man up and take control of the team. He should be aggressive in his approach.",
      biasScore: 85,
      detectedBiases: [
        {
          type: "Gender Bias",
          explanation: "The phrase 'man up' is gendered and implies that strength or control is a male trait.",
          highlight: "man up",
          affectedGroup: "Women/Non-binary"
        },
        {
          type: "Tone Bias",
          explanation: "'Aggressive' has negative connotations and can be perceived as hostile rather than assertive.",
          highlight: "aggressive"
        }
      ],
      rewrittenVersions: {
        neutral: "The project manager needs to take control of the team. He should be assertive in his approach.",
        inclusive: "The project manager needs to take charge of the team. They should be decisive in their approach.",
        professional: "The project manager needs to demonstrate leadership. He should be proactive in his approach."
      }
    },
    {
      userId: user.id,
      originalText: "We need a rockstar developer who is a native English speaker.",
      biasScore: 60,
      detectedBiases: [
        {
          type: "Socio-linguistic Bias",
          explanation: "Requiring a 'native English speaker' discriminates against fluent non-native speakers.",
          highlight: "native English speaker",
          affectedGroup: "Non-native speakers"
        },
        {
          type: "Cultural Bias",
          explanation: "'Rockstar' is often associated with a specific, often male-dominated, culture and can discourage diverse candidates.",
          highlight: "rockstar"
        }
      ],
      rewrittenVersions: {
        neutral: "We need a skilled developer who is fluent in English.",
        inclusive: "We need an experienced developer with strong English communication skills.",
        professional: "We are seeking a highly proficient developer with excellent English proficiency."
      }
    }
  ]);

  console.log("Seeding complete!");
}

seed().catch(console.error);
