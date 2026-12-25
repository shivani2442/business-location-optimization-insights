import React, { useState } from "react";
import { Link } from "react-router-dom";

import { auth } from "./../../../config/Firebase";
import { sendPasswordResetEmail } from "firebase/auth";

function ResetPass() {
  const [values, setValues] = useState({
    email: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [submitButtonDisabled, setSubmitButtonDisabled] = useState(false);

  async function handleResetPass() {
    if (!values.email) {
      setErrorMsg("Enter an email");
      return;
    }
    if (!auth) {
      setErrorMsg("Configure Firebase in .env.local to use authentication.");
      return;
    }
    setSubmitButtonDisabled(true);
    setErrorMsg("")

    await sendPasswordResetEmail(auth, values.email).then(() => {
      setErrorMsg("Check your inbox for further instructions.")
      setSubmitButtonDisabled(false)
    }).catch(err => {
      setErrorMsg(err.message)
      setSubmitButtonDisabled(false)
    })

  };
  return (
    <div className="w-96">
      <div className="auth-wrapper">
        <p className="heading">Reset Password</p>

        <input
          label="Email"
          value={values.email}
          autoFocus
          onChange={(event) =>
            setValues((prev) => ({ ...prev, email: event.target.value }))
          }
          placeholder="Enter email address"
        />

        <div className="-mt-4 justify-end flex hover:underline">
          <Link to='/auth/login' className="hover:underline">Login</Link>
        </div>

        <b className="error">{errorMsg}</b>

        <button className="application-button" disabled={submitButtonDisabled} onClick={handleResetPass}>
          Reset Password
        </button>

        <p>
          Don't have an account?{" "}
          <span>
            <Link to="/auth/signup">Sign up</Link>
          </span>
        </p>
      </div>
    </div>
  );
}

export default ResetPass;
