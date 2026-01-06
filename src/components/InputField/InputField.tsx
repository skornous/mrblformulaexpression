// later: autocomplete based on object's formats
type Props = {
  inputChangedHandler: (newValue: string) => void;
};

export const InputField = ({ inputChangedHandler }: Props) => {
  return (
    <div className="inputFieldContainer">
      <input
        type="text"
        placeholder="transaction.account.balance or 42 or true"
        onChange={(e) => inputChangedHandler(e.target.value)}
      />
    </div>
  );
};
