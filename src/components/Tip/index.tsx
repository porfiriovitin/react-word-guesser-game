import styles from "./styles.module.css";

import tipIcon from "../../assets/tip.svg"

type Props = {
  tip: String | null;
};

function Tip(props:Props) {
  return <div className={styles.tip}>
    <img src={tipIcon} alt="ícone de dica" />

    <div>
        <h3>Dica:</h3>
        <p>{props.tip}</p>
    </div>

  </div>;
}

export { Tip };
