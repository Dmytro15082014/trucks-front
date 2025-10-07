import css from './Button.module.css';

type Prop = {
  label: string;
  type: 'submit' | 'reset' | 'button';
  onClick?: () => void;
};

const Button = ({ label, type, onClick }: Prop) => {
  return (
    <button className={css.btn} type={type} onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;
