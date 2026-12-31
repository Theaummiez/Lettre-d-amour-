import { unlockLetter } from "@/app/actions";
import styles from "./page.module.css";

type HomePageProps = {
  searchParams: Promise<{ error?: string | string[] }>;
};

export default async function Home({ searchParams }: HomePageProps) {
  const { error } = await searchParams;

  return (
    <main className={styles.entry}>
      <section className={styles.panel} aria-labelledby="entry-title">
        <h1 id="entry-title">Pour Clélia</h1>
        <form action={unlockLetter} className={styles.form}>
          <label className={styles.visuallyHidden} htmlFor="code">
            Code d’accès
          </label>
          <input
            id="code"
            name="code"
            type="password"
            autoComplete="current-password"
            aria-describedby={error ? "code-error" : undefined}
            placeholder="Code"
            required
          />
          <button type="submit">Ouvrir</button>
          {error ? (
            <p id="code-error" className={styles.error} role="alert">
              Ce n’est pas le bon code.
            </p>
          ) : null}
        </form>
      </section>
    </main>
  );
}
