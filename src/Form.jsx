import react, { useState } from 'react';
import "./App.css";

const empty = {
    firstName : "",
    lastName : "",
    email : "",
    dob : "",
    password : "",
    confirmPassword : "",
}

const FIELDS = [
  { name: "firstName",       label: "First Name",       type: "text",     placeholder: "John",             icon: "👤", half: true  },
  { name: "lastName",        label: "Last Name",        type: "text",     placeholder: "Doe",              icon: "👤", half: true  },
  { name: "email",           label: "Email Address",    type: "email",    placeholder: "john@example.com", icon: "✉️", half: false },
  { name: "dob",             label: "Date of Birth",    type: "date",     placeholder: "",                 icon: "📅", half: false },
  { name: "password",        label: "Password",         type: "password", placeholder: "Min. 8 characters",icon: "🔒", half: true  },
  { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "Repeat password",  icon: "🔒", half: true  },
];

const HEADERS = ["First Name", "Last Name", "Email", "Date of Birth", "Password", "Action"];

export default function Form()
{
    const [form,setForm] = useState(empty);
    const [errors,setErrors] = useState(empty);
    const [row,setRow] = useState([]);
    const [submitted,setSubmitted] =useState(false)

    const doValidate = () => {
        const e = {...empty} //e refers to creates a copy of empty
        var isValid= true;   // it is already true
        var errmsg = {};
        if(!form.firstName.trim())
        {
            e.firstName = "First Name is Required.";
            isValid=false;
        }
        if(!form.lastName.trim())
        {
            e.lastName = "Last Name is Required.";
            isValid=false;
        }
        if(!form.email.trim())
        {
            e.email = "Email is Required.";
            isValid=false;
        }
        else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
        {
            e.email = "Please Enter Valid Email Address.";
            isValid=false;
        }
        if(!form.dob)
        {
            e.dob = "DOB is Required";
            isValid=false;
        }
        if(!form.password)
        {
            e.password = "Password is Required";
            isValid=false;
        }
        if(!form.confirmPassword)
        {
            e.confirmPassword = "Confirm Password is Required";
            isValid=false;
        }
        else if(form.password && form.confirmPassword !== form.password)
        {
            e.confirmPassword = "Password & Confirm Password Should Be Same."
        }
        setErrors(e);
        return isValid;
        

    }

    const handleChange = (e) => {
        const {name,value} = e.target;
        setForm((prev)=>({...prev,[name]:value}));
        if(errors[name])
        {
            setErrors((prev)=> ({...prev,[name] : ""}));
        }
    }

    const doSubmit = () =>{
        if(doValidate())
            {
            setRow((prev)=>[...prev,{...form,id:Date.now()}]);
            setForm(empty);
            setErrors(empty);
            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false)
            }, 1000);
        } 
    };

    const handleDelete = (id) => {
        setRow((prev)=>prev.filter((row)=>row.id !== id))
    };

    return (
    <div className="page">
 
      {/* Decorative background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
 
      <div className="wrap">
 
        {/* ── FORM CARD ── */}
        <div className="card">
 
          {/* Rainbow stripe at top of card */}
          <div className="stripe" />
 
          <div className="card-body">
 
            {/* Heading */}
            <div className="heading">
              <div className="icon-box">✨</div>
              <div>
                <h1 className="form-title">Create Account</h1>
                <p className="form-subtitle">Fill in the details below to get started</p>
              </div>
            </div>
 
            {/* Input grid — rendered from FIELDS array */}
            <div className="grid">
              {FIELDS.map((f) => (
                <div
                  key={f.name}
                  // full-col class added for email and dob (half = false)
                  className={`field ${f.half ? "" : "full-col"}`}
                >
                  <label className="label">{f.label}</label>
 
                  <div className="input-wrap">
                    <span className="input-icon">{f.icon}</span>
                    <input
                      type={f.type}
                      name={f.name}
                      value={form[f.name]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      // input-error class added when this field has an error
                      className={`input ${errors[f.name] ? "input-error" : ""}`}
                    />
                  </div>
 
                  {/* Only renders when this field has an error message */}
                  {errors[f.name] && (
                    <p className="err-msg">⚠ {errors[f.name]}</p>
                  )}
                </div>
              ))}
            </div>
 
            {/* Submit button */}
            <button className="btn" onClick={doSubmit}>
              {submitted ? "✓ Registered!" : "Submit Registration →"}
            </button>
 
          </div>
        </div>
 
        {/* ── SUBMISSIONS TABLE ── */}
        {/* Only renders when at least one row exists */}
        {row.length > 0 && (
          <div className="table-card">
 
            {/* Table header bar */}
            <div className="table-header">
              <h2 className="table-title">Registered Users</h2>
              <span className="count-pill">
                {row.length} {row.length === 1 ? "record" : "records"}
              </span>
            </div>
 
            {/* Scrollable table wrapper */}
            <div className="table-scroll">
              <table className="table">
 
                <thead>
                  <tr>
                    {HEADERS.map((h) => (
                      <th key={h} className="th">{h}</th>
                    ))}
                  </tr>
                </thead>
 
                <tbody>
                  {row.map((row, index) => (
                    <tr
                      key={row.id}
                      // Alternate between tr-even and tr-odd for zebra striping
                      className={index % 2 === 0 ? "tr-even" : "tr-odd"}
                    >
                      <td className="td">{row.firstName}</td>
                      <td className="td">{row.lastName}</td>
                      <td className="td-email">{row.email}</td>
                      <td className="td">{row.dob}</td>
                      {/* Show dots instead of the real password */}
                      <td className="td">{"•".repeat(8)}</td>
                      <td className="td">
                        <button
                          className="del-btn"
                          onClick={() => handleDelete(row.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
 
              </table>
            </div>
 
          </div>
        )}
 
      </div>
    </div>
  );
}