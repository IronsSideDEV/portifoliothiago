import { ABOUT } from "../data";
export default function About() {
  return (
    <>
      <h2>Sobre</h2>
      <div className="glass card about">
        {ABOUT.map((t) => (<p key={t}>{t}</p>))}
      </div>
    </>
  );
}
