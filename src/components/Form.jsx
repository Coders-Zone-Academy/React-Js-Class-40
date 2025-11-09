import { useState } from "react";
import FormInput from "./FormInput";
import { useForm } from "react-hook-form";

// const validate = (input) => {
//   const emailRegex = /^\S+@\S+\.\S+$/;
//   const passwordRegex = /^(?=.*[a-z])(?=.*[0-9])(?=.*[A-Z]).{9}$/;
//   let errors = {};

//   if (emailRegex.test(input.email) === false && input.email !== "") {
//     errors.email = "It should be a valid email.";
//   }
//   if (passwordRegex.test(input.password) === false && input.password !== "") {
//     errors.password =
//       "Password should be 9 characteres and include at least 1 uppercase letter, 1 lowercase letter and 1 number.";
//   }

//   return errors;
// };

// const validateCredentials = (input) => {
//   const USER_EMAIL = "user@gmail.com";
//   const USER_PASSWORD = "ABcd12345";
//   let errors = {};

//   if (input.email !== "user@gmail.com" || input.password !== "ABcd12345") {
//     errors.errorMessage = "incorrect email or password.";
//   }
//   return errors;
// };

const Form = ({ login }) => {
  const emailRegex = /^\S+@\S+\.\S+$/;
  const passwordRegex = /^(?=.*[a-z])(?=.*[0-9])(?=.*[A-Z]).{9}$/;
  const USER_EMAIL = "user@gmail.com";
  const USER_PASSWORD = "ABcd12345";
  const [credentialError, setCredentialError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ mode: "onChange" });

  const onSubmit = (data) => {
    if (data.email !== USER_EMAIL || data.password !== USER_PASSWORD) {
      setCredentialError("incorrect email or password");
      return;
    }
    console.log(data);
    reset();
    login();
  };

  const inputs = [
    {
      id: 1,
      name: "email",
      type: "text",
      label: "email is: ",
      placeholder: "example: user@gmail.com",
      bond: "first",
      register: register,
      validations: {
        pattern: {
          value: emailRegex,
          message: "It should be a valid email.",
        },
      },
      error: errors.email,
    },
    {
      id: 2,
      name: "password",
      type: "password",
      label: "password is: ",
      placeholder: "please enter a password",
      bond: "second",
      register: register,
      validations: {
        pattern: {
          value: passwordRegex,
          message:
            "Password should be 9 characters and include at least 1 uppercase letter, 1 lowercase letter and 1 number.",
        },
      },
      error: errors.password,
    },
  ];

  return (
    <>
      <h1>Sign In</h1>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {credentialError && <p>{credentialError}</p>}
        {inputs.map((input) => {
          return <FormInput key={input.id} {...input} />;
        })}
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default Form;
