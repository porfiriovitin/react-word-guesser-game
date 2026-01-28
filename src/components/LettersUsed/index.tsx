import styles from "./styles.module.css";

import { Letter } from "../Letter";

function LettersUsed() {
  return <div className={styles.container}>
    <h5>Letras utilizadas:</h5>
    <div>
        <Letter value="x" size="small" color="correct"/>
        <Letter value="x" size="small" color="wrong"/>
        <Letter value="x" size="small" color="wrong"/>
        <Letter value="x" size="small" color="wrong"/>
    </div>
  </div>;
}

export { LettersUsed };
