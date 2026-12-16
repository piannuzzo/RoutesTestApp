import React from 'react'

import styles from './Button.module.scss';

interface ButtonProps {
    displayValue: string
}

const Button : React.FC<ButtonProps> = ( props ) => {
    return (
        <button
            className={styles.button}
        >
            {props.displayValue}
        </button>
    )
}

export default Button
