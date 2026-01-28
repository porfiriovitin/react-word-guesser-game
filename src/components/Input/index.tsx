import type React from "react";
import styles from "./styles.module.css";

type Props = React.ComponentProps<"input"> 

function Input({ ...rest }:Props) {
    return <input type="text" className={styles.container} {...rest} />
}

export { Input };
