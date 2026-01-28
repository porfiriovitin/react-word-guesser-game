import logo from "../../assets/logo.png";
import restart from "../../assets/restart.svg"

import styles from "./styles.module.css";

type Props = {
  current: number
  max: number
  onRestart: () => void
}

function Header(props: Props) { 
  return (
    <div className={styles.container}>
      <img src={logo} alt="Logo" />

      <header>
        
        <span>
          <strong>{props.current}</strong> de {props.max} tentativas
        </span>


        <button type="button" onClick={props.onRestart}>
          <img src={restart} alt="Ícone de reiniciar" />
        </button>

      </header>

    </div>
  );
}

export { Header };
