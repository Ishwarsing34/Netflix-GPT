export const checkValidData = (email, password,name) => {
  // Email validation regex
  const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

  // Password validation regex:
  // Minimum 8 characters, at least 1 uppercase, 1 lowercase, 1 number, 1 special character
  const isPassValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password);

  const isNameValid = /^[a-zA-Z\s'-]+$/.test(name);

   if(!isEmailValid) return "Email id is not valid";
   if(!isPassValid) return "please enter a valid password";
   if(!isNameValid) return "name is not valid";
};
