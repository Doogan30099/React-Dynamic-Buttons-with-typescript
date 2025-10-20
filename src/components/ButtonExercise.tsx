import "./Button.css";

export type ButtonSize = "small" | "medium" | "large";

export interface ButtonProps {
    size: ButtonSize
    onclick: (event: React.MouseEvent<HTMLButtonElement>) => void;
    children: React.ReactNode; 

}


const ButtonExercise: React.FC<ButtonProps> = ({ size, onclick, children }) => {
    return <button className={`button ${size}`} onClick={onclick}>{children}</button>
    
}

export default ButtonExercise; 