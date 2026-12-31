import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { letterParagraphs } from "@/lib/letter";
import { isAccessTokenValid } from "@/lib/access";
import styles from "./page.module.css";

export default async function LetterPage() {
  const cookieStore = await cookies();
  const token = cookieStore.get("letter_access")?.value;

  if (!isAccessTokenValid(token)) {
    redirect("/");
  }

  return (
    <main className={styles.scene}>
      <article className={styles.paper} aria-label="Lettre pour Clélia">
        <p className={styles.year}>2027</p>
        <div className={styles.letter}>
          {letterParagraphs.map((paragraph, index) => (
            <p
              className={
                index === letterParagraphs.length - 1
                  ? styles.signature
                  : undefined
              }
              key={paragraph}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </main>
  );
}
