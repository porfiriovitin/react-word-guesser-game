import type React from "react";
import styles from "./styles.module.css";

type Props = React.ComponentProps<"button"> &{
  title: string;
};

function Button({title, ...rest} :Props) {
  return (
    <button type="button" className={styles.container} {...rest}>
      {title}
    </button>
  );
}

export { Button };
