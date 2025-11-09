const FormInput = ({
  bond,
  label,
  name,
  register,
  validations,
  error,
  ...othersProps
}) => {
  return (
    <div>
      <p>
        <label htmlFor={bond}>{label}</label>
        <input id={bond} {...othersProps} {...register(name, validations)} />
      </p>
      {error?.type === "pattern" && <p>{error.message}</p>}
      {error?.type === "validate" && <p>{error.message}</p>}
    </div>
  );
};

export default FormInput;
